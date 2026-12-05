(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ph="170",Qp=0,gu=1,e0=2,_d=1,xd=2,Bi=3,Yi=0,Cn=1,fn=2,qi=0,Cs=1,hn=2,vu=3,_u=4,t0=5,Es=100,n0=101,i0=102,s0=103,r0=104,a0=200,o0=201,l0=202,c0=203,ac=204,oc=205,h0=206,u0=207,f0=208,d0=209,p0=210,m0=211,g0=212,v0=213,_0=214,lc=0,cc=1,hc=2,_r=3,uc=4,fc=5,dc=6,pc=7,yd=0,x0=1,y0=2,fs=0,Md=1,bd=2,Sd=3,Ko=4,M0=5,wd=6,Td=7,xu="attached",b0="detached",Ed=300,xr=301,yr=302,mc=303,gc=304,Yo=306,Mr=1e3,hs=1001,No=1002,Pn=1003,Ad=1004,sa=1005,Gn=1006,So=1007,Wi=1008,ji=1009,Rd=1010,Cd=1011,ya=1012,mh=1013,Ls=1014,ui=1015,bi=1016,gh=1017,vh=1018,br=1020,Pd=35902,Id=1021,Ld=1022,Qn=1023,Dd=1024,Ud=1025,dr=1026,Sr=1027,_h=1028,xh=1029,Nd=1030,yh=1031,Mh=1033,wo=33776,To=33777,Eo=33778,Ao=33779,vc=35840,_c=35841,xc=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,wc=37808,Tc=37809,Ec=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,kc=37820,Fc=37821,Ro=36492,Oc=36494,Bc=36495,kd=36283,zc=36284,Hc=36285,Gc=36286,bh=2200,S0=2201,w0=2202,Ma=2300,ba=2301,ol=2302,ar=2400,or=2401,ko=2402,Sh=2500,T0=2501,E0=0,Fd=1,Vc=2,A0=3200,R0=3201,Od=0,C0=1,cs="",Kt="srgb",Ln="srgb-linear",jo="linear",Rt="srgb",Bs=7680,yu=519,P0=512,I0=513,L0=514,Bd=515,D0=516,U0=517,N0=518,k0=519,Wc=35044,Mu="300 es",$i=2e3,Fo=2001;class ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const pa=Math.PI/180,wr=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function F0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function O0(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function B0(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function z0(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function H0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function G0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function V0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function W0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function X0(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(i){return i*pa}function K0(i){return i*wr}function Y0(i){return(i&i-1)===0&&i!==0}function j0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function J0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const yn={DEG2RAD:pa,RAD2DEG:wr,generateUUID:pi,clamp:nn,euclideanModulo:wh,mapLinear:F0,inverseLerp:O0,lerp:ma,damp:B0,pingpong:z0,smoothstep:H0,smootherstep:G0,randInt:V0,randFloat:W0,randFloatSpread:$0,seededRandom:X0,degToRad:q0,radToDeg:K0,isPowerOfTwo:Y0,ceilPowerOfTwo:j0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:J0,normalize:Ct,denormalize:hi};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,r,a,o,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*m+o*y+l*A,r[6]=a*p+o*x+l*R,r[1]=c*v+h*_+u*C,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*R,r[2]=f*v+d*_+g*C,r[5]=f*m+d*y+g*A,r[8]=f*p+d*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ll=new nt;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Q0(){const i=Sa("canvas");return i.style.display="block",i}const Su={};function ra(i){i in Su||(Su[i]=!0,console.warn(i))}function em(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function tm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nm(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ht={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const wu=[.64,.33,.3,.6,.15,.06],Tu=[.2126,.7152,.0722],Eu=[.3127,.329],Au=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[Ln]:{primaries:wu,whitePoint:Eu,transfer:jo,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Tu,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:wu,whitePoint:Eu,transfer:Rt,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Tu,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});let zs;class im{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Sa("canvas")),zs.width=e.width,zs.height=e.height;const n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sm=0;class Hd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?im.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rm=0;class sn extends ks{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,n=hs,s=hs,r=Gn,a=Wi,o=Qn,l=ji,c=sn.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=pi(),this.name="",this.source=new Hd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Ed;sn.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(d+1)/2,C=(p+1)/2,A=(h+f)/4,R=(u+v)/4,P=(g+m)/4;return y>x&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class am extends ks{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends am{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gd extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class om extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),A=Math.atan2(C,p*_);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const x=o*_;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hl.copy(this).projectOnVector(e),this.sub(hl)}reflect(e){return this.sub(hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hl=new E,Cu=new In;class Ti{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Ba.subVectors(this.max,Vr),Hs.subVectors(e.a,Vr),Gs.subVectors(e.b,Vr),Vs.subVectors(e.c,Vr),es.subVectors(Gs,Hs),ts.subVectors(Vs,Gs),vs.subVectors(Hs,Vs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-vs.z,vs.y,es.z,0,-es.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-es.y,es.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return!ul(t,Hs,Gs,Vs,Ba)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Hs,Gs,Vs,Ba))?!1:(za.crossVectors(es,ts),t=[za.x,za.y,za.z],ul(t,Hs,Gs,Vs,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new E,new E,new E,new E,new E,new E,new E,new E],si=new E,Oa=new Ti,Hs=new E,Gs=new E,Vs=new E,es=new E,ts=new E,vs=new E,Vr=new E,Ba=new E,za=new E,_s=new E;function ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);const o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const lm=new Ti,Wr=new E,fl=new E;class Ei{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);const t=Wr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(fl)),this.expandByPoint(Wr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Di=new E,dl=new E,Ha=new E,ns=new E,pl=new E,Ga=new E,ml=new E;class La{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(dl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=ns.dot(this.direction),l=-ns.dot(Ha),c=ns.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(Ha,f),d}intersectSphere(e,t){Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){pl.subVectors(t,e),Ga.subVectors(n,e),ml.crossVectors(pl,Ga);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,e);const l=o*this.direction.dot(Ga.crossVectors(ns,Ga));if(l<0)return null;const c=o*this.direction.dot(pl.cross(ns));if(c<0||l+c>a)return null;const h=-o*ns.dot(ml);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,n){const s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),is.crossVectors(n,Nn),is.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),is.crossVectors(n,Nn)),is.normalize(),Va.crossVectors(Nn,is),s[0]=is.x,s[4]=Va.x,s[8]=Nn.x,s[1]=is.y,s[5]=Va.y,s[9]=Nn.y,s[2]=is.z,s[6]=Va.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],C=n[15],A=s[0],R=s[4],P=s[8],w=s[12],b=s[1],D=s[5],H=s[9],O=s[13],X=s[2],j=s[6],$=s[10],te=s[14],V=s[3],oe=s[7],ye=s[11],Re=s[15];return r[0]=a*A+o*b+l*X+c*V,r[4]=a*R+o*D+l*j+c*oe,r[8]=a*P+o*H+l*$+c*ye,r[12]=a*w+o*O+l*te+c*Re,r[1]=h*A+u*b+f*X+d*V,r[5]=h*R+u*D+f*j+d*oe,r[9]=h*P+u*H+f*$+d*ye,r[13]=h*w+u*O+f*te+d*Re,r[2]=g*A+v*b+m*X+p*V,r[6]=g*R+v*D+m*j+p*oe,r[10]=g*P+v*H+m*$+p*ye,r[14]=g*w+v*O+m*te+p*Re,r[3]=_*A+y*b+x*X+C*V,r[7]=_*R+y*D+x*j+C*oe,r[11]=_*P+y*H+x*$+C*ye,r[15]=_*w+y*O+x*te+C*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,C=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=t*_+n*y+s*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=_*R,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*R,e[4]=y*R,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*R,e[12]=C*R,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,y=l*h,x=l*u,C=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*C,s[1]=(d+x)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ws.set(s[0],s[1],s[2]).length();const a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);const c=1/r,h=1/a,u=1/o;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$i){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(o===$i)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$i){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h;let g,v;if(o===$i)g=(a+r)*u,v=-2*u;else if(o===Fo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ws=new E,ri=new He,cm=new E(0,0,0),hm=new E(1,1,1),is=new E,Va=new E,Nn=new E,Pu=new He,Iu=new In;class ti{constructor(e=0,t=0,n=0,s=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Th{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let um=0;const Lu=new E,$s=new In,Ui=new He,Wa=new E,$r=new E,fm=new E,dm=new In,Du=new E(1,0,0),Uu=new E(0,1,0),Nu=new E(0,0,1),ku={type:"added"},pm={type:"removed"},Xs={type:"childadded",child:null},gl={type:"childremoved",child:null};class Ft extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new E,t=new ti,n=new In,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new nt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt($r,Wa,this.up):Ui.lookAt(Wa,$r,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ui),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new E(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new E,Ni=new E,vl=new E,ki=new E,qs=new E,Ks=new E,Fu=new E,_l=new E,xl=new E,yl=new E,Ml=new Mt,bl=new Mt,Sl=new Mt;class Zn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ni.subVectors(n,t),vl.subVectors(e,t);const a=ai.dot(ai),o=ai.dot(Ni),l=ai.dot(vl),c=Ni.dot(Ni),h=Ni.dot(vl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ni.subVectors(e,t),ai.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ai.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Zn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qs.subVectors(s,n),Ks.subVectors(r,n),_l.subVectors(e,n);const l=qs.dot(_l),c=Ks.dot(_l);if(l<=0&&c<=0)return t.copy(n);xl.subVectors(e,s);const h=qs.dot(xl),u=Ks.dot(xl);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);yl.subVectors(e,r);const d=qs.dot(yl),g=Ks.dot(yl);if(g>=0&&d<=g)return t.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ks,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Fu.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Fu,o);const p=1/(m+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},$a={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=wh(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wl(a,r,e+1/3),this.g=wl(a,r,e),this.b=wl(a,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ht.fromWorkingColorSpace(_n.copy(this),e),Math.round(nn(_n.r*255,0,255))*65536+Math.round(nn(_n.g*255,0,255))*256+Math.round(nn(_n.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Kt){ht.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL($a);const n=ma(ss.h,$a.h,t),s=ma(ss.s,$a.s,t),r=ma(ss.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new le;le.NAMES=Vd;let mm=0;class mi extends ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=pi(),this.name="",this.blending=Cs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wt extends mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new E,Xa=new se;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}}class Wd extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $d extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let gm=0;const Xn=new He,Tl=new Ft,Ys=new E,kn=new Ti,Xr=new Ti,cn=new E;class Ot extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?$d:Wd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(kn.min,Xr.min),kn.expandByPoint(cn),cn.addVectors(kn.max,Xr.max),kn.expandByPoint(cn)):(kn.expandByPoint(Xr.min),kn.expandByPoint(Xr.max))}kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),cn.add(Ys)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new E,l[P]=new E;const c=new E,h=new E,u=new E,f=new se,d=new se,g=new se,v=new E,m=new E;function p(P,w,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(v),o[w].add(v),o[b].add(v),l[P].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){const b=_[P],D=b.start,H=b.count;for(let O=D,X=D+H;O<X;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new E,x=new E,C=new E,A=new E;function R(P){C.fromBufferAttribute(s,P),A.copy(C);const w=o[P];y.copy(w),y.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(A,w);const D=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,w=_.length;P<w;++P){const b=_[P],D=b.start,H=b.count;for(let O=D,X=D+H;O<X;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ou=new He,xs=new La,qa=new Ei,Bu=new E,Ka=new E,Ya=new E,ja=new E,El=new E,Za=new E,zu=new E,Ja=new E;class Te extends Ft{constructor(e=new Ot,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,e),a?Za.addScaledVector(El,h):Za.addScaledVector(El.sub(t),h))}t.add(Za)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(qa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(qa,Bu)===null||xs.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Ou.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,C=y;x<C;x+=3){const A=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=Qa(this,p,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Qa(this,a,e,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,C=y;x<C;x+=3){const A=x,R=x+1,P=x+2;s=Qa(this,p,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;s=Qa(this,a,e,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function vm(i,e,t,n,s,r,a,o){let l;if(e.side===Cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function Qa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ka),i.getVertexPosition(l,Ya),i.getVertexPosition(c,ja);const h=vm(i,e,t,n,Ka,Ya,ja,zu);if(h){const u=new E;Zn.getBarycoord(zu,Ka,Ya,ja,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,o,l,c,u,new se)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,o,l,c,u,new se)),a&&(h.normal=Zn.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new E,materialIndex:0};Zn.getNormal(Ka,Ya,ja,f.normal),h.face=f,h.barycoord=u}return h}class tt extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(v,m,p,_,y,x,C,A,R,P,w){const b=x/R,D=C/P,H=x/2,O=C/2,X=A/2,j=R+1,$=P+1;let te=0,V=0;const oe=new E;for(let ye=0;ye<$;ye++){const Re=ye*D-O;for(let Je=0;Je<j;Je++){const mt=Je*b-H;oe[v]=mt*_,oe[m]=Re*y,oe[p]=X,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[p]=A>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Je/R),u.push(1-ye/P),te+=1}}for(let ye=0;ye<P;ye++)for(let Re=0;Re<R;Re++){const Je=f+Re+j*ye,mt=f+Re+j*(ye+1),q=f+(Re+1)+j*(ye+1),ne=f+(Re+1)+j*ye;l.push(Je,mt,ne),l.push(mt,q,ne),V+=6}o.addGroup(d,V,w),d+=V,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){const e={};for(let t=0;t<i.length;t++){const n=Tr(i[t]);for(const s in n)e[s]=n[s]}return e}function _m(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Er={clone:Tr,merge:An};var xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class qd extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new E,Hu=new se,Gu=new se;class Mn extends qd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Gu),t.subVectors(Gu,Hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const js=-90,Zs=1;class Mm extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(js,Zs,e,t);s.layers=this.layers,this.add(s);const r=new Mn(js,Zs,e,t);r.layers=this.layers,this.add(r);const a=new Mn(js,Zs,e,t);a.layers=this.layers,this.add(a);const o=new Mn(js,Zs,e,t);o.layers=this.layers,this.add(o);const l=new Mn(js,Zs,e,t);l.layers=this.layers,this.add(l);const c=new Mn(js,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kd extends sn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bm extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:qi});r.uniforms.tEquirect.value=t;const a=new Te(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Gn),new Mm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Al=new E,Sm=new E,wm=new nt;class ls{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Al.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wm.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new Ei,eo=new E;class Eh{constructor(e=new ls,t=new ls,n=new ls,s=new ls,r=new ls,a=new ls){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+a,f+h,m+g,x+_).normalize(),n[3].setComponents(l-a,f-h,m-g,x-_).normalize(),n[4].setComponents(l-o,f-u,m-v,x-y).normalize(),t===$i)n[5].setComponents(l+o,f+u,m+v,x+y).normalize();else if(t===Fo)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class mn extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*f-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+c*p,x=_+c*(p+1),C=_+1+c*(p+1),A=_+1+c*p;d.push(y,x,A),d.push(x,C,A)}this.setIndex(d),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,wg=`struct PhysicalMaterial {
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
}`,Tg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Vv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Qv=`uniform float size;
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
}`,st={alphahash_fragment:Em,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Um,batching_vertex:Nm,begin_vertex:km,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:$m,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Km,common:Ym,cube_uv_reflection_fragment:jm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:_g,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:vg,lights_toon_fragment:xg,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Tg,lights_fragment_maps:Eg,lights_fragment_end:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:$g,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Qg,packing:ev,premultiplied_alpha_fragment:tv,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:hv,skinbase_vertex:uv,skinning_pars_vertex:fv,skinning_vertex:dv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:vv,tonemapping_pars_fragment:_v,transmission_fragment:xv,transmission_pars_fragment:yv,uv_pars_fragment:Mv,uv_pars_vertex:bv,uv_vertex:Sv,worldpos_vertex:wv,background_vert:Tv,background_frag:Ev,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Pv,depth_vert:Iv,depth_frag:Lv,distanceRGBA_vert:Dv,distanceRGBA_frag:Uv,equirect_vert:Nv,equirect_frag:kv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:zv,meshlambert_vert:Hv,meshlambert_frag:Gv,meshmatcap_vert:Vv,meshmatcap_frag:Wv,meshnormal_vert:$v,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:Kv,meshphysical_vert:Yv,meshphysical_frag:jv,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:Qv,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},ue={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vi={basic:{uniforms:An([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:An([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new le(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:An([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:An([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:An([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new le(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:An([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:An([ue.points,ue.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:An([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:An([ue.common,ue.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:An([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:An([ue.sprite,ue.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:An([ue.common,ue.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:An([ue.lights,ue.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};vi.physical={uniforms:An([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const to={r:0,b:0,g:0},Ms=new ti,r_=new He;function a_(i,e,t,n,s,r,a){const o=new le(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Yo)?(h===void 0&&(h=new Te(new tt(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Tr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Ms)),h.material.toneMapped=ht.getTransfer(x.colorSpace)!==Rt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Te(new mn(2,2),new kt({name:"BackgroundMaterial",uniforms:Tr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ht.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(to,Xd(i)),n.buffers.color.setClear(to.r,to.g,to.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function o_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,D,H,O,X){let j=!1;const $=u(O,H,D);r!==$&&(r=$,c(r.object)),j=d(b,O,H,X),j&&g(b,O,H,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,x(b,D,H,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,H){const O=H.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let j=X[D.id];j===void 0&&(j={},X[D.id]=j);let $=j[O];return $===void 0&&($=f(l()),j[O]=$),$}function f(b){const D=[],H=[],O=[];for(let X=0;X<t;X++)D[X]=0,H[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,D,H,O){const X=r.attributes,j=D.attributes;let $=0;const te=H.getAttributes();for(const V in te)if(te[V].location>=0){const ye=X[V];let Re=j[V];if(Re===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Re=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Re=b.instanceColor)),ye===void 0||ye.attribute!==Re||Re&&ye.data!==Re.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(b,D,H,O){const X={},j=D.attributes;let $=0;const te=H.getAttributes();for(const V in te)if(te[V].location>=0){let ye=j[V];ye===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor));const Re={};Re.attribute=ye,ye&&ye.data&&(Re.data=ye.data),X[V]=Re,$++}r.attributes=X,r.attributesNum=$,r.index=O}function v(){const b=r.newAttributes;for(let D=0,H=b.length;D<H;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const H=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;H[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),X[b]!==D&&(i.vertexAttribDivisor(b,D),X[b]=D)}function _(){const b=r.newAttributes,D=r.enabledAttributes;for(let H=0,O=D.length;H<O;H++)D[H]!==b[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function y(b,D,H,O,X,j,$){$===!0?i.vertexAttribIPointer(b,D,H,X,j):i.vertexAttribPointer(b,D,H,O,X,j)}function x(b,D,H,O){v();const X=O.attributes,j=H.getAttributes(),$=D.defaultAttributeValues;for(const te in j){const V=j[te];if(V.location>=0){let oe=X[te];if(oe===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),oe!==void 0){const ye=oe.normalized,Re=oe.itemSize,Je=e.get(oe);if(Je===void 0)continue;const mt=Je.buffer,q=Je.type,ne=Je.bytesPerElement,Ce=q===i.INT||q===i.UNSIGNED_INT||oe.gpuType===mh;if(oe.isInterleavedBufferAttribute){const he=oe.data,ze=he.stride,Xe=oe.offset;if(he.isInstancedInterleavedBuffer){for(let rt=0;rt<V.locationSize;rt++)p(V.location+rt,he.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let rt=0;rt<V.locationSize;rt++)y(V.location+rt,Re/V.locationSize,q,ye,ze*ne,(Xe+Re/V.locationSize*rt)*ne,Ce)}else{if(oe.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)p(V.location+he,oe.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let he=0;he<V.locationSize;he++)m(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let he=0;he<V.locationSize;he++)y(V.location+he,Re/V.locationSize,q,ye,Re*ne,Re/V.locationSize*he*ne,Ce)}}else if($!==void 0){const ye=$[te];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(V.location,ye);break;case 3:i.vertexAttrib3fv(V.location,ye);break;case 4:i.vertexAttrib4fv(V.location,ye);break;default:i.vertexAttrib1fv(V.location,ye)}}}}_()}function C(){P();for(const b in n){const D=n[b];for(const H in D){const O=D[H];for(const X in O)h(O[X].object),delete O[X];delete D[H]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const H in D){const O=D[H];for(const X in O)h(O[X].object),delete O[X];delete D[H]}delete n[b.id]}function R(b){for(const D in n){const H=n[D];if(H[b.id]===void 0)continue;const O=H[b.id];for(const X in O)h(O[X].object),delete O[X];delete H[b.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function l_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Qn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ji&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ui&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function h_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ls,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(g,f,y,d);for(let C=0;C!==y;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function u_(i){let e=new WeakMap;function t(a,o){return o===mc?a.mapping=xr:o===gc&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mc||o===gc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new bm(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Zo extends qd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const lr=4,Vu=[.125,.215,.35,.446,.526,.582],As=20,Rl=new Zo,Wu=new le;let Cl=null,Pl=0,Il=0,Ll=!1;const ws=(1+Math.sqrt(5))/2,Js=1/ws,$u=[new E(-ws,Js,0),new E(ws,Js,0),new E(-Js,0,ws),new E(Js,0,ws),new E(0,ws,-Js),new E(0,ws,Js),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class $c{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cl,Pl,Il),this._renderer.xr.enabled=Ll,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:bi,format:Qn,colorSpace:Ln,depthBuffer:!1},s=Xu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(r)),this._blurMaterial=d_(r,e,t)}return s}_compileMaterial(e){const t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Rl)}_sceneToCubeUV(e,t,n,s){const o=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wu),h.toneMapping=fs,h.autoClear=!1;const d=new Wt({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new Te(new tt,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Wu),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;no(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===xr||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;no(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Rl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$u[(s-r-1)%$u.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Te(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);const p=[];let _=0;for(let R=0;R<As;++R){const P=R/v,w=Math.exp(-P*P/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[s],C=3*x*(s>y-lr?s-y+lr:0),A=4*(this._cubeSize-x);no(t,C,A,3*x,2*x),l.setRenderTarget(t),l.render(u,Rl)}}function f_(i){const e=[],t=[],n=[];let s=i;const r=i-lr+1+Vu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-lr?l=Vu[a-i+lr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,P=A>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(w,v*g*A),y.set(f,m*g*A);const b=[A,A,A,A,A,A];x.set(b,p*g*A)}const C=new Ot;C.setAttribute("position",new Nt(_,v)),C.setAttribute("uv",new Nt(y,m)),C.setAttribute("faceIndex",new Nt(x,p)),e.push(C),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xu(i,e,t){const n=new ei(i,e,t);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function d_(i,e,t){const n=new Float32Array(As),s=new E(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function qu(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ku(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function p_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mc||l===gc,h=l===xr||l===yr;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new $c(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new $c(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function m_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ra("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const C=_[y+0],A=_[y+1],R=_[y+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const C=y+0,A=y+1,R=y+2;f.push(C,A,A,R,R,C)}}else return;const m=new(zd(f)?$d:Wd)(f,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function v_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function __(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,e,t){const n=new WeakMap,s=new Mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=o.attributes.position.count*x,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const R=new Float32Array(C*A*4*u),P=new Gd(R,C,A,u);P.type=ui,P.needsUpdate=!0;const w=x*4;for(let D=0;D<u;D++){const H=p[D],O=_[D],X=y[D],j=C*A*4*D;for(let $=0;$<H.count;$++){const te=$*w;g===!0&&(s.fromBufferAttribute(H,$),R[j+te+0]=s.x,R[j+te+1]=s.y,R[j+te+2]=s.z,R[j+te+3]=0),v===!0&&(s.fromBufferAttribute(O,$),R[j+te+4]=s.x,R[j+te+5]=s.y,R[j+te+6]=s.z,R[j+te+7]=0),m===!0&&(s.fromBufferAttribute(X,$),R[j+te+8]=s.x,R[j+te+9]=s.y,R[j+te+10]=s.z,R[j+te+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new se(C,A)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function y_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class jd extends sn{constructor(e,t,n,s,r,a,o,l,c,h=dr){if(h!==dr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===dr&&(n=Ls),n===void 0&&h===Sr&&(n=br),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zd=new sn,Yu=new jd(1,1),Jd=new Gd,Qd=new om,ep=new Kd,ju=[],Zu=[],Ju=new Float32Array(16),Qu=new Float32Array(9),ef=new Float32Array(4);function Nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function T_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),an(t,n)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),an(t,n)}}function A_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),an(t,n)}}function R_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function L_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function k_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yu.compareFunction=Bd,r=Yu):r=Zd,t.setTexture2D(e||r,s)}function F_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qd,s)}function O_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ep,s)}function B_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function z_(i){switch(i){case 5126:return M_;case 35664:return b_;case 35665:return S_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function H_(i,e){i.uniform1fv(this.addr,e)}function G_(i,e){const t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function V_(i,e){const t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){const t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){const t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X_(i,e){const t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q_(i,e){const t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function j_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function J_(i,e){i.uniform1uiv(this.addr,e)}function Q_(i,e){i.uniform2uiv(this.addr,e)}function ex(i,e){i.uniform3uiv(this.addr,e)}function tx(i,e){i.uniform4uiv(this.addr,e)}function nx(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zd,r[a])}function ix(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qd,r[a])}function sx(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ep,r[a])}function rx(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function ax(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return $_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return K_;case 35667:case 35671:return Y_;case 35668:case 35672:return j_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return Q_;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}class ox{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}}class lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}}class cx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Dl=/(\w+)(\])?(\[|\.)?/g;function tf(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){const n=i.name,s=n.length;for(Dl.lastIndex=0;;){const r=Dl.exec(n),a=Dl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tf(t,c===void 0?new ox(o,i,e):new lx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new cx(o),tf(t,u)),t=u}}}class Co{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);hx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function nf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ux=37297;let fx=0;function dx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sf=new nt;function px(i){ht._getMatrix(sf,ht.workingColorSpace,i);const e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case jo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(e),a)}else return s}function mx(i,e){const t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gx(i,e){let t;switch(e){case Md:t="Linear";break;case bd:t="Reinhard";break;case Sd:t="Cineon";break;case Ko:t="ACESFilmic";break;case wd:t="AgX";break;case Td:t="Neutral";break;case M0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const io=new E;function vx(){ht.getLuminanceCoefficients(io);const i=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function xx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function aa(i){return i!==""}function af(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Mx,Sx)}const bx=new Map;function Sx(i,e){let t=st[e];if(t===void 0){const n=bx.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(wx,Tx)}function Tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ax(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case yr:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Cx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yd:e="ENVMAP_BLENDING_MULTIPLY";break;case x0:e="ENVMAP_BLENDING_MIX";break;case y0:e="ENVMAP_BLENDING_ADD";break}return e}function Px(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ix(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ex(t),c=Ax(t),h=Rx(t),u=Cx(t),f=Px(t),d=_x(t),g=xx(r),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?st.tonemapping_pars_fragment:"",t.toneMapping!==fs?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=Xc(a),a=af(a,t),a=of(a,t),o=Xc(o),o=af(o,t),o=of(o,t),a=lf(a),o=lf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,C=nf(s,s.VERTEX_SHADER,y),A=nf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(D){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(A).trim();let j=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{const te=rf(s,C,"vertex"),V=rf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+te+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||X==="")&&($=!1);$&&(D.diagnostics={runnable:j,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(C),s.deleteShader(A),P=new Co(s,v),w=yx(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,ux)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let Lx=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ux(e),t.set(e,n)),n}}class Ux{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}}function Nx(i,e,t,n,s,r,a){const o=new Th,l=new Dx,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,D,H,O){const X=H.fog,j=O.geometry,$=w.isMeshStandardMaterial?H.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||$),V=te&&te.mapping===Yo?te.image.height:null,oe=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ye=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Re=ye!==void 0?ye.length:0;let Je=0;j.morphAttributes.position!==void 0&&(Je=1),j.morphAttributes.normal!==void 0&&(Je=2),j.morphAttributes.color!==void 0&&(Je=3);let mt,q,ne,Ce;if(oe){const At=vi[oe];mt=At.vertexShader,q=At.fragmentShader}else mt=w.vertexShader,q=w.fragmentShader,l.update(w),ne=l.getVertexShaderID(w),Ce=l.getFragmentShaderID(w);const he=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Xe=O.isInstancedMesh===!0,rt=O.isBatchedMesh===!0,ie=!!w.map,ce=!!w.matcap,Fe=!!te,I=!!w.aoMap,Pt=!!w.lightMap,Ve=!!w.bumpMap,Ke=!!w.normalMap,Oe=!!w.displacementMap,yt=!!w.emissiveMap,Ee=!!w.metalnessMap,T=!!w.roughnessMap,M=w.anisotropy>0,F=w.clearcoat>0,Y=w.dispersion>0,ee=w.iridescence>0,K=w.sheen>0,Pe=w.transmission>0,ge=M&&!!w.anisotropyMap,be=F&&!!w.clearcoatMap,gt=F&&!!w.clearcoatNormalMap,re=F&&!!w.clearcoatRoughnessMap,Se=ee&&!!w.iridescenceMap,Ge=ee&&!!w.iridescenceThicknessMap,We=K&&!!w.sheenColorMap,we=K&&!!w.sheenRoughnessMap,pt=!!w.specularMap,it=!!w.specularColorMap,It=!!w.specularIntensityMap,U=Pe&&!!w.transmissionMap,me=Pe&&!!w.thicknessMap,W=!!w.gradientMap,Z=!!w.alphaMap,Me=w.alphaTest>0,_e=!!w.alphaHash,Qe=!!w.extensions;let $t=fs;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&($t=i.toneMapping);const gn={shaderID:oe,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:q,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:Ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:rt,batchingColor:rt&&O._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&O.instanceColor!==null,instancingMorph:Xe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ln,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:ce,envMap:Fe,envMapMode:Fe&&te.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Pt,bumpMap:Ve,normalMap:Ke,displacementMap:f&&Oe,emissiveMap:yt,normalMapObjectSpace:Ke&&w.normalMapType===C0,normalMapTangentSpace:Ke&&w.normalMapType===Od,metalnessMap:Ee,roughnessMap:T,anisotropy:M,anisotropyMap:ge,clearcoat:F,clearcoatMap:be,clearcoatNormalMap:gt,clearcoatRoughnessMap:re,dispersion:Y,iridescence:ee,iridescenceMap:Se,iridescenceThicknessMap:Ge,sheen:K,sheenColorMap:We,sheenRoughnessMap:we,specularMap:pt,specularColorMap:it,specularIntensityMap:It,transmission:Pe,transmissionMap:U,thicknessMap:me,gradientMap:W,opaque:w.transparent===!1&&w.blending===Cs&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:Me,alphaHash:_e,combine:w.combine,mapUv:ie&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Pt&&v(w.lightMap.channel),bumpMapUv:Ve&&v(w.bumpMap.channel),normalMapUv:Ke&&v(w.normalMap.channel),displacementMapUv:Oe&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:Ee&&v(w.metalnessMap.channel),roughnessMapUv:T&&v(w.roughnessMap.channel),anisotropyMapUv:ge&&v(w.anisotropyMap.channel),clearcoatMapUv:be&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(w.sheenRoughnessMap.channel),specularMapUv:pt&&v(w.specularMap.channel),specularColorMapUv:it&&v(w.specularColorMap.channel),specularIntensityMapUv:It&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:me&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ke||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(ie||Z),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ze,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Je,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===Rt,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===Rt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fn,flipSided:w.side===Cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&w.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const b=g[w.type];let D;if(b){const H=vi[b];D=Er.clone(H.uniforms)}else D=w.uniforms;return D}function C(w,b){let D;for(let H=0,O=h.length;H<O;H++){const X=h[H];if(X.cacheKey===b){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Ix(i,b,w,r),h.push(D)),D}function A(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Fx),n.length>1&&n.sort(f||hf),s.length>1&&s.sort(f||hf)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ox(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new uf,i.set(n,[a])):s>=r.length?(a=new uf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new le};break;case"SpotLight":t={position:new E,direction:new E,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){const e=new Bx,t=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,r=new He,a=new He;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,C=0,A=0,R=0;c.sort(Gx);for(let w=0,b=c.length;w<b;w++){const D=c[w],H=D.color,O=D.intensity,X=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*O,u+=H.g*O,f+=H.b*O;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],O);R++}else if(D.isDirectionalLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,V=t.get(D);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=D.shadow.matrix,_++}n.directional[d]=$,d++}else if(D.isSpotLight){const $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(H).multiplyScalar(O),$.distance=X,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[v]=$;const te=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,te.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[v]=te.matrix,D.castShadow){const V=t.get(D);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=j,x++}v++}else if(D.isRectAreaLight){const $=e.get(D);$.color.copy(H).multiplyScalar(O),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=$,m++}else if(D.isPointLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const te=D.shadow,V=t.get(D);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=$,g++}else if(D.isHemisphereLight){const $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(O),$.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==C||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=C,P.numLightProbes=R,n.version=Hx++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ff(i){const e=new Vx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ff(i),e.set(s,[o])):r>=a.length?(o=new ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class $x extends mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xx extends mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function Yx(i,e,t){let n=new Eh;const s=new se,r=new se,a=new Mt,o=new $x({depthPacking:R0}),l=new Xx,c={},h=t.maxTextureSize,u={[Yi]:Cn,[Cn]:Yi,[fn]:fn},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:qx,fragmentShader:Kx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(qi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=p!==Bi&&this.type===Bi,X=p===Bi&&this.type!==Bi;for(let j=0,$=A.length;j<$;j++){const te=A[j],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||O===!0||X===!0){const Re=this.type!==Bi?{minFilter:Pn,magFilter:Pn}:{};V.map!==null&&V.map.dispose(),V.map=new ei(s.x,s.y,Re),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ye=V.getViewportCount();for(let Re=0;Re<ye;Re++){const Je=V.getViewport(Re);a.set(r.x*Je.x,r.y*Je.y,r.x*Je.z,r.y*Je.w),H.viewport(a),V.updateMatrices(te,Re),n=V.getFrustum(),x(R,P,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Bi&&_(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,D)};function _(A,R){const P=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ei(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,d,v,null)}function y(A,R,P,w){let b=null;const D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=b.uuid,O=R.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let j=X[O];j===void 0&&(j=b.clone(),X[O]=j,R.addEventListener("dispose",C)),b=j}if(b.visible=R.visible,b.wireframe=R.wireframe,w===Bi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=i.properties.get(b);H.light=P}return b}function x(A,R,P,w,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=e.update(A),X=A.material;if(Array.isArray(X)){const j=O.groups;for(let $=0,te=j.length;$<te;$++){const V=j[$],oe=X[V.materialIndex];if(oe&&oe.visible){const ye=y(A,oe,w,b);A.onBeforeShadow(i,A,R,P,O,ye,V),i.renderBufferDirect(P,null,O,ye,A,V),A.onAfterShadow(i,A,R,P,O,ye,V)}}}else if(X.visible){const j=y(A,X,w,b);A.onBeforeShadow(i,A,R,P,O,j,null),i.renderBufferDirect(P,null,O,j,A,null),A.onAfterShadow(i,A,R,P,O,j,null)}}const H=A.children;for(let O=0,X=H.length;O<X;O++)x(H[O],R,P,w,b)}function C(A){A.target.removeEventListener("dispose",C);for(const P in c){const w=c[P],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const jx={[lc]:cc,[hc]:dc,[uc]:pc,[_r]:fc,[cc]:lc,[dc]:hc,[pc]:uc,[fc]:_r};function Zx(i,e){function t(){let U=!1;const me=new Mt;let W=null;const Z=new Mt(0,0,0,0);return{setMask:function(Me){W!==Me&&!U&&(i.colorMask(Me,Me,Me,Me),W=Me)},setLocked:function(Me){U=Me},setClear:function(Me,_e,Qe,$t,gn){gn===!0&&(Me*=$t,_e*=$t,Qe*=$t),me.set(Me,_e,Qe,$t),Z.equals(me)===!1&&(i.clearColor(Me,_e,Qe,$t),Z.copy(me))},reset:function(){U=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let U=!1,me=!1,W=null,Z=null,Me=null;return{setReversed:function(_e){if(me!==_e){const Qe=e.get("EXT_clip_control");me?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const $t=Me;Me=null,this.setClear($t)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?he(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(_e){W!==_e&&!U&&(i.depthMask(_e),W=_e)},setFunc:function(_e){if(me&&(_e=jx[_e]),Z!==_e){switch(_e){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=_e}},setLocked:function(_e){U=_e},setClear:function(_e){Me!==_e&&(me&&(_e=1-_e),i.clearDepth(_e),Me=_e)},reset:function(){U=!1,W=null,Z=null,Me=null,me=!1}}}function s(){let U=!1,me=null,W=null,Z=null,Me=null,_e=null,Qe=null,$t=null,gn=null;return{setTest:function(At){U||(At?he(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(At){me!==At&&!U&&(i.stencilMask(At),me=At)},setFunc:function(At,ni,Pi){(W!==At||Z!==ni||Me!==Pi)&&(i.stencilFunc(At,ni,Pi),W=At,Z=ni,Me=Pi)},setOp:function(At,ni,Pi){(_e!==At||Qe!==ni||$t!==Pi)&&(i.stencilOp(At,ni,Pi),_e=At,Qe=ni,$t=Pi)},setLocked:function(At){U=At},setClear:function(At){gn!==At&&(i.clearStencil(At),gn=At)},reset:function(){U=!1,me=null,W=null,Z=null,Me=null,_e=null,Qe=null,$t=null,gn=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,C=null,A=null,R=new le(0,0,0),P=0,w=!1,b=null,D=null,H=null,O=null,X=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,te=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=te>=2);let oe=null,ye={};const Re=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),mt=new Mt().fromArray(Re),q=new Mt().fromArray(Je);function ne(U,me,W,Z){const Me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<W;Qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(me+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return _e}const Ce={};Ce[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(_r),Ve(!1),Ke(gu),he(i.CULL_FACE),I(qi);function he(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ze(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Xe(U,me){return u[U]!==me?(i.bindFramebuffer(U,me),u[U]=me,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function rt(U,me){let W=d,Z=!1;if(U){W=f.get(me),W===void 0&&(W=[],f.set(me,W));const Me=U.textures;if(W.length!==Me.length||W[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Qe=Me.length;_e<Qe;_e++)W[_e]=i.COLOR_ATTACHMENT0+_e;W.length=Me.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function ie(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const ce={[Es]:i.FUNC_ADD,[n0]:i.FUNC_SUBTRACT,[i0]:i.FUNC_REVERSE_SUBTRACT};ce[s0]=i.MIN,ce[r0]=i.MAX;const Fe={[a0]:i.ZERO,[o0]:i.ONE,[l0]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[p0]:i.SRC_ALPHA_SATURATE,[f0]:i.DST_COLOR,[h0]:i.DST_ALPHA,[c0]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[d0]:i.ONE_MINUS_DST_COLOR,[u0]:i.ONE_MINUS_DST_ALPHA,[m0]:i.CONSTANT_COLOR,[g0]:i.ONE_MINUS_CONSTANT_COLOR,[v0]:i.CONSTANT_ALPHA,[_0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,me,W,Z,Me,_e,Qe,$t,gn,At){if(U===qi){v===!0&&(ze(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),U!==t0){if(U!==m||At!==w){if((p!==Es||x!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,x=Es),At)switch(U){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,C=null,A=null,R.set(0,0,0),P=0,m=U,w=At}return}Me=Me||me,_e=_e||W,Qe=Qe||Z,(me!==p||Me!==x)&&(i.blendEquationSeparate(ce[me],ce[Me]),p=me,x=Me),(W!==_||Z!==y||_e!==C||Qe!==A)&&(i.blendFuncSeparate(Fe[W],Fe[Z],Fe[_e],Fe[Qe]),_=W,y=Z,C=_e,A=Qe),($t.equals(R)===!1||gn!==P)&&(i.blendColor($t.r,$t.g,$t.b,gn),R.copy($t),P=gn),m=U,w=!1}function Pt(U,me){U.side===fn?ze(i.CULL_FACE):he(i.CULL_FACE);let W=U.side===Cn;me&&(W=!W),Ve(W),U.blending===Cs&&U.transparent===!1?I(qi):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Z=U.stencilWrite;o.setTest(Z),Z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function Ke(U){U!==Qp?(he(i.CULL_FACE),U!==D&&(U===gu?i.cullFace(i.BACK):U===e0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),D=U}function Oe(U){U!==H&&($&&i.lineWidth(U),H=U)}function yt(U,me,W){U?(he(i.POLYGON_OFFSET_FILL),(O!==me||X!==W)&&(i.polygonOffset(me,W),O=me,X=W)):ze(i.POLYGON_OFFSET_FILL)}function Ee(U){U?he(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+j-1),oe!==U&&(i.activeTexture(U),oe=U)}function M(U,me,W){W===void 0&&(oe===null?W=i.TEXTURE0+j-1:W=oe);let Z=ye[W];Z===void 0&&(Z={type:void 0,texture:void 0},ye[W]=Z),(Z.type!==U||Z.texture!==me)&&(oe!==W&&(i.activeTexture(W),oe=W),i.bindTexture(U,me||Ce[U]),Z.type=U,Z.texture=me)}function F(){const U=ye[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(U){mt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function we(U){q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function pt(U,me){let W=c.get(me);W===void 0&&(W=new WeakMap,c.set(me,W));let Z=W.get(U);Z===void 0&&(Z=i.getUniformBlockIndex(me,U.name),W.set(U,Z))}function it(U,me){const Z=c.get(me).get(U);l.get(me)!==Z&&(i.uniformBlockBinding(me,Z,U.__bindingPointIndex),l.set(me,Z))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ye={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,C=null,A=null,R=new le(0,0,0),P=0,w=!1,b=null,D=null,H=null,O=null,X=null,mt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:ze,bindFramebuffer:Xe,drawBuffers:rt,useProgram:ie,setBlending:I,setMaterial:Pt,setFlipSided:Ve,setCullFace:Ke,setLineWidth:Oe,setPolygonOffset:yt,setScissorTest:Ee,activeTexture:T,bindTexture:M,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:Se,texImage3D:Ge,updateUBOMapping:pt,uniformBlockBinding:it,texStorage2D:gt,texStorage3D:re,texSubImage2D:K,texSubImage3D:Pe,compressedTexSubImage2D:ge,compressedTexSubImage3D:be,scissor:We,viewport:we,reset:It}}function df(i,e,t,n){const s=Jx(n);switch(t){case Id:return i*e;case Dd:return i*e;case Ud:return i*e*2;case _h:return i*e/s.components*s.byteLength;case xh:return i*e/s.components*s.byteLength;case Nd:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case Ld:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case yc:return Math.max(i,16)*Math.max(e,8)/4;case vc:case xc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kd:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case ji:case Rd:return{byteLength:1,components:1};case ya:case Cd:case bi:return{byteLength:2,components:1};case gh:case vh:return{byteLength:2,components:4};case Ls:case mh:case ui:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return d?new OffscreenCanvas(T,M):Sa("canvas")}function v(T,M,F){let Y=1;const ee=Ee(T);if((ee.width>F||ee.height>F)&&(Y=F/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(Y*ee.width),Pe=Math.floor(Y*ee.height);u===void 0&&(u=g(K,Pe));const ge=M?g(K,Pe):u;return ge.width=K,ge.height=Pe,ge.getContext("2d").drawImage(T,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Pe+")."),ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,M,F,Y,ee=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=M;if(M===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),M===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),M===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){const Pe=ee?jo:ht.getTransfer(Y);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Pe===Rt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(T,M){let F;return T?M===null||M===Ls||M===br?F=i.DEPTH24_STENCIL8:M===ui?F=i.DEPTH32F_STENCIL8:M===ya&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ls||M===br?F=i.DEPTH_COMPONENT24:M===ui?F=i.DEPTH_COMPONENT32F:M===ya&&(F=i.DEPTH_COMPONENT16),F}function C(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pn&&T.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function A(T){const M=T.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function R(T){const M=T.target;M.removeEventListener("dispose",R),b(M)}function P(T){const M=n.get(T);if(M.__webglInit===void 0)return;const F=T.source,Y=f.get(F);if(Y){const ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(T),Object.keys(Y).length===0&&f.delete(F)}n.remove(T)}function w(T){const M=n.get(T);i.deleteTexture(M.__webglTexture);const F=T.source,Y=f.get(F);delete Y[M.__cacheKey],a.memory.textures--}function b(T){const M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=T.textures;for(let Y=0,ee=F.length;Y<ee;Y++){const K=n.get(F[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(T)}let D=0;function H(){D=0}function O(){const T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function X(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function j(T,M){const F=n.get(T);if(T.isVideoTexture&&Oe(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,T,M);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function $(T,M){const F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function te(T,M){const F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function V(T,M){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ne(F,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}const oe={[Mr]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},ye={[Pn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Re={[P0]:i.NEVER,[k0]:i.ALWAYS,[I0]:i.LESS,[Bd]:i.LEQUAL,[L0]:i.EQUAL,[N0]:i.GEQUAL,[D0]:i.GREATER,[U0]:i.NOTEQUAL};function Je(T,M){if(M.type===ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gn||M.magFilter===So||M.magFilter===sa||M.magFilter===Wi||M.minFilter===Gn||M.minFilter===So||M.minFilter===sa||M.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ye[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pn||M.minFilter!==sa&&M.minFilter!==Wi||M.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function mt(T,M){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));const Y=M.source;let ee=f.get(Y);ee===void 0&&(ee={},f.set(Y,ee));const K=X(M);if(K!==T.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[K].usedTimes++;const Pe=ee[T.__cacheKey];Pe!==void 0&&(ee[T.__cacheKey].usedTimes--,Pe.usedTimes===0&&w(M)),T.__cacheKey=K,T.__webglTexture=ee[K].texture}return F}function q(T,M,F){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const ee=mt(T,M),K=M.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+F);const Pe=n.get(K);if(K.version!==Pe.__version||ee===!0){t.activeTexture(i.TEXTURE0+F);const ge=ht.getPrimaries(ht.workingColorSpace),be=M.colorSpace===cs?null:ht.getPrimaries(M.colorSpace),gt=M.colorSpace===cs||ge===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let re=v(M.image,!1,s.maxTextureSize);re=yt(M,re);const Se=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type);let We=y(M.internalFormat,Se,Ge,M.colorSpace,M.isVideoTexture);Je(Y,M);let we;const pt=M.mipmaps,it=M.isVideoTexture!==!0,It=Pe.__version===void 0||ee===!0,U=K.dataReady,me=C(M,re);if(M.isDepthTexture)We=x(M.format===Sr,M.type),It&&(it?t.texStorage2D(i.TEXTURE_2D,1,We,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,We,re.width,re.height,0,Se,Ge,null));else if(M.isDataTexture)if(pt.length>0){it&&It&&t.texStorage2D(i.TEXTURE_2D,me,We,pt[0].width,pt[0].height);for(let W=0,Z=pt.length;W<Z;W++)we=pt[W],it?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,we.width,we.height,Se,Ge,we.data):t.texImage2D(i.TEXTURE_2D,W,We,we.width,we.height,0,Se,Ge,we.data);M.generateMipmaps=!1}else it?(It&&t.texStorage2D(i.TEXTURE_2D,me,We,re.width,re.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Se,Ge,re.data)):t.texImage2D(i.TEXTURE_2D,0,We,re.width,re.height,0,Se,Ge,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,We,pt[0].width,pt[0].height,re.depth);for(let W=0,Z=pt.length;W<Z;W++)if(we=pt[W],M.format!==Qn)if(Se!==null)if(it){if(U)if(M.layerUpdates.size>0){const Me=df(we.width,we.height,M.format,M.type);for(const _e of M.layerUpdates){const Qe=we.data.subarray(_e*Me/we.data.BYTES_PER_ELEMENT,(_e+1)*Me/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,_e,we.width,we.height,1,Se,Qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,we.width,we.height,re.depth,Se,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,We,we.width,we.height,re.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,we.width,we.height,re.depth,Se,Ge,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,We,we.width,we.height,re.depth,0,Se,Ge,we.data)}else{it&&It&&t.texStorage2D(i.TEXTURE_2D,me,We,pt[0].width,pt[0].height);for(let W=0,Z=pt.length;W<Z;W++)we=pt[W],M.format!==Qn?Se!==null?it?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(i.TEXTURE_2D,W,We,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,we.width,we.height,Se,Ge,we.data):t.texImage2D(i.TEXTURE_2D,W,We,we.width,we.height,0,Se,Ge,we.data)}else if(M.isDataArrayTexture)if(it){if(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,We,re.width,re.height,re.depth),U)if(M.layerUpdates.size>0){const W=df(re.width,re.height,M.format,M.type);for(const Z of M.layerUpdates){const Me=re.data.subarray(Z*W/re.data.BYTES_PER_ELEMENT,(Z+1)*W/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,Se,Ge,Me)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Ge,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,re.width,re.height,re.depth,0,Se,Ge,re.data);else if(M.isData3DTexture)it?(It&&t.texStorage3D(i.TEXTURE_3D,me,We,re.width,re.height,re.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Ge,re.data)):t.texImage3D(i.TEXTURE_3D,0,We,re.width,re.height,re.depth,0,Se,Ge,re.data);else if(M.isFramebufferTexture){if(It)if(it)t.texStorage2D(i.TEXTURE_2D,me,We,re.width,re.height);else{let W=re.width,Z=re.height;for(let Me=0;Me<me;Me++)t.texImage2D(i.TEXTURE_2D,Me,We,W,Z,0,Se,Ge,null),W>>=1,Z>>=1}}else if(pt.length>0){if(it&&It){const W=Ee(pt[0]);t.texStorage2D(i.TEXTURE_2D,me,We,W.width,W.height)}for(let W=0,Z=pt.length;W<Z;W++)we=pt[W],it?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Se,Ge,we):t.texImage2D(i.TEXTURE_2D,W,We,Se,Ge,we);M.generateMipmaps=!1}else if(it){if(It){const W=Ee(re);t.texStorage2D(i.TEXTURE_2D,me,We,W.width,W.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ge,re)}else t.texImage2D(i.TEXTURE_2D,0,We,Se,Ge,re);m(M)&&p(Y),Pe.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ne(T,M,F){if(M.image.length!==6)return;const Y=mt(T,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const K=n.get(ee);if(ee.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);const Pe=ht.getPrimaries(ht.workingColorSpace),ge=M.colorSpace===cs?null:ht.getPrimaries(M.colorSpace),be=M.colorSpace===cs||Pe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const gt=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let Z=0;Z<6;Z++)!gt&&!re?Se[Z]=v(M.image[Z],!0,s.maxCubemapSize):Se[Z]=re?M.image[Z].image:M.image[Z],Se[Z]=yt(M,Se[Z]);const Ge=Se[0],We=r.convert(M.format,M.colorSpace),we=r.convert(M.type),pt=y(M.internalFormat,We,we,M.colorSpace),it=M.isVideoTexture!==!0,It=K.__version===void 0||Y===!0,U=ee.dataReady;let me=C(M,Ge);Je(i.TEXTURE_CUBE_MAP,M);let W;if(gt){it&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,pt,Ge.width,Ge.height);for(let Z=0;Z<6;Z++){W=Se[Z].mipmaps;for(let Me=0;Me<W.length;Me++){const _e=W[Me];M.format!==Qn?We!==null?it?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,_e.width,_e.height,We,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,pt,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,_e.width,_e.height,We,we,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,pt,_e.width,_e.height,0,We,we,_e.data)}}}else{if(W=M.mipmaps,it&&It){W.length>0&&me++;const Z=Ee(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,pt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){it?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Se[Z].width,Se[Z].height,We,we,Se[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,pt,Se[Z].width,Se[Z].height,0,We,we,Se[Z].data);for(let Me=0;Me<W.length;Me++){const Qe=W[Me].image[Z].image;it?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,Qe.width,Qe.height,We,we,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,pt,Qe.width,Qe.height,0,We,we,Qe.data)}}else{it?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,We,we,Se[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,pt,We,we,Se[Z]);for(let Me=0;Me<W.length;Me++){const _e=W[Me];it?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,We,we,_e.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,pt,We,we,_e.image[Z])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=ee.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ce(T,M,F,Y,ee,K){const Pe=r.convert(F.format,F.colorSpace),ge=r.convert(F.type),be=y(F.internalFormat,Pe,ge,F.colorSpace),gt=n.get(M),re=n.get(F);if(re.__renderTarget=M,!gt.__hasExternalTextures){const Se=Math.max(1,M.width>>K),Ge=Math.max(1,M.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,be,Se,Ge,M.depth,0,Pe,ge,null):t.texImage2D(ee,K,be,Se,Ge,0,Pe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,re.__webglTexture,0,Ve(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,re.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){const Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,K=x(M.stencilBuffer,ee),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ve(M);Ke(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,K,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,T)}else{const Y=M.textures;for(let ee=0;ee<Y.length;ee++){const K=Y[ee],Pe=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),be=y(K.internalFormat,Pe,ge,K.colorSpace),gt=Ve(M);F&&Ke(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,be,M.width,M.height):Ke(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const ee=Y.__webglTexture,K=Ve(M);if(M.depthTexture.format===dr)Ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Sr)Ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Xe(T){const M=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ze(M.__webglFramebuffer,T)}else if(F){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),he(M.__webglDepthbuffer[Y],T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(T,M,F){const Y=n.get(T);M!==void 0&&Ce(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xe(T)}function ie(T){const M=T.texture,F=n.get(T),Y=n.get(M);T.addEventListener("dispose",R);const ee=T.textures,K=T.isWebGLCubeRenderTarget===!0,Pe=ee.length>1;if(Pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,a.memory.textures++),K){F.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[ge]=[];for(let be=0;be<M.mipmaps.length;be++)F.__webglFramebuffer[ge][be]=i.createFramebuffer()}else F.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)F.__webglFramebuffer[ge]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ge=0,be=ee.length;ge<be;ge++){const gt=n.get(ee[ge]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ke(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ge=0;ge<ee.length;ge++){const be=ee[ge];F.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ge]);const gt=r.convert(be.format,be.colorSpace),re=r.convert(be.type),Se=y(be.internalFormat,gt,re,be.colorSpace,T.isXRRenderTarget===!0),Ge=Ve(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,F.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),he(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Je(i.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)Ce(F.__webglFramebuffer[ge][be],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,be);else Ce(F.__webglFramebuffer[ge],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,be=ee.length;ge<be;ge++){const gt=ee[ge],re=n.get(gt);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),Je(i.TEXTURE_2D,gt),Ce(F.__webglFramebuffer,T,gt,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(gt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),Je(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)Ce(F.__webglFramebuffer[be],T,M,i.COLOR_ATTACHMENT0,ge,be);else Ce(F.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ge,0);m(M)&&p(ge),t.unbindTexture()}T.depthBuffer&&Xe(T)}function ce(T){const M=T.textures;for(let F=0,Y=M.length;F<Y;F++){const ee=M[F];if(m(ee)){const K=_(T),Pe=n.get(ee).__webglTexture;t.bindTexture(K,Pe),p(K),t.unbindTexture()}}}const Fe=[],I=[];function Pt(T){if(T.samples>0){if(Ke(T)===!1){const M=T.textures,F=T.width,Y=T.height;let ee=i.COLOR_BUFFER_BIT;const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(T),ge=M.length>1;if(ge)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let be=0;be<M.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);const gt=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,ee,i.NEAREST),l===!0&&(Fe.length=0,I.length=0,Fe.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Fe.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);const gt=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,gt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ve(T){return Math.min(s.maxSamples,T.samples)}function Ke(T){const M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(T){const M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function yt(T,M){const F=T.colorSpace,Y=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Ln&&F!==cs&&(ht.getTransfer(F)===Rt?(Y!==Qn||ee!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=rt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ke}function e1(i,e){function t(n,s=cs){let r;const a=ht.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return i.BYTE;if(n===Cd)return i.SHORT;if(n===ya)return i.UNSIGNED_SHORT;if(n===mh)return i.INT;if(n===Ls)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Ld)return i.RGB;if(n===Qn)return i.RGBA;if(n===Dd)return i.LUMINANCE;if(n===Ud)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===Nd)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===wo||n===To||n===Eo||n===Ao)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===_c||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===bc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===kc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Oc||n===Bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kd||n===zc||n===Hc||n===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class t1 extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class dn extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class Ul{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`;class r1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends ks{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new r1,m=t.getContextAttributes();let p=null,_=null;const y=[],x=[],C=new se;let A=null;const R=new Mn;R.viewport=new Mt;const P=new Mn;P.viewport=new Mt;const w=[R,P],b=new t1;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=y[q];return ne===void 0&&(ne=new Ul,y[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=y[q];return ne===void 0&&(ne=new Ul,y[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=y[q];return ne===void 0&&(ne=new Ul,y[q]=ne),ne.getHandSpace()};function O(q){const ne=x.indexOf(q.inputSource);if(ne===-1)return;const Ce=y[ne];Ce!==void 0&&(Ce.update(q.inputSource,q.frame,c||a),Ce.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let q=0;q<y.length;q++){const ne=x[q];ne!==null&&(x[q]=null,y[q].disconnect(ne))}D=null,H=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,mt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ei(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,Ce=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Sr:dr,Ce=m.stencil?br:Ls);const ze={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ei(f.textureWidth,f.textureHeight,{format:Qn,type:ji,depthTexture:new jd(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(q){for(let ne=0;ne<q.removed.length;ne++){const Ce=q.removed[ne],he=x.indexOf(Ce);he>=0&&(x[he]=null,y[he].disconnect(Ce))}for(let ne=0;ne<q.added.length;ne++){const Ce=q.added[ne];let he=x.indexOf(Ce);if(he===-1){for(let Xe=0;Xe<y.length;Xe++)if(Xe>=x.length){x.push(Ce),he=Xe;break}else if(x[Xe]===null){x[Xe]=Ce,he=Xe;break}if(he===-1)break}const ze=y[he];ze&&ze.connect(Ce)}}const $=new E,te=new E;function V(q,ne,Ce){$.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(Ce.matrixWorld);const he=$.distanceTo(te),ze=ne.projectionMatrix.elements,Xe=Ce.projectionMatrix.elements,rt=ze[14]/(ze[10]-1),ie=ze[14]/(ze[10]+1),ce=(ze[9]+1)/ze[5],Fe=(ze[9]-1)/ze[5],I=(ze[8]-1)/ze[0],Pt=(Xe[8]+1)/Xe[0],Ve=rt*I,Ke=rt*Pt,Oe=he/(-I+Pt),yt=Oe*-I;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(yt),q.translateZ(Oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ze[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ee=rt+Oe,T=ie+Oe,M=Ve-yt,F=Ke+(he-yt),Y=ce*ie/T*Ee,ee=Fe*ie/T*Ee;q.projectionMatrix.makePerspective(M,F,Y,ee,Ee,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ne=q.near,Ce=q.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),b.near=P.near=R.near=ne,b.far=P.far=R.far=Ce,(D!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,H=b.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,b.layers.mask=R.layers.mask|P.layers.mask;const he=q.parent,ze=b.cameras;oe(b,he);for(let Xe=0;Xe<ze.length;Xe++)oe(ze[Xe],he);ze.length===2?V(b,R,P):b.projectionMatrix.copy(R.projectionMatrix),ye(q,b,he)};function ye(q,ne,Ce){Ce===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(Ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Re=null;function Je(q,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let he=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let Xe=0;Xe<Ce.length;Xe++){const rt=Ce[Xe];let ie=null;if(d!==null)ie=d.getViewport(rt);else{const Fe=u.getViewSubImage(f,rt);ie=Fe.viewport,Xe===0&&(e.setRenderTargetTextures(_,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(_))}let ce=w[Xe];ce===void 0&&(ce=new Mn,ce.layers.enable(Xe),ce.viewport=new Mt,w[Xe]=ce),ce.matrix.fromArray(rt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(rt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ie.x,ie.y,ie.width,ie.height),Xe===0&&(b.matrix.copy(ce.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(ce)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")){const Xe=u.getDepthInformation(Ce[0]);Xe&&Xe.isValid&&Xe.texture&&v.init(e,Xe,s.renderState)}}for(let Ce=0;Ce<y.length;Ce++){const he=x[Ce],ze=y[Ce];he!==null&&ze!==void 0&&ze.update(he,ne,c||a)}Re&&Re(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const mt=new Yd;mt.setAnimationLoop(Je),this.setAnimationLoop=function(q){Re=q},this.dispose=function(){}}}const bs=new ti,o1=new He;function l1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(bs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(_,C);const A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const y=u();_.__bindingPointIndex=y;const x=i.createBuffer(),C=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,b=P.length;w<b;w++){const D=P[w];if(d(D,A,w,C)===!0){const H=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let j=0;j<O.length;j++){const $=O[j],te=v($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,H+X,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,C){const A=_.value,R=y+"_"+x;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const P=C[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){const y=_.uniforms;let x=0;const C=16;for(let R=0,P=y.length;R<P;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,D=w.length;b<D;b++){const H=w[b],O=Array.isArray(H.value)?H.value:[H.value];for(let X=0,j=O.length;X<j;X++){const $=O[X],te=v($),V=x%C,oe=V%te.boundary,ye=V+oe;x+=oe,ye!==0&&C-ye<te.storage&&(x+=C-ye),H.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=te.storage}}}const A=x%C;return A>0&&(x+=C-A),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class tp{constructor(e={}){const{canvas:t=Q0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=fs,this.toneMappingExposure=1;const x=this;let C=!1,A=0,R=0,P=null,w=-1,b=null;const D=new Mt,H=new Mt;let O=null;const X=new le(0);let j=0,$=t.width,te=t.height,V=1,oe=null,ye=null;const Re=new Mt(0,0,$,te),Je=new Mt(0,0,$,te);let mt=!1;const q=new Eh;let ne=!1,Ce=!1;const he=new He,ze=new He,Xe=new E,rt=new Mt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Fe(){return P===null?V:1}let I=n;function Pt(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ph}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){const N="webgl2";if(I=Pt(N,S),I===null)throw Pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ve,Ke,Oe,yt,Ee,T,M,F,Y,ee,K,Pe,ge,be,gt,re,Se,Ge,We,we,pt,it,It,U;function me(){Ve=new m_(I),Ve.init(),it=new e1(I,Ve),Ke=new c_(I,Ve,e,it),Oe=new Zx(I,Ve),Ke.reverseDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),yt=new __(I),Ee=new kx,T=new Qx(I,Ve,Oe,Ee,Ke,it,yt),M=new u_(x),F=new p_(x),Y=new Tm(I),It=new o_(I,Y),ee=new g_(I,Y,yt,It),K=new y_(I,ee,Y,yt),We=new x_(I,Ke,T),re=new h_(Ee),Pe=new Nx(x,M,F,Ve,Ke,It,re),ge=new l1(x,Ee),be=new Ox,gt=new Wx(Ve),Ge=new a_(x,M,F,Oe,K,d,l),Se=new Yx(x,K,Ke),U=new c1(I,yt,Ke,Oe),we=new l_(I,Ve,yt),pt=new v_(I,Ve,yt),yt.programs=Pe.programs,x.capabilities=Ke,x.extensions=Ve,x.properties=Ee,x.renderLists=be,x.shadowMap=Se,x.state=Oe,x.info=yt}me();const W=new a1(x,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize($,te,!1))},this.getSize=function(S){return S.set($,te)},this.setSize=function(S,N,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,te=N,t.width=Math.floor(S*V),t.height=Math.floor(N*V),B===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set($*V,te*V).floor()},this.setDrawingBufferSize=function(S,N,B){$=S,te=N,V=B,t.width=Math.floor(S*B),t.height=Math.floor(N*B),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Re)},this.setViewport=function(S,N,B,z){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,N,B,z),Oe.viewport(D.copy(Re).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Je)},this.setScissor=function(S,N,B,z){S.isVector4?Je.set(S.x,S.y,S.z,S.w):Je.set(S,N,B,z),Oe.scissor(H.copy(Je).multiplyScalar(V).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(S){Oe.setScissorTest(mt=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(S=!0,N=!0,B=!0){let z=0;if(S){let k=!1;if(P!==null){const ae=P.texture.format;k=ae===Mh||ae===yh||ae===xh}if(k){const ae=P.texture.type,xe=ae===ji||ae===Ls||ae===ya||ae===br||ae===gh||ae===vh,Ie=Ge.getClearColor(),Le=Ge.getClearAlpha(),qe=Ie.r,et=Ie.g,De=Ie.b;xe?(g[0]=qe,g[1]=et,g[2]=De,g[3]=Le,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=qe,v[1]=et,v[2]=De,v[3]=Le,I.clearBufferiv(I.COLOR,0,v))}else z|=I.COLOR_BUFFER_BIT}N&&(z|=I.DEPTH_BUFFER_BIT),B&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),gt.dispose(),Ee.dispose(),M.dispose(),F.dispose(),K.dispose(),It.dispose(),U.dispose(),Pe.dispose(),W.dispose(),W.removeEventListener("sessionstart",lu),W.removeEventListener("sessionend",cu),gs.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=yt.autoReset,N=Se.enabled,B=Se.autoUpdate,z=Se.needsUpdate,k=Se.type;me(),yt.autoReset=S,Se.enabled=N,Se.autoUpdate=B,Se.needsUpdate=z,Se.type=k}function _e(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qe(S){const N=S.target;N.removeEventListener("dispose",Qe),$t(N)}function $t(S){gn(S),Ee.remove(S)}function gn(S){const N=Ee.get(S).programs;N!==void 0&&(N.forEach(function(B){Pe.releaseProgram(B)}),S.isShaderMaterial&&Pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,B,z,k,ae){N===null&&(N=ie);const xe=k.isMesh&&k.matrixWorld.determinant()<0,Ie=jp(S,N,B,z,k);Oe.setMaterial(z,xe);let Le=B.index,qe=1;if(z.wireframe===!0){if(Le=ee.getWireframeAttribute(B),Le===void 0)return;qe=2}const et=B.drawRange,De=B.attributes.position;let vt=et.start*qe,Lt=(et.start+et.count)*qe;ae!==null&&(vt=Math.max(vt,ae.start*qe),Lt=Math.min(Lt,(ae.start+ae.count)*qe)),Le!==null?(vt=Math.max(vt,0),Lt=Math.min(Lt,Le.count)):De!=null&&(vt=Math.max(vt,0),Lt=Math.min(Lt,De.count));const Dt=Lt-vt;if(Dt<0||Dt===1/0)return;It.setup(k,z,Ie,B,Le);let Dn,bt=we;if(Le!==null&&(Dn=Y.get(Le),bt=pt,bt.setIndex(Dn)),k.isMesh)z.wireframe===!0?(Oe.setLineWidth(z.wireframeLinewidth*Fe()),bt.setMode(I.LINES)):bt.setMode(I.TRIANGLES);else if(k.isLine){let ke=z.linewidth;ke===void 0&&(ke=1),Oe.setLineWidth(ke*Fe()),k.isLineSegments?bt.setMode(I.LINES):k.isLineLoop?bt.setMode(I.LINE_LOOP):bt.setMode(I.LINE_STRIP)}else k.isPoints?bt.setMode(I.POINTS):k.isSprite&&bt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)bt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))bt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ke=k._multiDrawStarts,Ii=k._multiDrawCounts,St=k._multiDrawCount,ii=Le?Y.get(Le).bytesPerElement:1,Os=Ee.get(z).currentProgram.getUniforms();for(let Un=0;Un<St;Un++)Os.setValue(I,"_gl_DrawID",Un),bt.render(ke[Un]/ii,Ii[Un])}else if(k.isInstancedMesh)bt.renderInstances(vt,Dt,k.count);else if(B.isInstancedBufferGeometry){const ke=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ii=Math.min(B.instanceCount,ke);bt.renderInstances(vt,Dt,Ii)}else bt.render(vt,Dt)};function At(S,N,B){S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=Cn,S.needsUpdate=!0,Fa(S,N,B),S.side=Yi,S.needsUpdate=!0,Fa(S,N,B),S.side=fn):Fa(S,N,B)}this.compile=function(S,N,B=null){B===null&&(B=S),p=gt.get(B),p.init(N),y.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==B&&S.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const z=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ae=k.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){const Ie=ae[xe];At(Ie,B,k),z.add(Ie)}else At(ae,B,k),z.add(ae)}),y.pop(),p=null,z},this.compileAsync=function(S,N,B=null){const z=this.compile(S,N,B);return new Promise(k=>{function ae(){if(z.forEach(function(xe){Ee.get(xe).currentProgram.isReady()&&z.delete(xe)}),z.size===0){k(S);return}setTimeout(ae,10)}Ve.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ni=null;function Pi(S){ni&&ni(S)}function lu(){gs.stop()}function cu(){gs.start()}const gs=new Yd;gs.setAnimationLoop(Pi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(S){ni=S,W.setAnimationLoop(S),S===null?gs.stop():gs.start()},W.addEventListener("sessionstart",lu),W.addEventListener("sessionend",cu),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,P),p=gt.get(S,y.length),p.init(N),y.push(p),ze.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(ze),Ce=this.localClippingEnabled,ne=re.init(this.clippingPlanes,Ce),m=be.get(S,_.length),m.init(),_.push(m),W.enabled===!0&&W.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&al(ae,N,-1/0,x.sortObjects)}al(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,ye),ce=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ce&&Ge.addToRenderList(m,S),this.info.render.frame++,ne===!0&&re.beginShadows();const B=p.state.shadowsArray;Se.render(B,S,N),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ae=N.cameras;if(k.length>0)for(let xe=0,Ie=ae.length;xe<Ie;xe++){const Le=ae[xe];uu(z,k,S,Le)}ce&&Ge.render(S);for(let xe=0,Ie=ae.length;xe<Ie;xe++){const Le=ae[xe];hu(m,S,Le,Le.viewport)}}else k.length>0&&uu(z,k,S,N),ce&&Ge.render(S),hu(m,S,N);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,N),It.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ne===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function al(S,N,B,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){z&&rt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ze);const xe=K.update(S),Ie=S.material;Ie.visible&&m.push(S,xe,Ie,B,rt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){const xe=K.update(S),Ie=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),rt.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),rt.copy(xe.boundingSphere.center)),rt.applyMatrix4(S.matrixWorld).applyMatrix4(ze)),Array.isArray(Ie)){const Le=xe.groups;for(let qe=0,et=Le.length;qe<et;qe++){const De=Le[qe],vt=Ie[De.materialIndex];vt&&vt.visible&&m.push(S,xe,vt,B,rt.z,De)}}else Ie.visible&&m.push(S,xe,Ie,B,rt.z,null)}}const ae=S.children;for(let xe=0,Ie=ae.length;xe<Ie;xe++)al(ae[xe],N,B,z)}function hu(S,N,B,z){const k=S.opaque,ae=S.transmissive,xe=S.transparent;p.setupLightsView(B),ne===!0&&re.setGlobalState(x.clippingPlanes,B),z&&Oe.viewport(D.copy(z)),k.length>0&&ka(k,N,B),ae.length>0&&ka(ae,N,B),xe.length>0&&ka(xe,N,B),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function uu(S,N,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?bi:ji,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ae=p.state.transmissionRenderTarget[z.id],xe=z.viewport||D;ae.setSize(xe.z,xe.w);const Ie=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(X),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),ce&&Ge.render(B);const Le=x.toneMapping;x.toneMapping=fs;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ne===!0&&re.setGlobalState(x.clippingPlanes,z),ka(S,B,z),T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let De=0,vt=N.length;De<vt;De++){const Lt=N[De],Dt=Lt.object,Dn=Lt.geometry,bt=Lt.material,ke=Lt.group;if(bt.side===fn&&Dt.layers.test(z.layers)){const Ii=bt.side;bt.side=Cn,bt.needsUpdate=!0,fu(Dt,B,z,Dn,bt,ke),bt.side=Ii,bt.needsUpdate=!0,et=!0}}et===!0&&(T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae))}x.setRenderTarget(Ie),x.setClearColor(X,j),qe!==void 0&&(z.viewport=qe),x.toneMapping=Le}function ka(S,N,B){const z=N.isScene===!0?N.overrideMaterial:null;for(let k=0,ae=S.length;k<ae;k++){const xe=S[k],Ie=xe.object,Le=xe.geometry,qe=z===null?xe.material:z,et=xe.group;Ie.layers.test(B.layers)&&fu(Ie,N,B,Le,qe,et)}}function fu(S,N,B,z,k,ae){S.onBeforeRender(x,N,B,z,k,ae),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(x,N,B,z,S,ae),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=Cn,k.needsUpdate=!0,x.renderBufferDirect(B,N,z,k,S,ae),k.side=Yi,k.needsUpdate=!0,x.renderBufferDirect(B,N,z,k,S,ae),k.side=fn):x.renderBufferDirect(B,N,z,k,S,ae),S.onAfterRender(x,N,B,z,k,ae)}function Fa(S,N,B){N.isScene!==!0&&(N=ie);const z=Ee.get(S),k=p.state.lights,ae=p.state.shadowsArray,xe=k.state.version,Ie=Pe.getParameters(S,k.state,ae,N,B),Le=Pe.getProgramCacheKey(Ie);let qe=z.programs;z.environment=S.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(S.isMeshStandardMaterial?F:M).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,qe===void 0&&(S.addEventListener("dispose",Qe),qe=new Map,z.programs=qe);let et=qe.get(Le);if(et!==void 0){if(z.currentProgram===et&&z.lightsStateVersion===xe)return pu(S,Ie),et}else Ie.uniforms=Pe.getUniforms(S),S.onBeforeCompile(Ie,x),et=Pe.acquireProgram(Ie,Le),qe.set(Le,et),z.uniforms=Ie.uniforms;const De=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(De.clippingPlanes=re.uniform),pu(S,Ie),z.needsLights=Jp(S),z.lightsStateVersion=xe,z.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),z.currentProgram=et,z.uniformsList=null,et}function du(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Co.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function pu(S,N){const B=Ee.get(S);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function jp(S,N,B,z,k){N.isScene!==!0&&(N=ie),T.resetTextureUnits();const ae=N.fog,xe=z.isMeshStandardMaterial?N.environment:null,Ie=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ln,Le=(z.isMeshStandardMaterial?F:M).get(z.envMap||xe),qe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,et=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!B.morphAttributes.position,vt=!!B.morphAttributes.normal,Lt=!!B.morphAttributes.color;let Dt=fs;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=x.toneMapping);const Dn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,bt=Dn!==void 0?Dn.length:0,ke=Ee.get(z),Ii=p.state.lights;if(ne===!0&&(Ce===!0||S!==b)){const $n=S===b&&z.id===w;re.setState(z,S,$n)}let St=!1;z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ii.state.version||ke.outputColorSpace!==Ie||k.isBatchedMesh&&ke.batching===!1||!k.isBatchedMesh&&ke.batching===!0||k.isBatchedMesh&&ke.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ke.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ke.instancing===!1||!k.isInstancedMesh&&ke.instancing===!0||k.isSkinnedMesh&&ke.skinning===!1||!k.isSkinnedMesh&&ke.skinning===!0||k.isInstancedMesh&&ke.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ke.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ke.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ke.instancingMorph===!1&&k.morphTexture!==null||ke.envMap!==Le||z.fog===!0&&ke.fog!==ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==et||ke.morphTargets!==De||ke.morphNormals!==vt||ke.morphColors!==Lt||ke.toneMapping!==Dt||ke.morphTargetsCount!==bt)&&(St=!0):(St=!0,ke.__version=z.version);let ii=ke.currentProgram;St===!0&&(ii=Fa(z,N,k));let Os=!1,Un=!1,Hr=!1;const Ut=ii.getUniforms(),gi=ke.uniforms;if(Oe.useProgram(ii.program)&&(Os=!0,Un=!0,Hr=!0),z.id!==w&&(w=z.id,Un=!0),Os||b!==S){Oe.buffers.depth.getReversed()?(he.copy(S.projectionMatrix),tm(he),nm(he),Ut.setValue(I,"projectionMatrix",he)):Ut.setValue(I,"projectionMatrix",S.projectionMatrix),Ut.setValue(I,"viewMatrix",S.matrixWorldInverse);const Ji=Ut.map.cameraPosition;Ji!==void 0&&Ji.setValue(I,Xe.setFromMatrixPosition(S.matrixWorld)),Ke.logarithmicDepthBuffer&&Ut.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ut.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Un=!0,Hr=!0)}if(k.isSkinnedMesh){Ut.setOptional(I,k,"bindMatrix"),Ut.setOptional(I,k,"bindMatrixInverse");const $n=k.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Ut.setValue(I,"boneTexture",$n.boneTexture,T))}k.isBatchedMesh&&(Ut.setOptional(I,k,"batchingTexture"),Ut.setValue(I,"batchingTexture",k._matricesTexture,T),Ut.setOptional(I,k,"batchingIdTexture"),Ut.setValue(I,"batchingIdTexture",k._indirectTexture,T),Ut.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Ut.setValue(I,"batchingColorTexture",k._colorsTexture,T));const Gr=B.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&We.update(k,B,ii),(Un||ke.receiveShadow!==k.receiveShadow)&&(ke.receiveShadow=k.receiveShadow,Ut.setValue(I,"receiveShadow",k.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(gi.envMap.value=Le,gi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(gi.envMapIntensity.value=N.environmentIntensity),Un&&(Ut.setValue(I,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Zp(gi,Hr),ae&&z.fog===!0&&ge.refreshFogUniforms(gi,ae),ge.refreshMaterialUniforms(gi,z,V,te,p.state.transmissionRenderTarget[S.id]),Co.upload(I,du(ke),gi,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Co.upload(I,du(ke),gi,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ut.setValue(I,"center",k.center),Ut.setValue(I,"modelViewMatrix",k.modelViewMatrix),Ut.setValue(I,"normalMatrix",k.normalMatrix),Ut.setValue(I,"modelMatrix",k.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const $n=z.uniformsGroups;for(let Ji=0,Qi=$n.length;Ji<Qi;Ji++){const mu=$n[Ji];U.update(mu,ii),U.bind(mu,ii)}}return ii}function Zp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Jp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,B){Ee.get(S.texture).__webglTexture=N,Ee.get(S.depthTexture).__webglTexture=B;const z=Ee.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const B=Ee.get(S);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,B=0){P=S,A=N,R=B;let z=!0,k=null,ae=!1,xe=!1;if(S){const Le=Ee.get(S);if(Le.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(I.FRAMEBUFFER,null),z=!1;else if(Le.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Le.__hasExternalTextures)T.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const De=S.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&Ee.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const qe=S.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(xe=!0);const et=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(et[N])?k=et[N][B]:k=et[N],ae=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?k=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(et)?k=et[B]:k=et,D.copy(S.viewport),H.copy(S.scissor),O=S.scissorTest}else D.copy(Re).multiplyScalar(V).floor(),H.copy(Je).multiplyScalar(V).floor(),O=mt;if(Oe.bindFramebuffer(I.FRAMEBUFFER,k)&&z&&Oe.drawBuffers(S,k),Oe.viewport(D),Oe.scissor(H),Oe.setScissorTest(O),ae){const Le=Ee.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,B)}else if(xe){const Le=Ee.get(S.texture),qe=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.__webglTexture,B||0,qe)}w=-1},this.readRenderTargetPixels=function(S,N,B,z,k,ae,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ie=Ie[xe]),Ie){Oe.bindFramebuffer(I.FRAMEBUFFER,Ie);try{const Le=S.texture,qe=Le.format,et=Le.type;if(!Ke.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&B>=0&&B<=S.height-k&&I.readPixels(N,B,z,k,it.convert(qe),it.convert(et),ae)}finally{const Le=P!==null?Ee.get(P).__webglFramebuffer:null;Oe.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,N,B,z,k,ae,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ie=Ie[xe]),Ie){const Le=S.texture,qe=Le.format,et=Le.type;if(!Ke.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-z&&B>=0&&B<=S.height-k){Oe.bindFramebuffer(I.FRAMEBUFFER,Ie);const De=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.bufferData(I.PIXEL_PACK_BUFFER,ae.byteLength,I.STREAM_READ),I.readPixels(N,B,z,k,it.convert(qe),it.convert(et),0);const vt=P!==null?Ee.get(P).__webglFramebuffer:null;Oe.bindFramebuffer(I.FRAMEBUFFER,vt);const Lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await em(I,Lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ae),I.deleteBuffer(De),I.deleteSync(Lt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,B=0){S.isTexture!==!0&&(ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const z=Math.pow(2,-B),k=Math.floor(S.image.width*z),ae=Math.floor(S.image.height*z),xe=N!==null?N.x:0,Ie=N!==null?N.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,xe,Ie,k,ae),Oe.unbindTexture()},this.copyTextureToTexture=function(S,N,B=null,z=null,k=0){S.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],N=arguments[2],k=arguments[3]||0,B=null);let ae,xe,Ie,Le,qe,et,De,vt,Lt;const Dt=S.isCompressedTexture?S.mipmaps[k]:S.image;B!==null?(ae=B.max.x-B.min.x,xe=B.max.y-B.min.y,Ie=B.isBox3?B.max.z-B.min.z:1,Le=B.min.x,qe=B.min.y,et=B.isBox3?B.min.z:0):(ae=Dt.width,xe=Dt.height,Ie=Dt.depth||1,Le=0,qe=0,et=0),z!==null?(De=z.x,vt=z.y,Lt=z.z):(De=0,vt=0,Lt=0);const Dn=it.convert(N.format),bt=it.convert(N.type);let ke;N.isData3DTexture?(T.setTexture3D(N,0),ke=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),ke=I.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Ii=I.getParameter(I.UNPACK_ROW_LENGTH),St=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ii=I.getParameter(I.UNPACK_SKIP_PIXELS),Os=I.getParameter(I.UNPACK_SKIP_ROWS),Un=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,et);const Hr=S.isDataArrayTexture||S.isData3DTexture,Ut=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const gi=Ee.get(S),Gr=Ee.get(N),$n=Ee.get(gi.__renderTarget),Ji=Ee.get(Gr.__renderTarget);Oe.bindFramebuffer(I.READ_FRAMEBUFFER,$n.__webglFramebuffer),Oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Qi=0;Qi<Ie;Qi++)Hr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,k,et+Qi),S.isDepthTexture?(Ut&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,k,Lt+Qi),I.blitFramebuffer(Le,qe,ae,xe,De,vt,ae,xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ut?I.copyTexSubImage3D(ke,k,De,vt,Lt+Qi,Le,qe,ae,xe):I.copyTexSubImage2D(ke,k,De,vt,Lt+Qi,Le,qe,ae,xe);Oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ut?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(ke,k,De,vt,Lt,ae,xe,Ie,Dn,bt,Dt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,k,De,vt,Lt,ae,xe,Ie,Dn,Dt.data):I.texSubImage3D(ke,k,De,vt,Lt,ae,xe,Ie,Dn,bt,Dt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,De,vt,ae,xe,Dn,bt,Dt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,De,vt,Dt.width,Dt.height,Dn,Dt.data):I.texSubImage2D(I.TEXTURE_2D,k,De,vt,ae,xe,Dn,bt,Dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ii),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,Os),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Un),k===0&&N.generateMipmaps&&I.generateMipmap(ke),Oe.unbindTexture()},this.copyTextureToTexture3D=function(S,N,B=null,z=null,k=0){return S.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,S=arguments[2],N=arguments[3],k=arguments[4]||0),ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,B,z,k)},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Oe.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Oe.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class Rh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(e),this.near=t,this.far=n}clone(){return new Rh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ch extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class np{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new E;class wa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qc extends mi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const qr=new E,er=new E,tr=new E,nr=new se,Kr=new se,ip=new He,so=new E,Yr=new E,ro=new E,pf=new se,Nl=new se,mf=new se;class gf extends Ft{constructor(e=new qc){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new np(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new wa(n,3,0,!1)),Qs.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ao(so.set(-.5,-.5,0),tr,a,er,s,r),ao(Yr.set(.5,-.5,0),tr,a,er,s,r),ao(ro.set(.5,.5,0),tr,a,er,s,r),pf.set(0,0),Nl.set(1,0),mf.set(1,1);let o=e.ray.intersectTriangle(so,Yr,ro,!1,qr);if(o===null&&(ao(Yr.set(-.5,.5,0),tr,a,er,s,r),Nl.set(0,1),o=e.ray.intersectTriangle(so,ro,Yr,!1,qr),o===null))return;const l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:Zn.getInterpolation(qr,so,Yr,ro,pf,Nl,mf,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ao(i,e,t,n,s,r){nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*nr.x-s*nr.y,Kr.y=s*nr.x+r*nr.y):Kr.copy(nr),i.copy(e),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(ip)}const vf=new E,_f=new Mt,xf=new Mt,h1=new E,yf=new He,oo=new E,kl=new Ei,Mf=new He,Fl=new La;class u1 extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),e.ray.intersectsSphere(kl)!==!1&&(Mf.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;_f.fromBufferAttribute(s.attributes.skinIndex,e),xf.fromBufferAttribute(s.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=xf.getComponent(r);if(a!==0){const o=_f.getComponent(r);yf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(h1.copy(vf).applyMatrix4(yf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class sp extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class rp extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pn,h=Pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bf=new He,f1=new He;class Ph{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:f1;bf.multiplyMatrices(o,t[r]),bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ph(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new rp(t,e,e,Qn,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new sp),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Kc extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ir=new He,Sf=new He,lo=[],wf=new Ti,d1=new He,jr=new Te,Zr=new Ei;class Ds extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),wf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(wf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Zr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Sf.multiplyMatrices(n,ir),jr.matrixWorld=Sf,jr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){const l=lo[a];l.instanceId=r,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rp(new Float32Array(s*this.count),s,this.count,_h,ui));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ih extends mi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oo=new E,Bo=new E,Tf=new He,Jr=new La,co=new Ei,Ol=new E,Ef=new E;class Qo extends Ft{constructor(e=new Ot,t=new Ih){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oo.fromBufferAttribute(t,s-1),Bo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Bo);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Tf.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(Tf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),_=h.getX(v+1),y=ho(this,e,Jr,l,p,_);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=ho(this,e,Jr,l,v,m);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=ho(this,e,Jr,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=ho(this,e,Jr,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ho(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Oo.fromBufferAttribute(a,s),Bo.fromBufferAttribute(a,r),t.distanceSqToSegment(Oo,Bo,Ol,Ef)>n)return;Ol.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ol);if(!(l<e.near||l>e.far))return{distance:l,point:Ef.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Af=new E,Rf=new E;class p1 extends Qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Af.fromBufferAttribute(t,s),Rf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class m1 extends Qo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ap extends mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cf=new He,Yc=new La,uo=new Ei,fo=new E;class Lh extends Ft{constructor(e=new Ot,t=new ap){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;Cf.copy(s).invert(),Yc.copy(e.ray).applyMatrix4(Cf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);fo.fromBufferAttribute(u,m),Pf(fo,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)fo.fromBufferAttribute(u,g),Pf(fo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pf(i,e,t,n,s,r,a){const o=Yc.distanceSqToPoint(i);if(o<t){const l=new E;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Da extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,s=[],r=[],a=[],o=new E,l=new He;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dh extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class g1 extends Dh{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Uh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const po=new E,Bl=new Uh,zl=new Uh,Hl=new Uh;class v1 extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new E){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),c=po);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Bl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),zl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Hl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bl.calc(l),zl.calc(l),Hl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function If(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _1(i,e){const t=1-i;return t*t*e}function x1(i,e){return 2*(1-i)*i*e}function y1(i,e){return i*i*e}function ga(i,e,t,n){return _1(i,e)+x1(i,t)+y1(i,n)}function M1(i,e){const t=1-i;return t*t*t*e}function b1(i,e){const t=1-i;return 3*t*t*i*e}function S1(i,e){return 3*(1-i)*i*i*e}function w1(i,e){return i*i*i*e}function va(i,e,t,n,s){return M1(i,e)+b1(i,t)+S1(i,n)+w1(i,s)}class op extends Ai{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class T1 extends Ai{constructor(e=new E,t=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y),va(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lp extends Ai{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class E1 extends Ai{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cp extends Ai{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A1 extends Ai{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y),ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hp extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(If(o,l.x,c.x,h.x,u.x),If(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new se().fromArray(s))}return this}}var Lf=Object.freeze({__proto__:null,ArcCurve:g1,CatmullRomCurve3:v1,CubicBezierCurve:op,CubicBezierCurve3:T1,EllipseCurve:Dh,LineCurve:lp,LineCurve3:E1,QuadraticBezierCurve:cp,QuadraticBezierCurve3:A1,SplineCurve:hp});class R1 extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Lf[s.type]().fromJSON(s))}return this}}class C1 extends R1{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new lp(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new cp(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new op(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Dh(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Nh extends Ot{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new E,f=new se,d=new E,g=new E,v=new E;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=t;_++){const y=n+_*h*s,x=Math.sin(y),C=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*x,u.y=e[A].y,u.z=e[A].x*C,a.push(u.x,u.y,u.z),f.x=_/t,f.y=A/(e.length-1),o.push(f.x,f.y);const R=l[3*A+0]*x,P=l[3*A+1],w=l[3*A+0]*C;c.push(R,P,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,C=x,A=x+e.length,R=x+e.length+1,P=x+1;r.push(C,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nh(e.points,e.segments,e.phiStart,e.phiLength)}}class kh extends Nh{constructor(e=1,t=1,n=4,s=8){const r=new C1;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new kh(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ta extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new E,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ze extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function _(){const x=new E,C=new E;let A=0;const R=(t-e)/n;for(let P=0;P<=r;P++){const w=[],b=P/r,D=b*(t-e)+e;for(let H=0;H<=s;H++){const O=H/s,X=O*l+o,j=Math.sin(X),$=Math.cos(X);C.x=D*j,C.y=-b*n+m,C.z=D*$,u.push(C.x,C.y,C.z),x.set(j,R,$).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-b),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const b=v[w][P],D=v[w+1][P],H=v[w+1][P+1],O=v[w][P+1];(e>0||w!==0)&&(h.push(b,D,O),A+=3),(t>0||w!==r-1)&&(h.push(D,H,O),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const C=g,A=new se,R=new E;let P=0;const w=x===!0?e:t,b=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let H=0;H<=s;H++){const X=H/s*l+o,j=Math.cos(X),$=Math.sin(X);R.x=w*$,R.y=m*b,R.z=w*j,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=j*.5+.5,A.y=$*.5*b+.5,d.push(A.x,A.y),g++}for(let H=0;H<s;H++){const O=C+H,X=D+H;x===!0?h.push(X,X+1,O):h.push(X+1,X,O),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class li extends Ze{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new li(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ua extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new E,x=new E,C=new E;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],x),d(t[A+2],C),l(y,x,C,_)}function l(_,y,x,C){const A=C+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const w=_.clone().lerp(x,P/A),b=y.clone().lerp(x,P/A),D=A-P;for(let H=0;H<=D;H++)H===0&&P===A?R[P][H]=w:R[P][H]=w.clone().lerp(b,H/D)}for(let P=0;P<A;P++)for(let w=0;w<2*(A-P)-1;w++){const b=Math.floor(w/2);w%2===0?(f(R[P][b+1]),f(R[P+1][b]),f(R[P][b])):(f(R[P][b+1]),f(R[P+1][b+1]),f(R[P+1][b]))}}function c(_){const y=new E;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new E;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;a.push(x,1-C)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],C=a[_+4],A=Math.max(y,x,C),R=Math.min(y,x,C);A>.9&&R<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new E,y=new E,x=new E,C=new E,A=new se,R=new se,P=new se;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),C.copy(_).add(y).add(x).divideScalar(3);const D=m(C);v(A,b+0,_,D),v(R,b+2,y,D),v(P,b+4,x,D)}}function v(_,y,x,C){C<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.vertices,e.indices,e.radius,e.details)}}class el extends Ua{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new el(e.radius,e.detail)}}class kr extends Ua{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kr(e.radius,e.detail)}}class Fh extends Ua{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fh(e.radius,e.detail)}}class Ea extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new E,g=new se;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,y=_,x=_+n+1,C=_+n+2,A=_+1;o.push(y,x,A),o.push(x,C,A)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class en extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new E,f=new E,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){const A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=h[p][_+1],x=h[p][_],C=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&d.push(y,x,A),(p!==n-1||l<Math.PI)&&d.push(x,C,A)}this.setIndex(d),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new E,u=new E,f=new E;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class P1 extends kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Et extends mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ri extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function I1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function L1(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Df(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function up(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Na{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class D1 extends Na{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ar,endingEnd:ar}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case or:r=e,o=2*t-n;break;case ko:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case or:a=e,l=2*n-t;break;case ko:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+_*a[c+C]+y*a[l+C]+x*a[u+C];return r}}class fp extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class U1 extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ci{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new U1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new D1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&I1(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=ba;class Fr extends Ci{constructor(e,t,n){super(e,t,n)}}Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Ma;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class dp extends Ci{}dp.prototype.ValueTypeName="color";class Ar extends Ci{}Ar.prototype.ValueTypeName="number";class N1 extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Rr extends Ci{InterpolantFactoryMethodLinear(e){return new N1(this.times,this.values,this.getValueSize(),e)}}Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends Ci{constructor(e,t,n){super(e,t,n)}}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ma;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Cr extends Ci{}Cr.prototype.ValueTypeName="vector";class jc{constructor(e="",t=-1,n=[],s=Sh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(F1(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=L1(l);l=Df(l,1,h),c=Df(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ar(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const m=[],p=[];up(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){const y=f[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new Ar(".morphTargetInfluence["+v+"]",m,p))}l=d.length*a}else{const d=".bones["+t[u].name+"]";n(Cr,d+".position",f,"pos",s),n(Rr,d+".quaternion",f,"rot",s),n(Cr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function k1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ar;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return dp;case"quaternion":return Rr;case"bool":case"boolean":return Fr;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function F1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=k1(i.type);if(i.times===void 0){const t=[],n=[];up(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class O1{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const B1=new O1;class Br{constructor(e){this.manager=e!==void 0?e:B1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class z1 extends Error{constructor(e,t){super(e),this.response=t}}class pp extends Br{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=us.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Fi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,R=h.length;A<R;A++){const P=h[A];P.onProgress&&P.onProgress(C)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new z1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{us.add(e,c);const h=Fi[e];delete Fi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class H1 extends Br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=us.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Sa("img");function l(){h(),us.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class mp extends Br{constructor(e){super(e)}load(e,t,n,s){const r=new sn,a=new H1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class tl extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gp extends tl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Gl=new He,Uf=new E,Nf=new E;class Oh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eh,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class G1 extends Oh{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class vp extends tl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new G1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kf=new He,Qr=new E,Vl=new E;class V1 extends Oh{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),Vl.copy(n.position),Vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vl),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf)}}class Bh extends tl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new V1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class W1 extends Oh{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zo extends tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new W1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _a{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $1 extends Br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=us.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),us.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(e,l),r.manager.itemStart(e)}}class _p{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ff(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ff();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ff(){return performance.now()}class X1{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){In.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;In.multiplyQuaternionsFlat(e,a,e,t,e,n),In.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const zh="\\[\\]\\.:\\/",q1=new RegExp("["+zh+"]","g"),Hh="[^"+zh+"]",K1="[^"+zh.replace("\\.","")+"]",Y1=/((?:WC+[\/:])*)/.source.replace("WC",Hh),j1=/(WCOD+)?/.source.replace("WCOD",K1),Z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Q1=new RegExp("^"+Y1+j1+Z1+J1+"$"),ey=["material","materials","bones","map"];class ty{constructor(e,t,n){const s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q1,"")}static parseTrackName(e){const t=Q1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=ty;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ny{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ar,endingEnd:ar};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=S0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case T0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Sh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===w0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===bh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=or,s.endingEnd=or):(e?s.endingStart=this.zeroSlopeAtStart?or:ar:s.endingStart=ko,t?s.endingEnd=this.zeroSlopeAtEnd?or:ar:s.endingEnd=ko)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const iy=new Float32Array(1);class sy extends ks{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;g=new X1(Tt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new fp(new Float32Array(2),new Float32Array(2),1,iy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?jc.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Sh),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new ny(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?jc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Of=new He;class ry{constructor(e,t,n=0,s=1/0){this.ray=new La(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Th,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(e,t=!0,n=[]){return Zc(e,this,n,t),n.sort(Bf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,n,t);return n.sort(Bf),n}}function Bf(i,e){return i.distance-e.distance}function Zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);const xp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ay=new Zo(-1,1,1,-1,0,1);class oy extends Ot{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const ly=new oy;class Gh{constructor(e){this._mesh=new Te(ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ay)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Jc extends zr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zf extends zr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class cy extends zr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jc(xp),this.copyPass.material.blending=qi,this.clock=new _p}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zf!==void 0&&(a instanceof zf?n=!0:a instanceof cy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class uy extends zr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const fy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pr extends zr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(r,a,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ei(r,a,{type:bi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ei(r,a,{type:bi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=fy;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=xp;this.copyUniforms=Er.clone(h.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new Wt,this.fsQuad=new Gh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pr.BlurDirectionX=new se(1,0);Pr.BlurDirectionY=new se(0,1);const dy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class py extends zr{constructor(){super();const e=dy;this.uniforms=Er.clone(e.uniforms),this.material=new P1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Gh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Md?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Td&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xt=new URLSearchParams(location.search).get("lang")==="en"?"en":"tr",L=(i,e)=>xt==="tr"?i:e,lt={piyade:{tr:"Piyade",en:"Infantry",beats:"sok",hp:260,dmg:30,cd:1,range:1,speed:2.4,armor:2,cost:3,count:3},nisanci:{tr:"Nişancı",en:"Ranged",beats:"piyade",hp:150,dmg:26,cd:1.3,range:7,speed:2.3,armor:0,cost:3,count:2},sok:{tr:"Akıncı",en:"Shock",beats:"nisanci",hp:720,dmg:62,cd:1.3,range:1.3,speed:3.4,armor:2,cost:4,count:1},parali:{tr:"Paralı",en:"Mercenary",beats:null,hp:1250,dmg:95,cd:1.5,range:1.4,speed:2.6,armor:4,cost:5,count:1}},my=1.5,gy=.75,vy=1.25,Xi=["piyade","nisanci","sok","parali","spell"],_t={kok:{name:["Kök Klanı","Root Clan"],era:["Taş Çağı","Stone Age"],color:13666874,css:"#d08a3a",beats:"vael",trait:["Kalabalık: mangalar +1 asker","Numbers: squads +1 soldier"],vs:["Vael avcısı (+%25)","Hunts the Vael (+25%)"],units:{piyade:{name:["Mağara Savaşçısı","Cave Warrior"],model:"Caveman",right:"axe_1handed",atk:"Melee_1H_Attack_Chop"},nisanci:{name:["Balta Atıcı","Axe Thrower"],model:"OrcRaider",right:"Orc_Axe",atk:"Throw",proj:"axe"},sok:{name:["Ork Zorba","Orc Brute"],model:"OrcBrute",right:"axe_2handed",atk:"Melee_2H_Attack_Chop",idle:"Melee_2H_Idle"},parali:{name:["Kuzey Barbarı","Northern Barbarian"],from:["Demir Çağı","Iron Age"],model:"Barbarian",right:"axe_2handed",atk:"Melee_2H_Attack_Spin",idle:"Melee_2H_Idle"}}},demir:{name:["Demir Hanlık","Iron Khanate"],era:["Ortaçağ","Middle Ages"],color:12729138,css:"#c23b32",beats:"yildiz",trait:["Zırhlı: tüm birlikler +3 zırh","Armored: all units +3 armor"],vs:["Yıldız Kolordusu’nu yakın dövüşte ezer (+%25)","Crushes the Star Corps up close (+25%)"],units:{piyade:{name:["Kalkanlı Şövalye","Shield Knight"],model:"Knight",right:"sword_1handed",left:"shield_round_color",atk:"Melee_1H_Attack_Slice_Diagonal"},nisanci:{name:["Okçu","Archer"],model:"Ranger",left:"bow_withString",atk:"Ranged_Bow_Release",idle:"Ranged_Bow_Idle",proj:"arrow"},sok:{name:["Kara Şövalye","Black Knight"],model:"BlackKnight",right:"sword_1handed",atk:"Melee_1H_Attack_Chop"},parali:{name:["Gölge Ninja","Shadow Ninja"],from:["Feodal Japonya","Feudal Japan"],model:"Ninja",right:"dagger",left:"dagger",atk:"Melee_Dualwield_Attack_Slice",speedK:1.25}}},yildiz:{name:["Yıldız Kolordusu","Star Corps"],era:["Gelecek","Future"],color:3843839,css:"#3aa6ff",beats:"gunes",trait:["Ateş gücü: menzil +%30, hasar +%10","Firepower: +30% range, +10% damage"],vs:["Lazerleri bronz kalkanları deler (+%25)","Lasers pierce bronze shields (+25%)"],units:{piyade:{name:["Uzay Korucusu","Space Ranger"],model:"SpaceRanger",right:"shotgun",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt",rangeOverride:3.4},nisanci:{name:["Keskin Nişancı","Marksman"],model:"Marksman",right:"Marksman_Rifle",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt"},sok:{name:["Savaş Robotu","Combat Mech"],model:"CombatMech",right:"CombatMech_Minigun",atk:"Ranged_2H_Shooting",proj:"bolt",rangeOverride:3.6},parali:{name:["Buhar Devi","Steam Clanker"],from:["Sanayi Çağı","Industrial Age"],model:"Clanker",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}},vael:{name:["Vael Sürüsü","Vael Swarm"],era:["Uzaylı","Alien"],color:10509311,css:"#a05bff",beats:"demir",trait:["Canlı doku: can yeniler, %10 hızlı","Living tissue: regenerates, 10% faster"],vs:["Asidi Demir zırhı eritir (+%25)","Acid melts Iron armor (+25%)"],units:{piyade:{name:["Bitki Savaşçısı","Plant Warrior"],model:"PlantWarrior",right:"staff",atk:"Melee_2H_Attack_Slice",idle:"Melee_2H_Idle"},nisanci:{name:["Kırık Büyücüsü","Rift Caster"],model:"Tiefling",atk:"Ranged_Magic_Shoot",idle:"Idle_A",proj:"orb"},sok:{name:["Canavar","Monstrosity"],model:"Monstrosity",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"},parali:{name:["Buz Devi","Frost Golem"],from:["Buz Çağı","Ice Age"],model:"FrostGolem",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}},gunes:{name:["Güneş Hanedanı","Sun Dynasty"],era:["Antik Çağ","Antiquity"],color:3065014,css:"#2ec4b6",beats:"kok",isNew:!0,trait:["Güneş enerjisi: enerji %15 hızlı dolar","Solar power: energy refills 15% faster"],vs:["Medeniyet, ilkel klanı dize getirir (+%25)","Civilization humbles the primal clan (+25%)"],units:{piyade:{name:["Tunç Lejyoner","Bronze Legionary"],model:"Knight",right:"sword_1handed",left:"shield_round_color",atk:"Melee_1H_Attack_Stab",tint:15909498},nisanci:{name:["Güneş Kâhini","Sun Oracle"],model:"Tiefling",atk:"Ranged_Magic_Shoot",idle:"Idle_A",proj:"sun",tint:16769696},sok:{name:["Altın Muhafız","Golden Guard"],model:"BlackKnight",right:"axe_2handed",atk:"Melee_2H_Attack_Chop",idle:"Melee_2H_Idle",tint:16764778},parali:{name:["Kum Golemi","Sand Golem"],from:["Kayıp Çöl","Lost Desert"],model:"FrostGolem",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle",tint:15251568}}}},Mi=Object.keys(_t),on={barbar:{home:"kok",rar:1,css:"#d08a3a",color:13666874,..._t.kok.units.parali,wpn:["swingHeavy","chop","blunt"],ab:["Savurma: vuruşu yanındaki düşmanlara da %50 işler","Cleave: hits also deal 50% to nearby foes"],cleave:.5,k:{dmg:1}},ninja:{home:"demir",rar:1,css:"#c23b32",color:12729138,..._t.demir.units.parali,wpn:["swing","slash","metal"],ab:["Gölge adım: çok hızlı, seri saldırır; canı az","Shadow step: very fast, rapid strikes, low HP"],k:{hp:.78,cd:.55,dmg:.88,speed:1.15}},buhar:{home:"yildiz",rar:1,css:"#3aa6ff",color:3843839,..._t.yildiz.units.parali,wpn:["swingHeavy","punchMetal","blunt"],ab:["Kuşatma: kalelere 2 kat hasar, çok dayanıklı","Siege: double damage to forts, very tough"],siege:2,k:{hp:1.18,dmg:.82,speed:.92}},buz:{home:"vael",rar:1,css:"#a05bff",color:10509311,..._t.vael.units.parali,wpn:["swingHeavy","ice","ice"],ab:["Dondurma: vurduğu düşmanı ve yanındakileri 2,5 sn yavaşlatır","Frostbite: slows its target and those nearby for 2.5 s"],chill:2.5,k:{hp:1.12,dmg:1}},golem:{home:"gunes",rar:1,css:"#2ec4b6",color:3065014,..._t.gunes.units.parali,wpn:["swingHeavy","thud","blunt"],ab:["Kadim güç: verdiği hasarın %40’ı kadar iyileşir","Ancient power: heals for 40% of the damage it deals"],drain:.4,k:{hp:1.05,dmg:.95}},muhendis:{home:null,rar:2,css:"#f0b23a",color:15774266,name:["Usta Mühendis","Master Engineer"],from:["Sanayi Çağı","Industrial Age"],model:"Engineer",atk:"Throw",proj:"bomb",wpn:["throw","bomb","blunt"],rangeOverride:6.5,ab:["Bomba: 6,5 m menzil, isabet ettiği yerde alan hasarı","Bombs: 6.5 m range, area damage on impact"],splash:2.2,k:{hp:.85,dmg:1,cd:1.05}}},cr=Object.keys(on),Ho=i=>cr.find(e=>on[e].home===i),yp=[null,["Nadir","Rare"],["Destansı","Epic"]],Mp={kok:{tr:"Kalabalık: piyade ve nişancı mangaları +1 asker",en:"Numbers: infantry and ranged squads +1 soldier",size:1},demir:{tr:"Zırhlı: tüm birlikler +3 zırh",en:"Armored: all units +3 armor",armor:3},yildiz:{tr:"Ateş gücü: menzil +%30, hasar +%10",en:"Firepower: +30% range, +10% damage",range:1.3,dmg:1.1},vael:{tr:"Canlı doku: saniyede can yeniler, %10 hızlı",en:"Living tissue: regenerates, 10% faster",regen:.012,speed:1.1},gunes:{tr:"Güneş enerjisi: enerji %15 hızlı dolar",en:"Solar power: energy refills 15% faster",energy:1.15}},Vn={kok:{home:"kok",rar:1,name:["Kaya Yağmuru","Boulder Storm"],radius:3.4,dmg:300,hits:1,delay:.9,color:13666874,kind:"boulder"},demir:{home:"demir",rar:1,name:["Ok Yağmuru","Arrow Storm"],radius:3.8,dmg:110,hits:3,delay:.7,color:16765562,kind:"arrows"},yildiz:{home:"yildiz",rar:1,name:["Yörünge Lazeri","Orbital Lance"],radius:3,dmg:340,hits:1,delay:1.1,color:7327999,kind:"laser"},vael:{home:"vael",rar:1,name:["Asit Sürüsü","Acid Swarm"],radius:3.8,dmg:80,hits:4,delay:.5,color:10354522,kind:"acid",slow:.5},gunes:{home:"gunes",rar:1,name:["Güneş Sütunu","Sun Pillar"],radius:3.5,dmg:170,hits:2,delay:.8,color:16765530,kind:"sun",blind:2.5,desc:["Gökten altın bir ışık sütunu iner: iki kez yakar, düşmanları 2,5 sn kör eder (hasarları %40 düşer).","A golden pillar of light descends: burns twice and blinds enemies for 2.5 s (40% less damage)."]},donma:{home:null,rar:1,name:["Zaman Donması","Time Freeze"],radius:3.8,dmg:260,hits:1,delay:.35,color:10479871,kind:"freeze",freeze:3.2,desc:["Alandaki düşmanları 3,2 sn dondurur: ne yürür ne vurur, aldıkları hasar %30 artar. Kuleyi de susturur.","Freezes enemies for 3.2 s: no moving, no attacking, and they take 30% more damage. Silences towers too."]},sifa:{home:null,rar:1,name:["Şifa Pınarı","Healing Spring"],radius:4.2,dmg:0,heal:200,hits:3,delay:.3,color:8257456,kind:"heal",ally:!0,desc:["Kendi askerlerini üç dalgada iyileştirir.","Heals your own troops in three waves."]},simsek:{home:null,rar:2,name:["Zincir Şimşek","Chain Lightning"],radius:7,dmg:330,hits:1,jumps:6,delay:.25,color:12101887,kind:"chain",desc:["Altı düşmana kadar sekip her birini çarpar.","Jumps between up to six enemies, striking each one."]}},nl=4,Qc=.35,rr=Object.keys(Vn),fi={w:30,fortZ:21,deployZ:4,riftR:4.6},Vh={time:180,overtime:60,eMax:10,eStart:6,eRegen:1/2.4,eRegenOT:2/2.4,fortHP:2600,fortRange:8,fortDmg:46,fortCd:1,fortRadius:3.4,surgeFill:12,surgeTime:10,surgeDmg:1.3},_y=.08,Go=9,Vo=i=>[0,60,120,220,380,600,900,1300,1800][i]??99999,bp=(i,e,t)=>e==="parali"&&t&&on[t]?on[t]:_t[i].units[e];function Ir(i,e,t=1,n=null){var h;const s=lt[e],r=Mp[i],a=bp(i,e,n),o=e==="parali"&&n&&((h=on[n])==null?void 0:h.k)||{},l=1+(t-1)*_y;let c=a.rangeOverride??s.range;return(s.range>3||a.rangeOverride)&&(c*=r.range||1),{hp:Math.round(s.hp*l*(o.hp||1)),dmg:s.dmg*l*(r.dmg||1)*(a.dmgK||1)*(o.dmg||1),cd:s.cd*(a.cdK||1)*(o.cd||1),range:c,speed:s.speed*(r.speed||1)*(a.speedK||1)*(o.speed||1),armor:s.armor+(r.armor||0),regen:(r.regen||0)*s.hp*l*(o.hp||1),cost:s.cost,count:s.count+((e==="piyade"||e==="nisanci")&&r.size||0)}}function eh(i,e,t,n){var r,a;let s=1;return(r=lt[e])!=null&&r.beats&&lt[e].beats===n?s*=my:(a=lt[n])!=null&&a.beats&&lt[n].beats===e&&(s*=gy),_t[i].beats===t&&(s*=vy),s}const ms=[{min:0,tr:"Taş Çağı",en:"Stone Age",c:"#b08a60",ai:1},{min:300,tr:"Tunç Çağı",en:"Bronze Age",c:"#d0884a",ai:2},{min:700,tr:"Demir Çağı",en:"Iron Age",c:"#9fb0c0",ai:3},{min:1200,tr:"Sanayi Çağı",en:"Industrial Age",c:"#e0b040",ai:4},{min:1800,tr:"Yıldız Çağı",en:"Star Age",c:"#5ac8ff",ai:6},{min:2600,tr:"Kırık Efsanesi",en:"Rift Legend",c:"#c08bff",ai:8}],xy=i=>{let e=0;return ms.forEach((t,n)=>{i>=t.min&&(e=n)}),e};function il(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const g=Hf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Nt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Gf(i,e){if(e===E0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vc||e===Fd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Vc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class yy extends Br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ty(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new By(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=_a.extractUrlBase(e);a=_a.resolveURL(c,this.path)}else a=_a.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new pp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sp){try{a[ct.KHR_BINARY_GLTF]=new zy(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Qy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new Sy;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new Hy(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new Gy;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Vy;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function My(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class by{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ln);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bh(h),c.distance=u;break;case"spot":c=new vp(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Sy{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){const s=[];e.color=new le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}}class wy{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ty{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(r)}}class Ey{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ay{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Ry{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ln)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Kt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Cy{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(o[0],o[1],o[2],Ln),Promise.all(r)}}class Iy{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Ly{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(o[0],o[1],o[2],Ln),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Kt)),Promise.all(r)}}class Dy{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Uy{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Ny{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ky{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Fy{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Oy{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class By{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const v=new He,m=new E,p=new In,_=new E(1,1,1),y=new Ds(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,v.compose(m,p,_));for(const x in l)if(x==="_COLOR_0"){const C=l[x];y.instanceColor=new Kc(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Ft.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Sp="glTF",ea=12,Vf={JSON:1313821514,BIN:5130562};class zy{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ea,r=new DataView(e,ea);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Vf.JSON){const c=new Uint8Array(e,ea+a,o);this.content=n.decode(c)}else if(l===Vf.BIN){const c=ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=th[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=th[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=mr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},o,c,Ln,f)})})}}class Gy{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Vy{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class wp extends Na{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,_=1-m,y=p-f+u;for(let x=0;x!==o;x++){const C=a[v+x+o],A=a[v+x+l]*h,R=a[g+x+o],P=a[g+x]*h;r[x]=_*C+y*A+m*R+p*P}return r}}const Wy=new In;class $y extends wp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Wy.fromArray(r).normalize().toArray(r),r}}const Yn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:Pn,9729:Gn,9984:Ad,9985:So,9986:sa,9987:Wi},$f={33071:hs,33648:No,10497:Mr},Wl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xy={CUBICSPLINE:void 0,LINEAR:ba,STEP:Ma},$l={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function Ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Yy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jy(i){let e;const t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=i.indices+":"+Xl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xl(i.targets[n]);return e}function Xl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jy=new He;class Qy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new My,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new mp(this.options.manager):this.textureLoader=new $1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ss(r,o,s),Hi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(_a.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Wl[s.type],o=mr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Wl[s.type],c=mr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(_);y||(v=new c(o,p*d,s.count*d/h),y=new np(v,d/h),t.cache.add(_,y)),m=new wa(y,l,f%d/h,g)}else o===null?v=new c(s.count*l):v=new c(o,f,s.count*l),m=new Nt(v,l,g);if(s.sparse!==void 0){const p=Wl.SCALAR,_=mr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,C=new _(a[1],y,s.sparse.count*p),A=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=C.length;R<P;R++){const w=C[R];if(m.setX(w,A[R*l]),l>=2&&m.setY(w,A[R*l+1]),l>=3&&m.setZ(w,A[R*l+2]),l>=4&&m.setW(w,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wf[f.magFilter]||Gn,h.minFilter=Wf[f.minFilter]||Wi,h.wrapS=$f[f.wrapS]||Mr,h.wrapT=$f[f.wrapT]||Mr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pn&&h.minFilter!==Gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){const m=new sn(v);m.needsUpdate=!0,f(m)}),t.load(_a.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Hi(u,a),u.userData.mimeType=a.mimeType||Zy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ap,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ih,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){const u=s[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ln),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Kt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=fn);const h=r.alphaMode||$l.OPAQUE;if(h===$l.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$l.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Wt){const u=r.emissiveFactor;o.emissive=new le().setRGB(u[0],u[1],u[2],Ln)}return r.emissiveTexture!==void 0&&a!==Wt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ss(s,u,r),u})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=jy(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Xf(new Ot,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?qy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const v=h[d],m=a[d];let p;const _=c[d];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new u1(v,_):new Te(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Yn.TRIANGLE_STRIP?p.geometry=Gf(p.geometry,Fd):m.mode===Yn.TRIANGLE_FAN&&(p.geometry=Gf(p.geometry,Vc));else if(m.mode===Yn.LINES)p=new p1(v,_);else if(m.mode===Yn.LINE_STRIP)p=new Qo(v,_);else if(m.mode===Yn.LINE_LOOP)p=new m1(v,_);else if(m.mode===Yn.POINTS)p=new Lh(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Yy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hi(p,r),m.extensions&&Ss(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ss(s,u[0],r),u[0];const f=new dn;r.extensions&&Ss(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(yn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new He;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ph(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,y=f.length;_<y;_++){const x=f[_],C=d[_],A=g[_],R=v[_],P=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=n._createAnimationTracks(x,C,A,R,P);if(w)for(let b=0;b<w.length;b++)p.push(w[b])}return new jc(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Jy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new sp:c.length>1?h=new dn:c.length===1?h=c[0]:h=new Ft,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hi(h,r),r.extensions&&Ss(n,h,r),r.matrix!==void 0){const u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new dn;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&Ss(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof mi||f instanceof sn)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(as[r.path]){case as.weights:c=Ar;break;case as.rotation:c=Rr;break;case as.position:case as.scale:c=Cr;break;default:switch(n.itemSize){case 1:c=Ar;break;case 2:case 3:default:c=Cr;break}break}const h=s.interpolation!==void 0?Xy[s.interpolation]:ba,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Rr?$y:wp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eM(i,e,t){const n=e.attributes,s=new Ti;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),o.normalized){const h=nh(mr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new E,l=new E;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const v=nh(mr[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ei;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=th[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Hi(i,e),eM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ky(i,e.targets,t):i})}function tM(i){const e=new Map,t=new Map,n=i.clone();return Tp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tp(i.children[n],e.children[n],t)}const qf="./models/",nM=new yy,iM=i=>new Promise((e,t)=>nM.load(i,e,void 0,t)),Bn={models:{},clips:{},props:{},heights:{}},Ep={Engineer:1.05,OrcBrute:1.25,BlackKnight:1.2,CombatMech:1.3,Monstrosity:1.35,FrostGolem:1.4,Clanker:1.3,Barbarian:1.12};async function sM(i){const e=new Set,t=new Set;for(const r of[...Object.values(_t).flatMap(a=>Object.values(a.units)),...Object.values(on)])e.add(r.model),r.right&&t.add(r.right),r.left&&t.add(r.left);const n=[];for(const r of["General","MovementBasic","CombatMelee","CombatRanged"])n.push(["anim",r,`anims/Rig_Medium_${r}.glb`]);for(const r of e)n.push(["model",r,`units/${r}.glb`]);for(const r of t)n.push(["prop",r,`props/${r}${r==="Orc_Axe"?".gltf.glb":".gltf"}`]);let s=0;await Promise.all(n.map(async([r,a,o])=>{const l=await iM(qf+o);if(r==="anim")for(const c of l.animations)Bn.clips[c.name]=c;else if(r==="model"){if(a==="OrcRaider"){const u=await new mp().loadAsync(qf+"units/orc_texture.png");u.flipY=!1,u.colorSpace=Kt,l.scene.traverse(f=>{f.isMesh&&!f.material.map&&(f.material.map=u,f.material.needsUpdate=!0)})}l.scene.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1,u.material&&(u.material.roughness=Math.max(.55,u.material.roughness??.8)))});const c=new Ti().setFromObject(l.scene),h=c.max.y-c.min.y||1;Bn.models[a]=l.scene,Bn.heights[a]=2.2*(Ep[a]||1)/h}else l.scene.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Bn.props[a]=l.scene;i==null||i(++s/n.length)}));for(const r of Object.values(Bn.clips))r.tracks=r.tracks.filter(a=>!(a.name.startsWith("root.")&&a.name.endsWith(".position")))}function Wh(i,e={}){const t=Bn.models[i],n=tM(t),s=Bn.heights[i];n.scale.setScalar(s);let r=null,a=null;n.traverse(c=>{c.name==="handslot.r"&&(r=c),c.name==="handslot.l"&&(a=c)}),e.right&&Bn.props[e.right]&&r&&r.add(Bn.props[e.right].clone()),e.left&&Bn.props[e.left]&&a&&a.add(Bn.props[e.left].clone());const o=[];if(n.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),rM(c.material),o.push(c.material))}),e.tint){const c=new le(e.tint);for(const h of o)h.color.multiply(c).multiplyScalar(1.18),h.metalness=Math.max(h.metalness||0,.25),h.roughness=Math.min(h.roughness,.6)}const l=new sy(n);return{root:n,mixer:l,mats:o}}function rM(i){const e={value:new le(0,0,0)},t={value:0};i.userData.rim=e,i.userData.flash=t,i.onBeforeCompile=n=>{n.uniforms.uRim=e,n.uniforms.uFlash=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim; uniform float uFlash;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimF = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.4);
        totalEmissiveRadiance += uRim * rimF * 1.6 + vec3(1.0, 0.92, 0.85) * uFlash;`)}}function Po(i,e,t=1){var n;for(const s of i)(n=s.userData.rim)==null||n.value.set(e).multiplyScalar(t)}function aM(i,e){for(const t of i)t.userData.flash&&(t.userData.flash.value=e)}const Aa=i=>Bn.clips[i]||Bn.clips.Idle_A;class Ra extends Te{constructor(){const e=Ra.SkyShader,t=new kt({name:e.name,uniforms:Er.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Cn,depthWrite:!1});super(new tt(1,1,1),t),this.isSky=!0}}Ra.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},up:{value:new E(0,1,0)}},vertexShader:`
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

		}`};const Ap=`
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
`,oM=`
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
}`;function lM(i,e,t=1){return i.defines={...i.defines||{},KIND:e},i.customProgramCacheKey=()=>"surf"+e+"_"+t,i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+Ap+oM).replace("#include <color_fragment>",`#include <color_fragment>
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
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},i}const ql=new Map;function Ht(i,e,t={}){const n=i+":"+e+":"+JSON.stringify(t);if(ql.has(n))return ql.get(n);const s=lM(new Et({color:e,roughness:.85,metalness:0,...t}),{stone:0,plank:1,log:2,thatch:3,metal:4,flesh:5,tile:6,block:7,rock:8}[i],t.bump??1);return ql.set(n,s),s}const ci=(i,e=2.5)=>new Et({color:1118481,emissive:i,emissiveIntensity:e,roughness:.6}),cM=`
uniform vec3 uTeamA; uniform vec3 uTeamB; uniform float uTime;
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
  // takım bölgeleri: ince renkli kenar çizgisi
  float edge = arena * (1.0 - smoothstep(0.0, 0.12, abs(abs(p.x) - 15.0)));
  col = mix(col, p.y > 0.0 ? uTeamA : uTeamB, edge*0.35);
  // takım yarılarında çok hafif renk tonu, gökte kayan bulutların gölgesi
  col *= mix(vec3(1.0), mix(vec3(1.0), p.y > 0.0 ? uTeamA : uTeamB, 0.06), arena * smoothstep(2.0, 12.0, abs(p.y)));
  col *= 0.86 + 0.14 * smoothstep(0.35, 0.65, fbm(p*0.035 + vec2(uTime*0.05, uTime*0.02)));
  return col;
}`;function hM(i){const e=new Et({color:16777215,roughness:.95});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+Ap+cM).replace("#include <color_fragment>",`#include <color_fragment>
        float gH, gR; diffuseColor.rgb = ground(vWP.xz, gH, gR);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*0.8 + vec3(0.04,0.05,0.0), smoothstep(1.5, 8.0, vWP.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = gR;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float e = 0.03, h1, h2, r_; ground(vWP.xz + vec2(e,0.0), h1, r_); ground(vWP.xz + vec2(0.0,e), h2, r_);
          vec3 wn = normalize(normalize(vWN) - vec3((h1-gH)/e, 0.0, (h2-gH)/e)*0.05);
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},e}const wi={uTime:{value:0},uWind:{value:.4}};let ih=7;const jn=()=>(ih=ih*16807%2147483647)/2147483647,Ye=(i,e)=>i+jn()*(e-i);function go(i,e){const t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Kl(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(go(t,n)*(1-a)+go(t+1,n)*a)*(1-o)+(go(t,n+1)*(1-a)+go(t+1,n+1)*a)*o}const $h=(i,e)=>Kl(i,e)*.5+Kl(i*2.1,e*2.1)*.3+Kl(i*4.3,e*4.3)*.2;function oa(i,e){const t=Math.max(0,Math.abs(i)-17),n=Math.max(0,Math.abs(e)-28.5),s=Math.hypot(t,n);return s<=0?0:Math.min(1,s/10)**2*(2+$h(i*.06,e*.06)*9)+s*.08}const uM={day:{sun:[.55,.62,.45],sunC:16773340,sunI:3,hemiS:12375807,hemiG:5916208,hemiI:1.05,exp:.82,fog:13097450,turb:3.5,ray:1.2,env:.35,warm:0},golden:{sun:[-.7,.32,.55],sunC:16762506,sunI:3.2,hemiS:16766640,hemiG:4861984,hemiI:.85,exp:.86,fog:15320218,turb:6,ray:2.2,env:.3,warm:1},dusk:{sun:[.6,.2,-.6],sunC:16751210,sunI:2.2,hemiS:9347288,hemiG:2760752,hemiI:.9,exp:.95,fog:9078440,turb:8,ray:3,env:.28,warm:.5}};function fM(i,e,t,n="day",s=3843839,r=16730698){const a=uM[n];ih=7;const o={flames:[],braziers:[],banners:[]},l=new Ra;l.scale.setScalar(3e3),i.add(l);const c=l.material.uniforms;c.turbidity.value=a.turb,c.rayleigh.value=a.ray,c.mieCoefficient.value=.005,c.mieDirectionalG.value=.82;const h=new E(...a.sun).normalize();c.sunPosition.value.copy(h).multiplyScalar(1e3);const u=new $c(e),f=new Ch,d=new Ra;d.scale.setScalar(3e3);for(const ie of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])d.material.uniforms[ie].value=c[ie].value;d.material.uniforms.sunPosition.value.copy(c.sunPosition.value),f.add(d),i.environment=u.fromScene(f,0,1,4e3).texture,i.environmentIntensity=a.env;const g=new zo(a.sunC,a.sunI);g.position.copy(h).multiplyScalar(80),g.castShadow=!0;const v=t.high?4096:2048;g.shadow.mapSize.set(v,v),Object.assign(g.shadow.camera,{left:-30,right:30,top:36,bottom:-36,near:10,far:200}),g.shadow.bias=-25e-5,g.shadow.normalBias=.03,g.shadow.radius=3,i.add(g,g.target);const m=new gp(a.hemiS,a.hemiG,a.hemiI);i.add(m),i.fog=new Rh(a.fog,70,190),e.toneMappingExposure=a.exp,o.sun=g,o.preset=a;const p={uTeamA:{value:new le(s)},uTeamB:{value:new le(r)},uTime:wi.uTime},_=150,y=170,x=t.high?220:150,C=new mn(_,y,x,x).rotateX(-Math.PI/2),A=C.attributes.position;for(let ie=0;ie<A.count;ie++)A.setY(ie,oa(A.getX(ie),A.getZ(ie)));C.computeVertexNormals();const R=new Te(C,hM(p));R.receiveShadow=!0,i.add(R),o.ground=R;const P=Ht("stone",12759700),w=Ht("stone",9405040);Ht("plank",8017462);const b=Ht("metal",5920080),D=new Et({color:16763210,metalness:.85,roughness:.3,emissive:3810304,emissiveIntensity:.5}),H=new Et({color:5212714,roughness:.95}),O=[],X=[],j=[],$=[[],[]],te=[[],[]],V=[],oe=(ie,ce,Fe,I,Pt,Ve)=>{ce.rotateY(Fe),ce.translate(I,Pt,Ve),ie.push(ce)},ye=(ie,ce,Fe,I)=>{const Pt=ce>0?0:1,Ve=I?-Math.sign(ie):0,Ke=I?0:-Math.sign(ce);oe(O,new tt(Fe,.9,.7),I,ie,.45,ce),oe(O,new tt(Fe+.1,.16,.85),I,ie,.98,ce),oe(X,new tt(Fe+.02,.18,.78),I,ie,.09,ce);const Oe=Math.floor(Fe/1.15);for(let Ee=0;Ee<Oe;Ee++){const T=-Fe/2+(Ee+.5)*(Fe/Oe);oe(j,new tt(.62,.42,.62),I,ie+(I?0:T),1.27,ce+(I?T:0))}oe($[Pt],new tt(Fe,.09,.04),I,ie+Ve*.37,.72,ce+Ke*.37);const yt=Math.max(1,Math.round(Fe/4.2));for(let Ee=0;Ee<yt;Ee++){const T=-Fe/2+(Ee+.5)*(Fe/yt),M=ie+(I?0:T)+Ve*.4,F=ce+(I?T:0)+Ke*.4,Y=Math.atan2(Ve,Ke),ee=new Ze(.3,.3,.06,18).rotateX(Math.PI/2);oe(te[Pt],ee,Y,M,.48,F);const K=new _i(.31,.045,6,20);oe(V,K,Y,M,.48,F);const Pe=new li(.08,.16,6).rotateX(Math.PI/2);oe(V,Pe,Y,M+Ve*.06,.48,F+Ke*.06)}};for(const ie of[-1,1])ye(ie*15.9,-13.5,25,Math.PI/2),ye(ie*15.9,13.5,25,Math.PI/2);for(const ie of[-1,1])ye(-10.2,ie*27.2,11.4,0),ye(10.2,ie*27.2,11.4,0);const Re=(ie,ce,Fe=!0)=>{const I=new Te(il(ie),ce);return I.castShadow=Fe,I.receiveShadow=!0,i.add(I),I};Re(O,P),Re(j,P),Re(X,H,!1),Re(V,D,!1);const Je=[s,r];for(const ie of[0,1])Re($[ie],ci(Je[ie],1.6),!1),Re(te[ie],new Et({color:Je[ie],roughness:.45,metalness:.2,emissive:Je[ie],emissiveIntensity:.25}),!1);const mt=(ie,ce,Fe)=>{const I=new dn;I.position.set(ie,0,ce);const Pt=new Te(new tt(1.3,2.6,1.3),w);Pt.position.y=1.3,Pt.castShadow=Pt.receiveShadow=!0,I.add(Pt);const Ve=new Te(new tt(1.6,.3,1.6),P);Ve.position.y=2.75,Ve.castShadow=!0,I.add(Ve);const Ke=new Te(new Ze(.62,.38,.45,12),b);Ke.position.y=3.1,Ke.castShadow=!0,I.add(Ke);const Oe=new Te(new Ze(.52,.52,.06,12),ci(16734746,2.2));Oe.position.y=3.32,I.add(Oe);const yt=new Te(new _i(.62,.05,6,20).rotateX(Math.PI/2),D);yt.position.y=3.33,I.add(yt);const Ee=new Te(new tt(1.34,.14,1.34),Fe==null?D:ci(Fe?r:s,1.8));if(Ee.position.y=2.2,I.add(Ee),o.braziers.push(new E(ie,3.4,ce)),Fe!=null){const T=Lo(Fe?r:s,1,1.9);T.position.set(0,2.45,.7*Math.sign(-ie||1)),T.rotation.y=ie<0?Math.PI/2:-Math.PI/2,T.position.set(Math.sign(-ie)*.66,2.45,0),I.add(T),o.banners.push(T)}return i.add(I),I};for(const[ie,ce]of[[-15.9,-27.2],[15.9,-27.2],[-15.9,27.2],[15.9,27.2]])mt(ie,ce,null);for(const ie of[-1,1])for(const ce of[9,19])mt(-15.9,ie*ce,ie>0?0:1),mt(15.9,ie*ce,ie>0?0:1);mt(-15.9,0,null),mt(15.9,0,null),o.rift=MM(i,P,w);const q=[],ne=[],Ce=[],he=[];let ze=0;for(;q.length+ne.length<(t.high?260:150)&&ze++<8e3;){const ie=Ye(-72,72),ce=Ye(-82,82);if(Math.abs(ie)<19.5&&Math.abs(ce)<31||Math.abs(ie)<9&&Math.abs(ce)<90&&jn()<.7)continue;const Fe=oa(ie,ce);(Fe>4||$h(ie*.05+3,ce*.05)>.55?ne:q).push([ie,Fe,ce,Ye(.85,1.45),jn()*6.28])}for(let ie=0;ie<(t.high?160:90);ie++){const ce=Ye(-60,60),Fe=Ye(-70,70);Math.abs(ce)<17.5&&Math.abs(Fe)<29||Ce.push([ce,oa(ce,Fe),Fe,Ye(.6,1.3),jn()*6.28])}for(let ie=0;ie<(t.high?90:55);ie++){const ce=Ye(-65,65),Fe=Ye(-75,75);Math.abs(ce)<18&&Math.abs(Fe)<29.5||he.push([ce,oa(ce,Fe),Fe,Ye(.5,2.6),jn()*6.28])}for(const[ie,ce]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])he.push([ie,0,ce,.55,jn()*6]);vo(i,dM(),Io(.05),q,!0),vo(i,pM(),Io(.035),ne,!0),vo(i,mM(),Io(.08),Ce,!0),vo(i,gM(),new Et({vertexColors:!0,roughness:.95}),he,!1),vM(i,t);const Xe=new li(1,1,7,3),rt=new Et({color:6123134,roughness:1,flatShading:!0});for(let ie=0;ie<18;ie++){const ce=ie/18*Math.PI*2,Fe=Ye(130,170),I=new Te(Xe,rt);I.position.set(Math.cos(ce)*Fe,0,Math.sin(ce)*Fe);const Pt=Ye(25,55);I.scale.set(Pt*Ye(1,1.8),Pt*Ye(.8,1.3),Pt),I.position.y=I.scale.y*.42,I.rotation.y=jn()*6,i.add(I)}return o.motes=_M(i,t,n),o.birds=yM(i),n!=="dusk"&&t.gfx!=="low"&&(o.leaves=xM(i,t,n)),o}function Io(i){const e=new Et({vertexColors:!0,roughness:.85});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,wi),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        float hk = max(0.0, position.y - 0.4);
        float sw = sin(uTime*(1.4+uWind) + ip.x*0.21 + ip.z*0.17) + 0.35*sin(uTime*3.3 + ip.x);
        transformed.x += sw * uWind * hk * ${i.toFixed(3)}; transformed.z += sw * uWind * hk * ${(i*.6).toFixed(3)};`)},e}function vo(i,e,t,n,s){if(!n.length)return;const r=new Ds(e,t,n.length),a=new He,o=new In,l=new E(0,1,0),c=new le;return n.forEach(([h,u,f,d,g],v)=>{o.setFromAxisAngle(l,g),r.setMatrixAt(v,a.compose(new E(h,u-.05,f),o,new E(d,d*Ye(.9,1.15),d))),s&&r.setColorAt(v,c.setHSL(Ye(-.02,.04),Ye(0,.15),Ye(.85,1.1)))}),r.castShadow=!0,r.receiveShadow=!0,i.add(r),r}function Ca(i,e,t,n,s,r=.08){i=i.index?i.toNonIndexed():i;const a=i.attributes.position,o=a.count,l=new Float32Array(o*3),c=new le(e),h=new le(t),u=new le;for(let f=0;f<o;f++){const d=yn.clamp((a.getY(f)-n)/(s-n),0,1);u.copy(c).lerp(h,d*d*(3-2*d));const g=1+(Math.random()-.5)*r;l[f*3]=u.r*g,l[f*3+1]=u.g*g,l[f*3+2]=u.b*g}return i.setAttribute("color",new Nt(l,3)),i.attributes.uv&&i.deleteAttribute("uv"),i}function Xh(i,e,t=1.6){const n=i.attributes.position,s=new E;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);const a=$h(s.x*t+10,s.z*t+s.y*1.3);s.multiplyScalar(1+(a-.5)*e),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function dM(){const i=[Ca(new Ze(.16,.3,2.2,8,3).translate(0,1.1,0),3877404,6966323,0,2.2)],e=[[0,3.1,0,1.55],[.95,2.7,.35,1.05],[-.85,2.85,-.3,1.1],[.2,3.7,-.5,1],[-.3,2.55,.85,.95]];for(const[t,n,s,r]of e){const a=Xh(new kr(r,2),.45,1.3);a.translate(t,n,s),i.push(Ca(a,2046482,7313973,1.8,4.6,.14))}return il(i)}function pM(){const i=[Ca(new Ze(.12,.22,1.6,7).translate(0,.8,0),3877404,5914672,0,1.6)];return[[1.55,1.6,1.4],[1.25,1.5,2.3],[.95,1.35,3.1],[.62,1.2,3.85]].forEach(([e,t,n])=>{const s=new li(e,t,11,2,!0),r=s.attributes.position;for(let a=0;a<r.count;a++){const o=r.getY(a);if(o<-t/2+.01){const l=Math.atan2(r.getZ(a),r.getX(a)),c=1+.18*Math.sin(l*11);r.setX(a,r.getX(a)*c),r.setZ(a,r.getZ(a)*c),r.setY(a,o-.12*Math.abs(Math.sin(l*5.5)))}}s.computeVertexNormals(),s.translate(0,n,0),i.push(Ca(s,1058330,4156986,1,4.6,.12))}),il(i)}function mM(){const i=[];for(const[e,t,n,s]of[[0,.45,0,.7],[.5,.35,.2,.5],[-.45,.38,-.15,.55]]){const r=Xh(new kr(s,2),.5,2);r.translate(e,t,n),i.push(Ca(r,1914128,6195758,0,1.1,.15))}return il(i)}function gM(){const i=Xh(new kr(1,2),.55,.9);i.scale(1,.62,.9);const e=i.toNonIndexed();e.computeVertexNormals();const t=e.attributes.position,n=e.attributes.normal,s=new Float32Array(t.count*3),r=new le;for(let a=0;a<t.count;a++){const o=n.getY(a),l=.82+Math.random()*.12;r.setRGB(.52*l,.5*l,.47*l),o>.55&&r.lerp(new le(4876840),(o-.55)*1.6),s.set([r.r,r.g,r.b],a*3)}return e.setAttribute("color",new Nt(s,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function Lo(i,e=1.2,t=2){const n=new mn(e,t,6,8);n.translate(0,-t/2,0);const s=n.attributes.position;for(let l=0;l<s.count;l++){const c=s.getY(l);c<-t+.01&&Math.abs(s.getX(l))<.01&&s.setY(l,c-t*.18)}const r=new Et({color:i,roughness:.8,side:fn});r.onBeforeCompile=l=>{Object.assign(l.uniforms,wi),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd = -position.y; transformed.z += sin(dd*2.2 - uTime*(3.0+uWind*4.0) + position.x)*0.12*dd*(0.4+uWind);`)};const a=new Te(n,r);a.castShadow=!0;const o=new Te(new Ze(.04,.04,e+.2,6).rotateZ(Math.PI/2),Ht("metal",9075280));return a.add(o),a}function vM(i,e){const t=new Ot,n=[],s=[],r=new le(2375695),a=new le(10273358);for(let m=0;m<4;m++){const p=m/4*Math.PI+Math.random()*.5,_=(Math.random()-.5)*.3,y=(Math.random()-.5)*.3,x=.35+Math.random()*.3,C=.045,A=(Math.random()-.5)*.15,R=Math.cos(p)*C,P=Math.sin(p)*C;n.push(_-R,0,y-P,_+R,0,y+P,_+R*.5+A,x*.55,y+P*.5,_-R,0,y-P,_+R*.5+A,x*.55,y+P*.5,_-R*.5+A,x*.55,y-P*.5,_-R*.5+A,x*.55,y-P*.5,_+R*.5+A,x*.55,y+P*.5,_+A*2.2,x,y);const w=r.clone().lerp(a,.55);s.push(...r.toArray(),...r.toArray(),...w.toArray(),...r.toArray(),...w.toArray(),...w.toArray(),...w.toArray(),...w.toArray(),...a.toArray())}t.setAttribute("position",new dt(n,3)),t.setAttribute("color",new dt(s,3)),t.computeVertexNormals();const o=e.high?42e3:16e3,l=Io(.4);l.side=fn;const c=new Ds(t,l,o),h=new He,u=new In,f=new E(0,1,0),d=new le;let g=0,v=0;for(;g<o&&v++<o*5;){const m=Math.random()<.45,p=m?Ye(-15,15):Ye(-55,55),_=m?Ye(-26,26):Ye(-65,65),y=Math.abs(p)<15.2&&Math.abs(_)<26.8;if(y){const C=Math.abs(p+Math.sin(_*.12)*.8)<3.4,A=Math.hypot(p,_-21)<8.2||Math.hypot(p,_+21)<8.2||Math.hypot(p,_)<7.4;if(C||A)continue}else if(Math.abs(p)<16.6&&Math.abs(_)<28)continue;u.setFromAxisAngle(f,Math.random()*6.28);const x=y?Ye(.55,.95):Ye(.8,1.6);c.setMatrixAt(g,h.compose(new E(p,oa(p,_)-.02,_),u,new E(x,x,x))),c.setColorAt(g,d.setHSL(Ye(.2,.27),Ye(.35,.55),Ye(.75,1.05))),g++}c.count=g,c.receiveShadow=!0,i.add(c)}function _M(i,e,t){const n=e.high?420:e.gfx==="low"?110:220,s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),o=t==="dusk"?[16773242,12124026,16765562]:t==="golden"?[16769696,16762992,16774864]:[16777215,16774320,14221232],l=new le;for(let d=0;d<n;d++){const g=d%3!==0;s.set([g?Ye(-16,16):Ye(-45,45),Ye(.3,g?4:9),g?Ye(-28,28):Ye(-55,55)],d*3),r[d]=jn()*100,l.set(o[d%3]),a.set([l.r,l.g,l.b],d*3)}const c=new Ot;c.setAttribute("position",new Nt(s,3)),c.setAttribute("ph",new Nt(r,1)),c.setAttribute("color",new Nt(a,3));const h=t==="dusk"?1.5:1,u=new kt({uniforms:{uTime:wi.uTime,uWind:wi.uWind},transparent:!0,depthWrite:!1,blending:hn,vertexShader:`attribute float ph; attribute vec3 color; uniform float uTime, uWind; varying float vA; varying vec3 vC;
      void main(){ vec3 p = position; float t = uTime * 0.35 + ph;
        p.x += sin(t * 1.3) * 1.2 + uWind * mod(uTime * 0.6 + ph * 3.0, 12.0) - uWind * 6.0; p.y += sin(t * 0.9 + ph) * 0.6; p.z += cos(t * 1.1) * 1.2;
        vA = (0.45 + 0.55 * sin(uTime * 2.3 + ph * 7.0)) * ${(.55*h).toFixed(2)}; vC = color;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = ${(26*h).toFixed(1)} * 40.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying float vA; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.5); gl_FragColor = vec4(vC * a * vA, 1.0); }"}),f=new Lh(c,u);return f.frustumCulled=!1,f.renderOrder=3,i.add(f),f}function xM(i,e,t){const n=e.high?70:40,s=new mn(.34,.22);s.translate(.1,0,0);const r=new Et({side:fn,roughness:.8}),a=new Ds(s,r,n),o=t==="golden"?[15245882,14181418,15910730,12077086]:[9226314,11982938,15910730,15245882],l=new le,c=[];for(let h=0;h<n;h++)c.push({x:Ye(-24,24),y:Ye(0,16),z:Ye(-34,34),sp:Ye(.7,1.3),ph:jn()*6.28,r:jn()*6.28}),a.setColorAt(h,l.set(o[h%o.length]));return a.castShadow=!1,a.frustumCulled=!1,i.add(a),{im:a,L:c,m:new He,q:new In,e:new ti,v:new E,one:new E(1,1,1)}}function yM(i){const e=new Ot;e.setAttribute("position",new dt([0,0,.5,-1.4,0,-.3,0,0,-.2,0,0,.5,0,0,-.2,1.4,0,-.3],3)),e.computeVertexNormals();const t=new Wt({color:2763316,side:fn,fog:!0}),n=[];for(let s=0;s<7;s++){const r=new Te(e.clone(),t);i.add(r),n.push({m:r,r:Ye(30,60),a:jn()*6.28,h:Ye(22,34),sp:Ye(.08,.14)*(s%2?1:-1),ph:jn()*6,cx:Ye(-20,20),cz:Ye(-40,-10)})}return n}function MM(i,e,t){const n=new dn;i.add(n);const s=new Te(new Ze(3.4,3.8,.35,32),Ht("block",8222056));s.position.y=.17,s.receiveShadow=s.castShadow=!0,n.add(s);const r=new Te(new Ea(2.6,3.1,48).rotateX(-Math.PI/2),ci(9067775,1.6));r.position.y=.36,n.add(r);const a=[];for(let v=0;v<6;v++){const m=v/6*Math.PI*2+.26,p=2.2+v%2*.8,_=new Te(bM(.7,p,.55),t);_.position.set(Math.cos(m)*4.9,p/2,Math.sin(m)*4.9),_.rotation.y=-m,_.rotation.z=(Math.random()-.5)*.12,_.castShadow=_.receiveShadow=!0,n.add(_);const y=new Te(new tt(.08,p*.55,.3),ci(10517503,2));y.position.set(Math.cos(m)*4.62,p*.5,Math.sin(m)*4.62),y.rotation.y=-m,n.add(y),a.push(y)}const o=new kt({uniforms:{uTime:wi.uTime,uA:{value:new le(6962431)},uB:{value:new le(3794687)},uPower:{value:1}},transparent:!0,depthWrite:!1,side:fn,blending:hn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime, uPower; uniform vec3 uA, uB;
      void main(){ vec2 p = vUv - 0.5; float r = length(p)*2.0; float a = atan(p.y, p.x);
        float sw = sin(a*3.0 + r*9.0 - uTime*3.0)*0.5 + 0.5; float sw2 = sin(a*5.0 - r*14.0 + uTime*2.0)*0.5 + 0.5;
        float m = smoothstep(1.0, 0.15, r) * (0.35 + 0.65*sw*sw2) + smoothstep(0.35, 0.0, r);
        vec3 c = mix(uA, uB, sw2) * m * 1.6 * uPower; gl_FragColor = vec4(c, m*0.9); }`}),l=new Te(new Ta(2.4,48),o);l.rotation.x=-Math.PI/2,l.position.y=.42,n.add(l);const c=new Te(new Ta(1.5,48),o);c.position.y=2.6,c.rotation.x=-Math.PI/2,n.add(c);const h=new kt({uniforms:{uTime:wi.uTime,uC:{value:new le(10185727)}},transparent:!0,depthWrite:!1,blending:hn,side:fn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uTime; uniform vec3 uC; void main(){ float e = sin(vUv.x*3.14159); float f = (1.0 - vUv.y); float s = 0.6 + 0.4*sin(vUv.y*20.0 - uTime*5.0); gl_FragColor = vec4(uC*e*e*f*s*0.55, 1.0); }"}),u=new Te(new Ze(.55,1.1,14,24,1,!0),h);u.position.y=7.4,n.add(u);const f=[];for(let v=0;v<5;v++){const m=new Te(new Fh(.32,0),new Et({color:14207231,emissive:9067775,emissiveIntensity:1.6,roughness:.2,metalness:.3}));m.scale.y=1.8,m.castShadow=!0,n.add(m),f.push(m)}const d=new kt({uniforms:{uK:{value:0},uC:{value:new le(3843839)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uK; uniform vec3 uC; void main(){ vec2 p = vUv - 0.5; float a = atan(p.x, -p.y)/6.28318 + 0.5; float on = step(a, abs(uK)); gl_FragColor = vec4(mix(vec3(0.15), uC, on), 0.25 + on*0.6); }"}),g=new Te(new Ea(4.25,4.6,64).rotateX(-Math.PI/2),d);return g.position.y=.06,n.add(g),{group:n,vortex:o,beam:h,crys:f,stones:a,cap:d,rune:r}}function bM(i,e,t){const n=new tt(i,e,t,2,4,2),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getY(r);s.setX(r,s.getX(r)*(1-(a/e+.5)*.25)),s.setZ(r,s.getZ(r)*(1-(a/e+.5)*.25))}return n.computeVertexNormals(),n}function Kf(i,e,t,n,s,r){wi.uTime.value=e;for(const l of i.birds||[]){const c=l.a+e*l.sp,h=l.m.geometry.attributes.position,u=Math.sin(e*7+l.ph)*.7;l.m.position.set(l.cx+Math.cos(c)*l.r,l.h+Math.sin(e*.5+l.ph)*2,l.cz+Math.sin(c)*l.r),l.m.rotation.y=-c+(l.sp>0?Math.PI:0),h.setY(1,u),h.setY(5,u),h.needsUpdate=!0}if(i.leaves){const l=i.leaves,c=wi.uWind.value,h=Math.min(.05,e-(l.t??e));l.t=e,l.L.forEach((u,f)=>{u.y-=h*.9*u.sp,u.x+=h*(.8+c*2.5+Math.sin(e*1.3+u.ph)*.9),u.z+=h*Math.cos(e*.9+u.ph)*.6,u.y<.05&&(u.y=Ye(10,16),u.x=Ye(-30,20),u.z=Ye(-34,34)),l.e.set(Math.sin(e*2.4*u.sp+u.ph)*1.2,e*u.sp+u.r,Math.cos(e*1.9+u.ph)*.9),l.im.setMatrixAt(f,l.m.compose(l.v.set(u.x,u.y,u.z),l.q.setFromEuler(l.e),l.one))}),l.im.instanceMatrix.needsUpdate=!0}if(i.braziers&&i.fx&&Math.random()<.6){const l=i.braziers[Math.random()*i.braziers.length|0];i.fx.fire(l,1,.75,1.9),Math.random()<.15&&i.fx.embers(l,16752704,1,.09)}const a=i.rift,o=t<0?10185727:t===s?3843839:16730698;a.beam.uniforms.uC.value.lerp(new le(o),.05),a.vortex.uniforms.uA.value.lerp(new le(t<0?6962431:t===s?2780415:16722490),.05),a.vortex.uniforms.uPower.value=1+(r?.8:0)+Math.sin(e*3)*.1,a.cap.uniforms.uK.value=n,a.cap.uniforms.uC.value.set(n*-1>0?16730698:3843839),a.crys.forEach((l,c)=>{const h=e*.6+c/a.crys.length*Math.PI*2;l.position.set(Math.cos(h)*2.2,2.2+Math.sin(e*1.7+c)*.4,Math.sin(h)*2.2),l.rotation.y=e*2+c})}function SM(i,e=.92,t=1,n=-.72,s=.93){const r=new E(0,0,2.2*t),a=[[-15.5,-26],[15.5,-26],[-15.5,27],[15.5,27],[0,-27.5]].map(([h,u])=>new E(h,0,u*t));a.push(new E(0,7,-24*t));const o=h=>{i.position.set(0,Math.sin(e)*h,r.z+Math.cos(e)*h*t),i.lookAt(r),i.updateMatrixWorld(),i.updateProjectionMatrix()},l=()=>a.map(h=>h.clone().project(i));let c=60;for(let h=0;h<8;h++){let u=15,f=200;for(let p=0;p<24;p++){const _=(u+f)/2;o(_),l().every(y=>Math.abs(y.x)<.97&&y.y<s&&y.y>n)?f=_:u=_}c=f,o(c);const d=l().map(p=>p.y),g=Math.max(...d),v=Math.min(...d),m=(s-g-(v-n))/2;if(Math.abs(m)<.01)break;r.z+=m*(55/Math.max(.2,g-v))*.5*t}return o(c),{target:r,dist:c}}function fe(i,e,t,n=0,s=0,r=0,a=0,o=!0){const l=new Te(e,t);return l.position.set(n,s,r),l.rotation.y=a,l.castShadow=o,l.receiveShadow=!0,i.add(l),l}function wM(i,e,t,n,s,r=.42,a=.5){for(let o=0;o<s;o++){const l=o/s*Math.PI*2;fe(i,new tt(r,a,.34),e,Math.cos(l)*t,n+a/2,Math.sin(l)*t,-l)}}function TM(i,e,t,n,s,r=.85){for(let a=-t/2+.25;a<=t/2-.2;a+=r)fe(i,new tt(.42,.5,.36),e,a,s+.25,n/2),fe(i,new tt(.42,.5,.36),e,a,s+.25,-n/2);for(let a=-n/2+.25;a<=n/2-.2;a+=r)fe(i,new tt(.36,.5,.42),e,t/2,s+.25,a),fe(i,new tt(.36,.5,.42),e,-t/2,s+.25,a)}const _o=(i,e=.25)=>{const t=i.attributes.position,n=new E;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);const r=Math.sin(n.x*3.1+n.y*2.3)*Math.sin(n.z*2.7-n.y*1.9);n.multiplyScalar(1+r*e),t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i};function EM(i,e,t){const n=new kt({uniforms:{uTime:wi.uTime,uC:{value:new le(i)}},transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uC;
      void main(){ vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float band = smoothstep(${(e/t).toFixed(3)}, ${(e/t+.04).toFixed(3)}, r) * (1.0 - smoothstep(0.96, 1.0, r));
        float runes = step(0.55, fract(a * 9.549 + uTime * 0.25)) * step(abs(r - ${((1+e/t)/2).toFixed(3)}), 0.03);
        float edge = exp(-abs(r - 0.98) * 60.0) + exp(-abs(r - ${(e/t+.02).toFixed(3)}) * 60.0);
        float pulse = 0.75 + 0.25 * sin(uTime * 2.0 - a * 2.0);
        gl_FragColor = vec4(uC * (band * 0.22 + runes * 0.9 + edge * 0.8) * pulse, 1.0); }`}),s=new Te(new mn(t*2,t*2).rotateX(-Math.PI/2),n);return s.renderOrder=2,s}function Rp(i,e,t,n,s){const r=new dn;r.position.set(0,0,t),r.rotation.y=n>0?0:Math.PI;const a={group:r,fires:[],turret:null,muzzle:new E(0,6,0),parts:[]},o=Ht("block",9077108);fe(r,new Ze(4.3,4.7,.6,8),o,0,.3,0,Math.PI/8),fe(r,new tt(2.6,.3,1.2),o,0,.15,-4.7);const l=new Et({color:16763210,metalness:.85,roughness:.3,emissive:3810304,emissiveIntensity:.5});if(fe(r,new Ze(4.72,4.72,.1,8,1,!0),l,0,.55,0,Math.PI/8,!1),s!=null){const u=EM(s,4.9,6.1);u.position.y=.05,r.add(u),a.rune=u}const c=(u,f,d,g=1)=>{a.fires.push(new E(u,f,d)),fe(r,new Ze(.18*g,.12*g,.5*g,8),Ht("metal",4867136),u,f-.2*g,d)},h=new dn;if(a.turret=h,i==="kok"){const u=Ht("log",8016434),f=Ht("thatch",11770456),d=new Et({color:15260864,roughness:.6}),g=Ht("plank",9068608);for(let x=0;x<30;x++){const C=x/30*Math.PI*2;if(Math.abs(C-Math.PI*1.5)<.32)continue;const A=2.2+Math.random()*.7;fe(r,new Ze(.22,.26,A,8),u,Math.cos(C)*4.1,.6+A/2,Math.sin(C)*4.1),fe(r,new li(.22,.5,8),u,Math.cos(C)*4.1,.6+A+.25,Math.sin(C)*4.1)}fe(r,new Ze(2.4,2.7,2.6,16),g,0,1.9,0);const v=new Et({color:14172970,roughness:.7}),m=new Et({color:15909194,roughness:.7});fe(r,new Ze(2.53,2.57,.22,16,1,!0),v,0,1.6,0,0,!1),fe(r,new Ze(2.47,2.5,.14,16,1,!0),m,0,2.2,0,0,!1);for(const[x,C]of[[-3.3,1.8],[3.3,1.8]])fe(r,new Ze(.3,.34,3.4,8),u,x,2.3,C),[[14172970,1.4],[3054550,2.3],[15909194,3.2]].forEach(([A,R])=>fe(r,new Ze(.36,.36,.3,8),new Et({color:A,roughness:.6}),x,R,C)),fe(r,new tt(1.4,.16,.2),m,x,3.7,C);const p=new li(3.4,3.2,18,3);fe(r,p,f,0,4.8,0),fe(r,new Ze(3.45,3.3,.35,18,1,!0),f,0,3.3,0);for(const x of[-1,1])fe(r,new _i(1.2,.13,8,16,Math.PI*.8),d,x*1.4,1.6,-4.2,0).rotation.set(0,0,x>0?.3:Math.PI-.3);for(const[x,C]of[[-2.4,-3],[2.4,-3]])fe(r,new Ze(.16,.2,3,8),u,x,2.1,C),fe(r,new en(.38,12,10),d,x,3.8,C),c(x,4.4,C,.8);a.muzzle.set(0,7.6,0),fe(h,new Ze(.6,.8,.6,10),u,0,0,0);const _=fe(h,new tt(.25,.25,2.6),u,0,.5,.2);_.rotation.x=-.5,fe(h,new en(.42,10,8),Ht("rock",9078140),0,1.1,-.9),h.position.set(0,6.6,0);const y=Lo(e,1.3,2);y.position.set(0,9.4,.2),r.add(y),fe(r,new Ze(.06,.06,3,6),u,0,8.3,0)}else if(i==="demir"){const u=Ht("stone",10656912),f=Ht("stone",8222573),d=Ht("tile",e),g=Ht("plank",6965802),v=ci(16756800,2.2);fe(r,new tt(4.4,5.2,4.4),u,0,3.2,0),TM(r,u,4.4,4.4,5.8);for(const[p,_]of[[3.2,3.2],[-3.2,3.2],[3.2,-3.2],[-3.2,-3.2]]){fe(r,new Ze(1.15,1.3,5.6,16),f,p,3.4,_),wM(r,f,1.15,6.2,8,.36);const y=fe(r,new li(1.45,2.2,16),d,p,7.6,_);y.position.y=7.4;const x=Lo(e,.7,1.1);x.position.set(p,9.7,_),r.add(x),fe(r,new Ze(.04,.04,1.4,6),g,p,9.2,_),fe(r,new _i(1.2,.07,6,24).rotateX(Math.PI/2),l,p,6.2,_,0,!1);const C=Math.atan2(p,_);for(const A of[2.6,4.6])fe(r,new tt(.26,.55,.1),v,p+Math.sin(C)*1.2,A,_+Math.cos(C)*1.2,C,!1)}for(const p of[3.2,4.8])for(const _ of[-1.1,1.1])fe(r,new tt(.34,.6,.1),v,_,p,-2.22,0,!1);for(const[p,_,y,x]of[[0,3.2,4.2,.8],[0,-3.2,4.2,.8],[3.2,0,.8,4.2],[-3.2,0,.8,4.2]])fe(r,new tt(y,3.2,x),f,p,2.2,_);fe(r,new tt(1.6,2.4,.3),g,0,1.8,-3.65),fe(r,new _i(.8,.12,6,16,Math.PI),f,0,3,-3.6,0),c(-1.3,3.4,-3.75,.7),c(1.3,3.4,-3.75,.7),a.muzzle.set(0,7.2,0),fe(h,new tt(.5,.5,2.4),g,0,.2,0);const m=fe(h,new _i(1,.08,6,20,Math.PI),g,0,.25,-.7);m.rotation.x=Math.PI/2,fe(h,new Ze(.4,.5,.5,8),f,0,-.2,0),h.position.set(0,6.6,0)}else if(i==="yildiz"){const u=Ht("metal",12107976),f=Ht("metal",5265503),d=ci(e,2.6);fe(r,new Ze(3.4,4,2.4,6),u,0,1.8,0,Math.PI/6),fe(r,new Ze(2.4,3.2,2.4,6),u,0,4.2,0,Math.PI/6);for(let v=0;v<6;v++){const m=v/6*Math.PI*2;fe(r,new tt(.16,1.6,.16),d,Math.cos(m)*3.55,1.9,Math.sin(m)*3.55,-m),fe(r,new tt(1.2,.5,1),f,Math.cos(m+.5)*3.9,.9,Math.sin(m+.5)*3.9,-m)}fe(r,new _i(2.8,.08,6,36),d,0,3.05,0).rotation.x=Math.PI/2;const g=fe(r,new en(1.1,18,10,0,Math.PI*2,0,Math.PI/2.6),f,2.2,6.2,1.6);g.rotation.x=-.9,fe(r,new Ze(.08,.08,1.4,6),u,2.2,5.6,1.6),fe(r,new Ze(.05,.05,3,6),u,-1.8,7,1.2),fe(r,new en(.16,10,8),ci(16726586,3),-1.8,8.5,1.2),fe(r,new tt(1.8,1.9,.3),f,0,1.6,-3.55),fe(r,new tt(1.4,.12,.32),d,0,2.7,-3.58),a.muzzle.set(0,7,0),fe(h,new en(.9,18,12,0,Math.PI*2,0,Math.PI/2),u,0,0,0);for(const v of[-.3,.3])fe(h,new Ze(.12,.14,1.8,10).rotateX(Math.PI/2),f,v,.35,-.9);fe(h,new tt(.9,.08,.1),d,0,.55,-.45),h.position.set(0,5.5,0)}else if(i==="gunes"){const u=Ht("block",14201466),f=Ht("block",12884578),d=new Et({color:16763210,metalness:.85,roughness:.28,emissive:3810304,emissiveIntensity:.4}),g=ci(e,.9),v=ci(e,2.2);[[7.2,1.1],[5.8,1.1],[4.4,1.1],[3,1]].forEach(([p,_],y)=>{const x=.6+y*1.1+_/2;fe(r,new tt(p,_,p),y%2?f:u,0,x,0),fe(r,new tt(p+.04,.08,p+.04),g,0,x+_/2-.05,0,0,!1)});for(let p=0;p<6;p++)fe(r,new tt(1.6,.36,.5),f,0,.75+p*.36,-3.4+p*.32);fe(r,new tt(1.2,1.6,.2),Ht("plank",5913114),0,1.4,-3.62),fe(r,new tt(1.5,.2,.3),d,0,2.3,-3.62);for(const[p,_]of[[3.4,3.4],[-3.4,3.4],[3.4,-3.4],[-3.4,-3.4]])fe(r,new Ze(.28,.42,4.2,4),u,p,2.7,_,Math.PI/4),fe(r,new li(.32,.6,4),d,p,5.1,_,Math.PI/4);c(-1.9,4.9,-1.9,.8),c(1.9,4.9,-1.9,.8);const m=Lo(e,.9,1.4);m.position.set(-1.6,7.4,1.6),r.add(m),fe(r,new Ze(.05,.05,2,6),d,-1.6,6.5,1.6),a.muzzle.set(0,7.4,0),fe(h,new Ze(.7,.9,.5,12),f,0,-.2,0),fe(h,new Ze(.85,.85,.14,24).rotateX(Math.PI/2),d,0,.75,0);for(let p=0;p<10;p++){const _=p/10*Math.PI*2,y=fe(h,new li(.12,.5,6),d,Math.cos(_)*1.1,.75+Math.sin(_)*1.1,0);y.rotation.z=_-Math.PI/2}fe(h,new en(.3,14,10),v,0,.75,-.1),h.position.set(0,5.6,0)}else{const u=Ht("flesh",6961802),f=Ht("flesh",3809360),d=ci(12614655,2.4),g=new Et({color:14207208,roughness:.5});fe(r,_o(new en(3.2,28,18,0,Math.PI*2,0,Math.PI/1.9),.12),u,0,.5,0),fe(r,_o(new en(1.8,22,14),.15),f,0,3.9,0);for(let v=0;v<7;v++){const m=v/7*Math.PI*2;fe(r,new li(.35,3.2,10),g,Math.cos(m)*3.1,1.8,Math.sin(m)*3.1).rotation.set(Math.sin(m)*.5,0,-Math.cos(m)*.5)}for(let v=0;v<9;v++){const m=v/9*Math.PI*2+.3;fe(r,new en(.32,14,10),d,Math.cos(m)*2.75,1.4+v%3*.55,Math.sin(m)*2.75)}for(const[v,m]of[[-2.8,-2.4],[2.6,2.4],[-2.2,2.6]])fe(r,_o(new en(1,18,12),.18),f,v,1.2,m),fe(r,new en(.25,10,8),d,v,2.1,m);a.muzzle.set(0,6.5,0),fe(h,_o(new en(.75,16,12),.2),u,0,0,0),fe(h,new Ze(.25,.4,1,10).rotateX(Math.PI/2),f,0,.1,-.7),fe(h,new en(.22,10,8),d,0,.1,-1.2),h.position.set(0,5.6,0)}return r.add(h),a.damagePts=[[-2,3.5,1.5],[2.2,4.5,-1],[.5,6,.8]].map(([u,f,d])=>new E(u,f,d)),r.updateMatrixWorld(!0),a.worldPt=u=>u.clone().applyMatrix4(r.matrixWorld),a}const AM=`
attribute float size; attribute float alpha; attribute vec3 color;
varying vec3 vC; varying float vA; uniform float uScale;
void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,RM=`varying vec3 vC; varying float vA;
void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, r); a = a * a;
  float core = 1.0 - smoothstep(0.0, 0.32, r); vec3 c = vC + (vec3(1.0) - vC) * core * 0.3 * vA;
  gl_FragColor = vec4(c * (a + core * 0.35) * vA, 1.0); }`,CM=`varying vec3 vC; varying float vA;
void main(){ vec2 p = gl_PointCoord - 0.5; float r = length(p) * 2.0;
  float n = 0.82 + 0.18 * sin(p.x * 17.0 + p.y * 11.0) * sin(p.y * 13.0 - p.x * 7.0);
  float a = (1.0 - smoothstep(0.25, 1.0, r)) * n; if (a < 0.01) discard; gl_FragColor = vec4(vC * (0.85 + 0.3 * (0.5 - p.y)), a * vA); }`;class Yf{constructor(e,t,n){this.n=t,this.i=0,this.live=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3);const s=new Ot;s.setAttribute("position",new Nt(this.pos,3)),s.setAttribute("color",new Nt(this.col,3)),s.setAttribute("size",new Nt(this.size,1)),s.setAttribute("alpha",new Nt(this.alpha,1)),this.mat=new kt({vertexShader:AM,fragmentShader:n?RM:CM,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:n?hn:Cs}),this.pts=new Lh(s,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=n?6:5,e.add(this.pts);for(let r=0;r<t;r++)this.pos[r*3+1]=-999}emit(e,t,n,s,r,a,o,l,c,h,u,f,d=0,g=0){const v=this.i=(this.i+1)%this.n;this.pos[v*3]=e,this.pos[v*3+1]=t,this.pos[v*3+2]=n,this.vel[v*3]=s,this.vel[v*3+1]=r,this.vel[v*3+2]=a,this.life[v]=this.max[v]=o,this.s0[v]=l,this.s1[v]=c,this.a0[v]=h,this.grav[v]=d,this.drag[v]=g,this.c0[v*3]=u.r,this.c0[v*3+1]=u.g,this.c0[v*3+2]=u.b,this.c1[v*3]=f.r,this.c1[v*3+1]=f.g,this.c1[v*3+2]=f.b}update(e){for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.pos[n*3+1]=-999,this.alpha[n]=0;continue}const s=1-this.life[n]/this.max[n],r=Math.max(0,1-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r-this.grav[n]*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<.05&&this.grav[n]>0&&(this.pos[n*3+1]=.05,this.vel[n*3+1]*=-.3,this.vel[n*3]*=.6,this.vel[n*3+2]*=.6),this.size[n]=this.s0[n]+(this.s1[n]-this.s0[n])*s,this.alpha[n]=this.a0[n]*Math.min(1,(1-s)*2.2)*Math.min(1,s*12+.3);for(let a=0;a<3;a++)this.col[n*3+a]=this.c0[n*3+a]+(this.c1[n*3+a]-this.c0[n*3+a])*s}const t=this.pts.geometry.attributes;t.position.needsUpdate=t.color.needsUpdate=t.size.needsUpdate=t.alpha.needsUpdate=!0}}function PM(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)",t=128){const n=document.createElement("canvas");n.width=n.height=t;const s=n.getContext("2d"),r=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);r.addColorStop(0,i),r.addColorStop(.35,i.replace(/[\d.]+\)$/,"0.55)")),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,t,t);const a=new Da(n);return a.colorSpace=Kt,a}function IM(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");for(let n=0;n<40;n++){const s=10+Math.random()*40,r=Math.random()*6.28,a=Math.random()*24,o=t.createRadialGradient(64+Math.cos(r)*a,64+Math.sin(r)*a,0,64+Math.cos(r)*a,64+Math.sin(r)*a,s);o.addColorStop(0,"rgba(20,14,10,0.22)"),o.addColorStop(1,"rgba(20,14,10,0)"),t.fillStyle=o,t.fillRect(0,0,128,128)}return new Da(e)}function LM(i=128){const e=document.createElement("canvas");e.width=e.height=i;const t=e.getContext("2d");t.globalCompositeOperation="lighter";const n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i*.22);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);for(const[r,a]of[[.05,0],[.05,Math.PI/2],[.025,Math.PI/4],[.025,-Math.PI/4]]){t.save(),t.translate(i/2,i/2),t.rotate(a);const o=t.createLinearGradient(-i/2,0,i/2,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.95)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.ellipse(0,0,i/2,i*r,0,0,Math.PI*2),t.fill(),t.restore()}const s=new Da(e);return s.colorSpace=Kt,s}const DM=`uniform vec3 uC; uniform float uO, uK; varying vec2 vUv;
void main(){ float r = length(vUv - 0.5) * 2.0; float w = mix(0.28, 0.06, uK);
  float band = 1.0 - smoothstep(0.0, w, abs(r - (1.0 - w * 0.5)));
  float fill = (1.0 - smoothstep(0.0, 1.0, r)) * 0.18 * (1.0 - uK);
  float hot = 1.0 - smoothstep(0.0, w * 0.35, abs(r - (1.0 - w * 0.5)));
  gl_FragColor = vec4((uC * (band + fill) + vec3(hot) * 0.5) * uO, 1.0); }`,wt=i=>new le(i),Ne=(i,e)=>i+Math.random()*(e-i);class UM{constructor(e,t){this.q=t,this.scene=e,this.add=new Yf(e,t.high?2600:1400,!0),this.norm=new Yf(e,t.high?1400:800,!1),this.rings=[],this.flashes=[],this.scorch=[],this.debris=[];const n=new mn(2,2).rotateX(-Math.PI/2);for(let h=0;h<20;h++){const u=new Te(n,new kt({uniforms:{uC:{value:new le},uO:{value:1},uK:{value:0}},transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:DM}));u.visible=!1,u.renderOrder=4,e.add(u),this.rings.push({m:u,t:0,d:1,r:1})}const s=PM();for(let h=0;h<24;h++){const u=new gf(new qc({map:s,transparent:!0,depthWrite:!1,blending:hn,fog:!1}));u.visible=!1,u.renderOrder=7,e.add(u),this.flashes.push({s:u,t:0,d:.1,sz:1})}const r=LM();this.stars=[];for(let h=0;h<10;h++){const u=new gf(new qc({map:r,transparent:!0,depthWrite:!1,blending:hn,fog:!1}));u.visible=!1,u.renderOrder=8,e.add(u),this.stars.push({s:u,t:0,d:.2,sz:1})}this.lights=[];for(let h=0;h<(t.high?2:t.gfx==="low"?0:1);h++){const u=new Bh(16752704,0,14,1.6);u.position.set(0,-50,0),e.add(u),this.lights.push({L:u,t:1,d:1,i:0})}const a=IM(),o=new mn(1,1).rotateX(-Math.PI/2);for(let h=0;h<14;h++){const u=new Te(o,new Wt({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.visible=!1,u.renderOrder=1,e.add(u),this.scorch.push({m:u,t:0})}const l=new el(.16,0),c=new Et({color:7169372,roughness:.9,flatShading:!0});this.debMesh=new Ds(l,c,120),this.debMesh.castShadow=!0,this.debMesh.count=0,this.debMesh.frustumCulled=!1,e.add(this.debMesh),this.m4=new He,this.qq=new In,this.v=new E,this.e=new ti}setScale(e,t){const s=e.domElement.height/(2*Math.tan(yn.degToRad(t.fov)/2));this.add.mat.uniforms.uScale.value=this.norm.mat.uniforms.uScale.value=s}sparks(e,t=16765562,n=10,s=5,r=3,a=.16){const o=wt(t),l=wt(t).multiplyScalar(.3);for(let c=0;c<n;c++){const h=Math.random()*6.28,u=Ne(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(h)*u,Ne(.4,1)*r,Math.sin(h)*u,Ne(.25,.55),a,a*.4,1,o,l,12,1.5)}}smoke(e,t=6,n=1.4,s=1.3,r=4867650,a=2.2,o=.55){const l=wt(r),c=wt(r).lerp(wt(10130830),.5);for(let h=0;h<t;h++)this.norm.emit(e.x+Ne(-.4,.4),e.y+Ne(0,.4),e.z+Ne(-.4,.4),Ne(-.5,.5),s*Ne(.6,1.2),Ne(-.5,.5),a*Ne(.7,1.2),n*.5,n*Ne(1.6,2.4),o,l,c,-.15,.8)}fire(e,t=6,n=.9,s=2.2){for(let r=0;r<t;r++)this.add.emit(e.x+Ne(-.3,.3),e.y+Ne(0,.3),e.z+Ne(-.3,.3),Ne(-.3,.3),s*Ne(.6,1.2),Ne(-.3,.3),Ne(.35,.7),n,n*.25,.9,wt(16762976),wt(13643802),-.5,1)}dust(e,t=8,n=.8,s=2.5,r=11902072){const a=wt(r),o=wt(r).multiplyScalar(1.15);for(let l=0;l<t;l++){const c=Math.random()*6.28,h=Ne(.5,1)*s;this.norm.emit(e.x,e.y+.15,e.z,Math.cos(c)*h,Ne(.3,1.2),Math.sin(c)*h,Ne(.6,1.1),n*.6,n*1.8,.45,a,o,-.2,2.5)}}magic(e,t,n=14,s=2.5,r=.35){const a=wt(t),o=wt(t).lerp(wt(16777215),.4);for(let l=0;l<n;l++){const c=Math.random()*6.28,h=Ne(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(c)*h,Ne(.5,2.5),Math.sin(c)*h,Ne(.4,.9),r,r*.2,1,o,a,-1,2)}}trail(e,t,n=.22,s=.25,r=.8){const a=wt(t);this.add.emit(e.x,e.y,e.z,0,0,0,s,n,n*.2,r,a,a.clone().multiplyScalar(.4))}blood(e,t=16777215,n=6){this.sparks(e,t,n,2.5,2.5,.12)}flash(e,t=16773824,n=1.6,s=.09){const r=this.flashes.find(a=>!a.s.visible)||this.flashes[0];r.s.visible=!0,r.s.position.copy(e),r.s.material.color.set(t),r.t=0,r.d=s,r.sz=n,r.s.scale.setScalar(n)}ring(e,t=16777215,n=3,s=.5,r=.9){const a=this.rings.find(o=>!o.m.visible)||this.rings[0];a.m.visible=!0,a.m.position.set(e.x,.08,e.z),a.m.material.uniforms.uC.value.set(t),a.t=0,a.d=s,a.r=n,a.o=r}scorchAt(e,t=2.5){const n=this.scorch.reduce((s,r)=>s.t>r.t?s:r);n.m.visible=!0,n.m.position.set(e.x,.04,e.z),n.m.scale.set(t*2,1,t*2),n.m.rotation.y=Math.random()*6,n.t=0,n.m.material.opacity=1}rubble(e,t=14,n=5){for(let s=0;s<t;s++){const r=Math.random()*6.28,a=Ne(.4,1)*n;this.debris.push({x:e.x,y:e.y,z:e.z,vx:Math.cos(r)*a,vy:Ne(3,8),vz:Math.sin(r)*a,r:Math.random()*6,vr:Ne(-8,8),t:0,sc:Ne(.7,2.2)})}this.debris.length>120&&this.debris.splice(0,this.debris.length-120)}impact(e,t,n){switch(t){case"metal":this.sparks(e,16773296,9,4.5,3),this.flash(e,16774352,.9,.06);break;case"blunt":this.dust(e,4,.5,1.6,13615272),this.sparks(e,16769712,4,2.5,2);break;case"ice":this.sparks(e,12577535,10,4,3,.18),this.magic(e,10477823,6,2,.25);break;case"zap":this.sparks(e,n||10475775,8,3.5,2.5),this.flash(e,n||10475775,1,.07);break;case"magic":this.magic(e,n||12946431,16,3),this.flash(e,n||12946431,1.6,.12);break;case"arrow":this.dust(e,2,.35,1,14207144),this.sparks(e,16769184,3,2,1.5,.1);break;default:this.sparks(e,16771264,5,3,2)}}streaks(e,t,n=10,s=8,r=.14){const a=wt(t).lerp(wt(16777215),.35),o=wt(t).multiplyScalar(.25);for(let l=0;l<n;l++){const c=Math.random()*6.28,h=Ne(.15,.9),u=Ne(.6,1)*s;for(let f=0;f<3;f++){const d=1-f*.16;this.add.emit(e.x,e.y,e.z,Math.cos(c)*u*d,h*u*.6*d,Math.sin(c)*u*d,Ne(.16,.3),r*(1-f*.25),r*.2,1,a,o,9,3.5)}}}embers(e,t,n=10,s=.13){const r=wt(t).lerp(wt(16777215),.2),a=wt(t).multiplyScalar(.4);for(let o=0;o<n;o++)this.add.emit(e.x+Ne(-.5,.5),e.y+Ne(-.2,.4),e.z+Ne(-.5,.5),Ne(-.6,.6),Ne(1.2,3),Ne(-.6,.6),Ne(.7,1.3),s,s*.3,.9,r,a,-.6,1.2)}soul(e,t){const n=wt(t).lerp(wt(16777215),.35),s=wt(t).multiplyScalar(.5),r=this.q.high?9:5;for(let a=0;a<r;a++){const o=a/r*6.28;this.add.emit(e.x+Math.cos(o)*.25,e.y+Ne(-.2,.3),e.z+Math.sin(o)*.25,Math.cos(o+1.6)*.6,Ne(1.6,2.6),Math.sin(o+1.6)*.6,Ne(.9,1.3),.3,.05,.85,n,s,-.4,.6)}this.add.emit(e.x,e.y+.3,e.z,0,1.6,0,1.1,.9,.2,.7,n,s,-.2,.5)}groundWave(e,t=13351060,n=3.5,s=26){const r=wt(t),a=wt(t).multiplyScalar(1.1);for(let o=0;o<s;o++){const l=o/s*6.28+Ne(-.1,.1),c=n*Ne(2.2,3);this.norm.emit(e.x+Math.cos(l)*.4,.2,e.z+Math.sin(l)*.4,Math.cos(l)*c,Ne(.2,.8),Math.sin(l)*c,Ne(.5,.8),.6,1.9,.5,r,a,0,3.8)}}hit(e,t,n=1,s){if(this.impact(e,t,t==="zap"||t==="magic"?s:null),n<2)return;const r=Math.min(3,n-1),a=s??16773312,o=oi(e.x,0,e.z),l=!this.q.high;this.flash(e,a,1.5+r*1.2,.07+r*.035),this.flash(e,16777215,.7+r*.55,.05+r*.01),this.streaks(e,a,(l?4:7)+r*(l?3:6),6+r*2.5),this.ring(o,a,1.1+r*.9,.26+r*.07,.85),n>=3&&(this.ring(o,16777215,1.8+r*.9,.4,.45),this.dust(o,l?5:9,.9+r*.15,3+r),this.rubble(oi(e.x,.5,e.z),2+r,3.5+r),l||this.embers(e,a,6+r*4)),n>=4&&(this.groundWave(o,13351060,3.6,l?14:26),this.flash(oi(e.x,e.y+.5,e.z),a,4.5,.17),this.sparks(e,a,l?10:22,9,7,.2),this.scorchAt(o,1.2),this.light(e,a,10,.25,7)),n>=3&&this.star(oi(e.x,e.y+.2,e.z),a,1.6+r*.9,.16+r*.03)}star(e,t=16777215,n=2,s=.22){const r=this.stars.find(a=>!a.s.visible)||this.stars[0];r.s.visible=!0,r.s.position.copy(e),r.s.material.color.set(t),r.s.material.rotation=Math.random()*.8,r.t=0,r.d=s,r.sz=n,r.s.scale.setScalar(n*.5)}light(e,t=16752704,n=40,s=.35,r=14){if(!this.lights.length)return;const a=this.lights.reduce((o,l)=>o.L.intensity<=l.L.intensity?o:l);a.L.intensity>n*.5&&a.t<a.d||(a.L.position.set(e.x,Math.max(1.2,e.y+1),e.z),a.L.color.set(t),a.L.distance=r,a.i=n,a.L.intensity=n,a.t=0,a.d=s)}fireball(e,t=1,n=16){const s=wt(16762992),r=wt(16738832),a=wt(8000004);for(let o=0;o<n;o++){const l=Math.random()*6.28,c=Math.random()*1.2,h=Ne(1.2,3.2)*t,u=Math.cos(c);this.add.emit(e.x,e.y,e.z,Math.cos(l)*h*u,Math.sin(c)*h+Ne(.5,2),Math.sin(l)*h*u,Ne(.35,.7),t*Ne(2,3),t*.7,.8,o%4?r:s,a,-1.2,3.2)}for(let o=0;o<Math.ceil(n/3);o++)this.add.emit(e.x+Ne(-.3,.3),e.y+Ne(0,.4),e.z+Ne(-.3,.3),0,Ne(.5,1.5),0,Ne(.18,.3),t*2.4,t*1,.6,s,r,0,1)}arcs(e,t,n=10,s=7){const r=wt(t).lerp(wt(16777215),.4),a=wt(t).multiplyScalar(.3);for(let o=0;o<n;o++){const l=Math.random()*6.28,c=Ne(.4,1)*s,h=Ne(4,9);for(let u=0;u<4;u++){const f=1-u*.07;this.add.emit(e.x,e.y,e.z,Math.cos(l)*c*f,h*f,Math.sin(l)*c*f,Ne(.7,1.1)-u*.06,.16-u*.03,.04,1-u*.18,r,a,14,.6)}}}explosion(e,t=1,n=16752704){const s=!this.q.high,r=Math.sqrt(t),a=oi(e.x,e.y+.5,e.z);this.flash(oi(e.x,e.y+1,e.z),16773312,4.5*t,.16),this.flash(oi(e.x,e.y+.8,e.z),n,7*t,.28),this.star(oi(e.x,e.y+1.2,e.z),16774360,6*r,.28),this.light(a,n,18*t,.4,8+5*t),this.fireball(a,r*.9,Math.round((s?10:18)*t)),this.fire(oi(e.x,e.y+.3,e.z),Math.round((s?8:14)*t),1.5*t,3.5*t),this.streaks(a,n,Math.round((s?6:12)*t),9*r,.2),this.arcs(a,n,Math.round((s?4:9)*t),6*r),this.smoke(oi(e.x,e.y+.8,e.z),Math.round((s?7:12)*t),2.2*t,2.6,3880497,3.2,.55),this.dust(e,Math.round((s?8:14)*t),1.4*t,5*t),this.groundWave(e,13351060,3*r,s?14:22),this.ring(e,16777215,3.2*t,.3,.8),this.ring(e,n,5.5*t,.7,.9),this.scorchAt(e,2.4*t),this.rubble(oi(e.x,e.y+.6,e.z),Math.round(10*t),5*t)}update(e){this.add.update(e),this.norm.update(e);for(const n of this.rings)if(n.m.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.m.visible=!1;continue}const r=n.r*(.2+.8*(1-(1-s)*(1-s)));n.m.scale.set(r,1,r);const a=n.m.material.uniforms;a.uO.value=(1-s)*n.o,a.uK.value=s}for(const n of this.stars)if(n.s.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.s.visible=!1;continue}n.s.material.opacity=1-s*s,n.s.material.rotation+=e*1.5,n.s.scale.setScalar(n.sz*(.5+Math.sin(Math.min(1,s*2.5)*1.57)*.7))}for(const n of this.lights)if(n.t<n.d){n.t+=e;const s=Math.min(1,n.t/n.d);n.L.intensity=n.i*(1-s)*(1-s),s>=1&&(n.L.position.y=-50)}for(const n of this.flashes)if(n.s.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.s.visible=!1;continue}n.s.material.opacity=1-s,n.s.scale.setScalar(n.sz*(.8+s*.5))}for(const n of this.scorch)n.m.visible&&(n.t+=e,n.t>14&&(n.m.material.opacity=Math.max(0,1-(n.t-14)/4),n.t>18&&(n.m.visible=!1)));let t=0;for(const n of this.debris){if(n.t+=e,n.t>4)continue;(n.y>.12||n.vy>0)&&(n.vy-=18*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.r+=n.vr*e,n.y<.12&&(n.y=.12,n.vy*=-.3,n.vx*=.5,n.vz*=.5,n.vr*=.5));const s=n.t>3?(n.t-3)*.3:0;this.m4.compose(this.v.set(n.x,n.y-s,n.z),this.qq.setFromEuler(this.e.set(n.r,n.r*.7,0)),new E(n.sc,n.sc,n.sc)),this.debMesh.setMatrixAt(t++,this.m4)}this.debris=this.debris.filter(n=>n.t<=4),this.debMesh.count=t,this.debMesh.instanceMatrix.needsUpdate=!0}}const oi=(i,e,t)=>new E(i,e,t),xi=44100,je=Math.random,at=i=>440*Math.pow(2,(i-69)/12),Yl=new Map;function NM(i,e){const t=e+Math.ceil(i*10);if(Yl.has(t))return Yl.get(t);const n=Math.ceil(Math.ceil(i*10)/10*xi),s=new Float32Array(n);let r=0,a=0,o=0,l=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;e==="brown"?(r=(r+.02*h)/1.02,s[c]=r*3.5):e==="pink"?(a=.99765*a+h*.099046,o=.963*o+h*.2965,l=.57*l+h*1.0526,s[c]=(a+o+l+h*.1848)*.22):s[c]=h}return Yl.set(t,s),s}function Ue(i,e,t,n="white"){const s=NM(t+.1,n),r=i.createBuffer(1,s.length,xi);r.copyToChannel(s,0);const a=i.createBufferSource();return a.buffer=r,a.start(e,Math.random()*.05),a.stop(e+t+.05),a}function Q(i,e,t,n,s,r=0){const a=i.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+t),r&&a.gain.setValueAtTime(n,e+t+r),a.gain.exponentialRampToValueAtTime(1e-4,e+t+r+s),a}function Be(i,e,t,n,s,r){const a=i.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,s),n&&n!==t&&a.frequency.exponentialRampToValueAtTime(n,s+r),a.start(s),a.stop(s+r+.05),a}function de(i,e,t,n=1,s,r=0,a=.1){const o=i.createBiquadFilter();return o.type=e,o.frequency.setValueAtTime(t,r),o.Q.value=n,s&&o.frequency.exponentialRampToValueAtTime(s,r+a),o}const J=(...i)=>{for(let e=0;e<i.length-1;e++)i[e].connect(i[e+1]);return i[i.length-1]};function Fn(i,e,t,n,s,r){n.forEach((a,o)=>{const l=s[o]??s[s.length-1];J(Be(i,"sine",a,a,t,l+.05),Q(i,t,.002,r/(o*.5+1),l),e)})}function kM(i,e=6){const t=i.createWaveShaper(),n=1024,s=new Float32Array(n);for(let r=0;r<n;r++){const a=r/(n-1)*2-1;s[r]=Math.tanh(a*e)/Math.tanh(e)}return t.curve=s,t}function FM(i,e=1.6,t=3){const n=i.createConvolver(),s=Math.floor(e*xi),r=i.createBuffer(2,s,xi);for(let a=0;a<2;a++){const o=r.getChannelData(a);for(let l=0;l<s;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/s,t)}return n.buffer=r,n}function Zt(i,e,t=.3,n=1.6){const s=i.createGain();s.gain.value=t;const r=FM(i,n);return s.connect(r),r.connect(e),s}function sr(i,e,t,n,s,r,a,o,l="white",c=.01){J(Ue(i,t,n,l),de(i,"bandpass",s,a,r,t,n),Q(i,t,c,o,n-c),e)}const jf=(i,e,t,n)=>(s,r)=>{const o=.85+je()*.3,l=s.createBiquadFilter();l.type="bandpass",l.Q.value=1.3,l.frequency.setValueAtTime(i*o,.005),l.frequency.exponentialRampToValueAtTime(e*o,.005+t*.4),l.frequency.exponentialRampToValueAtTime(i*1.3*o,.005+t),J(Ue(s,.005,t),l,Q(s,.005,t*.35,n,t*.65),r)};function ft(i,e,t,n,s,r,a,o=0){const l=Be(i,"sine",n,s,t,r);o?J(l,kM(i,o),Q(i,t,.002,a,r),e):J(l,Q(i,t,.002,a,r),e)}const Vi={swing:{d:.4,v:4,f:jf(500,2600,.32,.55)},swingHeavy:{d:.55,v:3,f:jf(230,1300,.46,.8)},clang:{d:.9,v:4,f(i,e){const t=520+je()*220,n=.005;J(Ue(i,n,.05),de(i,"highpass",2500),Q(i,n,.001,.6,.04),e),Fn(i,e,n,[t,t*2.41,t*3.93,t*5.6,t*7.2],[.55,.38,.27,.18,.12],.22),ft(i,e,n,190,90,.08,.35)}},chop:{d:.4,v:4,f(i,e){const n=.9+je()*.25;ft(i,e,.005,150*n,55,.16,.9,3),J(Ue(i,.005,.1),de(i,"bandpass",900*n,1),Q(i,.005,.001,.7,.08),e),J(Ue(i,.005,.05),de(i,"highpass",3e3),Q(i,.005,.001,.3,.03),e),Fn(i,e,.005,[320*n,710*n],[.09,.06],.14)}},slash:{d:.3,v:4,f(i,e){J(Ue(i,.005,.12),de(i,"bandpass",4200,.8),Q(i,.005,.004,.55,.1),e),Fn(i,e,.005+.01,[3100+je()*400,4700,6100],[.14,.1,.07],.07),ft(i,e,.005,160,80,.06,.3)}},thud:{d:.35,v:3,f(i,e){ft(i,e,.005,115,45,.2,.9,2),J(Ue(i,.005,.12,"pink"),de(i,"lowpass",600),Q(i,.005,.002,.6,.1),e)}},punch:{d:.4,v:4,f(i,e){ft(i,e,.005,90,38,.22,1,5),J(Ue(i,.005,.08),de(i,"lowpass",900),Q(i,.005,.001,.8,.06),e),J(Ue(i,.005,.03),de(i,"bandpass",2200,1),Q(i,.005,.001,.35,.02),e)}},punchMetal:{d:.8,v:3,f(i,e){Vi.punch.f(i,e),Fn(i,e,.01,[190,433,761,1120].map(t=>t*(.9+je()*.2)),[.6,.45,.3,.2],.2),J(Ue(i,.06,.6),de(i,"highpass",3500),Q(i,.06,.05,.22,.5),e)}},ice:{d:.6,v:3,f(i,e){Vi.punch.f(i,e);for(let t=0;t<7;t++){const n=.01+je()*.16,s=2500+je()*4500;J(Be(i,"sine",s,s,n,.4),Q(i,n,.001,.07,.15+je()*.25),e)}}},bow:{d:.45,v:3,f(i,e){const n=95+je()*12;J(Be(i,"sawtooth",n,n*.96,.005,.3),de(i,"lowpass",2600,2,260,.005,.25),Q(i,.005,.001,.5,.28),e),J(Ue(i,.005,.03),de(i,"highpass",2e3),Q(i,.005,.001,.3,.02),e),sr(i,e,.005+.04,.16,1200,3200,1.5,.22)}},arrowHit:{d:.3,v:4,f(i,e){J(Ue(i,.005,.06),de(i,"bandpass",1400,2),Q(i,.005,.001,.6,.05),e),ft(i,e,.005,240,110,.08,.6),Fn(i,e,.005,[520,880],[.07,.05],.15)}},throw:{d:.5,v:3,f(i,e){const n=Ue(i,.005,.42),s=de(i,"bandpass",900,1.5),r=i.createGain();r.gain.value=.5;const a=Be(i,"sine",14,14,.005,.45),o=i.createGain();o.gain.value=.5,a.connect(o),o.connect(r.gain),J(n,s,r,Q(i,.005,.12,.6,.3),e)}},shotgun:{d:.5,v:3,f(i,e){J(Ue(i,.005,.3),de(i,"lowpass",3200,.7,400,.005,.25),Q(i,.005,.001,.9,.26),e),ft(i,e,.005,150,45,.25,.9,3),J(Be(i,"square",1800,250,.005,.12),de(i,"lowpass",4e3),Q(i,.005,.001,.18,.12),e)}},laser:{d:.4,v:4,f(i,e){const n=.9+je()*.2;J(Be(i,"square",2600*n,300,.005,.18),de(i,"lowpass",5e3),Q(i,.005,.001,.22,.18),e),J(Be(i,"sawtooth",1300*n,150,.005,.15),Q(i,.005,.001,.14,.15),e),ft(i,e,.005,120,60,.12,.5)}},minigun:{d:.5,v:2,f(i,e){for(let t=0;t<5;t++){const n=.005+t*.058;J(Be(i,"square",1100,350,n,.05),de(i,"lowpass",4e3),Q(i,n,.001,.18,.05),e),J(Ue(i,n,.04),de(i,"highpass",1500),Q(i,n,.001,.25,.03),e),ft(i,e,n,110,60,.05,.35)}}},zapHit:{d:.3,v:4,f(i,e){J(Ue(i,.005,.12),de(i,"highpass",1800),Q(i,.005,.001,.45,.1),e),J(Be(i,"sine",900,160,.005,.12),Q(i,.005,.001,.35,.12),e)}},magic:{d:.8,v:3,f(i,e){const n=Zt(i,e,.45,1.2);for(const s of[520,780,1040,1560]){const r=Be(i,"sine",s,s*1.6,.005,.45),a=Be(i,"sine",9,9,.005,.5),o=i.createGain();o.gain.value=15,a.connect(o),o.connect(r.frequency);const l=Q(i,.005,.06,.08,.38);J(r,l),l.connect(e),l.connect(n)}J(Ue(i,.005,.4),de(i,"highpass",6e3),Q(i,.005,.05,.12,.33),e)}},magicHit:{d:.7,v:3,f(i,e){J(Ue(i,.005,.4),de(i,"bandpass",700,3,200,.005,.35),Q(i,.005,.001,.9,.35),e),J(Be(i,"sine",420,90,.005,.35),Q(i,.005,.001,.5,.33),e),Fn(i,e,.005,[2200,3300],[.3,.25],.05)}},deathHuman:{d:.7,v:4,f(i,e){const t=.1+je()*.05;J(Ue(i,t,.3,"pink"),de(i,"lowpass",420),Q(i,t,.004,1,.26),e),ft(i,e,t,75,38,.2,.7),J(Ue(i,.01,.25),de(i,"bandpass",1500,1),Q(i,.01,.03,.22,.2),e);for(const n of[.14,.2,.27])Fn(i,e,t+n-.1,[2300+je()*300,3400],[.07,.05],.06)}},deathRobot:{d:1,v:3,f(i,e){Fn(i,e,.01,[140,310,520,890,1300],[.9,.7,.5,.35,.25],.28),J(Ue(i,.01,.35),de(i,"lowpass",2500),Q(i,.01,.001,.8,.3),e);const n=i.createOscillator();n.type="square";for(let s=0;s<16;s++)n.frequency.setValueAtTime(300+je()*1700,.01+s*.03);n.start(.01),n.stop(.01+.5),J(n,de(i,"highpass",800),Q(i,.01,.001,.14,.45),e)}},deathAlien:{d:.8,v:3,f(i,e){const n=i.createBiquadFilter();n.type="bandpass",n.Q.value=7,n.frequency.setValueAtTime(300,.01),n.frequency.exponentialRampToValueAtTime(1400,.01+.12),n.frequency.exponentialRampToValueAtTime(180,.01+.5),J(Ue(i,.01,.55),n,Q(i,.01,.01,1.2,.45),e);const s=Be(i,"sine",90,60,.01,.45),r=i.createGain(),a=Be(i,"sine",18,18,.01,.45),o=i.createGain();o.gain.value=.5,r.gain.value=.5,a.connect(o),o.connect(r.gain),J(s,r,Q(i,.01,.01,.6,.4),e),J(Ue(i,.01,.25),de(i,"lowpass",700),Q(i,.01,.001,.5,.2),e)}},deploy:{d:.7,v:3,f(i,e){ft(i,e,.005,120,40,.3,.9,2),J(Ue(i,.005,.45,"pink"),de(i,"lowpass",900),Q(i,.005,.01,.6,.38),e),J(Be(i,"sine",600,1300,.005,.3),Q(i,.005,.02,.1,.26),e)}},deployBig:{d:1.2,v:2,f(i,e){Vi.deploy.f(i,e);const t=.05,n=Zt(i,e,.35);for(const s of[146.8,220]){const r=Q(i,t,.12,.12,.6,.25);J(Be(i,"sawtooth",s,s*.99,t,1),de(i,"lowpass",400,1,1600,t,.3),r),r.connect(e),r.connect(n)}}},boulder:{d:2.3,v:2,f(i,e){J(Be(i,"sine",1500,300,.01,.85),Q(i,.01,.2,.12,.65),e);const t=.9;J(Ue(i,t,1.3,"brown"),de(i,"lowpass",700),Q(i,t,.002,1.3,1.2),e),ft(i,e,t,70,28,1,1.1,3),J(Ue(i,t,.5),de(i,"bandpass",2500,1),Q(i,t,.01,.4,.45),e)}},arrows:{d:2,v:2,f(i,e){for(let t=0;t<12;t++){const n=je()*.55;sr(i,e,n,.25,4200,2200,3,.08)}for(let t=0;t<14;t++){const n=.7+je()*.9;J(Ue(i,n,.05),de(i,"bandpass",1300+je()*600,2),Q(i,n,.001,.35,.05),e),ft(i,e,n,220,110,.06,.3)}}},orbital:{d:2.2,v:2,f(i,e){J(Be(i,"sawtooth",180,2200,.01,1),de(i,"lowpass",3e3),Q(i,.01,.8,.22,.2),e);const t=1.05,n=Zt(i,e,.4,2),s=Ue(i,t,.8),r=Q(i,t,.002,1.1,.7);J(s,de(i,"lowpass",5e3,.7,300,t,.6),r,e),r.connect(n),ft(i,e,t,85,28,1,1.1,4),Fn(i,e,t,[880,1320,1760],[.5,.4,.3],.1)}},acid:{d:2,v:2,f(i,e){for(let t=0;t<28;t++){const n=je()*1.3,s=260+je()*700;J(Be(i,"sine",s,s*2.2,n,.06),Q(i,n,.003,.18,.05),e)}J(Ue(i,.05,1.4),de(i,"bandpass",3e3,.7),Q(i,.05,.2,.28,1.1),e)}},fortShot:{d:.7,v:3,f(i,e){ft(i,e,.005,95,34,.42,1.1,5),J(Ue(i,.005,.4),de(i,"lowpass",1800,.7,260,.005,.35),Q(i,.005,.001,.9,.35),e),J(Ue(i,.005,.05),de(i,"highpass",2500),Q(i,.005,.001,.35,.04),e)}},impactMid:{d:.45,v:3,f(i,e){ft(i,e,.004,135,52,.17,.9,4),J(Ue(i,.004,.09),de(i,"bandpass",1700+je()*600,.9),Q(i,.004,.001,.55,.07),e),J(Ue(i,.004,.025),de(i,"highpass",4200),Q(i,.004,.001,.4,.02),e)}},impactHeavy:{d:1.1,v:3,f(i,e){const n=Zt(i,e,.22,.9);ft(i,e,.004,92,30,.42,1.2,7),ft(i,n,.004,92,30,.3,.5),J(Ue(i,.004,.32,"brown"),de(i,"lowpass",1400,.8,300,.004,.3),Q(i,.004,.001,1,.3),e),J(Ue(i,.004,.05),de(i,"bandpass",2600,1.2),Q(i,.004,.001,.5,.04),e);for(let s=0;s<5;s++){const r=.05+je()*.25;J(Ue(i,r,.03),de(i,"bandpass",900+je()*2200,3),Q(i,r,.001,.22,.025),e)}}},impactMega:{d:2,v:2,f(i,e){const n=Zt(i,e,.38,1.8);ft(i,e,.004,70,24,.8,1.4,9),ft(i,n,.004,70,24,.6,.7),J(Ue(i,.004,.9,"brown"),de(i,"lowpass",2200,.7,180,.004,.8),Q(i,.004,.002,1.1,.8),e),J(Ue(i,.004,.7),de(i,"lowpass",3e3,.6,200,.004,.6),Q(i,.004,.002,.5,.6),n),J(Ue(i,.004,.06),de(i,"highpass",3e3),Q(i,.004,.001,.7,.05),e),Fn(i,n,.01,[110,233,377].map(s=>s*(.9+je()*.2)),[.9,.6,.4],.18);for(let s=0;s<8;s++){const r=.08+je()*.5;J(Ue(i,r,.04),de(i,"bandpass",700+je()*2500,3),Q(i,r,.001,.2,.03),e)}}},fortHit:{d:.6,v:3,f(i,e){J(Ue(i,.005,.35,"brown"),de(i,"lowpass",900),Q(i,.005,.001,1,.3),e);for(const n of[.03,.08,.14,.2])J(Ue(i,.005+n,.08),de(i,"bandpass",1300+je()*900,1.5),Q(i,.005+n,.001,.3,.06),e);ft(i,e,.005,70,45,.25,.6)}},fortDown:{d:3.6,v:1,f(i,e){const n=Zt(i,e,.5,2.5),s=Q(i,.01,.002,1.5,2.6);J(Ue(i,.01,2.8,"brown"),de(i,"lowpass",1400,.7,140,.01,2.4),s,e),s.connect(n),ft(i,e,.01,55,24,2,1.3,4);for(let r=0;r<16;r++){const a=.1+je()*1.8;J(Ue(i,a,.1),de(i,"bandpass",1800+je()*2500,2),Q(i,a,.001,.22,.08),e)}}},surge:{d:3,v:1,f(i,e){const t=Zt(i,e,.6,2.5);ft(i,e,.01,52,28,1.8,1.1,2);const n=Ue(i,.05,1.6),s=Q(i,.05,.9,.35,.7);J(n,de(i,"bandpass",200,2,3200,.05,1.2),s,e),s.connect(t);for(const r of[62,66,69,74]){const a=Q(i,.3,.25,.08,1.8,.4);J(Be(i,"sawtooth",at(r),at(r),.3,2.6),de(i,"lowpass",2200),a),a.connect(e),a.connect(t)}}},freeze:{d:1.8,v:2,f(i,e){const t=Zt(i,e,.5,2);sr(i,e,.01,.5,6e3,900,2,.35);const n=.3;ft(i,e,n,160,60,.2,.6,3);for(let s=0;s<16;s++){const r=n+je()*.5,a=2200+je()*5200,o=Q(i,r,.001,.09,.25+je()*.5);J(Be(i,"sine",a,a*1.01,r,.8),o),o.connect(e),o.connect(t)}J(Ue(i,n,.9),de(i,"highpass",5500),Q(i,n,.01,.12,.8),e)}},heal:{d:2,v:2,f(i,e){const t=Zt(i,e,.55,2.2);[72,76,79,84,88].forEach((r,a)=>{const o=.02+a*.07,l=Q(i,o,.01,.13,1);J(Be(i,"sine",at(r),at(r),o,1.2),l),l.connect(e),l.connect(t)});const n=Ue(i,.02,1.2),s=Q(i,.02,.4,.1,.8);J(n,de(i,"bandpass",2e3,1,6e3,.02,1),s),s.connect(t)}},chain:{d:1.4,v:3,f(i,e){const n=Zt(i,e,.35,1.4);for(let s=0;s<7;s++){const r=.005+s*.06+je()*.02,a=Q(i,r,.001,.5,.09);J(Ue(i,r,.12),de(i,"bandpass",2500+je()*3e3,.8),a),a.connect(e),a.connect(n),J(Be(i,"sawtooth",70+je()*40,50,r,.1),de(i,"lowpass",1800),Q(i,r,.001,.25,.08),e)}ft(i,e,.005,120,40,.5,.8,4)}},bomb:{d:1.2,v:3,f(i,e){ft(i,e,.005,80,26,.7,1.2,5),J(Ue(i,.005,.8,"brown"),de(i,"lowpass",2400,.7,200,.005,.7),Q(i,.005,.001,1.1,.7),e);for(let n=0;n<6;n++){const s=.05+je()*.4;J(Ue(i,s,.06),de(i,"bandpass",2e3+je()*2500,2),Q(i,s,.001,.15,.05),e)}}},newCard:{d:2.6,v:1,f(i,e){const t=Zt(i,e,.5,2.2);sr(i,e,.01,.7,300,5e3,1.5,.25),ft(i,e,.7,70,30,.8,1,3),[60,64,67,72,76,79,84].forEach((n,s)=>{const r=.7+s*.06,a=Q(i,r,.005,.12,1.3);J(Be(i,"triangle",at(n),at(n),r,1.5),a),a.connect(e),a.connect(t)});for(let n=0;n<12;n++)Fn(i,t,.8+n*.08,[3e3+je()*3e3],[.3],.06)}},multi:{d:1.6,v:1,f(i,e){const t=Zt(i,e,.45,1.6);[67,71,74,79].forEach((n,s)=>{const r=s*.05,a=Q(i,r,.01,.12,.9,.1);J(Be(i,"sawtooth",at(n),at(n),r,1.1),de(i,"lowpass",3e3),a),a.connect(e),a.connect(t)}),ft(i,e,.005,90,40,.4,.8,3)}},riftGain:{d:3,v:1,f(i,e){Zf(i,e,[62,69,74,78],[700,1150])}},riftLoss:{d:3,v:1,f(i,e){Zf(i,e,[50,53,57,62],[500,900])}},coin:{d:.6,v:3,f(i,e){[0,.06,.12].forEach((t,n)=>Fn(i,e,.005+t,[2100*(1+n*.12),3150*(1+n*.12)],[.3,.22],.16))}},click:{d:.12,v:2,f(i,e){J(Be(i,"sine",1500,1100,.002,.05),Q(i,.002,.001,.25,.05),e),J(Be(i,"sine",2600,2600,.002,.03),Q(i,.002,.001,.08,.03),e)}},card:{d:.3,v:2,f(i,e){for(const t of[660,990])J(Be(i,"triangle",t,t*1.02,.003,.2),Q(i,.003,.002,.18,.16),e);sr(i,e,.003,.1,2e3,5e3,1,.08)}},error:{d:.35,v:1,f(i,e){for(const t of[.005,.14])J(Be(i,"square",180,170,t,.1),de(i,"lowpass",1200),Q(i,t,.001,.22,.1),e)}},tick:{d:.12,v:2,f(i,e){J(Be(i,"sine",1e3,760,.002,.05),Q(i,.002,.001,.35,.05),e),J(Ue(i,.002,.03),de(i,"bandpass",2500,2),Q(i,.002,.001,.2,.02),e)}},voHit:{d:2.8,v:1,f(i,e){const t=Zt(i,e,.55,2.4);ft(i,e,0,92,30,1.1,1,2.5);for(const[n,s]of[[55,.22],[82.4,.15],[110,.12],[164.8,.06],[220,.03]]){const r=Be(i,"sawtooth",n,n*.985,0,2.3),a=de(i,"lowpass",1600,.8,240,.01,1.9),o=Q(i,0,.025,s,1.5,.35);J(r,a,o),o.connect(e),o.connect(t)}sr(i,t,0,1.3,7e3,1400,.6,.22),J(Ue(i,0,.25),de(i,"highpass",3e3),Q(i,0,.002,.25,.22),e)}},horn:{d:2.4,v:1,f(i,e){const t=Zt(i,e,.45,2.2);for(const[n,s]of[[146.8,.16],[220,.12],[293.7,.05]]){const r=Be(i,"sawtooth",n,n,.05,1.9),a=Be(i,"sine",5,5,.05,1.9),o=i.createGain();o.gain.value=n*.006,a.connect(o),o.connect(r.frequency);const l=i.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(300,.05),l.frequency.exponentialRampToValueAtTime(1800,.4),l.frequency.exponentialRampToValueAtTime(900,1.6);const c=Q(i,.05,.18,s,.9,.8);J(r,l,c),c.connect(e),c.connect(t)}}},victory:{d:3.2,v:1,f(i,e){const t=Zt(i,e,.4,2),n=[[0,62,.18],[.18,66,.18],[.36,69,.18],[.54,74,1.6],[.54,69,1.6],[.54,66,1.6]];for(const[s,r,a]of n)for(const o of[.997,1.003]){const l=Q(i,s+.01,.03,.07,a,a*.4);J(Be(i,"sawtooth",at(r)*o,at(r)*o,s,a*1.6),de(i,"lowpass",2400),l),l.connect(e),l.connect(t)}for(const s of[0,.36,.54,.6,.66])ft(i,e,s+.01,90,55,.4,.5,2)}},defeat:{d:3.2,v:1,f(i,e){const t=Zt(i,e,.5,2.4);[[0,57,.6],[.6,53,.6],[1.2,50,1.6]].forEach(([n,s,r])=>{const a=Q(i,n+.02,.08,.09,r,r*.3);J(Be(i,"sawtooth",at(s),at(s),n,r*1.6),de(i,"lowpass",900),a),a.connect(e),a.connect(t)}),ft(i,e,1.2,70,40,.9,.7,2)}},chest:{d:1.6,v:1,f(i,e){J(Be(i,"sawtooth",120,80,.01,.35),de(i,"bandpass",600,4),Q(i,.01,.05,.2,.3),e),Vi.magic.f(i,e);for(let t=0;t<8;t++)Fn(i,e,.3+t*.07,[2e3+t*180,3e3+t*250],[.25,.2],.1)}},upgrade:{d:1.4,v:1,f(i,e){const t=Zt(i,e,.4);[62,66,69,74,78].forEach((n,s)=>{const r=s*.08,a=Q(i,r+.005,.005,.16,.6);J(Be(i,"triangle",at(n),at(n),r,.7),a),a.connect(e),a.connect(t)})}},bird:{d:.8,v:4,f(i,e){const t=2+Math.floor(je()*3),n=2600+je()*1400;for(let s=0;s<t;s++){const r=s*(.09+je()*.05),a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(n*(1.3+je()*.3),r+.04),a.frequency.exponentialRampToValueAtTime(n*.9,r+.08),a.start(r),a.stop(r+.1),J(a,Q(i,r,.005,.12,.07),e)}}}};function Zf(i,e,t,n){const s=Zt(i,e,.6,2.4),r=i.createGain();r.gain.value=1,r.connect(e),r.connect(s);for(const a of t)for(const o of[.996,1.004]){const l=Be(i,"sawtooth",at(a)*o,at(a)*o,.01,2.6),c=Q(i,.01,.5,.05,1.5,.5);l.connect(c);for(const h of n){const u=de(i,"bandpass",h,5);c.connect(u),u.connect(r)}}}const OM=96,zn=60/OM,Rn=zn*4,Lr=16,jl=Rn*Lr,BM=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[46,50,53],[43,46,50],[45,49,52]],Pa=i=>BM[Math.floor(i/2)%8],zM=[[8,0,74,1.5],[8,1.5,72,.5],[8,2,69,2],[9,0,70,1],[9,1,69,1],[9,2,67,2],[10,0,65,1.5],[10,1.5,67,.5],[10,2,69,2],[11,0,72,2],[11,2,69,2],[12,0,74,1],[12,1,76,1],[12,2,77,2],[13,0,74,2],[13,2,70,2],[14,0,70,1],[14,1,72,1],[14,2,74,2],[15,0,73,3],[15,3,69,1]];function HM(i,e){const t=Zt(i,e,.35,2.4),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Lr;s+=2){const r=Pa(s),a=s*Rn;for(const o of r)for(const l of[.996,1.004]){const c=Q(i,a,.8,.028,1.2,Rn*2-1.3);J(Be(i,"sawtooth",at(o+12)*l,at(o+12)*l,a,Rn*2+1.5),de(i,"lowpass",1e3,.7),c),n(c)}for(const o of[0,2,4,6]){const l=a+o*zn,c=Q(i,l,.01,.16,.9);J(Be(i,"triangle",at(r[0]-12),at(r[0]-12),l,1),c,e)}}for(let s=0;s<Lr;s++){const r=Pa(s);[r[0]+12,r[2]+12,r[0]+24,r[1]+24,r[2]+12,r[0]+24,r[1]+12,r[2]+12].forEach((o,l)=>{const c=s*Rn+l*zn/2,h=Q(i,c,.003,.055,.55);J(Be(i,"sine",at(o),at(o),c,.6),h),n(h);const u=Q(i,c,.003,.015,.25);J(Be(i,"triangle",at(o)*2,at(o)*2,c,.3),u,e)});for(const o of[1,3]){const l=s*Rn+o*zn;ft(i,e,l,170,95,.14,.12),J(Ue(i,l,.1),de(i,"bandpass",320,1),Q(i,l,.001,.08,.08),e)}for(let o=0;o<8;o++){const l=s*Rn+o*zn/2;J(Ue(i,l,.06),de(i,"highpass",7e3),Q(i,l,.004,o%2?.02:.035,.05),e)}}for(const[s,r,a,o]of zM){const l=s*Rn+r*zn,c=o*zn,h=Be(i,"sine",at(a),at(a),l,c+.4),u=Be(i,"sine",5.2,5.2,l,c+.4),f=i.createGain();f.gain.value=at(a)*.004,u.connect(f),f.connect(h.frequency);const d=Q(i,l,.06,.07,.35,Math.max(0,c-.3));J(h,d),n(d);const g=Q(i,l,.06,.012,.3,Math.max(0,c-.3));J(Be(i,"triangle",at(a)*2,at(a)*2,l,c+.4),g,e)}}function GM(i,e){const t=Zt(i,e,.3,1.8),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Lr;s++){const r=s*Rn,a=Pa(s);for(const[o,l]of[[0,1],[1.5,.6],[2,.8],[3,.7],[3.5,.55]]){const c=r+o*zn;ft(i,e,c,68,38,.5,.55*l,3),J(Ue(i,c,.25,"pink"),de(i,"lowpass",450),Q(i,c,.001,.35*l,.22),e)}if(s%4===3)for(let o=0;o<8;o++){const l=r+2*zn+o*zn/4;ft(i,e,l,120+o*12,70,.15,.18+o*.03,2)}for(let o=0;o<16;o++){const l=r+o*zn/4,c=o%4===2?a[0]:a[0]-12,h=Q(i,l,.003,.06,.11);J(Be(i,"sawtooth",at(c),at(c),l,.15),de(i,"lowpass",1500),h,e)}if(s%2===0)for(const o of[0,1.5]){const l=r+o*zn;for(const c of a){const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(400,l),h.frequency.exponentialRampToValueAtTime(2400,l+.06),h.frequency.exponentialRampToValueAtTime(600,l+.4);const u=Q(i,l,.01,.05,.38);J(Be(i,"sawtooth",at(c+12),at(c+12),l,.5),h,u),n(u)}}if(s%4===0){const o=Q(i,r,.002,.12,1.6);J(Ue(i,r,1.8),de(i,"highpass",5e3),o),n(o)}if(s%4===3){const o=i.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.09,r+Rn),J(Ue(i,r,Rn),de(i,"highpass",4e3),o,e)}}}function VM(i,e){const t=Zt(i,e,.5,3),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Lr;s+=2){const r=Pa(s),a=s*Rn;for(const l of r)for(const c of[.995,1.005]){const h=Q(i,a,1.4,.03,1.6,Rn*2-2);J(Be(i,"sawtooth",at(l+12)*c,at(l+12)*c,a,Rn*2+2),de(i,"lowpass",800,.7),h),n(h)}const o=Q(i,a,.02,.2,2.5);J(Be(i,"triangle",at(r[0]-12),at(r[0]-12),a,3),o,e),ft(i,e,a,62,40,1.2,.35,2)}for(let s=0;s<Lr;s++){const r=Pa(s);[0,1.5,3].forEach((a,o)=>{const l=s*Rn+a*zn,c=[r[2]+24,r[1]+24,r[0]+24][o],h=Q(i,l,.003,.05,1.1);J(Be(i,"sine",at(c),at(c),l,1.2),h),n(h)})}}function WM(i,e){const t=Ue(i,0,12.5,"pink"),n=i.createBiquadFilter();n.type="bandpass",n.Q.value=.5;const s=i.createGain();s.gain.setValueAtTime(.25,0);for(let r=0;r<=12;r++)n.frequency.linearRampToValueAtTime(350+je()*500,r),s.gain.linearRampToValueAtTime(.18+je()*.25,r);J(t,n,s,e)}async function ta(i,e,t=1,n=0){const s=Math.ceil((e+n)*xi),r=new OfflineAudioContext(t,s,xi),a=r.createGain();a.connect(r.destination),i(r,a);const o=await r.startRendering();if(n){const l=Math.floor(e*xi),c=Math.floor(n*xi),h=new AudioBuffer({length:l,numberOfChannels:t,sampleRate:xi});for(let u=0;u<t;u++){const f=o.getChannelData(u),d=h.getChannelData(u);d.set(f.subarray(0,l));for(let g=0;g<c&&g<l;g++)d[g]+=f[l+g]}return Jf(h,.85),h}return Jf(o,.9),o}function Jf(i,e){let t=0;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)t=Math.max(t,Math.abs(r[a]))}if(t<1e-4)return;const n=e/t;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)r[a]*=n}}const $M={impactMid:.45,impactHeavy:.7,impactMega:.95,swing:.35,swingHeavy:.45,clang:.4,chop:.45,slash:.38,thud:.4,punch:.5,punchMetal:.5,ice:.45,bow:.35,arrowHit:.3,throw:.35,shotgun:.45,laser:.32,minigun:.35,zapHit:.28,magic:.4,magicHit:.4,deathHuman:.5,deathRobot:.5,deathAlien:.5,deploy:.6,deployBig:.75,boulder:.9,arrows:.8,orbital:.9,acid:.75,fortShot:.5,fortHit:.6,fortDown:1,surge:.85,riftGain:.7,riftLoss:.6,coin:.5,click:.5,card:.5,error:.5,tick:.6,horn:.8,voHit:.85,victory:.9,defeat:.8,chest:.8,upgrade:.7,bird:.12,freeze:.8,heal:.7,chain:.85,bomb:.7,newCard:.9,multi:.7},XM={impactMid:.07,impactHeavy:.1,impactMega:.16,swing:.05,clang:.06,chop:.06,punch:.06,laser:.04,minigun:.08,arrowHit:.05,zapHit:.05,deathHuman:.08,bow:.05},ve={ctx:null,buf:{},ready:!1,loading:null,set:(()=>{try{return Object.assign({sfx:.9,music:.55},JSON.parse(localStorage.getItem("rl_snd")||"{}"))}catch{return{sfx:.9,music:.55}}})(),lis:{x:0,z:0,rx:1,rz:0,range:60},last:{},voices:0,mus:null,musWant:"off",intensity:0,save(){try{localStorage.setItem("rl_snd",JSON.stringify(this.set))}catch{}this.apply()},apply(){this.ctx&&(this.sfxBus.gain.value=this.set.sfx,this.musBus.gain.value=this.set.music,this.ambBus.gain.value=this.set.sfx*.6)},build(i){if(this.loading)return this.loading;const e=Object.keys(Vi);let t=0;const n=e.reduce((s,r)=>s+Vi[r].v,0);return this.loading=(async()=>{for(const s of e){this.buf[s]=[];for(let r=0;r<Vi[s].v;r++){try{this.buf[s].push(await ta(Vi[s].f,Vi[s].d))}catch(a){console.warn("ses",s,a)}i==null||i(++t/n)}}this.ready=!0,this.buf.musMenu=[await ta(VM,jl,2,3)],this.buf.musBase=[await ta(HM,jl,2,3)],this.buf.musBattle=[await ta(GM,jl,2,3)],this.buf.wind=[await ta(WM,12,1,.5)],this.ctx&&this.musWant!=="off"&&this.music(this.musWant,!0)})(),this.loading},unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const e=this.ctx=new i({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=6,t.ratio.value=12,t.attack.value=.003,t.release.value=.15,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(t),this.sfxBus=e.createGain(),this.musBus=e.createGain(),this.ambBus=e.createGain();for(const s of[this.sfxBus,this.musBus,this.ambBus])s.connect(this.master);this.apply();const n=e.createBufferSource();n.buffer=e.createBuffer(1,1,xi),n.connect(e.destination),n.start(),this.musWant!=="off"&&this.music(this.musWant,!0),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})},listener(i,e,t,n,s){const r=this.lis;r.x=i,r.z=e,r.rx=t,r.rz=n,r.range=s},play(i,e=null,t=1,n=1){const s=this.ctx,r=this.buf[i];if(!s||!(r!=null&&r.length)||s.state!=="running"||this.set.sfx<=0)return;const a=s.currentTime,o=i;if(a-(this.last[o]||-1)<(XM[i]??.03)||this.voices>30)return;let l=($M[i]??.5)*t,c=0;if(e){const d=e.x-this.lis.x,g=e.z-this.lis.z,v=Math.hypot(d,g);if(l*=Math.max(0,1-Math.max(0,v-10)/this.lis.range),l<.02)return;c=Math.max(-.8,Math.min(.8,(d*this.lis.rx+g*this.lis.rz)/22))}this.last[o]=a;const h=s.createBufferSource();h.buffer=r[Math.floor(Math.random()*r.length)],h.playbackRate.value=n*(.94+Math.random()*.12);const u=s.createGain();u.gain.value=l;const f=s.createStereoPanner();f.pan.value=c,h.connect(u),u.connect(f),f.connect(this.sfxBus),h.start(),this.voices++,h.onended=()=>{this.voices--}},music(i,e){if(i===this.musWant&&!e)return;this.musWant=i;const t=this.ctx;if(!t)return;const n=t.currentTime;if(this.mus){const l=this.mus;for(const c of l.gains)c.gain.cancelScheduledValues(n),c.gain.setTargetAtTime(1e-4,n,.5);setTimeout(()=>l.srcs.forEach(c=>{try{c.stop()}catch{}}),2500),this.mus=null}if(i==="off")return;const s=i==="menu"?["musMenu"]:["musBase","musBattle"];if(!s.every(l=>this.buf[l]))return;const r=[],a=[],o=n+.1;if(s.forEach((l,c)=>{const h=t.createBufferSource();h.buffer=this.buf[l][0],h.loop=!0;const u=t.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.setTargetAtTime(c===0?.8:1e-4,o,.8),h.connect(u),u.connect(this.musBus),h.start(o),r.push(h),a.push(u)}),this.mus={kind:i,srcs:r,gains:a},i==="battle"&&this.buf.wind&&!this.windSrc){const l=t.createBufferSource();l.buffer=this.buf.wind[0],l.loop=!0;const c=t.createGain();c.gain.value=.25,l.connect(c),c.connect(this.ambBus),l.start(),this.windSrc=l}},setIntensity(i){this.intensity+=(i-this.intensity)*.05;const e=this.mus;!e||e.kind!=="battle"||!this.ctx||(e.gains[1].gain.setTargetAtTime(1e-4+this.intensity*.95,this.ctx.currentTime,.4),e.gains[0].gain.setTargetAtTime(.8-this.intensity*.25,this.ctx.currentTime,.4))},duck(i=2,e=.35){if(!this.ctx)return;const t=this.musBus.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.set.music*e,n,.08),t.setTargetAtTime(this.set.music,n+i,.4)},stinger(i){this.music("off"),setTimeout(()=>this.play(i),250)}},qM={start:{tr:"Savaş başladı! Ordunu sahaya sür!",en:"The battle has begun! Send in your army!",p:3,cd:999},attack:{tr:"Saldırı altındayız! Çabuk asker gönder!",en:"We are under attack! Send troops, now!",p:4,cd:22},push:{tr:"Düşman yaklaşıyor! Hattı tut!",en:"The enemy approaches! Hold the line!",p:2,cd:28},energy:{tr:"Enerjin doldu! Asker göndermen lazım!",en:"Energy is full! Deploy your troops!",p:1,cd:30},riftWin:{tr:"Kırık bizim! Gücü hisset!",en:"The Rift is ours! Feel the power!",p:3,cd:12},riftLost:{tr:"Kırık düştü! Geri al onu!",en:"We lost the Rift! Take it back!",p:3,cd:12},surge:{tr:"Çağ dalgası! Hepsini ez!",en:"Era surge! Crush them all!",p:3,cd:15},fortLow:{tr:"Kalemiz düşmek üzere! Savun!",en:"Our fort is falling! Defend it!",p:5,cd:999},enemyLow:{tr:"Düşman kalesi çöküyor! Son darbeyi vur!",en:"The enemy fort is crumbling! Finish it!",p:4,cd:999},last30:{tr:"Son otuz saniye! Her şeyini ortaya koy!",en:"Thirty seconds left! Give it everything!",p:4,cd:999},overtime:{tr:"Uzatma! İlk darbe kazandırır!",en:"Overtime! First strike wins!",p:5,cd:999},rampage:{tr:"Katliam! Durma, devam et!",en:"Rampage! Keep pushing!",p:2,cd:20},victory:{tr:"Zafer senin, komutan!",en:"Victory is yours, commander!",p:6,cd:0},defeat:{tr:"Bu sefer yenildik. Yeniden toparlan!",en:"We fell this time. Regroup!",p:6,cd:0}},KM=5,Yt={on:(()=>{try{return localStorage.getItem("rl_vo")!=="0"}catch{return!0}})(),lang:"tr",last:{},lastAny:-99,busyUntil:0,curP:0,el:null,setOn(i){this.on=i;try{localStorage.setItem("rl_vo",i?"1":"0")}catch{}},reset(){this.last={},this.lastAny=-99,this.busyUntil=0},now:()=>performance.now()/1e3,say(i,e){const t=qM[i];if(!t||!this.on)return!1;const n=this.now();if(n-(this.last[i]??-999)<t.cd||n<this.busyUntil&&t.p<=this.curP||n-this.lastAny<KM&&t.p<4)return!1;this.last[i]=this.lastAny=n,this.curP=t.p;const s=this.lang==="en"?t.en:t.tr;return this.callout(s,t.p),ve.play("voHit",null,t.p>=4?1:.75),this.busyUntil=n+2.6,!0},callout(i,e){this.el||(this.el=document.createElement("div"),this.el.id="vo",document.body.appendChild(this.el));const t=this.el;t.className="",t.offsetWidth,t.innerHTML=`<i>⚔️</i><b>${i}</b>`,t.className="show"+(e>=4?" hot":"")}},On=new E,xo=1.42;let Zl=null;function YM(){if(Zl)return Zl;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,0.10)"),t.addColorStop(.62,"rgba(255,255,255,0.28)"),t.addColorStop(.78,"rgba(255,255,255,1)"),t.addColorStop(.86,"rgba(255,255,255,0.9)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Zl=new Da(i)}const Qf=[];function jM(i){return Qf[i]||(Qf[i]=new Wt({map:YM(),color:[4895999,16728128][i],transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:hn}))}const ed=[3112447,16724016],hr=[3843839,16730698],ZM={"kok:piyade":["swing","chop","blunt"],"kok:nisanci":["throw","chop","blunt"],"kok:sok":["swingHeavy","chop","blunt"],"kok:parali":["swingHeavy","chop","blunt"],"demir:piyade":["swing","clang","metal"],"demir:nisanci":["bow","arrowHit","arrow"],"demir:sok":["swingHeavy","clang","metal"],"demir:parali":["swing","slash","metal"],"yildiz:piyade":["shotgun","zapHit","zap"],"yildiz:nisanci":["laser","zapHit","zap"],"yildiz:sok":["minigun","zapHit","zap"],"yildiz:parali":["swingHeavy","punchMetal","blunt"],"vael:piyade":["swing","thud","blunt"],"vael:nisanci":["magic","magicHit","magic"],"vael:sok":["swingHeavy","punch","blunt"],"vael:parali":["swingHeavy","ice","ice"],"gunes:piyade":["swing","clang","metal"],"gunes:nisanci":["magic","magicHit","magic"],"gunes:sok":["swingHeavy","clang","metal"],"gunes:parali":["swingHeavy","thud","blunt"]},JM={kok:"deathHuman",demir:"deathHuman",yildiz:"deathHuman",vael:"deathAlien",gunes:"deathHuman"},Cp={piyade:1,nisanci:1,sok:2,parali:3},sh={kok:16756832,demir:16773296,yildiz:9429247,vael:12946431,gunes:16765530},td=new Set(["CombatMech","Clanker"]),QM={kok:"boulder",demir:"arrow",yildiz:"bolt",vael:"orb",gunes:"sun"};class eb{constructor(e,t=160){const n=new mn(1,.17);n.translate(.5,0,0),this.bg=new Ds(n,new Wt({color:789012,transparent:!0,opacity:.75,depthTest:!1,fog:!1}),t),this.fg=new Ds(n,new Wt({color:16777215,depthTest:!1,fog:!1}),t);for(const s of[this.bg,this.fg])s.frustumCulled=!1,s.renderOrder=20,s.count=0,e.add(s);this.fg.setColorAt(0,new le),this.m=new He,this.s=new E,this.p=new E,this.c=new le,this.r=new E}draw(e,t){let n=0;this.r.set(1,0,0).applyQuaternion(t.quaternion);for(const[s,r,a,o,l]of e)this.p.copy(s).addScaledVector(this.r,-o/2),this.p.y+=r,this.bg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(o+.08,1.35,1))),this.p.addScaledVector(this.r,.04),this.fg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(Math.max(.001,o*a),1,1))),this.fg.setColorAt(n,this.c.set(l)),n++;this.bg.count=this.fg.count=n,this.bg.instanceMatrix.needsUpdate=this.fg.instanceMatrix.needsUpdate=!0,this.fg.instanceColor&&(this.fg.instanceColor.needsUpdate=!0)}}const nd={arrow:()=>new Te(new Ze(.03,.03,.9,5).rotateX(Math.PI/2),new Et({color:9071168})),axe:()=>new Te(new tt(.42,.08,.3),new Et({color:10132122,metalness:.6,roughness:.4})),bolt:()=>new Te(new kh(.07,.7,2,8).rotateX(Math.PI/2),new Wt({color:10477823,fog:!1})),orb:()=>new Te(new en(.22,14,10),new Wt({color:13802495,fog:!1})),sun:()=>{const i=new dn;i.add(new Te(new en(.2,14,10),new Wt({color:16774336,fog:!1})));const e=new Te(new en(.36,14,10),new Wt({color:16761402,transparent:!0,opacity:.45,blending:hn,depthWrite:!1,fog:!1}));return i.add(e),i},boulder:()=>new Te(new el(.45,1),new Et({color:9077626,roughness:.95,flatShading:!0})),bomb:()=>{const i=new dn;i.add(new Te(new en(.26,14,10),new Et({color:2763312,metalness:.5,roughness:.4})));const e=new Te(new en(.09,8,6),new Wt({color:16760896,fog:!1}));return e.position.y=.3,i.add(e),i}};let tb=1;const nb=new kr(.5,0),ib=new Et({color:12577535,emissive:2779802,emissiveIntensity:.5,transparent:!0,opacity:.45,roughness:.1,metalness:.2,flatShading:!0,depthWrite:!1});class Pp{constructor(e,t,n){this.scene=e,this.fx=t,this.opts=n;const s=n.rules||{};this.rules=s,this.M={...Vh,...s.M||{}},this.spellCost=s.spellCost||nl,this.fids=[n.me.fid,n.foe.fid],this.levels=[n.me.levels,n.foe.levels],this.mercs=[n.me.merc||Ho(n.me.fid),n.foe.merc||Ho(n.foe.fid)],this.spellIds=[n.me.spell||n.me.fid,n.foe.spell||n.foe.fid],this.units=[],this.projs=[],this.spells=[],this.events=[],this.time=n.tutorial?9999:this.M.time,this.overtime=!1,this.over=null,this.elapsed=0,this.energy=[this.M.eStart,this.M.eStart],this.riftK=0,this.riftOwner=-1,this.surge=[0,0],this.surgeT=[0,0],this.strikeT=0,this.stats=[{deployed:0,kills:0,rift:0,fortDmg:0,spells:0},{deployed:0,kills:0,rift:0,fortDmg:0,spells:0}],this.bars=new eb(e),this.forts=[0,1].map(r=>{const a=r===0?fi.fortZ:-21,o=Rp(this.fids[r],_t[this.fids[r]].color,a,r===0?1:-1,r===0?3843839:16730698);e.add(o.group);const l=this.M.fortHP*(r===1&&n.tutorial?.45:1);return{team:r,isFort:!0,alive:!0,pos:new E(0,0,a),hp:l,maxHp:l,cd:1,radius:this.M.fortRadius,model:o,fid:this.fids[r],smokeT:0,aimY:0}}),this.obstacles=[];for(let r=0;r<6;r++){const a=r/6*Math.PI*2+.26;this.obstacles.push({x:Math.cos(a)*4.9,z:Math.sin(a)*4.9,r:.55})}for(const[r,a]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])this.obstacles.push({x:r,z:a,r:.55})}emit(e,t){this.events.push({type:e,data:t})}dispose(){for(const e of this.units)this.b_rm(e.obj);for(const e of this.forts)this.b_rm(e.model.group);for(const e of this.projs)this.b_rm(e.mesh);for(const e of this.spells)e.mesh&&this.b_rm(e.mesh);this.b_rm(this.bars.bg),this.b_rm(this.bars.fg),this.units=[],this.projs=[],this.spells=[]}b_rm(e){this.scene.remove(e)}side(e){return e===0?1:-1}canDeploy(e,t){const n=t==="spell"?this.spellCost:lt[t].cost;return!this.over&&this.energy[e]>=n}clampDeploy(e,t,n,s){const r=this.side(e);if(s==="spell")return{x:yn.clamp(t,-15,15),z:yn.clamp(n,-26,26)};t=yn.clamp(t,-14.2,14.2);let a=n*r;a=yn.clamp(a,fi.deployZ,25.2),n=a*r;const o=this.forts[e].pos,l=Math.hypot(t-o.x,n-o.z);if(l<4.9){const c=4.9/Math.max(.01,l);t=o.x+(t-o.x)*c,n=o.z+(n-o.z)*c,Math.abs(n)>25.2&&(n=25.2*r)}return{x:t,z:n}}deploy(e,t,n,s){if(!this.canDeploy(e,t))return!1;const r=this.clampDeploy(e,n,s,t),a=this.fids[e];if(t==="spell")return this.energy[e]-=this.spellCost,this.castSpell(e,r.x,r.z),this.stats[e].spells++,!0;const o=Ir(a,t,this.levels[e][t]||1,this.mercs[e]);this.energy[e]-=o.cost;const l=o.count;return(l===1?[[0,0]]:l===2?[[-.75,0],[.75,0]]:l===3?[[0,-.6],[-.85,.5],[.85,.5]]:[[-.75,-.6],[.75,-.6],[-.75,.7],[.75,.7]]).forEach(([h,u],f)=>this.units.push(new sb(this,e,t,r.x+h,r.z+u*this.side(e),f*.08))),this.stats[e].deployed++,this.fx.ring(On.set(r.x,0,r.z),hr[e],t==="parali"||t==="sok"?3:2.2,.5),this.fx.dust(On.set(r.x,0,r.z),t==="parali"?16:9,.9,3),this.emit("deploy",{team:e,key:t,x:r.x,z:r.z}),!0}castSpell(e,t,n){const s=Vn[this.spellIds[e]],r={team:e,x:t,z:n,S:s,t:0,hits:0,next:s.delay,fid:this.fids[e],mesh:null};this.fx.ring(On.set(t,0,n),s.ally?8257456:hr[e],s.radius,.6,.7),s.kind==="boulder"&&(r.mesh=nd.boulder(),r.mesh.scale.setScalar(2.4),r.mesh.castShadow=!0,this.scene.add(r.mesh)),(s.kind==="laser"||s.kind==="sun")&&(r.mesh=new Te(new Ze(s.kind==="sun"?1.3:.9,s.kind==="sun"?1.9:.9,40,20,1,!0),new Wt({color:s.kind==="sun"?16765530:10479871,transparent:!0,opacity:0,blending:hn,depthWrite:!1,fog:!1})),r.mesh.position.set(t,20,n),this.scene.add(r.mesh)),this.spells.push(r),this.emit("spell",{team:e,kind:s.kind,x:t,z:n})}damage(e,t,n){if(!e.alive||this.over)return;let s=t,r=1;e.isUnit&&(n!=null&&n.isUnit)&&(r=eh(n.fid,n.role,e.fid,e.role),s*=r),n&&this.surgeT[n.team]>0&&(s*=this.M.surgeDmg),(n==null?void 0:n.blindT)>0&&(s*=.6),e.freezeT>0&&(s*=1.3),e.isFort&&(n!=null&&n.isUnit)&&n.stats.range>3&&(s*=.6),e.armor&&(s=Math.max(s*.3,s-e.armor));const a=Math.min(s,e.hp);e.hp-=s,e.hitT=.12,this.lastDmg=a,e.isFort&&(this.stats[1-e.team].fortDmg+=a,this.emit("fortHit",e)),r>1.2&&(n==null?void 0:n.team)===0&&this.emit("counter",{x:e.pos.x,z:e.pos.z,k:r}),e.hp<=0&&(e.hp=0,e.isUnit?(n&&this.stats[n.team].kills++,e.die()):this.fortDown(e))}fortDown(e){e.alive=!1,e.fallT=0,this.fx.explosion(e.pos.clone().setY(2),2.2),this.fx.explosion(e.pos.clone().add(On.set(2,1,1)),1.4),this.emit("fortDown",e),this.finish(1-e.team,"fort")}finish(e,t){this.over||(this.over={winner:e,why:t},this.emit("over",this.over))}fire(e,t,n,s,r){const a=this.projs.find(c=>!c.active&&c.kind===n)||(()=>{const c=nd[n]();this.scene.add(c);const h={mesh:c,kind:n};return this.projs.push(h),h})();n==="bolt"&&a.mesh.material.color.set(e.isFort?16773280:e.team===0?10477823:16751242),n==="boulder"&&a.mesh.scale.setScalar(e.isFort?1:.8);const o=r||e.pos.clone().setY(1.3),l=o.distanceTo(t.pos);Object.assign(a,{active:!0,from:o.clone(),target:t,dmg:s,att:e,t:0,dur:Math.max(.12,l/{arrow:24,axe:16,bolt:48,orb:17,boulder:15,bomb:13}[n])}),a.mesh.visible=!0,a.mesh.position.copy(o),n==="bolt"&&this.fx.flash(o,e.team===0?10477823:16756896,.9,.06)}update(e,t){if(this.over&&(e*=.35),this.elapsed+=e,!this.over&&!this.opts.paused){this.time-=e;const r=(this.overtime||!this.opts.tutorial&&this.time<60?this.M.eRegenOT:this.M.eRegen)*e;for(const a of[0,1])this.energy[a]=Math.min(this.M.eMax,this.energy[a]+r*(Mp[this.fids[a]].energy||1)*(a===1&&this.opts.tutorial&&!this.opts.foeActive?0:1));if(this.time<=0){const a=this.forts[0].hp/this.forts[0].maxHp,o=this.forts[1].hp/this.forts[1].maxHp;Math.abs(a-o)>.001?this.finish(a>o?0:1,"time"):this.overtime?this.finish(-1,"draw"):(this.overtime=!0,this.time=this.M.overtime,this.emit("overtime"))}}for(const s of this.units)s.update(e);for(const s of this.forts){if(!s.alive){s.fallT+=e,s.fallT<3&&(s.model.group.position.y=-s.fallT*1.4,s.model.group.rotation.z=s.fallT*.04,Math.random()<.4&&this.fx.smoke(s.pos.clone().setY(2+Math.random()*3),2,2.5,2,3814704,3));continue}if(s.freezeT>0){s.freezeT-=e;continue}s.cd-=e;const r=this.nearestEnemy(s,this.M.fortRange+s.radius,!0),a=s.model.turret;if(r){const l=s.model.group.worldToLocal(r.pos.clone());let h=Math.atan2(-l.x,-l.z)-a.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*Math.min(1,e*6),s.cd<=0&&Math.abs(h)<.5){s.cd=this.M.fortCd;const u=QM[s.fid],f=s.model.worldPt(s.model.muzzle);this.fire(s,r,u,this.M.fortDmg*(1+((this.levels[s.team].fort||1)-1)*.06),f),this.emit("fortShot",{f:s,kind:u,pos:f})}}else a.rotation.y+=e*.25;const o=s.hp/s.maxHp;if(s.smokeT-=e,o<.66&&s.smokeT<=0){s.smokeT=o<.33?.12:.3;const l=s.model.damagePts.slice(0,o<.33?3:1);for(const c of l){const h=s.model.worldPt(c);this.fx.smoke(h,1,1.3,1.6,3025447,2.6,.5),o<.4&&this.fx.fire(h,2,.8,1.8)}}s.hitT>0&&(s.hitT-=e)}for(const s of this.forts)if(s.alive)for(const r of s.model.fires)Math.random()<.5&&this.fx.fire(s.model.worldPt(r),1,.55,1.4);this.updateProjs(e),this.updateSpells(e),this.updateRift(e),this.units=this.units.filter(s=>!s.gone);const n=[];for(const s of this.units)s.alive&&s.ready&&n.push([s.pos,s.barY,s.hp/s.maxHp,s.role==="parali"||s.role==="sok"?1.25:.85,hr[s.team]]);for(const s of this.forts)s.alive&&n.push([s.pos,10.4,s.hp/s.maxHp,5.2,hr[s.team]]);this.bars.draw(n,t)}nearestEnemy(e,t,n=!1){let s=null,r=t;for(const a of this.units){if(!a.alive||!a.ready||a.team===e.team)continue;const o=Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-(e.radius||0);o<r&&(r=o,s=a)}if(!s&&!n){const a=this.forts[1-e.team];a.alive&&Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-a.radius<t&&(s=a)}return s}updateProjs(e){var t;for(const n of this.projs){if(!n.active)continue;n.t+=e;const s=Math.min(1,n.t/n.dur),r=On.copy(n.target.pos);r.y+=n.target.isFort?3:1.1;const a=n.mesh.position.clone();n.mesh.position.lerpVectors(n.from,r,s);const o=n.kind==="arrow"?.15:n.kind==="axe"?.12:n.kind==="boulder"||n.kind==="bomb"?.3:0;if(o&&(n.mesh.position.y+=Math.sin(s*Math.PI)*n.from.distanceTo(r)*o),n.kind==="axe"||n.kind==="boulder"||n.kind==="bomb"?(n.mesh.rotation.x+=e*14,n.kind==="bomb"&&Math.random()<.7&&this.fx.fire(n.mesh.position,1,.5,.25)):n.mesh.lookAt(n.mesh.position.clone().add(n.mesh.position.clone().sub(a))),n.kind==="bolt"?this.fx.trail(n.mesh.position,n.mesh.material.color.getHex(),.3,.16):n.kind==="orb"?this.fx.trail(n.mesh.position,12946431,.45,.3):n.kind==="sun"?(this.fx.trail(n.mesh.position,16761402,.5,.3),n.mesh.rotation.y+=e*6):n.kind==="arrow"||n.kind==="axe"?this.fx.trail(n.mesh.position,n.kind==="arrow"?16773312:16760960,.16,.18,.55):n.kind==="boulder"&&Math.random()<.5&&this.fx.smoke(n.mesh.position,1,.5,.2,9077368,.6,.35),s>=1){n.active=!1,n.mesh.visible=!1;let l=n.att.isFort?2:Cp[n.att.role]||1;n.target.isUnit&&n.att.isUnit&&eh(n.att.fid,n.att.role,n.target.fid,n.target.role)>1.2&&l++,this.lastDmg=0;const c=n.target.alive;c&&this.damage(n.target,n.dmg,n.att);const h=c&&!n.target.alive,u=this.lastDmg;if(n.kind==="bomb"){const g=((t=n.att.spec)==null?void 0:t.splash)||2;for(const v of this.units)v.alive&&v!==n.target&&v.team!==n.att.team&&Math.hypot(v.pos.x-r.x,v.pos.z-r.z)<g+v.radius&&this.damage(v,n.dmg*.75,n.att);this.fx.explosion(r.clone().setY(.6),.8),this.fx.ring(r.clone().setY(.1),16756816,g,.35,.6)}const f={arrow:"arrow",axe:"blunt",bolt:"zap",orb:"magic",sun:"magic",boulder:"blunt",bomb:"blunt"}[n.kind];this.fx.hit(r,f,Math.min(4,l+(h&&l>=2?1:0)),n.kind==="bolt"?n.mesh.material.color.getHex():sh[n.att.fid]??16769184),n.target.isUnit&&n.target.alive&&l>=3&&n.target.knock(n.from,.35*(l-2)),n.kind==="sun"&&this.fx.magic(r.clone().setY(1),16765530,8,1.2,.5),n.kind==="boulder"&&(this.fx.dust(r.clone().setY(.2),8,1,3),this.fx.ring(r,16765600,1.8,.35,.5));const d=n.att.isFort?"fortHit":(n.att.wpn||[])[1];this.emit("hit",{pos:r.clone(),snd:n.target.isFort?"fortHit":d,tier:Math.min(4,l+(h&&l>=2?1:0)),team:n.att.team,dmg:u,kill:h,kind:f})}}}updateSpells(e){for(const t of this.spells){t.t+=e;const n=t.S;if(n.kind==="boulder"&&t.mesh){const s=Math.min(1,t.t/n.delay);t.mesh.position.set(t.x,24*(1-s)+.6,t.z-10*(1-s)*this.side(t.team)),t.mesh.rotation.x+=e*5,Math.random()<.8&&this.fx.fire(t.mesh.position,2,1.2,.5)}if(n.kind==="arrows"&&t.t<n.delay+n.hits*.45)for(let s=0;s<3;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.trail(On.set(t.x+Math.cos(r)*a,6+Math.random()*6,t.z+Math.sin(r)*a),16769184,.25,.25,.6)}if(n.kind==="sun"&&t.mesh){const s=t.t/n.delay,r=n.delay+(n.hits-1)*.45;if(t.mesh.material.opacity=s<1?.12+.25*s:Math.max(0,.5-Math.max(0,t.t-r)*1.2),t.mesh.scale.set(s<1?.3+.5*s:1+.15*Math.sin(t.t*18),1,s<1?.3+.5*s:1+.15*Math.sin(t.t*18)),t.mesh.rotation.y+=e*2,Math.random()<.7){const a=Math.random()*6.28,o=Math.random()*n.radius;this.fx.magic(On.set(t.x+Math.cos(a)*o,.2,t.z+Math.sin(a)*o),16769162,1,1.6,.8)}}if(n.kind==="laser"&&t.mesh){const s=t.t/n.delay;t.mesh.material.opacity=s<1?.15+.2*Math.sin(t.t*40)*s:Math.max(0,1-(t.t-n.delay)*2.5),t.mesh.scale.set(s<1?.25:1.6-(t.t-n.delay),1,s<1?.25:1.6-(t.t-n.delay))}if(n.kind==="acid")for(let s=0;s<4;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.magic(On.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),10354522,1,1,.5),Math.random()<.3&&this.fx.smoke(On.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),1,1.2,.5,5933610,1.4,.35)}if(t.t>=t.next&&t.hits<n.hits){t.hits++,t.next+=n.kind==="acid"?.5:.45;const s=On.set(t.x,.5,t.z);if(n.kind==="heal"){for(const a of this.units)if(a.alive&&a.team===t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius){const o=Math.min(a.maxHp-a.hp,n.heal*(a.role==="parali"||a.role==="sok"?1.6:1));a.hp+=o,o>0&&this.emit("heal",{pos:a.pos.clone(),n:Math.round(o),team:t.team}),this.fx.magic(a.pos.clone().setY(1.2),8257456,6,1,.5)}this.fx.ring(s,8257456,n.radius,.5,.6);for(let a=0;a<14;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic(On.set(t.x+Math.cos(o)*l,.2,t.z+Math.sin(o)*l),11075528,1,1.4,.8)}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits});continue}if(n.kind==="chain"){const a=this.units.filter(u=>u.alive&&u.team!==t.team&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<n.radius).sort((u,f)=>Math.hypot(u.pos.x-t.x,u.pos.z-t.z)-Math.hypot(f.pos.x-t.x,f.pos.z-t.z)),o=[];let l={pos:new E(t.x,0,t.z)};for(;o.length<n.jumps&&a.length;)a.sort((u,f)=>u.pos.distanceTo(l.pos)-f.pos.distanceTo(l.pos)),l=a.shift(),o.push(l);const c=[new E(t.x,14,t.z)];o.forEach((u,f)=>{this.damage(u,n.dmg*Math.pow(.88,f),{team:t.team,fid:t.fid}),u.slowT=Math.max(u.slowT,.6),c.push(u.pos.clone().setY(1.2)),this.fx.impact(u.pos.clone().setY(1.2),"zap",13154559)});const h=this.forts[1-t.team];!o.length&&h.alive&&Math.hypot(h.pos.x-t.x,h.pos.z-t.z)<n.radius&&(this.damage(h,n.dmg*1.2*Qc*2,{team:t.team}),c.push(h.pos.clone().setY(3))),this.emit("chain",{team:t.team,pts:c,x:t.x,z:t.z}),this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:o.length});continue}for(const a of this.units)a.alive&&a.team!==t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius&&(this.damage(a,n.dmg*(this.surgeT[t.team]>0?1.15:1),{team:t.team,fid:t.fid}),n.slow&&(a.slowT=2.5),n.blind&&(a.blindT=n.blind),n.freeze&&a.alive&&a.freeze(n.freeze));if(n.freeze){const a=this.forts[1-t.team];a.alive&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius+2&&(a.freezeT=n.freeze,this.fx.ring(a.pos.clone().setY(.2),13628671,a.radius+1.5,.6,.8))}const r=this.forts[1-t.team];if(r.alive&&Math.hypot(r.pos.x-t.x,r.pos.z-t.z)<n.radius+r.radius&&this.damage(r,n.dmg*Qc,{team:t.team}),n.kind==="boulder")this.fx.explosion(s,1.1,16752720),t.mesh&&(this.scene.remove(t.mesh),t.mesh=null);else if(n.kind==="sun")this.fx.explosion(s,.9,16761402),this.fx.ring(s,16769162,n.radius*1.5,.5,.7);else if(n.kind==="laser")this.fx.explosion(s,1,10479871),this.fx.ring(s,10479871,n.radius*1.6,.5);else if(n.kind==="freeze"){this.fx.ring(s,13628671,n.radius*1.3,.5,.8);for(let a=0;a<24;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic(On.set(t.x+Math.cos(o)*l,.2+Math.random(),t.z+Math.sin(o)*l),14678271,1,1.2,.7)}}else if(n.kind==="arrows")for(let a=0;a<10;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.impact(On.set(t.x+Math.cos(o)*l,.3,t.z+Math.sin(o)*l),"arrow")}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits})}t.hits>=n.hits&&t.t>t.next+.6&&(t.done=!0,t.mesh&&(this.scene.remove(t.mesh),t.mesh=null))}this.spells=this.spells.filter(t=>!t.done)}updateRift(e){const t=[0,0];for(const r of this.units)r.alive&&r.ready&&r.pos.x*r.pos.x+r.pos.z*r.pos.z<fi.riftR*fi.riftR&&t[r.team]++;const n=t[0]&&!t[1]?-1:t[1]&&!t[0]?1:0;n&&(this.riftK=yn.clamp(this.riftK+n*e/4,-1,1));const s=this.riftOwner;this.riftK<=-1?this.riftOwner=0:this.riftK>=1?this.riftOwner=1:Math.abs(this.riftK)<.05&&(this.riftOwner=-1),s!==this.riftOwner&&this.emit("rift",this.riftOwner);for(const r of[0,1])this.surgeT[r]>0?(this.surgeT[r]-=e,this.surgeT[r]<=0&&this.emit("surgeEnd",r)):this.riftOwner===r&&(this.surge[r]+=e/this.M.surgeFill,this.stats[r].rift+=e,this.surge[r]>=1&&(this.surge[r]=0,this.surgeT[r]=this.M.surgeTime,this.strikeT=.3,this.emit("surge",r)));for(const r of[0,1])if(this.surgeT[r]>0&&(this.strikeT-=e,this.strikeT<=0)){this.strikeT=1.4;let a=null,o=14;for(const l of this.units)if(l.alive&&l.team!==r){const c=Math.hypot(l.pos.x,l.pos.z);c<o&&(o=c,a=l)}a&&(this.damage(a,140,{team:r}),this.emit("strike",{from:new E(0,7,0),to:a.pos.clone().setY(1),team:r}),this.fx.impact(a.pos.clone().setY(1),"zap",r===0?10477823:16751242),this.fx.ring(a.pos,r===0?10477823:16747146,2,.35))}}}class sb{constructor(e,t,n,s,r,a=0){this.id=tb++,this.b=e,this.team=t,this.fid=e.fids[t],this.role=n,this.isUnit=!0,this.alive=!0,this.merc=n==="parali"?e.mercs[t]:null;const o=this.stats={...Ir(this.fid,n,e.levels[t][n]||1,this.merc)},l=e.rules;l.hp&&(o.hp*=l.hp),l.dmg&&(o.dmg*=l.dmg),l.speed&&(o.speed*=l.speed),l.cd&&(o.cd*=l.cd),this.hp=this.maxHp=o.hp,this.armor=o.armor,this.radius=n==="sok"||n==="parali"?.7:.42,this.spec=bp(this.fid,n,this.merc),this.wpn=this.merc?this.spec.wpn:ZM[`${this.fid}:${n}`];const{root:c,mixer:h,mats:u}=Wh(this.spec.model,this.spec);this.mats=u,Po(u,ed[t],.95),this.mixer=h,this.root=c,this.obj=new dn,this.obj.add(c);const f=new Te(new mn(1,1).rotateX(-Math.PI/2),jM(t));f.scale.setScalar(this.radius*3.2),f.position.y=.07,f.renderOrder=2,this.obj.add(f),this.disc=f,e.scene.add(this.obj),this.pos=this.obj.position,this.pos.set(s,0,r),this.barY=(n==="sok"||n==="parali"?3:2.45)*xo,this.facing=t===0?Math.PI:0,c.rotation.y=this.facing,this.cd=.3+Math.random()*.3,this.retarget=0,this.target=null,this.moveT=0,this.slowT=0,this.blindT=0,this.flashT=0,this.spawnT=.55+a,this.ready=!1;const d=g=>h.clipAction(Aa(g));this.act={idle:d(this.spec.idle||"Idle_A"),walk:d(n==="sok"||this.spec.speedK?"Running_A":"Walking_A"),atk:d(this.spec.atk),death:d(Math.random()<.5?"Death_A":"Death_B")};for(const g of["atk","death"])this.act[g].setLoop(bh),this.act[g].clampWhenFinished=!0;this.cur=this.act.idle,this.cur.play(),this.atkDur=Aa(this.spec.atk).duration,this.root.position.y=-2.4,this.root.scale.multiplyScalar(xo)}play(e,t=.18){this.cur===e&&e!==this.act.atk||(e.reset(),e.enabled=!0,e.setEffectiveWeight(1),e===this.act.atk&&(e.timeScale=Math.max(1,this.atkDur/Math.max(.4,this.stats.cd*.85))),e.play(),this.cur&&this.cur!==e&&this.cur.crossFadeTo(e,t,!1),this.cur=e)}die(){this.alive=!1,this.deadT=0,this.disc.visible=!1,this.freezeT>0&&(this.freezeT=0,this.mixer.timeScale=1,this.ice&&(this.b.fx.impact(this.pos.clone().setY(1.2),"ice"),this.obj.remove(this.ice),this.ice=null)),this.play(this.act.death,.1);const e=this.pos.clone().setY(1);td.has(this.spec.model)?(this.b.fx.sparks(e,16765056,16,5,4),this.b.fx.smoke(e,3,1,1,3815994,1.5)):this.fid==="vael"?this.b.fx.magic(e,10509311,14,2.5):this.fid==="gunes"?(this.b.fx.magic(e,16765530,10,2),this.b.fx.dust(this.pos,6,.7,2)):this.b.fx.dust(this.pos,6,.7,2),this.b.fx.soul(this.pos.clone().setY(1.1),hr[this.team]),this.b.emit("death",{pos:this.pos.clone(),snd:td.has(this.spec.model)?"deathRobot":JM[this.fid],team:this.team})}update(e){const t=this.b;if(this.mixer.update(e),this.flashT>0&&(this.flashT-=e,aM(this.mats,Math.max(0,this.flashT)*4)),!this.alive){this.deadT+=e,this.deadT>2.2&&(this.obj.position.y-=e*.8),this.deadT>3.6&&(this.gone=!0,t.scene.remove(this.obj));return}if(this.spawnT>0){if(this.spawnT-=e,this.root.position.y=Math.min(0,this.root.position.y+e*6),this.spawnT<=0){this.ready=!0,this.root.position.y=0;const v=this.role==="sok"||this.role==="parali";t.fx.dust(this.pos,v?10:5,v?1:.7,v?3:2),t.fx.ring(this.pos,hr[this.team],v?2.4:1.5,.35,.7)}return}if(this.hitT>0&&(this.hitT-=e,this.flashT<=0&&(this.flashT=.12),this.hitT=0),this.freezeT>0){this.freezeT-=e,this.freezeT<=0&&(this.mixer.timeScale=1,Po(this.mats,ed[this.team],.95),this.ice&&(this.obj.remove(this.ice),this.ice=null));return}this.stats.regen&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+this.stats.regen*e)),this.slowT>0&&(this.slowT-=e),(this.kbx||this.kbz)&&(this.pos.x+=this.kbx*e,this.pos.z+=this.kbz*e,this.kbx*=Math.max(0,1-e*12),this.kbz*=Math.max(0,1-e*12),Math.abs(this.kbx)+Math.abs(this.kbz)<.05&&(this.kbx=this.kbz=0),this.pos.x=Math.max(-30/2+.5,Math.min(fi.w/2-.5,this.pos.x))),this.blindT>0&&(this.blindT-=e,Math.random()<e*4&&this.b.fx.magic(this.pos.clone().setY(2.6),16769162,1,.5,.4)),t.surgeT[this.team]>0&&Math.random()<.06&&t.fx.magic(this.pos.clone().setY(1.2),this.team===0?8374527:16747130,1,.6,.3),this.cd-=e,this.retarget-=e;const n=this.stats;if(this.pending){const v=this.pending;v.t-=e,v.t<=0&&(this.pending=null,this.strike(v.tgt,v.charge))}(this.retarget<=0||this.target&&!this.target.alive)&&(this.retarget=.3+Math.random()*.15,this.target=t.nearestEnemy(this,Math.max(n.range+3.5,6.5)));const s=t.forts[1-this.team];let r,a,o=!1;const l=this.target;l?Math.hypot(l.pos.x-this.pos.x,l.pos.z-this.pos.z)-(l.radius||.4)-this.radius>n.range?(r=l.pos.x,a=l.pos.z):(o=!0,this.faceTo(l.pos.x,l.pos.z,e),this.cd<=0&&(this.cd=n.cd*(.9+Math.random()*.2),this.play(this.act.atk,.08),this.pending={t:.24/Math.max(1,this.act.atk.timeScale),tgt:l,charge:this.role==="sok"&&this.moveT>1.2?1.5:1},this.moveT=0,this.wpn&&t.emit("swing",{pos:this.pos,snd:this.wpn[0]}))):s.alive?(r=s.pos.x*.3+this.pos.x*.7,a=s.pos.z):o=!0;let c=0,h=0;if(r!=null&&!o){const v=r-this.pos.x,m=a-this.pos.z,p=Math.hypot(v,m)||1,_=n.speed*(this.slowT>0?.5:1);c=v/p*_,h=m/p*_,this.moveT+=e}else this.moveT=0;let u=0,f=0;for(const v of t.units){if(v===this||!v.alive||!v.ready)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,_=m*m+p*p,y=this.radius+v.radius+.1;if(_<y*y&&_>1e-5){const x=Math.sqrt(_),C=(y-x)/x;u+=m*C*(v.team===this.team?1:1.6),f+=p*C*(v.team===this.team?1:1.6)}}for(const v of t.obstacles){const m=this.pos.x-v.x,p=this.pos.z-v.z,_=Math.hypot(m,p),y=v.r+this.radius;if(_<y+.6&&_>.001){const x=Math.max(0,y+.6-_)/_;if(u+=m*x*1.5,f+=p*x*1.5,c||h){const C=m*h-p*c>0?1:-1;u+=-p/_*C*.8*(y+.6-_),f+=m/_*C*.8*(y+.6-_)}}}for(const v of t.forts){if(v===l)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,_=Math.hypot(m,p),y=v.radius+.6+this.radius;_<y&&_>.001&&(u+=m/_*(y-_)*2,f+=p/_*(y-_)*2)}this.pos.x=yn.clamp(this.pos.x+(c+u*4)*e,-14.6,14.6),this.pos.z=yn.clamp(this.pos.z+(h+f*4)*e,-25.8,25.8);const d=Math.hypot(this.pos.x,this.pos.z);this.pos.y=d<3.4?.35:d<3.8?.35*(3.8-d)/.4:0,(c||h)&&!o?(this.faceTo(this.pos.x+c,this.pos.z+h,e),(this.cur!==this.act.atk||!this.cur.isRunning())&&this.play(this.act.walk),(this.role==="sok"||this.role==="parali")&&Math.random()<e*5&&t.fx.dust(this.pos,1,.5,.6)):(this.cur===this.act.walk||this.cur===this.act.atk&&!this.cur.isRunning())&&this.play(this.act.idle,.25)}strike(e,t){var c,h,u;const n=this.b;if(!e.alive||!this.alive)return;if(this.spec.proj){const f=this.pos.clone().setY(1.35);f.x+=Math.sin(this.facing)*.5,f.z+=Math.cos(this.facing)*.5,n.fire(this,e,this.spec.proj,this.stats.dmg*t,f);return}const s=this.spec;let r=Cp[this.role]||1;t>1&&r++,e.isUnit&&eh(this.fid,this.role,e.fid,e.role)>1.2&&r++,n.lastDmg=0,n.damage(e,this.stats.dmg*t*(e.isFort&&s.siege?s.siege:1),this);const a=n.lastDmg,o=e.isUnit&&!e.alive;if(o&&r>=2&&r++,r=Math.min(4,r),s.chill&&e.isUnit)for(const f of n.units)f.alive&&f.team!==this.team&&Math.hypot(f.pos.x-e.pos.x,f.pos.z-e.pos.z)<2.2&&(f.slowT=Math.max(f.slowT,s.chill));if(s.chill&&e.isUnit&&e.alive&&n.fx.magic(e.pos.clone().setY(1),12577023,6,.8,.4),s.drain&&e.isUnit){const f=Math.min(this.maxHp-this.hp,this.stats.dmg*t*s.drain);f>0&&(this.hp+=f,n.fx.magic(this.pos.clone().setY(1.6),8257496,5,.8,.4))}if(s.cleave&&e.isUnit)for(const f of n.units)f!==e&&f.alive&&f.team!==this.team&&Math.hypot(f.pos.x-e.pos.x,f.pos.z-e.pos.z)<1.9&&n.damage(f,this.stats.dmg*s.cleave,this);const l=e.pos.clone();l.y+=e.isFort?1.5:1.1,l.x+=(this.pos.x-l.x)*(e.isFort?0:.3),l.z+=(this.pos.z-l.z)*(e.isFort?0:.3),n.fx.hit(l,((c=this.wpn)==null?void 0:c[2])||"blunt",r,sh[this.spec.home]??sh[this.fid]),e.isUnit&&e.alive&&r>=3&&e.knock(this.pos,.3*(r-2)),t>1&&(n.fx.ring(e.pos,16765562,1.6,.3),n.emit("charge",{pos:e.pos.clone()})),n.emit("hit",{pos:l,snd:e.isFort?"fortHit":((h=this.wpn)==null?void 0:h[1])||"punch",heavy:this.role==="parali"||this.role==="sok",tier:r,team:this.team,dmg:a,kill:o,kind:(u=this.wpn)==null?void 0:u[2]})}knock(e,t){if(this.freezeT>0)return;const n=this.pos.x-e.x,s=this.pos.z-e.z,r=Math.hypot(n,s)||1,a=t/(this.radius>.6?1.8:1);this.kbx=n/r*a*9,this.kbz=s/r*a*9}freeze(e){this.freezeT=Math.max(this.freezeT||0,e),this.mixer.timeScale=0,this.pending=null,Po(this.mats,12578815,1.6),this.ice||(this.ice=new Te(nb,ib),this.ice.scale.set(this.radius*2.4,2.6*xo*(this.radius>.6?1.3:1),this.radius*2.4),this.ice.position.y=1.1*xo,this.obj.add(this.ice))}faceTo(e,t,n){let r=Math.atan2(e-this.pos.x,t-this.pos.z)-this.facing;r=Math.atan2(Math.sin(r),Math.cos(r)),this.facing+=r*Math.min(1,n*10),this.root.rotation.y=this.facing}}class Ip{constructor(e,t,n){this.b=e,this.team=t,this.lv=n,this.think=2.5,this.save=0,this.plan=null,this.react=Math.max(.35,1.5-n*.14),this.smart=Math.min(.95,.35+n*.08),this.spellIQ=Math.min(.9,.15+n*.1)}side(){return this.team===0?1:-1}update(e){const t=this.b;if(t.over||t.opts.paused||t.opts.tutorial&&!t.opts.foeActive||(this.think-=e,this.think>0))return;this.think=this.react*(.7+Math.random()*.6);const n=this.side(),s=t.energy[this.team],r=this.team,a=1-r,o=t.units.filter(u=>u.alive&&u.team===a),l=o.filter(u=>u.pos.z*n>-2).sort((u,f)=>f.pos.z*n-u.pos.z*n);if(s>=this.b.spellCost&&Math.random()<this.spellIQ){const u=Vn[t.spellIds[r]],f=u.radius,d=u.ally?t.units.filter(m=>m.alive&&m.team===r&&m.hp<m.maxHp*.7):o;let g=null,v=0;for(const m of d){let p=0,_=0;for(const x of d)Math.hypot(x.pos.x-m.pos.x,x.pos.z-m.pos.z)<f&&(p++,_+=x.hp);const y=p+_/900;y>v&&(v=y,g=m)}if(g&&v>=(this.lv>=5?2.6:3.2)){this.b.deploy(r,"spell",g.pos.x,g.pos.z-.8*n*-1);return}}if(l.length){const u=l[0],f={piyade:0,nisanci:0,sok:0,parali:0};for(const v of l)f[v.role]+=v.role==="parali"?2:1;const d=Object.keys(f).sort((v,m)=>f[m]-f[v])[0];let g;if(Math.random()<this.smart?g=d==="parali"?s>=5?"parali":"nisanci":Object.keys(lt).find(v=>lt[v].beats===d):g=["piyade","nisanci","sok"][Math.floor(Math.random()*3)],s>=lt[g].cost){const v=Math.max(fi.deployZ,Math.min(u.pos.z*n+(g==="nisanci"?6:3),18));this.b.deploy(r,g,u.pos.x*.8+(Math.random()-.5)*2,v*n);return}if(u.pos.z*n>12){const v=s>=3?"piyade":null;v&&this.b.deploy(r,v,u.pos.x,Math.min(19,u.pos.z*n+2)*n)}return}if(!this.plan){const u=[["parali","nisanci"],["sok","piyade"],["piyade","nisanci"],["sok","nisanci"],["parali","piyade"],["piyade","piyade","nisanci"]],f=u[Math.floor(Math.random()*u.length)];this.plan={cards:f,need:f.reduce((d,g)=>d+lt[g].cost,0),x:(Math.random()-.5)*18}}const c=this.lv<=2?Math.min(this.plan.need,4+Math.random()*3):Math.min(this.plan.need,9.5),h=t.time<60;if(s>=c||h&&s>=lt[this.plan.cards[0]].cost||s>=9.8){const u=this.plan.cards.shift();if(u&&s>=lt[u].cost){const f=u==="nisanci"?14:u==="piyade"&&this.plan.cards.length?9:11;this.b.deploy(r,u,this.plan.x+(Math.random()-.5)*2,f*n),this.think=.6}this.plan.cards.length||(this.plan=null)}}}function Jl(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const id="rl_prof",Oi=()=>new Date().toISOString().slice(0,10),sd=[{id:"win",n:2,tr:"2 maç kazan",en:"Win 2 matches",gold:120},{id:"deploy",n:25,tr:"25 kart oyna",en:"Play 25 cards",gold:80},{id:"spell",n:4,tr:"4 çağ büyüsü kullan",en:"Cast 4 era spells",gold:80},{id:"rift",n:60,tr:"Kırık’ı toplam 60 sn tut",en:"Hold the Rift for 60 s",gold:100},{id:"kills",n:40,tr:"40 düşman askeri yen",en:"Defeat 40 enemy soldiers",gold:90},{id:"fort",n:1,tr:"Bir düşman kalesini yık",en:"Destroy an enemy fort",gold:120},{id:"play",n:3,tr:"3 maç oyna",en:"Play 3 matches",gold:70}],un={wood:{tr:"Tahta Sandık",en:"Wooden Chest",time:60,gold:[40,70],c:"#b0834f",card:.12},silver:{tr:"Gümüş Sandık",en:"Silver Chest",time:300,gold:[90,150],c:"#c9d3e6",card:.3},gold:{tr:"Altın Sandık",en:"Golden Chest",time:900,gold:[220,340],c:"#ffcf4a",card:.6},rift:{tr:"Kırık Sandığı",en:"Rift Chest",time:1800,gold:[500,750],c:"#b07bff",card:1}},Lp=[{g:60},{g:90},{chest:"wood",g:40},{g:140},{chest:"silver",g:60},{g:200},{card:!0,g:150}];function rd(i){return i%500===0?{card:!0,g:100+i/5}:i%300===0?{chest:i>=900?"gold":"silver",g:50}:{g:60+Math.round(i/4)}}const yo=[{id:"enerji",ic:"⚡",c:"#4fd8ff",tr:"Enerji Fırtınası",en:"Energy Storm",dtr:"Enerji iki kat hızlı dolar, maça dolu enerjiyle başlarsın.",den:"Energy fills twice as fast and you start full.",rules:{M:{eRegen:2/2.4,eRegenOT:4/2.4,eStart:10}}},{id:"dev",ic:"🗿",c:"#c8a06a",tr:"Devler Savaşı",en:"Clash of Giants",dtr:"Tüm birlikler %60 daha dayanıklı, kaleler %30 daha sağlam.",den:"All units have 60% more HP, forts 30% more.",rules:{hp:1.6,M:{fortHP:3380}}},{id:"buyu",ic:"🔮",c:"#b07bff",tr:"Büyü Fırtınası",en:"Spell Storm",dtr:"Çağ büyüleri yalnızca 2 enerji.",den:"Era spells cost only 2 energy.",rules:{spellCost:2}},{id:"kirik",ic:"🌀",c:"#9b6bff",tr:"Kırık Çılgınlığı",en:"Rift Frenzy",dtr:"Çağ Dalgası çok daha hızlı dolar ve daha uzun sürer.",den:"Era Surge charges much faster and lasts longer.",rules:{M:{surgeFill:5,surgeTime:14}}},{id:"ani",ic:"⏱️",c:"#ff6a4a",tr:"Ani Ölüm",en:"Sudden Death",dtr:"90 saniyelik maçlar, kaleler zayıf. Hızlı ol!",den:"90-second matches with weak forts. Be quick!",rules:{M:{time:90,overtime:30,fortHP:1560}}},{id:"hiz",ic:"💨",c:"#7dffb0",tr:"Hız Günleri",en:"Rush Days",dtr:"Birlikler %40 daha hızlı koşar ve vurur.",den:"Units move and attack 40% faster.",rules:{speed:1.4,cd:.72}}],xa=[{w:1,g:80},{w:3,chest:"silver",g:40},{w:5,chest:"gold",g:60},{w:8,chest:"rift",card:!0,g:100}],rb=(i=new Date)=>new Date(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()-(i.getUTCDay()+6)%7)),ab=()=>new Date(Date.now()-864e5).toISOString().slice(0,10),Ql=["Kaan","Atlas","Zeynep","Ayaz","Mira","Volkan","Ece","Bora","Selin","Deniz","Arda","Nehir","Toprak","Lara","Efe","Yağız","IronMaw","NovaKnight","RiftHunter","StoneFist","Kızıl Yay","Gölge","TaşKafa","Yıldız Avcısı","Buzkıran","Kurt Han","Pixel Paşa","Demirbilek","Lumen","Orion","Vortex","Saga","Kara Kartal","Fırtına","Kuzgun","Tufan","Neo","Mavi Ok","Rüzgar","Ember"];function ob(){const i={};for(const e of Mi){i[e]={};for(const t of Xi)i[e][t]=1;i[e].fort=1}return{v:1,name:L("Komutan","Commander")+Math.floor(100+Math.random()*900),fid:"demir",trophies:0,best:0,gold:150,levels:i,chests:[null,null,null,null],mercs:{},sel:{},spells:{},ssel:{},cardGot:0,login:{last:"",day:0},fwin:"",road:0,wins:0,losses:0,streak:0,played:0,tut:!1,quests:null,freeChest:0,ads:{},history:[]}}const Ae={p:null,load(){let i=null;try{i=JSON.parse(localStorage.getItem(id)||"null")}catch{}this.p=Object.assign(ob(),i||{});for(const e of Mi)if(!this.p.levels[e]){this.p.levels[e]={};for(const t of Xi)this.p.levels[e][t]=1;this.p.levels[e].fort=1}return i&&i.road===void 0&&(this.p.road=Math.floor((this.p.best||0)/100)*100),this.daily(),this.p},save(){try{localStorage.setItem(id,JSON.stringify(this.p))}catch{}},league(){return xy(this.p.trophies)},daily(){const i=Oi();if(!this.p.quests||this.p.quests.day!==i){const e=Jl(Number(i.replace(/-/g,""))+17),t=sd.slice(),n=[];for(;n.length<3;){const s=t.splice(Math.floor(e()*t.length),1)[0];n.push({id:s.id,n:s.n,have:0,done:!1,claimed:!1})}this.p.quests={day:i,list:n},this.save()}},questInfo(i){return sd.find(e=>e.id===i.id)},bump(i,e=1){for(const t of this.p.quests.list)t.id===i&&!t.claimed&&(t.have=Math.min(t.n,t.have+e),t.done=t.have>=t.n)},claimQuest(i){const e=this.p.quests.list[i];if(!e||!e.done||e.claimed)return 0;e.claimed=!0;const t=this.questInfo(e).gold;return this.p.gold+=t,this.save(),t},loginState(){const i=this.p.login||(this.p.login={last:"",day:0}),e=Oi();return i.last===e?{ready:!1,day:i.day}:{ready:!0,day:i.last===ab()?(i.day+1)%7:0}},claimLogin(){const i=this.loginState();if(!i.ready)return null;this.p.login={last:Oi(),day:i.day};const e=Lp[i.day],t=this.grant(e);return t.day=i.day,this.save(),t},grant(i){const e=this.p,t={g:i.g||0,chest:null,card:null};if(i.chest){const n=e.chests.findIndex(s=>!s);n>=0?(e.chests[n]={kind:i.chest,start:0},t.chest=i.chest):t.g+=un[i.chest].gold[0]}return i.card&&(t.card=this.dropCard()),e.gold+=t.g,t},firstWinReady(){return this.p.fwin!==Oi()},roadNext(){const i=(Math.floor((this.p.road||0)/100)+1)*100;return{at:i,R:rd(i)}},event(){const i=rb(),e=Math.floor(i.getTime()/6048e5),t=yo[(e%yo.length+yo.length)%yo.length],n=i.toISOString().slice(0,10);return(!this.p.ev||this.p.ev.k!==n)&&(this.p.ev={k:n,w:0,n:0,got:0},this.save()),{E:t,ev:this.p.ev,ends:i.getTime()+6048e5}},eventResult(i){const{ev:e}=this.event();e.n++;const t=[];if(i)for(e.w++;e.got<xa.length&&e.w>=xa[e.got].w;)t.push({step:e.got,...this.grant(xa[e.got])}),e.got++;return this.save(),t},eventMatch(i,e,t){const n=this.p;n.played++;const s=i?30+this.league()*8:e?15:10;n.gold+=s,this.bump("play"),i&&this.bump("win"),this.bump("deploy",t.deployed),this.bump("spell",t.spells),this.bump("rift",Math.round(t.rift)),this.bump("kills",t.kills),i&&t.fortKill&&this.bump("fort");const r=this.eventResult(i&&!e);return this.save(),{gold:s,steps:r}},opponent(){const i=ms[this.league()],e=Math.max(0,this.p.trophies+Math.round((Math.random()-.5)*80)),t=Mi[Math.floor(Math.random()*Mi.length)],n=this.p.levels[this.p.fid],s=Xi.reduce((c,h)=>c+n[h],0)/Xi.length,r={};for(const c of[...Xi,"fort"])r[c]=Math.max(1,Math.min(Go,Math.round(s+(Math.random()-.55)*1.2+this.league()*.15)));const a=Math.random()<.6||this.p.played<3?Ho(t):cr.filter(c=>c!=="muhendis"||this.league()>=1)[Math.floor(Math.random()*(this.league()>=1?5:4))],o=Math.random()<.65||this.p.played<3?t:rr[Math.floor(Math.random()*rr.length)],l=this.p.played<1?1:Math.max(1,Math.min(8,i.ai+(this.p.streak>=3?1:0)-(this.p.streak<=-2?1:0)));return{name:Ql[Math.floor(Math.random()*Ql.length)],fid:t,merc:a,spell:o,trophies:e,levels:r,ai:l}},result(i,e,t,n){const s=this.p;s.played++;let r=0,a=0,o=null;if(e)r=0,a=20,s.streak=0;else if(i){s.wins++,s.streak=Math.max(1,s.streak+1),r=28+Math.round(Math.max(-4,Math.min(4,(n.trophies-s.trophies)/25)))+Math.min(10,(s.streak-1)*2),a=30+this.league()*10;const f=Math.random();o=f<.04+this.league()*.01?"rift":f<.2?"gold":f<.55?"silver":"wood",s.played<=2&&(o="silver")}else s.losses++,s.streak=Math.min(-1,s.streak-1),r=-Math.min(s.trophies,18+this.league()*2),a=10;const l=this.league();s.trophies=Math.max(0,s.trophies+r),s.best=Math.max(s.best,s.trophies),s.gold+=a;let c=null;i&&s.fwin!==Oi()&&(s.fwin=Oi(),c=60+this.league()*15,s.gold+=c,a+=c,(!o||o==="wood")&&(o="silver"));let h=-1;o&&(h=s.chests.findIndex(f=>!f),h>=0&&(s.chests[h]={kind:o,start:0})),this.bump("play"),i&&this.bump("win"),this.bump("deploy",t.deployed),this.bump("spell",t.spells),this.bump("rift",Math.round(t.rift)),this.bump("kills",t.kills),i&&t.fortKill&&this.bump("fort");const u=[];for(;s.best>=(s.road||0)+100;)s.road=(s.road||0)+100,u.push({at:s.road,...this.grant(rd(s.road))});return s.history.unshift({w:i?1:e?0:-1,dt:r,foe:n.name}),s.history.length=Math.min(s.history.length,10),this.save(),{dt:r,gold:a,first:c,road:u,chest:h>=0?o:null,chestFull:o&&h<0,promoted:this.league()>l,demoted:this.league()<l}},undoLoss(i){i<0&&(this.p.trophies-=i,this.save())},addGold(i){this.p.gold+=i,this.save()},chestState(i,e=Date.now()){const t=this.p.chests[i];if(!t)return null;const n=un[t.kind];if(!t.start)return{...t,C:n,state:this.p.chests.some(r=>r&&r.start&&e<r.start+un[r.kind].time*1e3)?"locked":"idle"};const s=t.start+n.time*1e3-e;return{...t,C:n,state:s<=0?"ready":"opening",left:s}},startChest(i){const e=this.chestState(i);return(e==null?void 0:e.state)==="idle"?(this.p.chests[i].start=Date.now(),this.save(),!0):!1},openChest(i,e=!1){const t=this.chestState(i);if(!t||t.state!=="ready"&&!e)return 0;const[n,s]=t.C.gold,r=Math.round(n+Math.random()*(s-n));this.p.gold+=r,this.p.chests[i]=null;const a=!this.p.cardGot||Math.random()<t.C.card?this.dropCard():null;return this.save(),{g:r,card:a}},ownsMerc(i,e=this.p.fid){return on[i].home===e||(this.p.mercs[i]||0)>0},mercOf(i=this.p.fid){const e=this.p.sel[i];return e&&this.ownsMerc(e,i)?e:Ho(i)},setMerc(i){return this.ownsMerc(i)?(this.p.sel[this.p.fid]=i,this.save(),!0):!1},ownsSpell(i,e=this.p.fid){return Vn[i].home===e||(this.p.spells[i]||0)>0},spellOf(i=this.p.fid){const e=this.p.ssel[i];return e&&this.ownsSpell(e,i)?e:i},setSpell(i){return this.ownsSpell(i)?(this.p.ssel[this.p.fid]=i,this.save(),!0):!1},collected(){return cr.filter(i=>this.p.mercs[i]).length+rr.filter(i=>this.p.spells[i]).length},collectTotal(){return cr.length+rr.length},dropCard(){const i=this.p;i.cardGot=(i.cardGot||0)+1;const e=[...cr.map(l=>({type:"merc",id:l,D:on[l],own:i.mercs})),...rr.map(l=>({type:"spell",id:l,D:Vn[l],own:i.spells}))];let t=e.filter(l=>!l.own[l.id]&&l.D.home!==i.fid);t.length||(t=e.filter(l=>!l.own[l.id])),t.length||(t=e);const n=t.map(l=>l.D.rar>1?.5:1);let s=Math.random()*n.reduce((l,c)=>l+c,0),r=t[t.length-1];for(let l=0;l<t.length;l++)if(s-=n[l],s<=0){r=t[l];break}const a=!r.own[r.id];r.own[r.id]=(r.own[r.id]||0)+1;const o=a?0:40*r.D.rar;return i.gold+=o,{type:r.type,id:r.id,isNew:a,bonus:o}},freeChestReady(){return Date.now()-(this.p.freeChest||0)>4*3600*1e3},claimFree(i=1){if(!this.freeChestReady())return 0;const e=(25+this.league()*8)*i;return this.p.freeChest=Date.now(),this.p.gold+=e,this.save(),e},canUp(i){const e=this.p.levels[this.p.fid][i];return e<Go&&this.p.gold>=Vo(e)},upgrade(i){if(!this.canUp(i))return!1;const e=this.p.levels[this.p.fid];return this.p.gold-=Vo(e[i]),e[i]++,this.save(),!0},board(){const i=Number(Oi().replace(/-/g,"")),e=Jl(991),t=Ql.map((n,s)=>{const r=Math.round(Math.pow(e(),1.6)*3200),a=Math.round((Jl(i+s)()-.4)*60);return{name:n,tr:Math.max(0,r+a),fid:Mi[s%4]}});return t.push({name:this.p.name,tr:this.p.trophies,fid:this.p.fid,me:!0}),t.sort((n,s)=>s.tr-n.tr),t.forEach((n,s)=>n.rank=s+1),t},adCount(i){const e=Oi(),t=this.p.ads[i];return t&&t.d===e?t.n:0},adUse(i){const e=Oi(),t=this.p.ads[i];this.p.ads[i]={d:e,n:(t&&t.d===e?t.n:0)+1},this.save()}},Mo=360,ec=3e3,ad=1500,Hn={ring:[],pending:null,best:null,next:0,cv:null,cx:null,busy:0,reset(){this.ring=[],this.pending=null,this.best=null,this.next=0},capture(i,e,t){if(e<this.next||this.busy>2||!i.width)return;this.next=e+(t?200:125),this.cv||(this.cv=document.createElement("canvas"),this.cx=this.cv.getContext("2d"));const n=Math.round(Mo*i.height/i.width);(this.cv.width!==Mo||this.cv.height!==n)&&(this.cv.width=Mo,this.cv.height=n);try{this.cx.drawImage(i,0,0,Mo,n)}catch{return}const s={t:e,blob:null};this.ring.push(s),this.busy++,this.cv.toBlob(a=>{s.blob=a,this.busy--},"image/jpeg",.74);const r=this.pending?this.pending.t0-ec:e-ec-500;for(;this.ring.length&&this.ring[0].t<r;)this.ring.shift()},mark(i,e,t){const n=this.pending;if(n){i>=n.score&&(n.score=i,n.label=e),n.end=Math.min(n.t0+3200,t+ad);return}this.best&&this.best.score>i||(this.pending={score:i,label:e,t0:t,end:t+ad})},tick(i){const e=this.pending;if(!e||i<e.end)return;const t=this.ring.filter(n=>n.t>=e.t0-ec&&n.t<=e.end);t.length>=6&&(!this.best||e.score>=this.best.score)&&(this.best={...e,frames:t}),this.pending=null}};async function lb(i,{t:e,onClose:t}){const n=(await Promise.all(i.frames.filter(p=>p.blob).map(p=>createImageBitmap(p.blob).catch(()=>null)))).filter(Boolean);if(!n.length)return;const s=document.createElement("div");s.className="rpl",s.innerHTML=`<div class="rpw"><canvas></canvas><div class="rpt">${e("MAÇIN ANI","MATCH HIGHLIGHT")}</div></div>
    <div class="btns"><button class="btn gold" data-a="share">📤 ${e("Paylaş","Share")}</button><button class="btn" data-a="close">${e("Kapat","Close")}</button></div>`,document.body.appendChild(s);const r=s.querySelector("canvas"),a=r.getContext("2d"),o=n[0].width,l=n[0].height;r.width=o,r.height=l;const c=125*1.7;let h=performance.now(),u=0,f=!1;const d=n.length*c;function g(p){const _=p%d/d,y=Math.min(n.length-1,Math.floor(p%d/c)),x=1+_*.08;a.fillStyle="#000",a.fillRect(0,0,o,l),a.save(),a.translate(o/2,l*.48),a.scale(x,x),a.drawImage(n[y],-o/2,-l*.48),a.restore();const C=l*.08;a.fillStyle="#000",a.fillRect(0,0,o,C),a.fillRect(0,l-C,o,C);const A=a.createRadialGradient(o/2,l/2,l*.2,o/2,l/2,l*.75);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(0,0,0,.55)"),a.fillStyle=A,a.fillRect(0,0,o,l);const R=Math.min(1,p%d/400);a.globalAlpha=R,a.font=`900 ${Math.round(o*.1)}px Cinzel, serif`,a.textAlign="center",a.lineWidth=5,a.strokeStyle="rgba(0,0,0,.7)",a.fillStyle="#ffe08a",a.strokeText(i.label,o/2,l-C-l*.06),a.fillText(i.label,o/2,l-C-l*.06),a.font=`800 ${Math.round(o*.035)}px Inter, sans-serif`,a.fillStyle="rgba(255,255,255,.8)",a.fillText("RIFTLORDS · ilengames.com",o/2,l-C*.38),a.globalAlpha=1}const v=p=>{f||(g(Math.max(0,p-h)),u=requestAnimationFrame(v))};u=requestAnimationFrame(v);const m=()=>{f=!0,cancelAnimationFrame(u),s.remove(),n.forEach(p=>{var _;return(_=p.close)==null?void 0:_.call(p)}),t==null||t()};s.querySelector("[data-a=close]").onclick=m,s.querySelector("[data-a=share]").onclick=async p=>{const _=p.currentTarget;_.disabled=!0;const y=_.innerHTML;_.innerHTML="⏺ "+e("Hazırlanıyor…","Preparing…");try{await cb(r,d,h,e)}catch{}_.disabled=!1,_.innerHTML=y}}async function cb(i,e,t,n){var l;const s=["video/mp4","video/webm;codecs=vp9","video/webm"],r=window.MediaRecorder&&i.captureStream?s.find(c=>{var h;return(h=MediaRecorder.isTypeSupported)==null?void 0:h.call(MediaRecorder,c)}):null;let a;if(r){const c=new MediaRecorder(i.captureStream(30),{mimeType:r,videoBitsPerSecond:25e5}),h=[];c.ondataavailable=d=>d.data.size&&h.push(d.data);const u=new Promise(d=>c.onstop=d);c.start(),await new Promise(d=>setTimeout(d,e+150)),c.stop(),await u;const f=r.startsWith("video/mp4")?"mp4":"webm";a=new File([new Blob(h,{type:r.split(";")[0]})],`riftlords-an.${f}`,{type:r.split(";")[0]})}else{const c=await new Promise(h=>i.toBlob(h,"image/jpeg",.9));a=new File([c],"riftlords-an.jpg",{type:"image/jpeg"})}if((l=navigator.canShare)!=null&&l.call(navigator,{files:[a]})){await navigator.share({files:[a],title:"Riftlords",text:n("Riftlords’ta maçın anı!","My Riftlords highlight!")});return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),4e3)}const bo={testing:!0,android:{reward:"ca-app-pub-3940256099942544/5224354917"},ios:{reward:"ca-app-pub-3940256099942544/1712485313"},testDevices:[]},hb={double:6,shield:3,chest:4,free:3},qh=()=>window.Capacitor,od=()=>{var i,e;return!!((e=(i=qh())==null?void 0:i.isNativePlatform)!=null&&e.call(i))},ld=()=>{var i,e;return((e=(i=qh())==null?void 0:i.getPlatform)==null?void 0:e.call(i))||"web"},tc=i=>{var e,t;return(t=(e=qh())==null?void 0:e.Plugins)==null?void 0:t[i]},ur={on:!1,ready:!1,busy:!1,retry:0,async init(){const i=tc("AdMob");if(!(!od()||!i||this.on||this.starting)){this.starting=!0;try{try{const e=await i.requestConsentInfo();e!=null&&e.isConsentFormAvailable&&e.status==="REQUIRED"&&await i.showConsentForm()}catch{}if(ld()==="ios")try{const e=await i.trackingAuthorizationStatus();(e==null?void 0:e.status)==="notDetermined"&&await i.requestTrackingAuthorization()}catch{}await i.initialize({initializeForTesting:bo.testing,testingDevices:bo.testDevices}),this.on=!0,this.load()}catch{}finally{this.starting=!1}}},async load(){var t;const i=tc("AdMob"),e=(t=bo[ld()])==null?void 0:t.reward;if(!(!i||!e||this.ready))try{await i.prepareRewardVideoAd({adId:e,isTesting:bo.testing}),this.ready=!0,this.retry=0}catch{this.retry++,setTimeout(()=>this.load(),Math.min(300,15*this.retry)*1e3)}},left(i){return Math.max(0,(hb[i]??3)-Ae.adCount(i))},async reward(i,e){var n;if(this.busy)return!1;if(this.left(i)<=0)return e==null||e(L("Bugünlük reklam hakkın doldu, yarın yenilenir","No more ads today, come back tomorrow"),!0),!1;let t=!1;if(od()){const s=tc("AdMob");if(this.on||await this.init(),!s||!this.ready)return e==null||e(L("Reklam hazırlanıyor, birkaç saniye sonra tekrar dene","Ad is loading, try again in a few seconds"),!0),this.load(),!1;this.busy=!0,this.ready=!1,(n=ve.ctx)==null||n.suspend();try{t=!!await s.showRewardVideoAd()}catch{t=!1}this.busy=!1,setTimeout(()=>{var r;return(r=ve.ctx)==null?void 0:r.resume()},300),setTimeout(()=>this.load(),1500),t||e==null||e(L("Ödül için reklamın sonuna kadar izlenmesi gerekir","Watch the whole ad to get the reward"),!0)}else this.busy=!0,t=await ub(),this.busy=!1;return t&&Ae.adUse(i),t}};function ub(){return new Promise(i=>{const t=document.createElement("div");t.className="adov",t.innerHTML=`<div class="adbox" role="dialog"><div class="adtop"><span>${L("Ödüllü reklam · test","Rewarded ad · test")}</span><b id="adCnt">4</b></div>
      <div class="adbar"><i></i></div><div class="adart">RIFTLORDS</div>
      <p>${L("Uygulamada burada kısa bir ödüllü reklam oynatılır. Web sürümünde ödül doğrudan verilir.","In the app a short rewarded ad plays here. On the web the reward is granted directly.")}</p>
      <button class="btn gold" id="adGo" disabled>${L("Ödülü al","Claim reward")}</button><button class="lnk" id="adNo">${L("Vazgeç","Cancel")}</button></div>`,document.body.appendChild(t);const n=t.querySelector(".adbar i");requestAnimationFrame(()=>{n.style.transition="width 4s linear",n.style.width="100%"});let s=4;const r=setInterval(()=>{s--,t.querySelector("#adCnt").textContent=Math.max(0,s),s<=0&&(clearInterval(r),t.querySelector("#adGo").disabled=!1)},1e3),a=o=>{clearInterval(r),t.remove(),i(o)};t.querySelector("#adGo").onclick=()=>a(!0),t.querySelector("#adNo").onclick=()=>a(!1)})}let fb=0;const En=()=>"g"+ ++fb,jt=(i,e="0 0 32 32")=>`<svg class="ico" viewBox="${e}" aria-hidden="true">${i}</svg>`,Sn={coin(){const i=En(),e=En();return jt(`<defs><radialGradient id="${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffd34d"/><stop offset="1" stop-color="#c47a00"/></radialGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe58a"/><stop offset="1" stop-color="#a35f00"/></linearGradient></defs>
    <circle cx="16" cy="16" r="13" fill="url(#${e})"/><circle cx="16" cy="16" r="10.5" fill="url(#${i})"/><path d="M16 9.5l1.9 4 4.3.5-3.2 2.9.9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-2.9 4.3-.5z" fill="#b86e00" opacity=".75"/><ellipse cx="12" cy="10.5" rx="3.5" ry="1.6" fill="#fff" opacity=".55" transform="rotate(-30 12 10.5)"/>`)},pop(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7ff"/><stop offset=".5" stop-color="#9fb0d6"/><stop offset="1" stop-color="#55648a"/></linearGradient></defs>
    <path d="M6 18c0-6.6 4.5-11 10-11s10 4.4 10 11v3H6z" fill="url(#${i})" stroke="#2c3550" stroke-width="1.2"/><path d="M15 7h2v14h-2z" fill="#e8434b"/><path d="M4 20h24l-2 4H6z" fill="#6b7aa3" stroke="#2c3550" stroke-width="1.2"/><path d="M11 21h10v3H11z" fill="#1d2338"/>`)},caravan(){const i=En(),e=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d9"/><stop offset="1" stop-color="#d8b98a"/></linearGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b37a45"/><stop offset="1" stop-color="#6b4422"/></linearGradient></defs>
    <path d="M5 17c0-6 4.5-9.5 11-9.5S27 11 27 17z" fill="url(#${i})" stroke="#7a5a33" stroke-width="1.2"/><path d="M10 9v8M16 7.5V17M22 9v8" stroke="#c9a46e" stroke-width="1"/><rect x="4" y="16.5" width="24" height="5" rx="1.5" fill="url(#${e})"/>
    <circle cx="10" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="22" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="10" cy="23.5" r="1" fill="#d9b27a"/><circle cx="22" cy="23.5" r="1" fill="#d9b27a"/>`)},rift(){const i=En();return jt(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#7ef0ff"/><stop offset=".6" stop-color="#8a5cff"/><stop offset="1" stop-color="#3a1a8a" stop-opacity="0"/></radialGradient></defs>
    <circle cx="16" cy="16" r="14" fill="url(#${i})"/><path d="M16 6c6 0 9 4 9 8.5S21 22 16.5 22 10 19 10 15.5 13 10 16 10s4.5 2 4.5 4.5S18.5 18 16.5 18" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`)},sun(){const i=En();return jt(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff7c0"/><stop offset=".6" stop-color="#ffc83a"/><stop offset="1" stop-color="#ff8a00"/></radialGradient></defs>
    <g stroke="#ffb020" stroke-width="2.4" stroke-linecap="round"><path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M6.5 25.5l2.8-2.8M22.7 9.3l2.8-2.8"/></g><circle cx="16" cy="16" r="7.5" fill="url(#${i})"/>`)},moon(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8d6"/><stop offset="1" stop-color="#c9b77a"/></linearGradient></defs>
    <path d="M20 4a12 12 0 1 0 8 19A10 10 0 0 1 20 4z" fill="url(#${i})"/><circle cx="14" cy="18" r="1.6" fill="#b5a265"/><circle cx="18" cy="24" r="1" fill="#b5a265"/><path d="M26 6l.8 1.8 1.8.8-1.8.8L26 11.2l-.8-1.8-1.8-.8 1.8-.8z" fill="#fff"/>`)},cloud(i=""){const e=En();return jt(`<defs><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c7dd"/></linearGradient></defs>
    ${i}<path d="M9 22a6 6 0 0 1 .6-12A8 8 0 0 1 25 12.5 5 5 0 0 1 24 22z" fill="url(#${e})" stroke="#8b9bb6" stroke-width="1"/>`)},partly(){return this.cloud('<circle cx="22" cy="10" r="6" fill="#ffc83a"/>')},rain(){return this.cloud("").replace("</svg>",'<g stroke="#5fb4ff" stroke-width="2" stroke-linecap="round"><path d="M11 25l-1.5 4M17 25l-1.5 4M23 25l-1.5 4"/></g></svg>')},storm(){return this.cloud("").replace("</svg>",'<path d="M17 20l-4 6h3.5l-2 5 6-7.5h-3.6l2.3-3.5z" fill="#ffd400" stroke="#b37f00" stroke-width=".8"/></svg>')},sword(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fa3c2"/></linearGradient></defs>
    <path d="M25 3l4 0 0 4-13 13-4-4z" fill="url(#${i})" stroke="#40506e" stroke-width="1"/><path d="M8 17l7 7-2 2-2-1.5-4 4-2.5-2.5 4-4L7 19z" fill="#a8742f" stroke="#5a3c14" stroke-width="1"/>`)},shield(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7b6b"/><stop offset="1" stop-color="#a3201a"/></linearGradient></defs>
    <path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="url(#${i})" stroke="#ffd27a" stroke-width="1.6"/><path d="M16 8v16M9 14h14" stroke="#ffd27a" stroke-width="2"/>`)},bow(){return jt('<path d="M9 3c10 4 14 12 10 26" fill="none" stroke="#a8742f" stroke-width="2.6" stroke-linecap="round"/><path d="M9 3l10 26" stroke="#e8e0cc" stroke-width="1"/><path d="M4 16h22" stroke="#d9d4c7" stroke-width="1.6"/><path d="M26 16l-4-2.5v5z" fill="#c9d3e6"/><path d="M4 16l2.5-2M4 16l2.5 2" stroke="#e8434b" stroke-width="1.6"/>')},bolt(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6a8"/><stop offset="1" stop-color="#ff9d00"/></linearGradient></defs><path d="M18 2L6 18h8l-3 12 15-18h-8.5z" fill="url(#${i})" stroke="#9a5b00" stroke-width="1.2" stroke-linejoin="round"/>`)},merc(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef0ff"/><stop offset="1" stop-color="#a05bff"/></linearGradient></defs><path d="M16 2l3.5 9.5L29 13l-7.5 6.5L24 29l-8-5-8 5 2.5-9.5L3 13l9.5-1.5z" fill="url(#${i})" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`)},army(){return jt('<g fill="#e7ecff" stroke="#2c3550" stroke-width="1"><circle cx="9" cy="10" r="4"/><circle cx="23" cy="10" r="4"/><circle cx="16" cy="8" r="4.5"/><path d="M2 26c0-5 3-8 7-8s5 2 5 2l-2 6zM30 26c0-5-3-8-7-8s-5 2-5 2l2 6zM8 28c0-6 3.5-10 8-10s8 4 8 10z"/></g>')},help(){return jt('<circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 12.5a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.2-1.5 2.3v1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.6" fill="currentColor"/>')},menu(){return jt('<g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9h20M6 16h20M6 23h20"/></g>')},target(){return jt('<g fill="none" stroke="#ff6a5a" stroke-width="2.2"><circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="5"/></g><circle cx="16" cy="16" r="1.8" fill="#ff6a5a"/>')},crown(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset="1" stop-color="#e09a00"/></linearGradient></defs><path d="M4 24l-1-14 7 6 6-10 6 10 7-6-1 14z" fill="url(#${i})" stroke="#8a5a00" stroke-width="1.2" stroke-linejoin="round"/><rect x="4" y="24" width="24" height="3.5" rx="1" fill="#c98500"/>`)},castle(){const i=En();return jt(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf5"/><stop offset="1" stop-color="#8c95a8"/></linearGradient></defs><path d="M4 28V12h4v3h3v-3h4v3h2v-3h4v3h3v-3h4v16z" fill="url(#${i})" stroke="#39425a" stroke-width="1.2"/><path d="M13 28v-6a3 3 0 0 1 6 0v6z" fill="#39425a"/><path d="M16 3v7M16 3l6 2-6 2" stroke="#e8434b" stroke-width="1.6" fill="#e8434b"/>`)},tap(){return jt('<circle cx="13" cy="9" r="5" fill="none" stroke="#9fe6ff" stroke-width="1.6" opacity=".7"/><path d="M13 9v12l-3-2.5c-1-.8-2.5 0-2 1.3L11 27h11l2-8c.3-1.2-.5-2.3-1.7-2.3H17V9a2 2 0 0 0-4 0z" fill="#ffe3c8" stroke="#7a5a42" stroke-width="1.2"/>')},drag(){return jt('<path d="M4 16h24M4 16l4-4M4 16l4 4M28 16l-4-4M28 16l-4 4M16 4v24M16 4l-4 4M16 4l4 4M16 28l-4-4M16 28l4-4" fill="none" stroke="#9fe6ff" stroke-width="2" stroke-linecap="round"/>')},pinch(){return jt('<path d="M6 6l7 7M26 26l-7-7M6 6v5M6 6h5M26 26v-5M26 26h-5" fill="none" stroke="#9fe6ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#ffe3c8"/>')}},db={piyade:"shield",nisanci:"bow",sok:"bolt",parali:"merc",caravan:"caravan"},Kh={};function pb(i=192){const e=new tp({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(i,i),e.outputColorSpace=Kt,e.toneMapping=Ko,e.toneMappingExposure=1.05;const t=new Ch,n=new Mn(26,1,.1,50);t.add(new gp(14674175,3812386,1.4));const s=new zo(16773597,2.6);s.position.set(2,3,3),t.add(s);const r=new zo(16777215,2.2);r.position.set(-2.5,2,-2.5),t.add(r);const a=document.createElement("canvas");a.width=a.height=i;const o=a.getContext("2d"),l=[];for(const[c,h]of Object.entries(_t))for(const[u,f]of Object.entries(h.units))l.push([c,u,f,h]);for(const[c,h]of Object.entries(on))l.push(["merc",c,h,h]);for(const[c,h,u,f]of l){const{root:d,mixer:g}=Wh(u.model,u);g.clipAction(Aa(u.idle||"Idle_A")).play(),g.update(.6),d.rotation.y=.5,t.add(d),d.updateMatrixWorld(!0);const m=2.2*(Ep[u.model]||1);let p=null;d.traverse(R=>{!p&&R.isBone&&/^head/i.test(R.name)&&(p=R)});const _=new E(0,m*.72,0);p&&p.getWorldPosition(_);const y=_.y+m*.1,x=m*1.45;n.position.set(_.x+Math.sin(.15)*x,y+m*.06,_.z+x),n.lookAt(_.x,y-m*.02,_.z),r.color.set(f.color),e.render(t,n);const C=o.createRadialGradient(i*.5,i*.38,i*.05,i*.5,i*.5,i*.75);C.addColorStop(0,f.css),C.addColorStop(.55,mb(f.css,.35)),C.addColorStop(1,"#0c0818"),o.globalCompositeOperation="source-over",o.fillStyle=C,o.fillRect(0,0,i,i),o.globalAlpha=.18,o.fillStyle="#fff";for(let R=0;R<14;R++)o.beginPath(),o.arc(R*53%i,R*97%i,1+R%3,0,7),o.fill();o.globalAlpha=1,o.drawImage(e.domElement,0,0);const A=o.createLinearGradient(0,i*.65,0,i);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(0,0,0,.45)"),o.fillStyle=A,o.fillRect(0,0,i,i),Kh[`${c}:${h}`]=a.toDataURL("image/webp",.86),t.remove(d),g.stopAllAction()}e.dispose(),e.forceContextLoss()}function mb(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgb(${Math.round(n*e)},${Math.round(s*e)},${Math.round(r*e)})`}const Dp=(i,e)=>Kh[`${i}:${e}`]||"",Wo=i=>Kh[`merc:${i}`]||"";{const i=document.getElementById("splash");if(i){const e=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),400)};i.addEventListener("animationend",t=>{t.target===i&&t.animationName==="spOut"&&i.remove()}),i.addEventListener("pointerdown",e,{once:!0})}}const G=i=>document.getElementById(i),Gi=i=>{var e,t,n,s,r;try{const a=(t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics;a&&((s=(n=window.Capacitor).isNativePlatform)!=null&&s.call(n))?a.impact({style:(Array.isArray(i)?Math.max(...i):i)>=40?"HEAVY":"LIGHT"}):(r=navigator.vibrate)==null||r.call(navigator,i)}catch{}},Do=new URLSearchParams(location.search),rh=matchMedia("(pointer:coarse)").matches,Si=(()=>{try{return Do.get("q")==="low"?"low":Do.get("q")==="high"?"high":Do.get("q")==="med"?"med":localStorage.getItem("rl_gfx")||(rh?"med":(navigator.hardwareConcurrency||4)>=4?"high":"med")}catch{return"med"}})(),Yh={high:Si==="high",gfx:Si};document.documentElement.lang=xt;for(const i of document.querySelectorAll("[data-tr]"))i.textContent=xt==="tr"?i.dataset.tr:i.dataset.en;const ln=new tp({antialias:Si==="low",powerPreference:"high-performance"});ln.setPixelRatio(Math.min(devicePixelRatio,Si==="high"?2:Si==="med"?1.7:1.4));ln.setSize(innerWidth,innerHeight);ln.shadowMap.enabled=!0;ln.shadowMap.type=xd;ln.toneMapping=Ko;ln.outputColorSpace=Kt;G("app").appendChild(ln.domElement);const zt=new Ch,qt=new Mn(38,innerWidth/innerHeight,.5,4e3),gb={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uSat:{value:1.2},uCon:{value:1.07},uWarm:{value:.02}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig, uSat, uCon, uWarm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uCon + 0.5; col.r += uWarm; col.b -= uWarm * 0.6;
      vec2 d = vUv - 0.5; col *= 1.0 - uVig * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a); }`},vb={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb;
      if (any(isnan(x)) || any(isinf(x))) x = vec3(0.0);
      gl_FragColor = vec4(clamp(x, 0.0, 24.0), 1.0); }`};let bn=null,Ps=null,ds=null;if(Si!=="low"){const i=new ei(innerWidth,innerHeight,{type:bi,samples:Si==="high"?4:2});bn=new hy(ln,i),bn.addPass(new uy(zt,qt)),bn.addPass(new Jc(vb));const e=Si==="high"?1:.5;bn.addPass(ds=new Pr(new se(innerWidth*e,innerHeight*e),.42,.55,.88)),bn.addPass(new py),bn.addPass(Ps=new Jc(gb))}bn&&document.documentElement.classList.add("post");const _b=Do.get("sky")||["day","golden","day","dusk"][Math.floor(Math.random()*4)],ah=fM(zt,ln,Yh,_b,3843839,16730698),Vt=new UM(zt,Yh);Vt.setScale(ln,qt);ah.fx=Vt;let oh=0,lh=0,pn="loading",pe=null,jh=null,xn=null,na=0,Jt=0,Rs=[];const Ts=new E,la=new E(0,0,2.2),ut=()=>Ae.p;function Up(){if(qt.aspect=innerWidth/innerHeight,qt.updateProjectionMatrix(),pn==="battle"){const i=G("hbot").getBoundingClientRect(),e=G("htop").getBoundingClientRect(),t=1-2*(i.top-4)/innerHeight,n=1-2*(e.bottom+2)/innerHeight,s=SM(qt,innerWidth>innerHeight*1.25?.86:.8,1,t,Math.min(.96,n-.03));document.documentElement.style.setProperty("--hb",Math.round(innerHeight-i.top)+"px"),Ts.copy(qt.position),la.copy(s.target),zt.fog.near=s.dist*1.2,zt.fog.far=s.dist*3.2}}addEventListener("resize",()=>{ln.setSize(innerWidth,innerHeight),bn==null||bn.setSize(innerWidth,innerHeight),Up(),Vt.setScale(ln,qt)});const Bt=i=>Math.round(i).toLocaleString(xt==="tr"?"tr-TR":"en-US"),ca=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),$e=i=>xt==="tr"?i[0]:i[1],Zi=()=>Ae.mercOf(),Fs=()=>Ae.spellOf(),ch=i=>$e(i==="spell"?Vn[Fs()].name:i==="parali"?on[Zi()].name:_t[ut().fid].units[i].name),ps='<svg class="ico" viewBox="0 0 32 32"><defs><linearGradient id="trg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc62e"/><stop offset="1" stop-color="#b86e00"/></linearGradient></defs><path d="M9 4h14v7a7 7 0 0 1-14 0z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M9 6H4c0 5 2 7 5.5 7.5M23 6h5c0 5-2 7-5.5 7.5" fill="none" stroke="#e0a020" stroke-width="2"/><path d="M14 18h4v4h-4z" fill="#c98500"/><path d="M10 22h12l1 5H9z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M13 7l1.5 3 3-.4" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/></svg>',Us=(i,e=!1)=>`<svg class="chest" viewBox="0 0 64 56"><defs><linearGradient id="ch${i.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="#3a2614"/></linearGradient></defs>
  <rect x="6" y="24" width="52" height="28" rx="4" fill="url(#ch${i.slice(1)})" stroke="#24160a" stroke-width="2"/>
  <path d="M6 ${e?14:24}c0-${e?4:12} 10-18 26-18s26 6 26 18z" fill="${i}" stroke="#24160a" stroke-width="2" ${e?'transform="rotate(-18 6 24)"':""}/>
  <rect x="4" y="22" width="56" height="6" rx="2" fill="#5a3a1c" stroke="#24160a" stroke-width="1.5"/><rect x="27" y="26" width="10" height="12" rx="2" fill="#ffd35a" stroke="#7a4a00" stroke-width="1.5"/>
  <path d="M14 30v18M50 30v18" stroke="#24160a" stroke-width="2" opacity=".5"/>${e?'<circle cx="32" cy="18" r="10" fill="#fff6c0" opacity=".7"/>':""}</svg>`,Np={boulder:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a2414"/><path d="M14 40l6-16 14-6 14 8 4 14-12 10H24z" fill="#9a8a78" stroke="#2a1a10" stroke-width="2"/><path d="M24 30l8 6 8-8M32 36v10" stroke="#5a4a3a" stroke-width="2" fill="none"/><path d="M40 10l6 10M48 14l4 6M20 8l4 8" stroke="#ff9a40" stroke-width="3" stroke-linecap="round"/></svg>',arrows:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a1414"/><g stroke="#ffd27a" stroke-width="3" stroke-linecap="round"><path d="M18 8l8 40M32 6v42M46 8l-8 40"/></g><g fill="#e8e0cc"><path d="M26 48l-4-6h7zM32 50l-4-7h8zM38 48l-3-6h7z"/></g></svg>',sun:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#2a1e08"/><g stroke="#ffd25a" stroke-width="3" stroke-linecap="round"><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/></g><circle cx="32" cy="32" r="13" fill="#ffc23a" stroke="#fff1b8" stroke-width="2.4"/><circle cx="32" cy="32" r="6" fill="#2ec4b6"/></svg>',laser:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0a1a30"/><rect x="27" y="0" width="10" height="46" fill="#9fe8ff" opacity=".9"/><rect x="30" y="0" width="4" height="46" fill="#fff"/><ellipse cx="32" cy="48" rx="20" ry="7" fill="#6fd0ff" opacity=".6"/><ellipse cx="32" cy="48" rx="10" ry="4" fill="#fff"/></svg>',freeze:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e2a44"/><g stroke="#dff6ff" stroke-width="3.2" stroke-linecap="round"><path d="M32 10v44M13 21l38 22M13 43l38-22"/></g><g stroke="#9fe0ff" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M26 13l6 6 6-6M26 51l6-6 6 6M12 29l8-2-2-8M52 35l-8 2 2 8M12 35l8 2-2 8M52 29l-8-2 2-8"/></g><circle cx="32" cy="32" r="5" fill="#fff"/></svg>',heal:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e3424"/><path d="M32 52c-12-8-20-16-20-25a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 9-8 17-20 25z" fill="#5ae08a" stroke="#e8fff0" stroke-width="2.4"/><path d="M32 24v16M24 32h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g fill="#c8ffd8"><circle cx="14" cy="14" r="2"/><circle cx="50" cy="12" r="2.5"/><circle cx="54" cy="44" r="1.8"/></g></svg>',chain:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#1e1640"/><path d="M36 6L18 34h12l-6 24 22-32H34z" fill="#e8e0ff" stroke="#8a6cff" stroke-width="2" stroke-linejoin="round"/><path d="M48 40l6 4-4 2 4 6M10 18l6 3-3 3 5 4" stroke="#b8a8ff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',acid:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#14260a"/><path d="M22 14c6 8 8 13 8 17a8 8 0 0 1-16 0c0-4 2-9 8-17zM42 20c5 7 7 11 7 14a7 7 0 0 1-14 0c0-3 2-7 7-14z" fill="#9dff5a" stroke="#3a6a10" stroke-width="2"/><ellipse cx="32" cy="50" rx="18" ry="5" fill="#7adf3a" opacity=".55"/></svg>'};function wn(i,e){const t=document.createElement("div");t.className="toast"+(e?" bad":""),t.textContent=i,G("toasts").appendChild(t),setTimeout(()=>t.classList.add("out"),2300),setTimeout(()=>t.remove(),2800)}const ha=new E;function Dr(i,e=0){return ha.set(i.x,(i.y||0)+e,i.z).project(qt),[(ha.x*.5+.5)*innerWidth,(-ha.y*.5+.5)*innerHeight,ha.z<1]}let nc=0;function qn(i,e,t="",n=2.2){if(nc>18)return;const[s,r,a]=Dr(i,n);if(!a)return;const o=document.createElement("div");o.className="fl "+t,o.textContent=e,o.style.left=s+"px",o.style.top=r+"px",G("floats").appendChild(o),nc++,setTimeout(()=>{o.remove(),nc--},1100)}function Is(i,e="",t=""){const n=G("banner");n.className="",n.offsetWidth,n.className="show "+e,n.innerHTML=`<b>${i}</b>${t?`<small>${t}</small>`:""}`}function ot(i,e=!0){G(i).classList.toggle("off",!e)}async function xb(){Ae.load();const i=G("loadBar");let e=0,t=0;const n=()=>i.style.width=Math.round((e*.7+t*.3)*100)+"%",s=ve.build(r=>{t=r,n()});await sM(r=>{e=r,n()}),pb(160),await Promise.race([s,new Promise(r=>setTimeout(r,9e3))]),G("loading").classList.add("fade"),setTimeout(()=>G("loading").remove(),600),Op(),setTimeout(Ib,1400)}addEventListener("pointerdown",()=>{ve.unlock()},{capture:!0});G("stage").addEventListener("pointerdown",i=>{pn==="home"&&Tb(i.clientX,i.clientY)});let di=[];const kp=[{role:"sok",x:-1.9,z:5.2},{role:"piyade",x:-.66,z:7.2},{role:"nisanci",x:.7,z:7.25},{role:"parali",x:2,z:5.1}],yb=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Da(i)})(),os=(()=>{const i=new dn,e=new Et({color:9274488,roughness:.85,metalness:.05}),t=new Et({color:2236962,emissive:16777215,emissiveIntensity:1.6,roughness:.4}),n=new Wt({map:yb,color:16777215,transparent:!0,opacity:.32,depthWrite:!1,blending:hn,fog:!1}),s=kp.map(()=>{const o=new dn,l=new Te(new Ze(.95,1.05,.22,40),e);l.position.y=.11,l.receiveShadow=!0,l.castShadow=!0;const c=new Te(new Ze(.86,.95,.08,40),e);c.position.y=.26,c.receiveShadow=!0;const h=new Te(new _i(.97,.035,8,64).rotateX(Math.PI/2),t);h.position.y=.2;const u=new Te(new mn(3.4,3.4).rotateX(-Math.PI/2),n);return u.position.y=.31,u.renderOrder=2,o.add(l,c,h,u),i.add(o),o}),r=new vp(16773596,0,40,.62,.7,1.2);r.position.set(1.5,11,16),r.target.position.set(0,1,6.2),i.add(r,r.target);const a=new Bh(16777215,0,14,1.6);return a.position.set(0,3.2,3.2),i.add(a),zt.add(i),{grp:i,peds:s,spot:r,rim:a,rimM:t,glowM:n,on(o){i.visible=o,r.intensity=o?34:0,a.intensity=o?9:0}}})();os.on(!1);function Mb(i){const e=i.atk||"";return e.startsWith("Ranged_Bow")?["Ranged_Bow_Draw",e]:e.startsWith("Ranged_Magic")?["Ranged_Magic_Spellcasting",e,"Ranged_Magic_Raise"]:e.startsWith("Ranged_2H")?["Ranged_2H_Reload",e,"Ranged_2H_Shooting"]:e==="Throw"?[e,"Use_Item"]:e.startsWith("Melee_Dualwield")?[e,"Melee_Dualwield_Attack_Stab","Melee_Dualwield_Attack_Chop"]:e.startsWith("Melee_2H")?[e,"Melee_2H_Attack_Spin","Melee_2H_Attack_Stab"]:e.startsWith("Melee_Unarmed")?[e,"Melee_Unarmed_Attack_Kick","Hit_A"]:[e,"Melee_1H_Attack_Slice_Horizontal","Melee_Block_Attack","Melee_1H_Attack_Jump_Chop"]}function Zh(){for(const n of di)zt.remove(n.root);if(di=[],pn!=="home"){os.on(!1);return}const i=ut().fid,e=_t[i],t=innerWidth>innerHeight*1.1?1.5:1;os.on(!0),os.rimM.emissive.set(e.color),os.glowM.color.set(e.color),os.rim.color.set(e.color),kp.forEach((n,s)=>{const r=n.role,a=r==="parali"?on[Zi()]:e.units[r],{root:o,mixer:l,mats:c}=Wh(a.model,a),h=r==="parali"||r==="sok",u=n.x*t,f=n.z;os.peds[s].position.set(u,0,f),os.peds[s].scale.setScalar(h?1.12:.92),Po(c,e.color,.16),o.scale.multiplyScalar(1.22),o.position.set(u,.3,f),o.rotation.y=-u*.11;const d=l.clipAction(Aa(a.idle||"Idle_A"));d.play(),d.time=Math.random()*2;const g={root:o,mixer:l,role:r,i:s,U:a,idle:d,ry:-u*.11,ph:Math.random()*6,cur:null,t:1.6+s*.35+Math.random()*2,moves:Mb(a),mv:0,fxAt:-1,x:u,z:f,big:h,F:e};o.visible=!1,setTimeout(()=>{di.includes(g)&&(o.visible=!0,$o(g,"Spawn_Ground",.05),Xp(u,f,e.color,h?1:.85,4.5),Vt.dust(new E(u,.3,f),10,.9,2.4),Vt.ring(new E(u,.32,f),e.color,1.6,.45))},120+s*140),zt.add(o),di.push(g)})}function $o(i,e,t=.2){const n=bb(e);if(!n)return;i.cur&&i.cur.fadeOut(t);const s=i.mixer.clipAction(n);s.reset(),s.setLoop(bh),s.clampWhenFinished=!0,s.setEffectiveWeight(1),s.fadeIn(t),s.play(),i.idle.fadeOut(t),i.cur=s,i.end=n.duration-.25,i.ct=0,i.fxAt=/Attack|Shoot|Release|Throw|Spellcasting|Kick|Punch|Spin/.test(e)?n.duration*(/Spellcasting/.test(e)?.3:.42):-1,i.fxDone=!1,i.name=e}const bb=i=>{const e=Aa(i);return e&&e.name===i?e:null};function Sb(i){const e=new E(i.x-Math.sin(i.root.rotation.y)*-.7,i.big?1.7:1.35,i.z+Math.cos(i.root.rotation.y)*.7),t=i.F.color;/Magic/.test(i.name)?(Vt.magic(e,t,18,2.2,.35),Vt.flash(e,t,1.4,.15)):/Shoot|Release/.test(i.name)?(Vt.flash(e,16773312,1.2,.07),Vt.sparks(e,16769184,8,4,1.5,.12)):/Throw|Use_Item/.test(i.name)?Vt.sparks(e,16765562,6,3,2):(Vt.sparks(e,16773312,10,4.5,2.5),Vt.flash(e,t,1,.08),/Spin|Jump/.test(i.name)&&Vt.ring(new E(i.x,.33,i.z),t,1.8,.4))}let cd=9;function wb(i){di.length&&(cd-=i)<=0&&(cd=11+Math.random()*5,di.forEach((e,t)=>{e.root.visible&&!e.cur&&setTimeout(()=>{di.includes(e)&&!e.cur&&($o(e,e.moves[0]),e.t=3+Math.random()*2,Vt.ring(new E(e.x,.33,e.z),e.F.color,1.5,.5))},t*110)}));for(const e of di)if(e.mixer.update(i),!!e.root.visible){if(e.ph+=i,e.root.rotation.y=e.ry+Math.sin(e.ph*.45)*.22,e.cur){e.ct+=i,e.fxAt>=0&&!e.fxDone&&e.ct>=e.fxAt&&(e.fxDone=!0,Sb(e)),e.ct>=e.end&&(e.cur.fadeOut(.35),e.idle.reset().fadeIn(.35).play(),e.cur=null);continue}e.t-=i,e.t<=0&&(e.t=2.2+Math.random()*2.6,$o(e,Math.random()<.18?"Idle_B":e.moves[e.mv++%e.moves.length]))}}function Tb(i,e){let t=null,n=1e9;for(const s of di){const[r,a]=Dr(s.root.position,s.big?1.6:1.3),o=Math.hypot(r-i,a-e);o<n&&(n=o,t=s)}!t||n>innerWidth*.22||($o(t,t.moves[t.mv++%t.moves.length],.12),t.t=4+Math.random()*3,qn(t.root.position,$e(t.U.name),"merc",t.big?3.4:2.9),ve.play("card"))}function Fp(){for(const e of Rs)zt.remove(e.group);Rs=[],Zh();const i=Mi[(Mi.indexOf(ut().fid)+2)%Mi.length];Rs.push(Rp(i,_t[i].color,-21,-1,16730698));for(const e of Rs)zt.add(e.group)}function Op(){pn="home",ve.music("menu"),ot("hud",!1),ot("res",!1),ot("pause",!1),ot("vs",!1),ot("home"),Fp(),Wn()}function Wn(){var a;const i=ut(),e=Ae.league(),t=ms[e],n=ms[e+1];G("pName").textContent=i.name,G("pTro").innerHTML=ps+`<b>${Bt(i.trophies)}</b>`,G("pGold").innerHTML=Sn.coin()+`<b>${Bt(i.gold)}</b>`;const s=n?(i.trophies-t.min)/(n.min-t.min):1;G("lgCard").innerHTML=`<div class="lgb" style="--c:${t.c}">${ps}<div><small>${L("LİG","LEAGUE")}</small><b>${xt==="tr"?t.tr:t.en}</b></div></div>
    <div class="lgp"><div class="pb"><i style="width:${Math.round(s*100)}%;background:${t.c}"></i></div><span>${n?`${Bt(i.trophies)} / ${Bt(n.min)} → ${xt==="tr"?n.tr:n.en}`:L("En üst lig!","Top league!")}</span></div>
    <div class="lgs"><span>${L("Seri","Streak")} <b>${i.streak>0?"🔥"+i.streak:i.streak<0?i.streak:"–"}</b></span><span>${L("Rekor","Best")} <b>${Bt(i.best)}</b></span><span>${L("G/M","W/L")} <b>${i.wins}/${i.losses}</b></span></div>
    ${(()=>{const o=Ae.roadNext(),l=Math.max(0,Math.min(1,(i.best-(o.at-100))/100));return`<div class="road"><span>${L("Kupa yolu","Trophy road")}</span><div class="pb"><i style="width:${Math.round(l*100)}%"></i></div><b>${ps}${Bt(o.at)}</b><em>${Pb(o.R)}</em></div>`})()}`,G("facs").innerHTML=Mi.map(o=>{const l=_t[o];return`<button class="fc${o===i.fid?" on":""}" data-f="${o}" style="--c:${l.css}"><img src="${Dp(o,"piyade")}" alt=""><span><i>${$e(l.era)}</i><b>${$e(l.name)}</b><em>${$e(l.trait)}</em></span>${o===i.fid?"<s>✓</s>":l.isNew?`<u class="nw">${L("YENİ","NEW")}</u>`:""}</button>`}).join(""),G("facHint").textContent=L(`Savaşa ${$e(_t[i.fid].name)} ile girersin · ${$e(_t[i.fid].trait)}`,`You fight as ${$e(_t[i.fid].name)} · ${$e(_t[i.fid].trait)}`);for(const o of G("facs").children)o.onclick=()=>{ve.play("click"),i.fid!==o.dataset.f&&(i.fid=o.dataset.f,Ae.save(),Fp(),Wn(),ve.play("card"))};const r=i.levels[i.fid];G("deck").innerHTML=Xi.map(o=>{o==="spell"||lt[o].cost;const l=r[o],c=Ae.canUp(o),h=l>=Go,u=o==="spell"?null:Ir(i.fid,o,l,o==="parali"?Zi():null),f=Vn[Fs()],d=o==="spell"?f.kind==="heal"?`${L("İyileştirme","Healing")} · ${f.heal*f.hits}`:f.kind==="freeze"?`${L("Dondurur","Freezes")} · ${f.freeze} sn`:`${L("Alan büyüsü","Area spell")} · ${Math.round(f.dmg*f.hits)} ${L("hasar","dmg")}`:`${u.count}× · ${Bt(u.hp)} ${L("can","HP")} · ${Math.round(u.dmg)} ${L("hasar","dmg")}`;return`<div class="dk">${Ns(o,i.fid,l)}<div class="dki"><small>${o==="spell"?"":xt==="tr"?lt[o].tr:lt[o].en}${o!=="spell"&&lt[o].beats?` › ${xt==="tr"?lt[lt[o].beats].tr:lt[lt[o].beats].en}`:""}</small><span>${d}</span></div>
      <button class="up${c?" ok":""}" data-k="${o}" ${h?"disabled":""}>${h?"MAX":`↑ ${Sn.coin()}${Bt(Vo(l))}`}</button></div>`}).join("");for(const o of G("deck").querySelectorAll(".cd"))o.onclick=()=>{ve.play("card"),Bp(o.dataset.k)};for(const o of G("deck").querySelectorAll(".up"))o.onclick=()=>{Ae.upgrade(o.dataset.k)?(ve.play("upgrade"),wn(L(`${ch(o.dataset.k)} geliştirildi!`,`${ch(o.dataset.k)} upgraded!`)),Wn()):(ve.play("error"),wn(L("Yeterli altın yok — sandık aç, görev bitir!","Not enough gold — open chests, finish quests!"),!0))};G("playSub").textContent=`${$e(_t[i.fid].name)} · ${xt==="tr"?t.tr:t.en} · 3 ${L("dakika","min")}`,(a=G("playBtn").querySelector(".fwb"))==null||a.remove(),i.tut&&Ae.firstWinReady()&&G("playBtn").insertAdjacentHTML("beforeend",`<em class="fwb">⭐ ${L("Günün ilk zaferi","First win of the day")}: +${60+e*15} ${Sn.coin()} + ${L("sandık","chest")}</em>`),Ab(),Jh(),Lb(),Gp(),Eb()}function Eb(){const i=G("evCard");if(!ut().tut){i.style.display="none";return}i.style.display="";const{E:e,ev:t,ends:n}=Ae.event(),s=Math.max(0,n-Date.now()),r=Math.floor(s/864e5),a=Math.floor(s%864e5/36e5),o=xa.map((l,c)=>`<div class="evs${t.got>c?" got":t.w>=l.w?" ok":""}"><b>${l.w}</b><span>${l.card?"🃏":l.chest?Us(un[l.chest].c):Sn.coin()}</span></div>`).join("<i></i>");i.style.setProperty("--c",e.c),i.innerHTML=`<div class="evh"><span class="evi">${e.ic}</span><div><small>${L("HAFTALIK ETKİNLİK","WEEKLY EVENT")} · ${r?r+L("g ","d "):""}${a}${L("s kaldı","h left")}</small><b>${xt==="tr"?e.tr:e.en}</b><p>${xt==="tr"?e.dtr:e.den}</p></div></div>
    <div class="evst">${o}</div><div class="evf"><span>${L("Galibiyet","Wins")}: <b>${t.w}</b> · ${L("Kupa riski yok","No trophy risk")}</span><button class="btn gold sm" id="evGo">${L("KATIL","PLAY")}</button></div>`,G("evGo").onclick=()=>sl("event")}function Bp(i){const e=ut(),t=e.fid,n=_t[t],s=e.levels[t][i],r=s>=Go,a=(f,d,g)=>`<div class="ir"><span>${f}</span><b>${d}</b>${g!=null&&!r?`<em>→ ${g}</em>`:""}</div>`;let o="",l=[],c=[];if(i==="spell"){const f=Vn[Fs()];o=`<p class="idesc">${f.desc?$e(f.desc):{boulder:L("Gökten dev bir kaya düşer.","A giant boulder falls from the sky."),arrows:L("Üç dalga ok yağar.","Three volleys of arrows rain down."),laser:L("Yörüngeden tek, çok güçlü bir ışın iner.","A single, devastating beam from orbit."),acid:L("Asit bulutu dört kez yakar ve düşmanı yavaşlatır.","An acid cloud burns four times and slows enemies.")}[f.kind]}</p>`+(f.kind==="heal"?a(L("Toplam iyileştirme","Total healing"),f.heal*f.hits):f.kind==="freeze"?a(L("Donma","Freeze"),f.freeze+" sn")+a(L("Hasar","Damage"),f.dmg):a(L("Toplam hasar","Total damage"),Math.round(f.dmg*f.hits)+(f.jumps?` (${f.jumps} ${L("hedef","targets")})`:"")))+a(L("Alan","Radius"),f.radius+" m")+(f.ally?"":a(L("Kaleye","Vs fort"),"%"+Math.round(Qc*100)))+a(L("Enerji","Energy"),nl),l=[L("Kümelenmiş düşmanlar","Clustered enemies"),L("Nişancı ve piyade grupları","Ranged and infantry groups")],c=[L("Tek başına dev birlikler","Lone giant units")]}else{const f=i==="parali"?Zi():null,d=Ir(t,i,s,f),g=r?null:Ir(t,i,s+1,f),v=f?on[f]:n.units[i],m=lt[i];o=`<p class="idesc">${xt==="tr"?m.tr:m.en}${v.from?` · ${L("Paralı","Mercenary")}: ${$e(v.from)}`:""}${v.ab?`<br><b class="ab">★ ${$e(v.ab)}</b>`:""}${i==="sok"?` · ${L("Koşarak gelirse hücum ×1,5","Charges for ×1.5 when running in")}`:""}</p>`+a(L("Asker","Soldiers"),d.count)+a(L("Can","HP"),Bt(d.hp),g&&Bt(g.hp))+a(L("Hasar","Damage"),Math.round(d.dmg),g&&Math.round(g.dmg))+a(L("Saldırı hızı","Attack speed"),d.cd.toFixed(1)+" sn")+a(L("Menzil","Range"),d.range>2?d.range.toFixed(1)+" m":L("Yakın dövüş","Melee"))+a(L("Hız","Speed"),d.speed.toFixed(1))+a(L("Zırh","Armor"),d.armor)+a(L("Enerji","Energy"),d.cost),m.beats&&l.push(`${xt==="tr"?lt[m.beats].tr:lt[m.beats].en} (×1,5)`);const p=Object.keys(lt).find(_=>lt[_].beats===i);p&&c.push(xt==="tr"?lt[p].tr:lt[p].en),i==="parali"&&(l.push(L("Kale ve kalabalık saldırı","Forts and big pushes")),c.push(L("Nişancı yağmuru, büyüler","Massed ranged, spells")))}const h=_t[n.beats],u=Mi.find(f=>_t[f].beats===t);l.push(`${$e(h.name)} (+%25)`),c.push(`${$e(_t[u].name)} (+%25)`),G("askBody").innerHTML=`<div class="ci">${Ns(i,t,s,"big")}<div><h2>${ch(i)}</h2><small style="color:${n.css}">${$e(n.name)} · ${$e(n.era)}</small></div></div>
    <div class="ist">${o}</div>
    <div class="isw"><div class="good"><b>${L("Güçlü","Strong vs")}</b>${l.map(f=>`<span>✔ ${f}</span>`).join("")}</div><div class="bad"><b>${L("Zayıf","Weak vs")}</b>${c.map(f=>`<span>✖ ${f}</span>`).join("")}</div></div>
    <div class="btns">${i==="parali"||i==="spell"?`<button class="btn" id="ciSwap">⇄ ${L("Değiştir","Swap")}</button>`:""}${r?"":`<button class="btn${Ae.canUp(i)?" gold":""}" id="ciUp">↑ ${L("Geliştir","Upgrade")} ${Sn.coin()}${Bt(Vo(s))}</button>`}<button class="btn" id="askClose">${L("Kapat","Close")}</button></div>`,ot("ask"),G("askClose").onclick=()=>ot("ask",!1),G("ciSwap")&&(G("ciSwap").onclick=()=>{ve.play("click"),Rb(i==="spell"?"spell":"merc")}),G("ciUp")&&(G("ciUp").onclick=()=>{Ae.upgrade(i)?(ve.play("upgrade"),Wn(),Bp(i)):(ve.play("error"),wn(L("Yeterli altın yok","Not enough gold"),!0))})}function Ns(i,e,t,n="",s=Zi(),r=Fs()){const a=i==="spell"?pn==="battle"&&pe?pe.spellCost:nl:lt[i].cost,o=_t[e],l=i==="parali"?on[s]:null,c=Vn[r];(l&&l.rar>1||i==="spell"&&c.rar>1)&&(n+=" epic");const h=i==="spell"?`<div class="art sp">${Np[c.kind]}</div>`:`<div class="art" style="background-image:url(${l?Wo(s):Dp(e,i)})"></div>`;return`<div class="cd ${n}" data-k="${i}" style="--c:${o.css}">${h}<i class="dim"></i><span class="cost">${a}</span><span class="lv">${L("Sv","Lv")}${t}</span>
    ${i!=="spell"&&lt[i].beats?`<span class="bt">› ${xt==="tr"?lt[lt[i].beats].tr:lt[lt[i].beats].en}</span>`:i==="parali"?`<span class="bt dev">${L("Dev","Giant")}</span>`:`<span class="bt sp">${L("Her yere","Anywhere")}</span>`}
    <span class="ri">${i==="spell"?Sn.bolt():Sn[db[i]]()}</span><span class="nm">${$e(i==="spell"?c.name:l?l.name:o.units[i].name)}</span></div>`}function ua(i){const e=ut();return i==="merc"?cr.map(t=>({type:i,id:t,D:on[t],own:Ae.ownsMerc(t),on:Zi()===t,n:e.mercs[t]||0})):rr.map(t=>({type:i,id:t,D:Vn[t],own:Ae.ownsSpell(t),on:Fs()===t,n:e.spells[t]||0}))}function hh(i){const e=i.type==="merc"?`<i class="ma" style="background-image:url(${Wo(i.id)})"></i>`:`<i class="ma sp">${Np[i.D.kind]}</i>`,t=i.D.home?_t[i.D.home].css:"#f0b23a";return`<button class="mc${i.own?"":" lock"}${i.on?" on":""}${i.D.rar>1?" epic":""}" data-t="${i.type}" data-id="${i.id}" style="--c:${t}">${e}${i.own?"":'<b class="lk">?</b>'}${i.on?`<em>${L("Destede","In deck")}</em>`:""}<span>${$e(i.D.name)}</span></button>`}function Ab(){const i=[...ua("merc"),...ua("spell")],e=i.filter(n=>n.own).length,t=i.length;G("coll").innerHTML=`<h4>${L("Koleksiyon","Collection")} <small>${e}/${t}</small></h4>
    <p class="cdesc">${L("Sandıklardan yeni paralılar ve büyüler çıkar. Birine dokun, destene koy.","Chests drop new mercenaries and spells. Tap one to put it in your deck.")}</p>
    <div class="crow"><small>${L("Paralılar","Mercenaries")}</small><div class="mcs">${ua("merc").map(hh).join("")}</div></div>
    <div class="crow"><small>${L("Büyüler","Spells")}</small><div class="mcs">${ua("spell").map(hh).join("")}</div></div>`;for(const n of G("coll").querySelectorAll(".mc"))n.onclick=()=>zp(n.dataset.t,n.dataset.id)}function Rb(i){G("askBody").innerHTML=`<h2>${i==="merc"?L("Paralı seç","Pick a mercenary"):L("Büyü seç","Pick a spell")}</h2><div class="mcs big">${ua(i).map(hh).join("")}</div><button class="btn" id="askClose">${L("Kapat","Close")}</button>`,ot("ask"),G("askClose").onclick=()=>ot("ask",!1);for(const e of G("askBody").querySelectorAll(".mc"))e.onclick=()=>zp(e.dataset.t,e.dataset.id)}function zp(i,e){const t=i==="merc"?on[e]:Vn[e],n=i==="merc"?Ae.ownsMerc(e):Ae.ownsSpell(e),s=i==="merc"?Zi()===e:Fs()===e,r=t.home?_t[t.home]:null,a=ut().fid;let o;if(i==="merc"){const h=Ir(a,"parali",ut().levels[a].parali,e);o=`<p class="idesc"><b class="ab">★ ${$e(t.ab)}</b></p><div class="ist">${[[L("Can","HP"),Bt(h.hp)],[L("Hasar","Damage"),Math.round(h.dmg)],[L("Saldırı hızı","Attack speed"),h.cd.toFixed(1)+" sn"],[L("Menzil","Range"),h.range>2?h.range.toFixed(1)+" m":L("Yakın dövüş","Melee")],[L("Hız","Speed"),h.speed.toFixed(1)]].map(([u,f])=>`<div class="ir"><span>${u}</span><b>${f}</b></div>`).join("")}</div>`}else o=`<p class="idesc">${t.desc?$e(t.desc):$e(r.name)+" "+L("büyüsü","spell")}</p>`;const l=i==="merc"?Ns("parali",a,ut().levels[a].parali,"big",e):Ns("spell",a,ut().levels[a].spell,"big",void 0,e),c=r?`${$e(r.name)} · ${L("kendi kartı","native card")}`:L("Yalnızca sandıktan","Chest only");G("askBody").innerHTML=`<div class="ci">${l}<div><h2>${$e(t.name)}</h2><small style="color:${r?r.css:"#f0b23a"}">${t.rar>1?`<b class="rar">${$e(yp[2])}</b> · `:""}${t.from?$e(t.from)+" · ":""}${c}</small></div></div>${o}
    <div class="btns">${n?s?`<button class="btn" disabled>✓ ${L("Destende","In your deck")}</button>`:`<button class="btn gold" id="ciUse">${L("Desteme koy","Put in deck")}</button>`:`<p class="muted">🔒 ${L("Henüz sende yok. Sandık açarak bulabilirsin.","Not yours yet. Find it in chests.")}</p>`}<button class="btn" id="askClose">${L("Kapat","Close")}</button></div>`,ot("ask"),G("askClose").onclick=()=>ot("ask",!1),G("ciUse")&&(G("ciUse").onclick=()=>{(i==="merc"?Ae.setMerc(e):Ae.setSpell(e))&&(ve.play("upgrade"),wn(L(`${$e(t.name)} destende!`,`${$e(t.name)} is in your deck!`)),ot("ask",!1),i==="merc"&&Zh(),Wn())})}function Jh(){const i=ut(),e=Date.now();let t="";for(let s=0;s<4;s++){const r=Ae.chestState(s,e);if(!r){t+=`<button class="cs empty"><span>${L("Boş","Empty")}</span></button>`;continue}const a=r.state==="ready"?`<b class="go">${L("AÇ!","OPEN!")}</b>`:r.state==="opening"?`<b>${ca(r.left/1e3)}</b><em>📺 ${L("Hemen aç","Open now")}</em>`:r.state==="locked"?`<b>${ca(r.C.time)}</b>`:`<b>${L("Açmaya başla","Unlock")}</b><em>${ca(r.C.time)}</em>`;t+=`<button class="cs ${r.state}" data-i="${s}" style="--c:${r.C.c}">${Us(r.C.c,r.state==="ready")}<small>${xt==="tr"?r.C.tr:r.C.en}</small>${a}</button>`}const n=Ae.freeChestReady();t+=`<button class="cs free${n?" ready":""}" id="freeChest">${Us("#7ad07a",n)}<small>${L("Ücretsiz","Free")}</small><b>${n?L("AL","CLAIM"):ca((4*3600*1e3-(e-i.freeChest))/1e3)}</b></button>`,G("chests").innerHTML=t;for(const s of G("chests").querySelectorAll(".cs[data-i]"))s.onclick=()=>Cb(+s.dataset.i);G("freeChest").onclick=()=>{if(!Ae.freeChestReady())return wn(L("Ücretsiz sandık birkaç saat içinde yenilenir","The free chest refills every few hours"));Hp(L("Ücretsiz sandık","Free chest"),L("Normal al ya da reklam izleyip 2 katını kazan.","Claim it, or watch an ad for double."),"free",()=>{const s=Ae.claimFree(2);Xo(s,"#7ad07a")},()=>{const s=Ae.claimFree(1);Xo(s,"#7ad07a")})}}function Cb(i){const e=Ae.chestState(i);if(e){if(e.state==="ready"){Xo(Ae.openChest(i),e.C.c);return}if(e.state==="idle"){Ae.startChest(i),ve.play("click"),wn(L("Sandık açılıyor…","Unlocking…")),Jh();return}if(e.state==="opening"){Hp(xt==="tr"?e.C.tr:e.C.en,L("Kısa bir reklam izle, sandığı hemen aç.","Watch a short ad to open it now."),"chest",()=>Xo(Ae.openChest(i,!0),e.C.c));return}wn(L("Önce açılan sandığın bitmesini bekle","Wait for the current chest to finish"))}}function Hp(i,e,t,n,s){const r=ur.left(t);G("askBody").innerHTML=`<h2>${i}</h2><p>${e}</p><div class="btns">${r>0?`<button class="btn gold" id="askAd">📺 ${L("Reklam izle","Watch ad")} <small>${r} ${L("hak","left")}</small></button>`:`<p class="muted">${L("Bugünlük reklam hakkın doldu.","No more ads today.")}</p>`}
    ${s?`<button class="btn" id="askFree">${L("Normal al","Claim")}</button>`:""}<button class="lnk" id="askClose">${L("Kapat","Close")}</button></div>`,ot("ask"),G("askAd")&&(G("askAd").onclick=async()=>{ot("ask",!1),await ur.reward(t,wn)&&n()}),G("askFree")&&(G("askFree").onclick=()=>{ot("ask",!1),s()}),G("askClose").onclick=()=>ot("ask",!1)}function Pb(i){return i.card?`🃏 ${L("Kart","Card")}`:i.chest?`${xt==="tr"?un[i.chest].tr:un[i.chest].en}`:`+${Bt(i.g)} ${Sn.coin()}`}function Ib(){if(pn!=="home")return;const i=Ae.loginState();if(!i.ready||!ut().tut)return!1;const e=Lp.map((t,n)=>`<div class="ld${n<i.day?" got":n===i.day?" now":""}"><small>${L("Gün","Day")} ${n+1}</small><span>${t.card?"🃏":t.chest?Us(un[t.chest].c):Sn.coin()}</span><b>${t.card?L("Kart","Card"):t.chest?xt==="tr"?un[t.chest].tr.split(" ")[0]:un[t.chest].en.split(" ")[0]:"+"+t.g}</b>${n<i.day?"<i>✓</i>":""}</div>`).join("");return G("askBody").innerHTML=`<div class="login"><h2>${L("Günlük ödül","Daily reward")}</h2><p>${L("Her gün gel, ödüller büyüsün. 7. gün yeni kart!","Come back daily for bigger rewards. Day 7: a new card!")}</p><div class="lgrid">${e}</div><button class="btn gold" id="lgGet">${L("Ödülü al","Claim")}</button></div>`,ot("ask"),ve.play("card"),G("lgGet").onclick=()=>{const t=Ae.claimLogin();if(!t){ot("ask",!1);return}ve.play("chest"),setTimeout(()=>ve.play("coin"),300),Gi([15,30,15]),G("askBody").innerHTML=`<div class="pop">${t.card?'<div class="bigi">🃏</div>':Us(t.chest?un[t.chest].c:"#ffcf4a",!0)}<h2>+${Bt(t.g)} ${Sn.coin()}</h2><p>${t.chest?L(`${un[t.chest].tr} yuvana eklendi.`,`${un[t.chest].en} added to your slots.`):t.card?L("Ve yeni bir kart!","And a new card!"):L("Yarın yine gel!","Come back tomorrow!")}</p><button class="btn gold" id="askClose">${t.card?L("Kartı aç","Reveal card"):L("Harika!","Great!")}</button></div>`,G("askClose").onclick=()=>{t.card?Qh(t.card):(ot("ask",!1),Wn())},Wn()},!0}function Xo(i,e){if(!i)return;const t=typeof i=="number"?i:i.g,n=i.card;ve.play("chest"),setTimeout(()=>ve.play("coin"),350),G("askBody").innerHTML=`<div class="pop">${Us(e,!0)}<h2>+${Bt(t)} ${Sn.coin()}</h2><p>${n?L("Sandıkta bir kart daha var…","There is a card inside…"):L("Altınla kartlarını geliştir!","Upgrade your cards with gold!")}</p><button class="btn gold" id="askClose">${n?L("Kartı aç","Reveal card"):L("Harika!","Great!")}</button></div>`,ot("ask"),G("askClose").onclick=()=>{n?Qh(n):(ot("ask",!1),Wn())},Wn()}function Qh(i){const e=i.type==="merc"?on[i.id]:Vn[i.id],t=ut().fid,n=i.type==="merc"?Ns("parali",t,ut().levels[t].parali,"big",i.id):Ns("spell",t,ut().levels[t].spell,"big",void 0,i.id);ve.play(i.isNew?"newCard":"card"),i.isNew&&Gi([20,40,60]),G("askBody").innerHTML=`<div class="reveal${e.rar>1?" epic":""}"><div class="rays"></div><div class="flip">${n}</div>
    <h2>${i.isNew?L("YENİ KART!","NEW CARD!"):L("Kopya kart","Duplicate")}</h2><p><b>${$e(e.name)}</b>${e.rar>1?` · <b class="rar">${$e(yp[2])}</b>`:""}<br>${i.type==="merc"?$e(e.ab):e.desc?$e(e.desc):""}</p>
    ${i.isNew?"":`<p class="muted">+${i.bonus} ${L("altın","gold")}</p>`}
    <div class="btns">${i.isNew?`<button class="btn gold" id="rvUse">${L("Desteme koy","Put in deck")}</button>`:""}<button class="btn" id="askClose">${L("Tamam","OK")}</button></div></div>`,ot("ask"),G("askClose").onclick=()=>{ot("ask",!1),Wn()},G("rvUse")&&(G("rvUse").onclick=()=>{i.type==="merc"?(Ae.setMerc(i.id),Zh()):Ae.setSpell(i.id),ve.play("upgrade"),ot("ask",!1),Wn(),wn(L(`${$e(e.name)} destende!`,`${$e(e.name)} is in your deck!`))})}function Lb(){const i=ut().quests.list;G("quests").innerHTML=`<h4>${L("Günlük görevler","Daily quests")}</h4>`+i.map((e,t)=>{const n=Ae.questInfo(e);return`<div class="q${e.claimed?" cl":""}"><div><span>${xt==="tr"?n.tr:n.en}</span><div class="pb"><i style="width:${e.have/e.n*100}%"></i></div></div>
    ${e.claimed?'<b class="ok">✓</b>':e.done?`<button class="btn gold sm" data-i="${t}">+${n.gold}</button>`:`<b>${e.have}/${e.n}</b>`}</div>`}).join("");for(const e of G("quests").querySelectorAll("button"))e.onclick=()=>{const t=Ae.claimQuest(+e.dataset.i);t&&(ve.play("coin"),wn(`+${t} ${L("altın","gold")}`),Wn())}}function Gp(i=!1){const e=Ae.board(),t=e.find(r=>r.me),n=i?e:e.filter(r=>r.rank<=3||Math.abs(r.rank-t.rank)<=1),s=n.map((r,a)=>`${a&&r.rank-n[a-1].rank>1?'<div class="gap">⋯</div>':""}<div class="br${r.me?" me":""}"><b>${r.rank}</b><i style="background:${_t[r.fid].css}"></i><span>${r.name}</span><em>${ps}${Bt(r.tr)}</em></div>`).join("");if(i){G("askBody").innerHTML=`<h2>${L("Sıralama","Leaderboard")}</h2><div class="board full">${s}</div><button class="btn" id="askClose">${L("Kapat","Close")}</button>`,ot("ask"),G("askClose").onclick=()=>ot("ask",!1);return}G("board").innerHTML=`<h4>${L("Sıralama","Leaderboard")} <button class="lnk" id="boardAll">${L("Tümü","All")} ›</button></h4><div class="board">${s}</div>`,G("boardAll").onclick=()=>Gp(!0)}setInterval(()=>{pn==="home"&&!G("home").classList.contains("off")&&Jh()},1e3);function Vp(){const i=ve.set;G("askBody").innerHTML=`<h2>${L("Ayarlar","Settings")}</h2>
    <label class="sl">${L("Efektler","Effects")}<input type="range" id="sSfx" min="0" max="1" step="0.05" value="${i.sfx}"></label>
    <label class="sl">${L("Müzik","Music")}<input type="range" id="sMus" min="0" max="1" step="0.05" value="${i.music}"></label>
    <div class="sl">${L("Komutan uyarıları","Commander alerts")}<div class="gfx"><button data-v="1" class="${Yt.on?"on":""}">${L("Açık","On")}</button><button data-v="0" class="${Yt.on?"":"on"}">${L("Kapalı","Off")}</button></div></div>
    <label class="sl">${L("Komutan adı","Commander name")}<input type="text" id="sName" maxlength="16" value="${ut().name.replace(/"/g,"")}"></label>
    <div class="sl">${L("Grafik kalitesi","Graphics quality")}<div class="gfx">${["low","med","high"].map(e=>`<button data-g="${e}" class="${e===Si?"on":""}">${{low:L("Düşük","Low"),med:L("Orta","Medium"),high:L("Yüksek","High")}[e]}</button>`).join("")}</div></div>
    <div class="btns"><button class="btn" id="sTut">${L("Eğitimi tekrar oyna","Replay tutorial")}</button><button class="btn gold" id="askClose">${L("Tamam","Done")}</button></div>
    <p class="muted">${L("Karakter modelleri: KayKit (CC0). Sesler ve müzik oyun içinde üretilir.","Character models: KayKit (CC0). Sound and music are generated in-game.")}</p>`,ot("ask"),G("sSfx").oninput=e=>{i.sfx=+e.target.value,ve.save(),ve.play("click")},G("sMus").oninput=e=>{i.music=+e.target.value,ve.save()},G("sName").onchange=e=>{const t=e.target.value.trim().slice(0,16);t&&(ut().name=t,Ae.save(),Wn())},G("sTut").onclick=()=>{ut().tut=!1,Ae.save(),ot("ask",!1),sl()};for(const e of G("askBody").querySelectorAll(".gfx button[data-g]"))e.onclick=()=>{try{localStorage.setItem("rl_gfx",e.dataset.g)}catch{}e.dataset.g!==Si&&location.reload()};for(const e of G("askBody").querySelectorAll("[data-v]"))e.onclick=()=>{Yt.setOn(e.dataset.v==="1");for(const t of G("askBody").querySelectorAll("[data-v]"))t.classList.toggle("on",t===e);Yt.on&&(Yt.lang=xt,Yt.reset(),Yt.say("start"))};G("askClose").onclick=()=>ot("ask",!1)}G("setBtn").onclick=Vp;G("playBtn").onclick=()=>sl();let gr="ranked";function sl(i="ranked"){ve.unlock(),ve.play("click");const e=!ut().tut;gr=e?"ranked":i;const t={};for(const r of[...Xi,"fort"])t[r]=1;xn=e?{name:L("Eğitmen Bora","Trainer Bora"),fid:ut().fid==="kok"?"demir":"kok",trophies:0,levels:t,ai:1}:Ae.opponent(),gr==="event"&&(xn.ai=Math.min(8,xn.ai+1)),ot("home",!1);const n=_t[ut().fid],s=_t[xn.fid];G("vs").innerHTML=`<div class="vsc me" style="--c:#3aa6ff"><img src="${Wo(Zi())}"><b>${ut().name}</b><span>${$e(n.name)}</span><em>${ps}${Bt(ut().trophies)}</em></div>
    <div class="vsx">VS</div><div class="vsc foe" style="--c:#ff4a4a"><img src="${Wo(xn.merc||Object.keys(on).find(r=>on[r].home===xn.fid))}"><b>${xn.name}</b><span>${$e(s.name)}</span><em>${ps}${Bt(xn.trophies)}</em></div>
    <p class="vst">${e?L("Eğitim maçı","Training match"):gr==="event"?`${Ae.event().E.ic} ${xt==="tr"?Ae.event().E.tr:Ae.event().E.en}`:`${xt==="tr"?ms[Ae.league()].tr:ms[Ae.league()].en}`}</p>`,ot("vs"),ve.play("horn",null,.6),setTimeout(()=>Db(e),2300)}function Db(i){ot("vs",!1);for(const n of Rs)zt.remove(n.group);Rs=[];for(const n of di)zt.remove(n.root);di=[],qt.clearViewOffset(),qt.fov=38,pe==null||pe.dispose(),Kn.n=0,Hn.reset(),Yt.reset(),Yt.lang=xt,Uo.full=0,pe=new Pp(zt,Vt,{me:{fid:ut().fid,levels:ut().levels[ut().fid],merc:i?null:Zi(),spell:i?null:Fs()},foe:{fid:xn.fid,levels:xn.levels,merc:xn.merc,spell:xn.spell},tutorial:i,paused:!0,foeActive:!i,rules:gr==="event"?Ae.event().E.rules:null}),jh=new Ip(pe,1,xn.ai),pn="battle",Ps&&(Ps.uniforms.uSat.value=1.12,Ps.uniforms.uCon.value=1.06,ds.threshold=.88,ds.strength=.42),Gt=null,fr=null,i?qb():ou(),Ub(),ot("hud"),Up(),ve.music("battle");let e=3;Is("3","cnt"),ve.play("tick");const t=setInterval(()=>{if(e--,e>0){Is(String(e),"cnt"),ve.play("tick");return}clearInterval(t),pe.opts.paused=!1,Is(L("SAVAŞ!","FIGHT!"),"go",i?"":gr==="event"?`${Ae.event().E.ic} ${xt==="tr"?Ae.event().E.dtr:Ae.event().E.den}`:L("Kartı sürükle, mavi alana bırak","Drag a card onto the blue zone")),ve.play("horn"),!i&&ut().played<3&&au(!0),i||setTimeout(()=>Yt.say("start"),450)},800)}function Ub(){const i=_t[ut().fid],e=_t[xn.fid];G("meName").textContent=ut().name,G("foeName").textContent=xn.name,G("meFac").textContent=$e(i.name),G("foeFac").textContent=$e(e.name),G("cards").innerHTML=Xi.map(t=>Ns(t,ut().fid,ut().levels[ut().fid][t],"",pe.mercs[0],pe.spellIds[0])).join("");for(const t of G("cards").children)t.addEventListener("pointerdown",n=>Fb(n,t.dataset.k));G("ticks").innerHTML="<i></i>".repeat(pe.M.eMax-1),G("timer").classList.toggle("off",!!pe.opts.tutorial)}let hd=-1,ic=0;function Nb(i){const e=pe,t=e.energy[0];G("efill").style.width=t/pe.M.eMax*100+"%",G("enum").textContent=Math.floor(t);for(const u of G("cards").children){const f=u.dataset.k,d=f==="spell"?pe.spellCost:lt[f].cost;u.classList.toggle("no",t<d),u.style.setProperty("--p",Math.max(0,1-t/d)),u.classList.toggle("sel",Gt===f)}const n=e.forts[0],s=e.forts[1];G("meHp").style.width=n.hp/n.maxHp*100+"%",G("foeHp").style.width=s.hp/s.maxHp*100+"%",G("meHpN").textContent=Bt(n.hp),G("foeHpN").textContent=Bt(s.hp);const r=e.overtime||e.time<60;G("timer").innerHTML=`<b>${ca(e.time)}</b>${e.overtime?`<small>${L("UZATMA","OVERTIME")}</small>`:r?`<small>×2 ${L("enerji","energy")}</small>`:""}`,G("timer").classList.toggle("hot",e.time<30&&!e.opts.tutorial);const a=Math.ceil(e.time);!e.opts.tutorial&&!e.over&&!e.opts.paused&&a!==hd&&(hd=a,a<=10&&a>0&&ve.play("tick"),a===60&&!e.overtime&&(Is(L("SON DAKİKA","FINAL MINUTE"),"warn",L("Enerji iki kat hızlı!","Energy flows twice as fast!")),ve.play("horn",null,.7)));const o=e.riftOwner,l=e.surge[0],c=e.surgeT[0],h=e.surgeT[1];if(G("rift").className=o===0?"mine":o===1?"foe":"",G("rift").innerHTML=`${Sn.rift()}<span>${c>0?`${L("ÇAĞ DALGASI","ERA SURGE")} ${Math.ceil(c)}s`:h>0?`${L("Düşman dalgası!","Enemy surge!")} ${Math.ceil(h)}s`:o===0?L("Kırık senin","Rift is yours"):o===1?L("Kırık düşmanda","Enemy holds the Rift"):L("Kırık’ı ele geçir","Capture the Rift")}</span><div class="pb"><i style="width:${(c>0?c/Vh.surgeTime:l)*100}%"></i></div>`,ic-=i,ic<=0){ic=.05;const[u,f]=Dr(n.pos,9.6),[d,g]=Dr(s.pos,7.5);G("lab0").style.transform=`translate(${u}px,${f}px)`,G("lab1").style.transform=`translate(${d}px,${g}px)`}}let Gt=null,yi=null;const ud=new ry,kb=new ls(new E(0,1,0),0),fd=new E,dd=new se,Jn=new dn;zt.add(Jn);Jn.visible=!1;const eu=new Te(new Ea(.9,1,64).rotateX(-Math.PI/2),new Wt({color:8376575,transparent:!0,opacity:.9,depthWrite:!1,fog:!1})),tu=new Te(new Ta(1,48).rotateX(-Math.PI/2),new Wt({color:3843839,transparent:!0,opacity:.22,depthWrite:!1,fog:!1}));eu.position.y=tu.position.y=.12;Jn.add(eu,tu);const nu=(i,e)=>new Wt({color:i,transparent:!0,opacity:e,depthWrite:!1,fog:!1}),iu=new Te(new mn(28.4,25.2-fi.deployZ).rotateX(-Math.PI/2),nu(3843839,.16));iu.position.set(0,.09,(25.2+fi.deployZ)/2);const su=new Te(new mn(28.4,25.2+fi.deployZ).rotateX(-Math.PI/2),nu(16724016,.1));su.position.set(0,.09,(-25.2+fi.deployZ)/2);const ru=new Te(new mn(28.4,.18).rotateX(-Math.PI/2),nu(10477823,.9));ru.position.set(0,.1,fi.deployZ);for(const i of[iu,su,ru])i.visible=!1,i.renderOrder=3,zt.add(i);function Wp(i,e){return dd.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),ud.setFromCamera(dd,qt),ud.ray.intersectPlane(kb,fd)?fd:null}function uh(i){return i<G("hbot").getBoundingClientRect().top-4&&i>G("htop").getBoundingClientRect().bottom}function Fb(i,e){if(!pe||pe.over||pe.opts.paused)return;i.preventDefault(),ve.unlock();const t=e==="spell"?pe.spellCost:lt[e].cost;if(pe.energy[0]<t){ve.play("error");const n=G("cards").querySelector(`[data-k="${e}"]`);n.classList.remove("shk"),n.offsetWidth,n.classList.add("shk"),wn(L(`${t} enerji gerekli`,`Needs ${t} energy`),!0)}Gt=e,yi={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1},ve.play("card"),Ia(!0)}function Ia(i){const e=Gt==="spell";iu.visible=ru.visible=i&&!e,su.visible=i&&!e}function $p(i,e){if(!Gt||!uh(e)){Jn.visible=!1;return}const t=Wp(i,e);if(!t){Jn.visible=!1;return}const n=pe.clampDeploy(0,t.x,t.z,Gt),s=Gt==="spell"?Vn[pe.spellIds[0]].radius:Gt==="parali"||Gt==="sok"?1.4:1.8;Jn.position.set(n.x,0,n.z),Jn.scale.setScalar(s),Jn.visible=!0;const r=pe.energy[0]>=(Gt==="spell"?pe.spellCost:lt[Gt].cost);eu.material.color.set(r?Gt==="spell"?16765562:8376575:16736352),tu.material.color.set(r?Gt==="spell"?16751168:3843839:16724016)}function pd(i,e){const t=Wp(i,e);if(!t||!Gt)return!1;if(!pe.canDeploy(0,Gt))return ve.play("error"),wn(L("Enerji dolmasını bekle","Wait for energy"),!0),!1;const n=Gt,s=pe.deploy(0,n,t.x,t.z);return s&&(Gt=null,Ia(!1),Jn.visible=!1,au(!1),Kp("deploy",n),Gi(12)),s}addEventListener("pointermove",i=>{pn==="battle"&&(yi&&i.pointerId===yi.id&&Math.hypot(i.clientX-yi.x,i.clientY-yi.y)>12&&(yi.moved=!0),Gt&&$p(i.clientX,i.clientY))});addEventListener("pointerup",i=>{if(!(pn!=="battle"||!pe)){if(yi&&i.pointerId===yi.id){const e=yi;yi=null,e.moved&&uh(i.clientY)?pd(i.clientX,i.clientY):e.moved,!rh&&Gt?$p(i.clientX,i.clientY):rh&&(Jn.visible=!1);return}Gt&&i.target===ln.domElement&&uh(i.clientY)&&pd(i.clientX,i.clientY)}});addEventListener("keydown",i=>{if(pn!=="battle")return;const e="12345".indexOf(i.key);e>=0&&(Gt=Xi[e],ve.play("card"),Ia(!0)),i.key==="Escape"&&(Gt=null,Ia(!1),Jn.visible=!1)});function au(i){G("hint").classList.toggle("off",!i)}const fa=[],da=[],Ob=new Ze(1,1,1,24,1,!0).translate(0,.5,0),md="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Bb=`varying vec2 vUv; uniform vec3 uC; uniform float uO, uT;
  void main(){ float f = pow(1.0 - vUv.y, 1.6); float band = 0.65 + 0.35*sin(vUv.y*26.0 - uT*14.0); float edge = 0.55 + 0.45*sin(vUv.x*6.2832*3.0 + uT*4.0);
    vec3 c = mix(uC, vec3(1.0), f*0.55); gl_FragColor = vec4(c * f * band * edge * uO * 1.4, 1.0); }`,zb=`varying vec2 vUv; uniform vec3 uC; uniform float uO, uT;
  void main(){ vec2 p = vUv - 0.5; float r = length(p)*2.0, a = atan(p.y, p.x);
    float ring = exp(-abs(r-0.92)*40.0) + exp(-abs(r-0.62)*50.0)*0.8;
    float runes = step(0.5, fract(a*1.91 + uT*0.6)) * step(abs(r-0.77), 0.07) * 0.9;
    float star = exp(-abs(abs(sin(a*2.5 - uT))*r*1.0 - 0.0)*1.0) * step(r, 0.6) * 0.15;
    float core = (1.0 - smoothstep(0.0, 0.6, r)) * 0.35;
    gl_FragColor = vec4((uC*(ring + runes + core + star) + vec3(ring*0.4)) * uO * step(r, 1.0), 1.0); }`,Hb=new mn(2,2).rotateX(-Math.PI/2);function Xp(i,e,t,n=1.3,s=9){const r={uC:{value:new le(t)},uO:{value:1},uT:{value:0}},a=new Te(Ob,new kt({uniforms:r,vertexShader:md,fragmentShader:Bb,transparent:!0,blending:hn,depthWrite:!1,side:fn}));a.position.set(i,0,e),a.scale.set(n,s,n),zt.add(a);const o=new Te(Hb,new kt({uniforms:r,vertexShader:md,fragmentShader:zb,transparent:!0,blending:hn,depthWrite:!1}));o.position.set(i,.09,e),o.scale.setScalar(n*1.15),o.renderOrder=3,zt.add(o);const l=new E(i,.3,e);Vt.embers(l,t,Yh.high?10:5,.16),Vt.flash(new E(i,1.2,e),t,3*n,.25),da.push({m:a,ru:o,u:r,t:0,r:n})}let fr=null;function sc(i,e,t){const n=[];for(let r=0;r<=10;r++){const a=r/10,o=i.clone().lerp(e,a);r&&r<10&&(o.x+=(Math.random()-.5)*1.2,o.z+=(Math.random()-.5)*1.2,o.y+=(Math.random()-.5)*.6),n.push(o)}const s=new Qo(new Ot().setFromPoints(n),new Ih({color:t,transparent:!0,blending:hn,fog:!1,depthWrite:!1}));zt.add(s),fa.push({m:s,t:0})}let fh=[0,0],rc=0,dh=0;const zi={n:0,t:0},Gb=[[3,["ÜÇLÜ!","TRIPLE!"]],[5,["KATLİAM!","RAMPAGE!"]],[8,["DURDURULAMAZ!","UNSTOPPABLE!"]],[12,["EFSANE!","LEGENDARY!"]]];function ia(i,e=.35,t=260){const n=document.createElement("div");n.className="sflash",n.style.background=i,n.style.opacity=e,document.body.appendChild(n),n.animate([{opacity:e},{opacity:0}],{duration:t,easing:"ease-out"}).onfinish=()=>n.remove()}const Vb={arrows:"arrows",acid:"acid",laser:"orbital",sun:"orbital",boulder:"boulder",freeze:"freeze",heal:"heal",chain:"chain"};function Wb(){for(const{type:i,data:e}of pe.events)switch(i){case"deploy":Xp(e.x,e.z,e.team===0?8374527:16743018,e.key==="parali"||e.key==="sok"?1.5:1.9),ve.play(e.key==="parali"||e.key==="sok"?"deployBig":"deploy",e,e.team===0?1:.8),e.key==="parali"&&(Jt=Math.max(Jt,.35),Vt.ring({x:e.x,y:.1,z:e.z},e.team===0?16765562:16743018,4.5,.6),qn({x:e.x,z:e.z},$e(on[pe.mercs[e.team]].name).toUpperCase(),e.team===0?"merc":"foe",3.2)),e.team===1&&qn({x:e.x,z:e.z},"!","foe",1.5);break;case"spell":ve.play(Vb[e.kind]||"boulder",e,1),e.team===1&&qn({x:e.x,z:e.z},L("BÜYÜ!","SPELL!"),"foe",2);break;case"spellHit":e.kind==="boulder"||e.kind==="laser"?(Jt=Math.max(Jt,.6),ve.play("fortHit",e,1.2,.7),ia(e.kind==="laser"?"#bfeaff":"#ffd8a0",.28),Gi(25)):e.kind==="sun"?(Jt=Math.max(Jt,.45),ve.play("fortHit",e,1.1,.5),ia("#ffe7a0",.3,300),Gi(20)):e.kind==="freeze"?(Jt=Math.max(Jt,.3),ia("#cfefff",.32,380)):e.kind==="chain"&&(Jt=Math.max(Jt,.35),ia("#d8ccff",.3,200),e.n>=4&&e.team===0&&(qn(e,`${e.n}× ${L("ZİNCİR!","CHAIN!")}`,"merc",3),Hn.mark(e.n,`${e.n}× ${L("ZİNCİR!","CHAIN!")}`,performance.now())));break;case"chain":for(let t=1;t<e.pts.length;t++){const n=e.pts[t-1],s=e.pts[t];setTimeout(()=>{sc(n,s,14208255),sc(n,s,9071871)},(t-1)*55)}break;case"heal":e.n>=25&&qn(e.pos,"+"+e.n,"heal",2.6);break;case"swing":ve.play(e.snd,e.pos,.7);break;case"hit":{const t=e.tier||1;e.snd&&ve.play(e.snd,e.pos,t>=3?1.25:e.heavy?1.1:.8,t>=3?.9:1),t>=2&&ve.play(t>=4?"impactMega":t>=3?"impactHeavy":"impactMid",e.pos,1,.95+Math.random()*.1),Jt=Math.max(Jt,[0,0,.1,.24,.42][t]),t>=3&&lh<=0&&(oh=t>=4?.085:.05,lh=.3),t>=4&&Gi(e.team===0?22:12),t>=3&&e.team===0&&e.dmg>=1&&qn(e.pos,Math.round(e.dmg)+(t>=4?"!":""),t>=4?"dmg mega":"dmg",.5);break}case"death":if(ve.play(e.snd,e.pos,.8),e.team===1){zi.n=zi.t>0?zi.n+1:1,zi.t=1.6;const t=Gb.find(([n])=>n===zi.n);t&&(ve.play("multi"),Gi([15,25,35]),qn(e.pos,$e(t[1]),"streak",3.4),Hn.mark(zi.n,$e(t[1]),performance.now()),zi.n>=5&&(ia("#ffd35a",.18),Jt=Math.max(Jt,.3)),zi.n===5&&Yt.say("rampage"))}break;case"charge":ve.play("punchMetal",e.pos,1),qn(e.pos,L("HÜCUM!","CHARGE!"),"gold");break;case"counter":dh<=0&&(dh=.5,qn(e,L("ETKİLİ!","EFFECTIVE!"),"gold",2.6));break;case"fortShot":ve.play("fortShot",e.pos,.9);break;case"fortHit":fh[e.team]+=1,e.team===0&&!pe.opts.tutorial&&Yt.say("attack");break;case"fortDown":e.team===1&&Hn.mark(20,L("KALE YIKILDI!","FORT DESTROYED!"),performance.now()),ve.play("fortDown"),Jt=1.4,fr={pos:e.pos.clone(),t:0},Gi([60,40,90]),Is(e.team===1?L("KALE YIKILDI!","FORT DESTROYED!"):L("KALEN DÜŞTÜ","YOUR FORT FELL"),e.team===1?"go":"bad");break;case"rift":pe.opts.tutorial||Yt.say(e===0?"riftWin":e===1?"riftLost":""),e===0?(ve.play("riftGain"),qn({x:0,z:0},L("KIRIK SENİN!","RIFT TAKEN!"),"mine",5),Kp("rift")):e===1&&(ve.play("riftLoss"),qn({x:0,z:0},L("KIRIK KAYBEDİLDİ","RIFT LOST"),"foe",5));break;case"surge":e===0&&Yt.say("surge"),e===0&&Hn.mark(2,L("ÇAĞ DALGASI!","ERA SURGE!"),performance.now()),ve.play("surge"),e===0&&Gi(30),Jt=Math.max(Jt,.4),Vt.ring({x:0,y:0,z:0},e===0?8374527:16743018,14,.9),Is(e===0?L("ÇAĞ DALGASI!","ERA SURGE!"):L("DÜŞMAN DALGASI!","ENEMY SURGE!"),e===0?"go":"bad",e===0?L("Askerlerin %30 güçlü, Kırık yıldırım atıyor","Your troops hit 30% harder, the Rift strikes foes"):L("Kırık’ı geri al!","Retake the Rift!"));break;case"strike":sc(e.from,e.to,e.team===0?12577023:16756896),ve.play("zapHit",e.to,1.4),ve.play("laser",e.to,.6,.6);break;case"overtime":Yt.say("overtime"),Is(L("UZATMA!","OVERTIME!"),"warn",L("İlk kale hasarı kazanır","Next fort damage decides")),ve.play("horn");break;case"over":Yb(e);break}pe.events.length=0}const Uo={full:0};function $b(i){const e=pe;if(!e||e.opts.tutorial||e.opts.paused||e.over)return;const[t,n]=e.forts;t.alive&&t.hp/t.maxHp<.3&&Yt.say("fortLow"),n.alive&&n.hp/n.maxHp<.3&&Yt.say("enemyLow"),!e.overtime&&e.time<=30&&e.time>25&&Yt.say("last30"),Uo.full=e.energy[0]>=e.M.eMax-.05?Uo.full+i:0,Uo.full>=4&&Yt.say("energy");let s=0;for(const r of e.units)r.team===1&&r.alive&&r.pos.z*Math.sign(t.pos.z)>4&&s++;s>=3&&Yt.say("push")}function Xb(i){if(rc-=i,dh-=i,zi.t-=i,!(rc>0)){rc=.5,$b(.5);for(const e of[0,1])if(fh[e]){const t=pe.forts[e];ve.play("fortHit",t.pos,.8),t.model.group.position.x=(Math.random()-.5)*.12,fh[e]=0}}}const Ur=[{k:"piyade",tr:'Bu senin ordun! <b>Piyade</b> kartını sürükle ve <b class="b">mavi alana</b> bırak.',en:'This is your army! Drag the <b>Infantry</b> card onto the <b class="b">blue zone</b>.',wait:"deploy"},{tr:'Askerlerin <b>kendiliğinden yürür</b> ve <b class="r">kırmızı</b> düşmanlara <b>saldırır</b>. Kırmızı halkalılar düşman!',en:'Your soldiers <b>march on their own</b> and <b>attack</b> the <b class="r">red</b> enemies. Red rings = enemy!',time:6},{k:"nisanci",tr:"Düşman geliyor! <b>Nişancı</b> at: piyadeleri uzaktan vurur. Her kart <b>enerji</b> harcar, enerji kendiliğinden dolar.",en:"Enemies incoming! Drop <b>Ranged</b>: they shoot infantry from afar. Cards cost <b>energy</b>, which refills by itself.",wait:"deploy"},{tr:"Ortadaki <b>Kırık</b>’ı tut: dolunca <b>Çağ Dalgası</b> başlar, askerlerin güçlenir!",en:"Hold the <b>Rift</b> in the middle: when it fills, an <b>Era Surge</b> powers up your troops!",wait:"rift",time:16},{k:"spell",tr:"<b>Büyü kartı</b> her yere atılır. Düşman kümesinin üstüne bırak!",en:"The <b>spell card</b> can go anywhere. Drop it on a group of enemies!",wait:"spell",time:18},{tr:'<b class="r">Kırmızı kaleyi</b> yık ve kazan! Kartları karıştır: Piyade › Akıncı › Nişancı › Piyade.',en:'Destroy the <b class="r">red fort</b> to win! Mix cards: Infantry › Shock › Ranged › Infantry.',time:7}];let tn=null;function qb(){tn={i:-1,t:0},vr()}function ou(){tn=null,G("tip").classList.add("off"),G("hand").classList.add("off");for(const i of G("cards").children)i.classList.remove("hl")}function vr(){if(!tn)return;tn.i++,tn.t=0;const i=Ur[tn.i];if(!i)return ou();tn.i===1&&pe&&(pe.opts.foeActive=!0,pe.energy[1]=6),tn.i===2&&pe&&(pe.energy[0]=Math.max(pe.energy[0],4)),tn.i===4&&pe&&(pe.energy[0]=Math.max(pe.energy[0],5)),G("tip").innerHTML=`<span class="st">${tn.i+1}/${Ur.length}</span>${xt==="tr"?i.tr:i.en}`,G("tip").classList.remove("off"),ve.play("click"),setTimeout(()=>{for(const e of G("cards").children)e.classList.toggle("hl",e.dataset.k===i.k);qp(i.k)},30)}function qp(i){const e=G("hand");if(!i)return e.classList.add("off");const t=G("cards").querySelector(`[data-k="${i}"]`);if(!t)return;const n=t.getBoundingClientRect(),[s,r]=Dr({x:0,z:12});e.style.left=n.left+n.width/2+"px",e.style.top=n.top+n.height*.4+"px",e.style.setProperty("--dx",s-(n.left+n.width/2)+"px"),e.style.setProperty("--dy",r-(n.top+n.height*.4)+"px"),e.classList.remove("off")}function Kp(i,e){if(!tn)return;const t=Ur[tn.i];t&&(t.wait==="deploy"&&i==="deploy"&&(!t.k||e===t.k)||t.wait===i||i==="deploy"&&e==="spell"&&t.wait==="spell")&&vr()}function Kb(i){if(!tn)return;const e=Ur[tn.i];e&&(tn.t+=i,e.wait==="deploy"&&e.k&&pe.energy[0]<lt[e.k].cost&&(pe.energy[0]=Math.min(Vh.eMax,pe.energy[0]+i*2)),e.time&&tn.t>e.time&&vr())}function Yb(i){const e=!!(pe!=null&&pe.opts.tutorial);Gt=null,Ia(!1),Jn.visible=!1,au(!1),ou();const t=i.winner===0,n=i.winner===-1;setTimeout(()=>{ve.stinger(t?"victory":"defeat"),!n&&!e&&setTimeout(()=>Yt.say(t?"victory":"defeat"),700);const s=pe.stats[0];s.fortKill=i.why==="fort"&&t;const r=!ut().tut;ut().tut=!0;const a=gr==="event",o=a?(()=>{const f=Ae.eventMatch(t,n,s);return{dt:0,gold:f.gold,first:null,road:[],chest:null,chestFull:!1,promoted:!1,steps:f.steps}})():Ae.result(t,n,s,xn),l=n?L("BERABERE","DRAW"):t?L("ZAFER!","VICTORY!"):L("YENİLGİ","DEFEAT"),c=i.why==="fort"?t?L("Düşman kalesi yıkıldı","Enemy fort destroyed"):L("Kalen yıkıldı","Your fort was destroyed"):i.why==="surrender"?L("Teslim oldun","You surrendered"):L("Süre doldu: kalesi daha sağlam olan kazanır","Time up: the healthier fort wins"),h=o.chest?un[o.chest]:null;G("resBody").innerHTML=`<div class="rt ${t?"w":n?"":"l"}">${l}</div><p class="why">${c}</p>
      <div class="rgain">${a?"":`<div class="rtro">${ps}<b id="rTro">${o.dt>=0?"+":""}${o.dt}</b></div>`}<div class="rgold">${Sn.coin()}<b id="rGold">+${o.gold}</b></div>
      ${h?`<div class="rch" style="--c:${h.c}">${Us(h.c)}<small>${xt==="tr"?h.tr:h.en}</small></div>`:o.chestFull?`<div class="rch"><small>${L("Sandık yuvaları dolu!","Chest slots full!")}</small></div>`:""}</div>
      ${a?`<div class="promo ev">${Ae.event().E.ic} ${xt==="tr"?Ae.event().E.tr:Ae.event().E.en}: <b>${Ae.event().ev.w}</b> ${L("galibiyet","wins")}${(()=>{const f=xa.find(d=>d.w>Ae.event().ev.w);return f?` · ${L("sonraki ödül","next reward")} ${f.w}`:` · ${L("tüm ödüller alındı!","all rewards claimed!")}`})()}</div>`:""}
      ${(o.steps||[]).map(f=>`<div class="promo rd">🎁 ${L("Etkinlik ödülü","Event reward")}: <b>${f.card?L("Kırık Sandığı + kart!","Rift Chest + card!"):f.chest?xt==="tr"?un[f.chest].tr:un[f.chest].en:"+"+Bt(f.g)+" "+Sn.coin()}</b></div>`).join("")}
      ${o.first?`<div class="promo fw">⭐ ${L("Günün ilk zaferi","First win of the day")}: <b>+${o.first}</b> ${Sn.coin()}</div>`:""}
      ${o.road.map(f=>`<div class="promo rd">${ps} ${L("Kupa yolu","Trophy road")} ${Bt(f.at)}: <b>${f.card?L("Yeni kart!","New card!"):f.chest?xt==="tr"?un[f.chest].tr:un[f.chest].en:"+"+Bt(f.g)+" "+Sn.coin()}</b></div>`).join("")}
      ${o.promoted?`<div class="promo">⬆ ${L("Yeni lig","New league")}: <b>${xt==="tr"?ms[Ae.league()].tr:ms[Ae.league()].en}</b></div>`:""}
      <div class="rst"><span>${L("Yenilen asker","Kills")}<b>${s.kills}</b></span><span>${L("Oynanan kart","Cards played")}<b>${s.deployed+s.spells}</b></span><span>${L("Kırık süresi","Rift time")}<b>${Math.round(s.rift)}s</b></span><span>${L("Kale hasarı","Fort damage")}<b>${Bt(s.fortDmg)}</b></span></div>
      <div class="btns" id="resBtns"></div>`;const u=G("resBtns");t&&ur.left("double")>0&&u.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adDouble">📺 ${L("Altını 2 katına çıkar","Double the gold")} <small>+${o.gold}</small></button>`),!t&&!n&&o.dt<0&&ur.left("shield")>0&&u.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adShield">📺 ${L("Kupalarını koru","Keep your trophies")} <small>${-o.dt}</small></button>`),Hn.tick(performance.now()+1e4),Hn.best&&(u.insertAdjacentHTML("beforeend",`<button class="btn rpb" id="resRp">🎬 ${L("Maçın anını izle","Watch the highlight")} <small>${Hn.best.label}</small></button>`),G("resRp").onclick=()=>{ve.play("click"),lb(Hn.best,{t:L})}),u.insertAdjacentHTML("beforeend",`<button class="btn" id="resGo">${L("Devam","Continue")}</button>`),G("adDouble")&&(G("adDouble").onclick=async()=>{await ur.reward("double",wn)&&(Ae.addGold(o.gold),G("rGold").textContent="+"+o.gold*2,ve.play("coin"),G("adDouble").remove())}),G("adShield")&&(G("adShield").onclick=async()=>{await ur.reward("shield",wn)&&(Ae.undoLoss(o.dt),G("rTro").textContent="±0",ve.play("coin"),G("adShield").remove())}),G("resGo").onclick=()=>{ve.play("click"),Hn.reset(),ot("res",!1),pe==null||pe.dispose(),pe=null,jh=null,r&&wn(L("Tebrikler! Artık kupa ligindesin.","Well done! You are now in the trophy league.")),Op();const f=o.road.find(d=>d.card)||(o.steps||[]).find(d=>d.card);f&&setTimeout(()=>Qh(f.card),400)},ot("res"),ot("hud",!1)},2600)}G("pauseBtn").onclick=()=>{!pe||pe.over||(pe.opts.paused=!0,rl=!0,ot("pause"),ve.play("click"))};G("resumeBtn").onclick=()=>{rl=!1,pe.opts.paused=!1,ot("pause",!1)};G("quitBtn").onclick=()=>{rl=!1,pe.opts.paused=!1,ot("pause",!1),pe.finish(1,"surrender")};G("pSet").onclick=()=>Vp();let rl=!1;const jb=new _p,Kn={t:0,n:0,black:0,px:new Uint8Array(4)};function Zb(){const i=performance.now();if(Kn.n>=20||i-Kn.t<1500||pn==="loading")return;Kn.t=i,Kn.n++;const e=ln.getContext(),t=e.drawingBufferWidth,n=e.drawingBufferHeight;let s=0,r=0;for(let a=1;a<=3;a++)for(let o=1;o<=4;o++)e.readPixels(Math.floor(t*a/4),Math.floor(n*(.25+o*.1)),1,1,e.RGBA,e.UNSIGNED_BYTE,Kn.px),r++,Kn.px[0]+Kn.px[1]+Kn.px[2]<6&&s++;if(Kn.black=s>=r-1?Kn.black+1:0,Kn.black>=2){bn=null,document.documentElement.classList.remove("post");try{localStorage.setItem("rl_gfx","low")}catch{}wn(L("Görüntü sorunu algılandı; grafik kalitesi Düşük’e alındı.","Display issue detected; graphics set to Low."))}}const qo=ln.getPixelRatio(),gd=Math.min(qo,1),Xt={last:0,sum:0,n:0,t:0,good:0,slowAtMin:0,pr:qo};function vd(i){Xt.pr=i,ln.setPixelRatio(i),bn==null||bn.setPixelRatio(i),Vt.setScale(ln,qt)}function Jb(i){const e=i-Xt.last;if(Xt.last=i,document.hidden||pn==="loading"||e>100||e<=0||(Xt.sum+=e,Xt.n++,Xt.t+=e,Xt.t<2e3))return;const t=Xt.sum/Xt.n;Xt.sum=Xt.n=Xt.t=0,t>25?(Xt.good=0,Xt.pr>gd+.01?vd(Math.max(gd,+(Xt.pr*.85).toFixed(2))):ds&&ds.enabled&&++Xt.slowAtMin>=2&&(ds.enabled=!1)):t<17.5?++Xt.good>=3&&Xt.pr<qo-.01&&(Xt.good=0,vd(Math.min(qo,+(Xt.pr+.1).toFixed(2)))):Xt.good=0}let Qb=0;function Yp(i=0){var t;if(requestAnimationFrame(Yp),Jb(i),pn==="home"&&G("home").scrollTop>innerHeight*.55&&(Qb^=1))return;let e=Math.min(.05,jb.getDelta());if(na+=e,pn==="battle"&&pe){if(!rl){jh.update(e),Kb(e),lh-=e;const n=oh>0?e*.12:e;oh-=e,pe.update(n,qt),Wb(),Xb(e)}if(pe){Nb(e);let n=0;for(const c of pe.units)c.alive&&c.target&&n++;ve.setIntensity(Math.min(1,n/10+(pe.surgeT[0]>0||pe.surgeT[1]>0?.3:0)+(pe.time<30?.3:0))),Kf(ah,na,pe.riftOwner,-pe.riftK,0,pe.surgeT[0]>0||pe.surgeT[1]>0),Jt=Math.max(0,Jt-e*2.2);const s=Jt*Jt*.9;let r=Ts.x,a=Ts.y,o=Ts.z,l=la;if(fr){fr.t+=e;const c=1-Math.pow(1-Math.min(1,fr.t/1.8),3),h=fr.pos,u=h.z>0?1:-1;r=yn.lerp(Ts.x,h.x+6,c),a=yn.lerp(Ts.y,13,c),o=yn.lerp(Ts.z,h.z+17*(u>0?1:.9),c),l=ha.set(yn.lerp(la.x,h.x,c),yn.lerp(la.y,2,c),yn.lerp(la.z,h.z,c)).clone()}qt.position.set(r+(Math.random()-.5)*s,a+(Math.random()-.5)*s,o+(Math.random()-.5)*s),qt.lookAt(l),tn&&((t=Ur[tn.i])!=null&&t.k)&&qp(Ur[tn.i].k)}}else{Kf(ah,na,-1,0,0,!1),wb(e),Ps&&(Ps.uniforms.uSat.value=1.28,Ps.uniforms.uCon.value=1.1,ds.threshold=.97,ds.strength=.3);const n=Math.sin(na*.22)*1.1,s=innerHeight>innerWidth;qt.fov=s?40:34,qt.updateProjectionMatrix(),qt.position.set(n,3.1+Math.sin(na*.31)*.15,s?21:19),qt.lookAt(n*.25,1.9,5),qt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),zt.fog.near=70,zt.fog.far=190;for(const r of Rs)for(const a of r.fires)Math.random()<.4&&Vt.fire(r.worldPt(a),1,.55,1.4)}for(const n of da){n.t+=e;const s=n.t/.75;n.u.uT.value=n.t,n.u.uO.value=Math.max(0,1-s*s),n.m.scale.x=n.m.scale.z=n.r*(1-s*.7),n.ru.scale.setScalar(n.r*(1.15+s*.5)),n.ru.rotation.y+=e*2.2,s>=1&&(zt.remove(n.m,n.ru),n.m.material.dispose(),n.ru.material.dispose(),n.dead=!0)}for(let n=da.length-1;n>=0;n--)da[n].dead&&da.splice(n,1);for(const n of fa)n.t+=e,n.m.material.opacity=Math.max(0,1-n.t/.25),n.t>.25&&(zt.remove(n.m),n.m.geometry.dispose(),n.dead=!0);for(let n=fa.length-1;n>=0;n--)fa[n].dead&&fa.splice(n,1);if(Vt.update(e),ve.listener(0,8,1,0,60),bn?(bn.render(),Zb()):ln.render(zt,qt),pn==="battle"&&pe&&!pe.opts.tutorial){const n=performance.now();Hn.capture(ln.domElement,n,Xt.slowAtMin>0),Hn.tick(n)}}Yp();xb().catch(i=>{console.error(i),G("loadTxt").textContent="Hata: "+i.message});window.__rl={Battle:Pp,Foe:Ip,scene:zt,fx:Vt,Replay:Hn,Announcer:Yt,get battle(){return pe},Meta:Ae,camera:qt,startMatch:sl,get state(){return pn},tutNext:vr,toScreen:Dr};
