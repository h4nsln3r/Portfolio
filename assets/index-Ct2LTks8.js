import{r as W,g as HS,j as z,R as cp,s as ii,a as iv,V as VS,p as up,u as vh,F as y_,b as GS,c as WS,L as XS,d as jS,e as qS,f as YS,h as rv,i as ZS,o as KS,k as JS,m as QS,l as sv}from"./index-C3esni3U.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jr="169",$S={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eM={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S_=0,hp=1,M_=2,tM=3,w_=0,_h=1,Oa=2,Fi=3,sr=0,ln=1,zn=2,Gn=0,Is=1,pi=2,dp=3,fp=4,E_=5,jr=100,T_=101,b_=102,A_=103,C_=104,R_=200,P_=201,I_=202,L_=203,Ru=204,Pu=205,U_=206,D_=207,N_=208,O_=209,F_=210,B_=211,z_=212,k_=213,H_=214,Iu=0,ja=1,Lu=2,Bs=3,Uu=4,Du=5,Nu=6,Ou=7,pl=0,V_=1,G_=2,ki=0,W_=1,X_=2,j_=3,Rp=4,q_=5,Y_=6,Z_=7,pp="attached",K_="detached",xh=300,wr=301,qr=302,qa=303,Ya=304,Go=306,Za=1e3,Pi=1001,Ka=1002,tn=1003,Pp=1004,nM=1004,Ro=1005,iM=1005,qt=1006,Fa=1007,rM=1007,tr=1008,sM=1008,mn=1009,Ip=1010,Lp=1011,Fo=1012,yh=1013,Er=1014,kn=1015,ks=1016,Sh=1017,Mh=1018,Yr=1020,Up=35902,Dp=1021,Np=1022,Hn=1023,Op=1024,Fp=1025,Ls=1026,Zr=1027,wh=1028,ml=1029,Bp=1030,Eh=1031,oM=1032,Th=1033,Ba=33776,za=33777,ka=33778,Ha=33779,Fu=35840,Bu=35841,zu=35842,ku=35843,Hu=36196,Vu=37492,Gu=37496,Wu=37808,Xu=37809,ju=37810,qu=37811,Yu=37812,Zu=37813,Ku=37814,Ju=37815,Qu=37816,$u=37817,eh=37818,th=37819,nh=37820,ih=37821,Va=36492,rh=36494,sh=36495,zp=36283,oh=36284,ah=36285,lh=36286,J_=2200,Q_=2201,$_=2202,Ja=2300,ch=2301,Eu=2302,As=2400,Cs=2401,Qa=2402,bh=2500,kp=2501,aM=0,lM=1,cM=2,Qr=3200,ex=3201,uM=3202,hM=3203,$r=0,tx=1,zi="",Ht="srgb",Hi="srgb-linear",Ah="display-p3",gl="display-p3-linear",$a="linear",Gt="srgb",el="rec709",tl="p3",dM=0,Es=7680,fM=7681,pM=7682,mM=7683,gM=34055,vM=34056,_M=5386,xM=512,yM=513,SM=514,MM=515,wM=516,EM=517,TM=518,mp=519,nx=512,ix=513,rx=514,Hp=515,sx=516,ox=517,ax=518,lx=519,nl=35044,bM=35048,AM=35040,CM=35045,RM=35049,PM=35041,IM=35046,LM=35050,UM=35042,DM="100",gp="300 es",nr=2e3,il=2001;class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ov=1234567;const Us=Math.PI/180,Bo=180/Math.PI;function gi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function Vp(i,e){return(i%e+e)%e}function NM(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function OM(i,e,t){return i!==e?(t-i)/(e-i):0}function Ga(i,e,t){return(1-t)*i+t*e}function FM(i,e,t,n){return Ga(i,e,1-Math.exp(-t*n))}function BM(i,e=1){return e-Math.abs(Vp(i,e*2)-e)}function zM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function HM(i,e){return i+Math.floor(Math.random()*(e-i+1))}function VM(i,e){return i+Math.random()*(e-i)}function GM(i){return i*(.5-Math.random())}function WM(i){i!==void 0&&(ov=i);let e=ov+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function XM(i){return i*Us}function jM(i){return i*Bo}function qM(i){return(i&i-1)===0&&i!==0}function YM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ZM(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function KM(i,e,t,n,r){const s=Math.cos,o=Math.sin,c=s(t/2),u=o(t/2),h=s((e+n)/2),d=o((e+n)/2),p=s((e-n)/2),m=o((e-n)/2),g=s((n-e)/2),x=o((n-e)/2);switch(r){case"XYX":i.set(c*d,u*p,u*m,c*h);break;case"YZY":i.set(u*m,c*d,u*p,c*h);break;case"ZXZ":i.set(u*p,u*m,c*d,c*h);break;case"XZX":i.set(c*d,u*x,u*g,c*h);break;case"YXY":i.set(u*g,c*d,u*x,c*h);break;case"ZYZ":i.set(u*x,u*g,c*d,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rn={DEG2RAD:Us,RAD2DEG:Bo,generateUUID:gi,clamp:en,euclideanModulo:Vp,mapLinear:NM,inverseLerp:OM,lerp:Ga,damp:FM,pingpong:BM,smoothstep:zM,smootherstep:kM,randInt:HM,randFloat:VM,randFloatSpread:GM,seededRandom:WM,degToRad:XM,radToDeg:jM,isPowerOfTwo:qM,ceilPowerOfTwo:YM,floorPowerOfTwo:ZM,setQuaternionFromProperEuler:KM,normalize:pt,denormalize:Jn};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,n,r,s,o,c,u,h){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,u,h)}set(e,t,n,r,s,o,c,u,h){const d=this.elements;return d[0]=e,d[1]=r,d[2]=c,d[3]=t,d[4]=s,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],u=n[6],h=n[1],d=n[4],p=n[7],m=n[2],g=n[5],x=n[8],w=r[0],y=r[3],_=r[6],E=r[1],M=r[4],T=r[7],N=r[2],P=r[5],I=r[8];return s[0]=o*w+c*E+u*N,s[3]=o*y+c*M+u*P,s[6]=o*_+c*T+u*I,s[1]=h*w+d*E+p*N,s[4]=h*y+d*M+p*P,s[7]=h*_+d*T+p*I,s[2]=m*w+g*E+x*N,s[5]=m*y+g*M+x*P,s[8]=m*_+g*T+x*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8];return t*o*d-t*c*h-n*s*d+n*c*u+r*s*h-r*o*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],p=d*o-c*h,m=c*u-d*s,g=h*s-o*u,x=t*p+n*m+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return e[0]=p*w,e[1]=(r*h-d*n)*w,e[2]=(c*n-r*o)*w,e[3]=m*w,e[4]=(d*t-r*u)*w,e[5]=(r*s-c*t)*w,e[6]=g*w,e[7]=(n*u-h*t)*w,e[8]=(o*t-n*s)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){const u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*o+h*c)+o+e,-r*h,r*u,-r*(-h*o+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(sf.makeScale(e,t)),this}rotate(e){return this.premultiply(sf.makeRotation(-e)),this}translate(e,t){return this.premultiply(sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sf=new ft;function cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}const JM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Po(i,e){return new JM[i](e)}function rl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ux(){const i=rl("canvas");return i.style.display="block",i}const av={};function Tu(i){i in av||(av[i]=!0,console.warn(i))}function QM(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function $M(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function e1(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lv=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cv=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[Hi]:{transfer:$a,primaries:el,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Ht]:{transfer:Gt,primaries:el,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[gl]:{transfer:$a,primaries:tl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(cv),fromReference:i=>i.applyMatrix3(lv)},[Ah]:{transfer:Gt,primaries:tl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(cv),fromReference:i=>i.applyMatrix3(lv).convertLinearToSRGB()}},t1=new Set([Hi,gl]),Nt={enabled:!0,_workingColorSpace:Hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!t1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=ma[e].toReference,r=ma[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ma[i].primaries},getTransfer:function(i){return i===zi?$a:ma[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ma[e].luminanceCoefficients)}};function No(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function of(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let oo;class hx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oo===void 0&&(oo=rl("canvas")),oo.width=e.width,oo.height=e.height;const n=oo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=oo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=No(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(No(t[n]/255)*255):t[n]=No(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let n1=0;class Rs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(af(r[o].image)):s.push(af(r[o]))}else s=af(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function af(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i1=0;class Yt extends _i{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Pi,r=Pi,s=qt,o=tr,c=Hn,u=mn,h=Yt.DEFAULT_ANISOTROPY,d=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=gi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=xh;Yt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const u=e.elements,h=u[0],d=u[4],p=u[8],m=u[1],g=u[5],x=u[9],w=u[2],y=u[6],_=u[10];if(Math.abs(d-m)<.01&&Math.abs(p-w)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+w)<.1&&Math.abs(x+y)<.1&&Math.abs(h+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(h+1)/2,T=(g+1)/2,N=(_+1)/2,P=(d+m)/4,I=(p+w)/4,O=(x+y)/4;return M>T&&M>N?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=P/n,s=I/n):T>N?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=P/r,s=O/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=I/s,r=O/s),this.set(n,r,s,t),this}let E=Math.sqrt((y-x)*(y-x)+(p-w)*(p-w)+(m-d)*(m-d));return Math.abs(E)<.001&&(E=1),this.x=(y-x)/E,this.y=(p-w)/E,this.z=(m-d)/E,this.w=Math.acos((h+g+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dx extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Yt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let c=0;c<o;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Rs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends dx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ch extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class r1 extends rn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ch(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class Gp extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class s1 extends rn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Gp(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class Wn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let u=n[r+0],h=n[r+1],d=n[r+2],p=n[r+3];const m=s[o+0],g=s[o+1],x=s[o+2],w=s[o+3];if(c===0){e[t+0]=u,e[t+1]=h,e[t+2]=d,e[t+3]=p;return}if(c===1){e[t+0]=m,e[t+1]=g,e[t+2]=x,e[t+3]=w;return}if(p!==w||u!==m||h!==g||d!==x){let y=1-c;const _=u*m+h*g+d*x+p*w,E=_>=0?1:-1,M=1-_*_;if(M>Number.EPSILON){const N=Math.sqrt(M),P=Math.atan2(N,_*E);y=Math.sin(y*P)/N,c=Math.sin(c*P)/N}const T=c*E;if(u=u*y+m*T,h=h*y+g*T,d=d*y+x*T,p=p*y+w*T,y===1-c){const N=1/Math.sqrt(u*u+h*h+d*d+p*p);u*=N,h*=N,d*=N,p*=N}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,o){const c=n[r],u=n[r+1],h=n[r+2],d=n[r+3],p=s[o],m=s[o+1],g=s[o+2],x=s[o+3];return e[t]=c*x+d*p+u*g-h*m,e[t+1]=u*x+d*m+h*p-c*g,e[t+2]=h*x+d*g+c*m-u*p,e[t+3]=d*x-c*p-u*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,u=Math.sin,h=c(n/2),d=c(r/2),p=c(s/2),m=u(n/2),g=u(r/2),x=u(s/2);switch(o){case"XYZ":this._x=m*d*p+h*g*x,this._y=h*g*p-m*d*x,this._z=h*d*x+m*g*p,this._w=h*d*p-m*g*x;break;case"YXZ":this._x=m*d*p+h*g*x,this._y=h*g*p-m*d*x,this._z=h*d*x-m*g*p,this._w=h*d*p+m*g*x;break;case"ZXY":this._x=m*d*p-h*g*x,this._y=h*g*p+m*d*x,this._z=h*d*x+m*g*p,this._w=h*d*p-m*g*x;break;case"ZYX":this._x=m*d*p-h*g*x,this._y=h*g*p+m*d*x,this._z=h*d*x-m*g*p,this._w=h*d*p+m*g*x;break;case"YZX":this._x=m*d*p+h*g*x,this._y=h*g*p+m*d*x,this._z=h*d*x-m*g*p,this._w=h*d*p-m*g*x;break;case"XZY":this._x=m*d*p-h*g*x,this._y=h*g*p-m*d*x,this._z=h*d*x+m*g*p,this._w=h*d*p+m*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],u=t[9],h=t[2],d=t[6],p=t[10],m=n+c+p;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(d-u)*g,this._y=(s-h)*g,this._z=(o-r)*g}else if(n>c&&n>p){const g=2*Math.sqrt(1+n-c-p);this._w=(d-u)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+h)/g}else if(c>p){const g=2*Math.sqrt(1+c-n-p);this._w=(s-h)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(u+d)/g}else{const g=2*Math.sqrt(1+p-n-c);this._w=(o-r)/g,this._x=(s+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,u=t._y,h=t._z,d=t._w;return this._x=n*d+o*c+r*h-s*u,this._y=r*d+o*u+s*c-n*h,this._z=s*d+o*h+n*u-r*c,this._w=o*d-n*c-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let c=o*e._w+n*e._x+r*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const u=1-c*c;if(u<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),d=Math.atan2(h,c),p=Math.sin((1-t)*d)/h,m=Math.sin(t*d)/h;return this._w=o*p+this._w*m,this._x=n*p+this._x*m,this._y=r*p+this._y*m,this._z=s*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,u=e.w,h=2*(o*r-c*n),d=2*(c*t-s*r),p=2*(s*n-o*t);return this.x=t+u*h+o*p-c*d,this.y=n+u*d+c*h-s*p,this.z=r+u*p+s*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,u=t.z;return this.x=r*u-s*c,this.y=s*o-n*u,this.z=n*c-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lf=new D,uv=new Wn;class Mn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),bc.subVectors(this.max,ga),ao.subVectors(e.a,ga),lo.subVectors(e.b,ga),co.subVectors(e.c,ga),Or.subVectors(lo,ao),Fr.subVectors(co,lo),ds.subVectors(ao,co);let t=[0,-Or.z,Or.y,0,-Fr.z,Fr.y,0,-ds.z,ds.y,Or.z,0,-Or.x,Fr.z,0,-Fr.x,ds.z,0,-ds.x,-Or.y,Or.x,0,-Fr.y,Fr.x,0,-ds.y,ds.x,0];return!cf(t,ao,lo,co,bc)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,ao,lo,co,bc))?!1:(Ac.crossVectors(Or,Fr),t=[Ac.x,Ac.y,Ac.z],cf(t,ao,lo,co,bc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pr=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,Tc=new Mn,ao=new D,lo=new D,co=new D,Or=new D,Fr=new D,ds=new D,ga=new D,bc=new D,Ac=new D,fs=new D;function cf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fs.fromArray(i,s);const c=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),u=e.dot(fs),h=t.dot(fs),d=n.dot(fs);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>c)return!1}return!0}const o1=new Mn,va=new D,uf=new D;class wn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):o1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(va,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(uf)),this.expandByPoint(va.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mr=new D,hf=new D,Cc=new D,Br=new D,df=new D,Rc=new D,ff=new D;class Wo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hf.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(hf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),c=Br.dot(this.direction),u=-Br.dot(Cc),h=Br.lengthSq(),d=Math.abs(1-o*o);let p,m,g,x;if(d>0)if(p=o*u-c,m=o*c-u,x=s*d,p>=0)if(m>=-x)if(m<=x){const w=1/d;p*=w,m*=w,g=p*(p+o*m+2*c)+m*(o*p+m+2*u)+h}else m=s,p=Math.max(0,-(o*m+c)),g=-p*p+m*(m+2*u)+h;else m=-s,p=Math.max(0,-(o*m+c)),g=-p*p+m*(m+2*u)+h;else m<=-x?(p=Math.max(0,-(-o*s+c)),m=p>0?-s:Math.min(Math.max(-s,-u),s),g=-p*p+m*(m+2*u)+h):m<=x?(p=0,m=Math.min(Math.max(-s,-u),s),g=m*(m+2*u)+h):(p=Math.max(0,-(o*s+c)),m=p>0?s:Math.min(Math.max(-s,-u),s),g=-p*p+m*(m+2*u)+h);else m=o>0?-s:s,p=Math.max(0,-(o*m+c)),g=-p*p+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(hf).addScaledVector(Cc,m),g}intersectSphere(e,t){mr.subVectors(e.center,this.origin);const n=mr.dot(this.direction),r=mr.dot(mr)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),c=n-o,u=n+o;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,u;const h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,r=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,r=(e.min.x-m.x)*h),d>=0?(s=(e.min.y-m.y)*d,o=(e.max.y-m.y)*d):(s=(e.max.y-m.y)*d,o=(e.min.y-m.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),p>=0?(c=(e.min.z-m.z)*p,u=(e.max.z-m.z)*p):(c=(e.max.z-m.z)*p,u=(e.min.z-m.z)*p),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,n,r,s){df.subVectors(t,e),Rc.subVectors(n,e),ff.crossVectors(df,Rc);let o=this.direction.dot(ff),c;if(o>0){if(r)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Br.subVectors(this.origin,e);const u=c*this.direction.dot(Rc.crossVectors(Br,Rc));if(u<0)return null;const h=c*this.direction.dot(df.cross(Br));if(h<0||u+h>o)return null;const d=-c*Br.dot(ff);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,r,s,o,c,u,h,d,p,m,g,x,w,y){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,u,h,d,p,m,g,x,w,y)}set(e,t,n,r,s,o,c,u,h,d,p,m,g,x,w,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=o,_[9]=c,_[13]=u,_[2]=h,_[6]=d,_[10]=p,_[14]=m,_[3]=g,_[7]=x,_[11]=w,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/uo.setFromMatrixColumn(e,0).length(),s=1/uo.setFromMatrixColumn(e,1).length(),o=1/uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),u=Math.cos(r),h=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=o*d,g=o*p,x=c*d,w=c*p;t[0]=u*d,t[4]=-u*p,t[8]=h,t[1]=g+x*h,t[5]=m-w*h,t[9]=-c*u,t[2]=w-m*h,t[6]=x+g*h,t[10]=o*u}else if(e.order==="YXZ"){const m=u*d,g=u*p,x=h*d,w=h*p;t[0]=m+w*c,t[4]=x*c-g,t[8]=o*h,t[1]=o*p,t[5]=o*d,t[9]=-c,t[2]=g*c-x,t[6]=w+m*c,t[10]=o*u}else if(e.order==="ZXY"){const m=u*d,g=u*p,x=h*d,w=h*p;t[0]=m-w*c,t[4]=-o*p,t[8]=x+g*c,t[1]=g+x*c,t[5]=o*d,t[9]=w-m*c,t[2]=-o*h,t[6]=c,t[10]=o*u}else if(e.order==="ZYX"){const m=o*d,g=o*p,x=c*d,w=c*p;t[0]=u*d,t[4]=x*h-g,t[8]=m*h+w,t[1]=u*p,t[5]=w*h+m,t[9]=g*h-x,t[2]=-h,t[6]=c*u,t[10]=o*u}else if(e.order==="YZX"){const m=o*u,g=o*h,x=c*u,w=c*h;t[0]=u*d,t[4]=w-m*p,t[8]=x*p+g,t[1]=p,t[5]=o*d,t[9]=-c*d,t[2]=-h*d,t[6]=g*p+x,t[10]=m-w*p}else if(e.order==="XZY"){const m=o*u,g=o*h,x=c*u,w=c*h;t[0]=u*d,t[4]=-p,t[8]=h*d,t[1]=m*p+w,t[5]=o*d,t[9]=g*p-x,t[2]=x*p-g,t[6]=c*d,t[10]=w*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a1,e,l1)}lookAt(e,t,n){const r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),zr.crossVectors(n,di),zr.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),zr.crossVectors(n,di)),zr.normalize(),Pc.crossVectors(di,zr),r[0]=zr.x,r[4]=Pc.x,r[8]=di.x,r[1]=zr.y,r[5]=Pc.y,r[9]=di.y,r[2]=zr.z,r[6]=Pc.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],u=n[8],h=n[12],d=n[1],p=n[5],m=n[9],g=n[13],x=n[2],w=n[6],y=n[10],_=n[14],E=n[3],M=n[7],T=n[11],N=n[15],P=r[0],I=r[4],O=r[8],G=r[12],A=r[1],C=r[5],X=r[9],q=r[13],ee=r[2],ue=r[6],Q=r[10],pe=r[14],U=r[3],V=r[7],H=r[11],te=r[15];return s[0]=o*P+c*A+u*ee+h*U,s[4]=o*I+c*C+u*ue+h*V,s[8]=o*O+c*X+u*Q+h*H,s[12]=o*G+c*q+u*pe+h*te,s[1]=d*P+p*A+m*ee+g*U,s[5]=d*I+p*C+m*ue+g*V,s[9]=d*O+p*X+m*Q+g*H,s[13]=d*G+p*q+m*pe+g*te,s[2]=x*P+w*A+y*ee+_*U,s[6]=x*I+w*C+y*ue+_*V,s[10]=x*O+w*X+y*Q+_*H,s[14]=x*G+w*q+y*pe+_*te,s[3]=E*P+M*A+T*ee+N*U,s[7]=E*I+M*C+T*ue+N*V,s[11]=E*O+M*X+T*Q+N*H,s[15]=E*G+M*q+T*pe+N*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],u=e[9],h=e[13],d=e[2],p=e[6],m=e[10],g=e[14],x=e[3],w=e[7],y=e[11],_=e[15];return x*(+s*u*p-r*h*p-s*c*m+n*h*m+r*c*g-n*u*g)+w*(+t*u*g-t*h*m+s*o*m-r*o*g+r*h*d-s*u*d)+y*(+t*h*p-t*c*g-s*o*p+n*o*g+s*c*d-n*h*d)+_*(-r*c*d-t*u*p+t*c*m+r*o*p-n*o*m+n*u*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],p=e[9],m=e[10],g=e[11],x=e[12],w=e[13],y=e[14],_=e[15],E=p*y*h-w*m*h+w*u*g-c*y*g-p*u*_+c*m*_,M=x*m*h-d*y*h-x*u*g+o*y*g+d*u*_-o*m*_,T=d*w*h-x*p*h+x*c*g-o*w*g-d*c*_+o*p*_,N=x*p*u-d*w*u-x*c*m+o*w*m+d*c*y-o*p*y,P=t*E+n*M+r*T+s*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=E*I,e[1]=(w*m*s-p*y*s-w*r*g+n*y*g+p*r*_-n*m*_)*I,e[2]=(c*y*s-w*u*s+w*r*h-n*y*h-c*r*_+n*u*_)*I,e[3]=(p*u*s-c*m*s-p*r*h+n*m*h+c*r*g-n*u*g)*I,e[4]=M*I,e[5]=(d*y*s-x*m*s+x*r*g-t*y*g-d*r*_+t*m*_)*I,e[6]=(x*u*s-o*y*s-x*r*h+t*y*h+o*r*_-t*u*_)*I,e[7]=(o*m*s-d*u*s+d*r*h-t*m*h-o*r*g+t*u*g)*I,e[8]=T*I,e[9]=(x*p*s-d*w*s-x*n*g+t*w*g+d*n*_-t*p*_)*I,e[10]=(o*w*s-x*c*s+x*n*h-t*w*h-o*n*_+t*c*_)*I,e[11]=(d*c*s-o*p*s-d*n*h+t*p*h+o*n*g-t*c*g)*I,e[12]=N*I,e[13]=(d*w*r-x*p*r+x*n*m-t*w*m-d*n*y+t*p*y)*I,e[14]=(x*c*r-o*w*r-x*n*u+t*w*u+o*n*y-t*c*y)*I,e[15]=(o*p*r-d*c*r+d*n*u-t*p*u-o*n*m+t*c*m)*I,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,u=e.z,h=s*o,d=s*c;return this.set(h*o+n,h*c-r*u,h*u+r*c,0,h*c+r*u,d*c+n,d*u-r*o,0,h*u-r*c,d*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,c=t._z,u=t._w,h=s+s,d=o+o,p=c+c,m=s*h,g=s*d,x=s*p,w=o*d,y=o*p,_=c*p,E=u*h,M=u*d,T=u*p,N=n.x,P=n.y,I=n.z;return r[0]=(1-(w+_))*N,r[1]=(g+T)*N,r[2]=(x-M)*N,r[3]=0,r[4]=(g-T)*P,r[5]=(1-(m+_))*P,r[6]=(y+E)*P,r[7]=0,r[8]=(x+M)*I,r[9]=(y-E)*I,r[10]=(1-(m+w))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=uo.set(r[0],r[1],r[2]).length();const o=uo.set(r[4],r[5],r[6]).length(),c=uo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ni.copy(this);const h=1/s,d=1/o,p=1/c;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,t.setFromRotationMatrix(Ni),n.x=s,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,o,c=nr){const u=this.elements,h=2*s/(t-e),d=2*s/(n-r),p=(t+e)/(t-e),m=(n+r)/(n-r);let g,x;if(c===nr)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(c===il)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=d,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=nr){const u=this.elements,h=1/(t-e),d=1/(n-r),p=1/(o-s),m=(t+e)*h,g=(n+r)*d;let x,w;if(c===nr)x=(o+s)*p,w=-2*p;else if(c===il)x=s*p,w=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=2*h,u[4]=0,u[8]=0,u[12]=-m,u[1]=0,u[5]=2*d,u[9]=0,u[13]=-g,u[2]=0,u[6]=0,u[10]=w,u[14]=-x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const uo=new D,Ni=new rt,a1=new D(0,0,0),l1=new D(1,1,1),zr=new D,Pc=new D,di=new D,hv=new rt,dv=new Wn;class vi{constructor(e=0,t=0,n=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],c=r[8],u=r[1],h=r[5],d=r[9],p=r[2],m=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-en(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hv,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dv.setFromEuler(this),this.setFromQuaternion(dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Ds{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c1=0;const fv=new D,ho=new Wn,gr=new rt,Ic=new D,_a=new D,u1=new D,h1=new Wn,pv=new D(1,0,0),mv=new D(0,1,0),gv=new D(0,0,1),vv={type:"added"},d1={type:"removed"},fo={type:"childadded",child:null},pf={type:"childremoved",child:null};class Ct extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new D,t=new vi,n=new Wn,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new ft}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.multiply(ho),this}rotateOnWorldAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.premultiply(ho),this}rotateX(e){return this.rotateOnAxis(pv,e)}rotateY(e){return this.rotateOnAxis(mv,e)}rotateZ(e){return this.rotateOnAxis(gv,e)}translateOnAxis(e,t){return fv.copy(e).applyQuaternion(this.quaternion),this.position.add(fv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pv,e)}translateY(e){return this.translateOnAxis(mv,e)}translateZ(e){return this.translateOnAxis(gv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ic.copy(e):Ic.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(_a,Ic,this.up):gr.lookAt(Ic,_a,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),ho.setFromRotationMatrix(gr),this.quaternion.premultiply(ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vv),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d1),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vv),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,u1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const u=c.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){const p=u[h];s(e.shapes,p)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(s(e.materials,this.material[u]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const u=this.animations[c];r.animations.push(s(e.animations,u))}}if(t){const c=o(e.geometries),u=o(e.materials),h=o(e.textures),d=o(e.images),p=o(e.shapes),m=o(e.skeletons),g=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){const u=[];for(const h in c){const d=c[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new D,vr=new D,mf=new D,_r=new D,po=new D,mo=new D,_v=new D,gf=new D,vf=new D,_f=new D,xf=new mt,yf=new mt,Sf=new mt;class ri{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Oi.subVectors(r,t),vr.subVectors(n,t),mf.subVectors(e,t);const o=Oi.dot(Oi),c=Oi.dot(vr),u=Oi.dot(mf),h=vr.dot(vr),d=vr.dot(mf),p=o*h-c*c;if(p===0)return s.set(0,0,0),null;const m=1/p,g=(h*u-c*d)*m,x=(o*d-c*u)*m;return s.set(1-g-x,x,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,n,r,s,o,c,u){return this.getBarycoord(e,t,n,r,_r)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,_r.x),u.addScaledVector(o,_r.y),u.addScaledVector(c,_r.z),u)}static getInterpolatedAttribute(e,t,n,r,s,o){return xf.setScalar(0),yf.setScalar(0),Sf.setScalar(0),xf.fromBufferAttribute(e,t),yf.fromBufferAttribute(e,n),Sf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xf,s.x),o.addScaledVector(yf,s.y),o.addScaledVector(Sf,s.z),o}static isFrontFacing(e,t,n,r){return Oi.subVectors(n,t),vr.subVectors(e,t),Oi.cross(vr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Oi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,c;po.subVectors(r,n),mo.subVectors(s,n),gf.subVectors(e,n);const u=po.dot(gf),h=mo.dot(gf);if(u<=0&&h<=0)return t.copy(n);vf.subVectors(e,r);const d=po.dot(vf),p=mo.dot(vf);if(d>=0&&p<=d)return t.copy(r);const m=u*p-d*h;if(m<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(po,o);_f.subVectors(e,s);const g=po.dot(_f),x=mo.dot(_f);if(x>=0&&g<=x)return t.copy(s);const w=g*h-u*x;if(w<=0&&h>=0&&x<=0)return c=h/(h-x),t.copy(n).addScaledVector(mo,c);const y=d*x-g*p;if(y<=0&&p-d>=0&&g-x>=0)return _v.subVectors(s,r),c=(p-d)/(p-d+(g-x)),t.copy(r).addScaledVector(_v,c);const _=1/(y+w+m);return o=w*_,c=m*_,t.copy(n).addScaledVector(po,o).addScaledVector(mo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function Mf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=Vp(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Mf(o,s,e+1/3),this.g=Mf(o,s,e),this.b=Mf(o,s,e-1/3)}return Nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=fx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=No(e.r),this.g=No(e.g),this.b=No(e.b),this}copyLinearToSRGB(e){return this.r=of(e.r),this.g=of(e.g),this.b=of(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Nt.fromWorkingColorSpace(Fn.copy(this),e),Math.round(en(Fn.r*255,0,255))*65536+Math.round(en(Fn.g*255,0,255))*256+Math.round(en(Fn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(Fn.copy(this),t);const n=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(n,r,s),c=Math.min(n,r,s);let u,h;const d=(c+o)/2;if(c===o)u=0,h=0;else{const p=o-c;switch(h=d<=.5?p/(o+c):p/(2-o-c),o){case n:u=(r-s)/p+(r<s?6:0);break;case r:u=(s-n)/p+2;break;case s:u=(n-r)/p+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Ht){Nt.fromWorkingColorSpace(Fn.copy(this),e);const t=Fn.r,n=Fn.g,r=Fn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Lc);const n=Ga(kr.h,Lc.h,t),r=Ga(kr.s,Lc.s,t),s=Ga(kr.l,Lc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Ae;Ae.NAMES=fx;let f1=0;class En extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Is,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Pu,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==sr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ru&&(n.blendSrc=this.blendSrc),this.blendDst!==Pu&&(n.blendDst=this.blendDst),this.blendEquation!==jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const c in s){const u=s[c];delete u.metadata,o.push(u)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class es extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yr=p1();function p1(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let u=0;u<256;++u){const h=u-127;h<-27?(n[u]=0,n[u|256]=32768,r[u]=24,r[u|256]=24):h<-14?(n[u]=1024>>-h-14,n[u|256]=1024>>-h-14|32768,r[u]=-h-1,r[u|256]=-h-1):h<=15?(n[u]=h+15<<10,n[u|256]=h+15<<10|32768,r[u]=13,r[u|256]=13):h<128?(n[u]=31744,n[u|256]=64512,r[u]=24,r[u|256]=24):(n[u]=31744,n[u|256]=64512,r[u]=13,r[u|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let u=1;u<1024;++u){let h=u<<13,d=0;for(;!(h&8388608);)h<<=1,d-=8388608;h&=-8388609,d+=947912704,s[u]=h|d}for(let u=1024;u<2048;++u)s[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)o[u]=u<<23;o[31]=1199570944,o[32]=2147483648;for(let u=33;u<63;++u)o[u]=2147483648+(u-32<<23);o[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(c[u]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function ni(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=en(i,-65504,65504),yr.floatView[0]=i;const e=yr.uint32View[0],t=e>>23&511;return yr.baseTable[t]+((e&8388607)>>yr.shiftTable[t])}function Ua(i){const e=i>>10;return yr.uint32View[0]=yr.mantissaTable[yr.offsetTable[e]+(i&1023)]+yr.exponentTable[e],yr.floatView[0]}const m1={toHalfFloat:ni,fromHalfFloat:Ua},hn=new D,Uc=new he;class Bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uc.fromBufferAttribute(this,t),Uc.applyMatrix3(e),this.setXY(t,Uc.x,Uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}}class g1 extends Bt{constructor(e,t,n){super(new Int8Array(e),t,n)}}class v1 extends Bt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class _1 extends Bt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class x1 extends Bt{constructor(e,t,n){super(new Int16Array(e),t,n)}}class Wp extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class y1 extends Bt{constructor(e,t,n){super(new Int32Array(e),t,n)}}class Xp extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class S1 extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ua(this.array[e*this.itemSize]);return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=ni(t),this}getY(e){let t=Ua(this.array[e*this.itemSize+1]);return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=ni(t),this}getZ(e){let t=Ua(this.array[e*this.itemSize+2]);return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=ni(t),this}getW(e){let t=Ua(this.array[e*this.itemSize+3]);return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=ni(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=ni(t),this.array[e+1]=ni(n),this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=ni(t),this.array[e+1]=ni(n),this.array[e+2]=ni(r),this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=ni(t),this.array[e+1]=ni(n),this.array[e+2]=ni(r),this.array[e+3]=ni(s),this}}class qe extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let M1=0;const Ri=new rt,wf=new Ct,go=new D,fi=new Mn,xa=new Mn,Sn=new D;class vt extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cx(e)?Xp:Wp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return wf.lookAt(e),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const c=t[s];xa.setFromBufferAttribute(c),this.morphTargetsRelative?(Sn.addVectors(fi.min,xa.min),fi.expandByPoint(Sn),Sn.addVectors(fi.max,xa.max),fi.expandByPoint(Sn)):(fi.expandByPoint(xa.min),fi.expandByPoint(xa.max))}fi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Sn));if(t)for(let s=0,o=t.length;s<o;s++){const c=t[s],u=this.morphTargetsRelative;for(let h=0,d=c.count;h<d;h++)Sn.fromBufferAttribute(c,h),u&&(go.fromBufferAttribute(e,h),Sn.add(go)),r=Math.max(r,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),c=[],u=[];for(let O=0;O<n.count;O++)c[O]=new D,u[O]=new D;const h=new D,d=new D,p=new D,m=new he,g=new he,x=new he,w=new D,y=new D;function _(O,G,A){h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,G),p.fromBufferAttribute(n,A),m.fromBufferAttribute(s,O),g.fromBufferAttribute(s,G),x.fromBufferAttribute(s,A),d.sub(h),p.sub(h),g.sub(m),x.sub(m);const C=1/(g.x*x.y-x.x*g.y);isFinite(C)&&(w.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(C),y.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(C),c[O].add(w),c[G].add(w),c[A].add(w),u[O].add(y),u[G].add(y),u[A].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,G=E.length;O<G;++O){const A=E[O],C=A.start,X=A.count;for(let q=C,ee=C+X;q<ee;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const M=new D,T=new D,N=new D,P=new D;function I(O){N.fromBufferAttribute(r,O),P.copy(N);const G=c[O];M.copy(G),M.sub(N.multiplyScalar(N.dot(G))).normalize(),T.crossVectors(P,G);const C=T.dot(u[O])<0?-1:1;o.setXYZW(O,M.x,M.y,M.z,C)}for(let O=0,G=E.length;O<G;++O){const A=E[O],C=A.start,X=A.count;for(let q=C,ee=C+X;q<ee;q+=3)I(e.getX(q+0)),I(e.getX(q+1)),I(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);const r=new D,s=new D,o=new D,c=new D,u=new D,h=new D,d=new D,p=new D;if(e)for(let m=0,g=e.count;m<g;m+=3){const x=e.getX(m+0),w=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,y),d.subVectors(o,s),p.subVectors(r,s),d.cross(p),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),c.add(d),u.add(d),h.add(d),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(w,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),d.subVectors(o,s),p.subVectors(r,s),d.cross(p),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(c,u){const h=c.array,d=c.itemSize,p=c.normalized,m=new h.constructor(u.length*d);let g=0,x=0;for(let w=0,y=u.length;w<y;w++){c.isInterleavedBufferAttribute?g=u[w]*c.data.stride+c.offset:g=u[w]*d;for(let _=0;_<d;_++)m[x++]=h[g++]}return new Bt(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,r=this.attributes;for(const c in r){const u=r[c],h=e(u,n);t.setAttribute(c,h)}const s=this.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++){const m=h[d],g=e(m,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],d=[];for(let p=0,m=h.length;p<m;p++){const g=h[p];d.push(g.toJSON(e.data))}d.length>0&&(r[u]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const h in r){const d=r[h];this.setAttribute(h,d.clone(t))}const s=e.morphAttributes;for(const h in s){const d=[],p=s[h];for(let m=0,g=p.length;m<g;m++)d.push(p[m].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xv=new rt,ps=new Wo,Dc=new wn,yv=new D,Nc=new D,Oc=new D,Fc=new D,Ef=new D,Bc=new D,Sv=new D,zc=new D;class nn extends Ct{constructor(e=new vt,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(s&&c){Bc.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const d=c[u],p=s[u];d!==0&&(Ef.fromBufferAttribute(p,e),o?Bc.addScaledVector(Ef,d):Bc.addScaledVector(Ef.sub(t),d))}t.add(Bc)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(Dc.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Dc,yv)===null||ps.origin.distanceToSquared(yv)>(e.far-e.near)**2))&&(xv.copy(s).invert(),ps.copy(e.ray).applyMatrix4(xv),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,c=s.index,u=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,m=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,w=m.length;x<w;x++){const y=m[x],_=o[y.materialIndex],E=Math.max(y.start,g.start),M=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let T=E,N=M;T<N;T+=3){const P=c.getX(T),I=c.getX(T+1),O=c.getX(T+2);r=kc(this,_,e,n,h,d,p,P,I,O),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),w=Math.min(c.count,g.start+g.count);for(let y=x,_=w;y<_;y+=3){const E=c.getX(y),M=c.getX(y+1),T=c.getX(y+2);r=kc(this,o,e,n,h,d,p,E,M,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let x=0,w=m.length;x<w;x++){const y=m[x],_=o[y.materialIndex],E=Math.max(y.start,g.start),M=Math.min(u.count,Math.min(y.start+y.count,g.start+g.count));for(let T=E,N=M;T<N;T+=3){const P=T,I=T+1,O=T+2;r=kc(this,_,e,n,h,d,p,P,I,O),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),w=Math.min(u.count,g.start+g.count);for(let y=x,_=w;y<_;y+=3){const E=y,M=y+1,T=y+2;r=kc(this,o,e,n,h,d,p,E,M,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function w1(i,e,t,n,r,s,o,c){let u;if(e.side===ln?u=n.intersectTriangle(o,s,r,!0,c):u=n.intersectTriangle(r,s,o,e.side===sr,c),u===null)return null;zc.copy(c),zc.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(zc);return h<t.near||h>t.far?null:{distance:h,point:zc.clone(),object:i}}function kc(i,e,t,n,r,s,o,c,u,h){i.getVertexPosition(c,Nc),i.getVertexPosition(u,Oc),i.getVertexPosition(h,Fc);const d=w1(i,e,t,n,Nc,Oc,Fc,Sv);if(d){const p=new D;ri.getBarycoord(Sv,Nc,Oc,Fc,p),r&&(d.uv=ri.getInterpolatedAttribute(r,c,u,h,p,new he)),s&&(d.uv1=ri.getInterpolatedAttribute(s,c,u,h,p,new he)),o&&(d.normal=ri.getInterpolatedAttribute(o,c,u,h,p,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const m={a:c,b:u,c:h,normal:new D,materialIndex:0};ri.getNormal(Nc,Oc,Fc,m.normal),d.face=m,d.barycoord=p}return d}class Hs extends vt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],p=[];let m=0,g=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function x(w,y,_,E,M,T,N,P,I,O,G){const A=T/I,C=N/O,X=T/2,q=N/2,ee=P/2,ue=I+1,Q=O+1;let pe=0,U=0;const V=new D;for(let H=0;H<Q;H++){const te=H*C-q;for(let ve=0;ve<ue;ve++){const Se=ve*A-X;V[w]=Se*E,V[y]=te*M,V[_]=ee,h.push(V.x,V.y,V.z),V[w]=0,V[y]=0,V[_]=P>0?1:-1,d.push(V.x,V.y,V.z),p.push(ve/I),p.push(1-H/O),pe+=1}}for(let H=0;H<O;H++)for(let te=0;te<I;te++){const ve=m+te+ue*H,Se=m+te+ue*(H+1),$=m+(te+1)+ue*(H+1),oe=m+(te+1)+ue*H;u.push(ve,Se,oe),u.push(Se,$,oe),U+=6}c.addGroup(g,U,G),g+=U,m+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Kn(i){const e={};for(let t=0;t<i.length;t++){const n=zo(i[t]);for(const r in n)e[r]=n[r]}return e}function E1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function px(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const uh={clone:zo,merge:Kn};var T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vl extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hr=new D,Mv=new he,wv=new he;class pn extends vl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,Mv,wv),t.subVectors(wv,Mv)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*n/h,r*=o.width/u,n*=o.height/h}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vo=-90,_o=1;class mx extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(vo,_o,e,t);r.layers=this.layers,this.add(r);const s=new pn(vo,_o,e,t);s.layers=this.layers,this.add(s);const o=new pn(vo,_o,e,t);o.layers=this.layers,this.add(o);const c=new pn(vo,_o,e,t);c.layers=this.layers,this.add(c);const u=new pn(vo,_o,e,t);u.layers=this.layers,this.add(u);const h=new pn(vo,_o,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,u]=t;for(const h of t)this.remove(h);if(e===nr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===il)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,c,u,h,d]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,c),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=w,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(p,m,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class _l extends Yt{constructor(e,t,n,r,s,o,c,u,h,d){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,n,r,s,o,c,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gx extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _l(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hs(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Gn});s.uniforms.tEquirect.value=t;const o=new nn(r,s),c=t.minFilter;return t.minFilter===tr&&(t.minFilter=qt),new mx(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Tf=new D,A1=new D,C1=new ft;class Xr{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Tf.subVectors(n,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Tf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||C1.getNormalMatrix(e),r=this.coplanarPoint(Tf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new wn,Hc=new D;class xl{constructor(e=new Xr,t=new Xr,n=new Xr,r=new Xr,s=new Xr,o=new Xr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nr){const n=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],u=r[3],h=r[4],d=r[5],p=r[6],m=r[7],g=r[8],x=r[9],w=r[10],y=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(n[0].setComponents(u-s,m-h,y-g,T-_).normalize(),n[1].setComponents(u+s,m+h,y+g,T+_).normalize(),n[2].setComponents(u+o,m+d,y+x,T+E).normalize(),n[3].setComponents(u-o,m-d,y-x,T-E).normalize(),n[4].setComponents(u-c,m-p,y-w,T-M).normalize(),t===nr)n[5].setComponents(u+c,m+p,y+w,T+M).normalize();else if(t===il)n[5].setComponents(c,p,w,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Hc.x=r.normal.x>0?e.max.x:e.min.x,Hc.y=r.normal.y>0?e.max.y:e.min.y,Hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vx(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function R1(i){const e=new WeakMap;function t(c,u){const h=c.array,d=c.usage,p=h.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,u,h){const d=u.array,p=u.updateRanges;if(i.bindBuffer(h,c),p.length===0)i.bufferSubData(h,0,d);else{p.sort((g,x)=>g.start-x.start);let m=0;for(let g=1;g<p.length;g++){const x=p[m],w=p[g];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++m,p[m]=w)}p.length=m+1;for(let g=0,x=p.length;g<x;g++){const w=p[g];i.bufferSubData(h,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:s,update:o}}class Xo extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,c=Math.floor(n),u=Math.floor(r),h=c+1,d=u+1,p=e/c,m=t/u,g=[],x=[],w=[],y=[];for(let _=0;_<d;_++){const E=_*m-o;for(let M=0;M<h;M++){const T=M*p-s;x.push(T,-E,0),w.push(0,0,1),y.push(M/c),y.push(1-_/u)}}for(let _=0;_<u;_++)for(let E=0;E<c;E++){const M=E+h*_,T=E+h*(_+1),N=E+1+h*(_+1),P=E+1+h*_;g.push(M,T,P),g.push(T,N,P)}this.setIndex(g),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(w,3)),this.setAttribute("uv",new qe(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.width,e.height,e.widthSegments,e.heightSegments)}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$1=`#define PI 3.141592653589793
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
} // validated`,ew=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tw=`vec3 transformedNormal = objectNormal;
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
#endif`,nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ow="gl_FragColor = linearToOutputTexel( gl_FragColor );",aw=`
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
}`,lw=`#ifdef USE_ENVMAP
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
#endif`,cw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uw=`#ifdef USE_ENVMAP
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
#endif`,hw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dw=`#ifdef USE_ENVMAP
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
#endif`,fw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vw=`#ifdef USE_GRADIENTMAP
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
}`,_w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sw=`uniform bool receiveShadow;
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
#endif`,Mw=`#ifdef USE_ENVMAP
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
#endif`,ww=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ew=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Aw=`PhysicalMaterial material;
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
#endif`,Cw=`struct PhysicalMaterial {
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
}`,Rw=`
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
#endif`,Pw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lw=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uw=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ow=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zw=`#if defined( USE_POINTS_UV )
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
#endif`,kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ww=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xw=`#ifdef USE_MORPHTARGETS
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
#endif`,jw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qw=`#ifdef USE_NORMALMAP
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
#endif`,$w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pE=`float getShadowMask() {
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
}`,mE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gE=`#ifdef USE_SKINNING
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
#endif`,vE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_E=`#ifdef USE_SKINNING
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
#endif`,xE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ME=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wE=`#ifdef USE_TRANSMISSION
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
#endif`,EE=`#ifdef USE_TRANSMISSION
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
#endif`,TE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PE=`uniform sampler2D t2D;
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NE=`#include <common>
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
}`,OE=`#if DEPTH_PACKING == 3200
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
}`,FE=`#define DISTANCE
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
}`,BE=`#define DISTANCE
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
}`,zE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HE=`uniform float scale;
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
}`,VE=`uniform vec3 diffuse;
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
}`,GE=`#include <common>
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
}`,WE=`uniform vec3 diffuse;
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
}`,XE=`#define LAMBERT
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
}`,jE=`#define LAMBERT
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
}`,qE=`#define MATCAP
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
}`,YE=`#define MATCAP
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
}`,ZE=`#define NORMAL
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
}`,KE=`#define NORMAL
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
}`,JE=`#define PHONG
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
}`,QE=`#define PHONG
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
}`,$E=`#define STANDARD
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
}`,eT=`#define STANDARD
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
}`,tT=`#define TOON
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
}`,nT=`#define TOON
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
}`,iT=`uniform float size;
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
}`,rT=`uniform vec3 diffuse;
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
}`,sT=`#include <common>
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
}`,oT=`uniform vec3 color;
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
}`,aT=`uniform float rotation;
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
}`,lT=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:L1,alphamap_pars_fragment:U1,alphatest_fragment:D1,alphatest_pars_fragment:N1,aomap_fragment:O1,aomap_pars_fragment:F1,batching_pars_vertex:B1,batching_vertex:z1,begin_vertex:k1,beginnormal_vertex:H1,bsdfs:V1,iridescence_fragment:G1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:Y1,color_fragment:Z1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:Q1,common:$1,cube_uv_reflection_fragment:ew,defaultnormal_vertex:tw,displacementmap_pars_vertex:nw,displacementmap_vertex:iw,emissivemap_fragment:rw,emissivemap_pars_fragment:sw,colorspace_fragment:ow,colorspace_pars_fragment:aw,envmap_fragment:lw,envmap_common_pars_fragment:cw,envmap_pars_fragment:uw,envmap_pars_vertex:hw,envmap_physical_pars_fragment:Mw,envmap_vertex:dw,fog_vertex:fw,fog_pars_vertex:pw,fog_fragment:mw,fog_pars_fragment:gw,gradientmap_pars_fragment:vw,lightmap_pars_fragment:_w,lights_lambert_fragment:xw,lights_lambert_pars_fragment:yw,lights_pars_begin:Sw,lights_toon_fragment:ww,lights_toon_pars_fragment:Ew,lights_phong_fragment:Tw,lights_phong_pars_fragment:bw,lights_physical_fragment:Aw,lights_physical_pars_fragment:Cw,lights_fragment_begin:Rw,lights_fragment_maps:Pw,lights_fragment_end:Iw,logdepthbuf_fragment:Lw,logdepthbuf_pars_fragment:Uw,logdepthbuf_pars_vertex:Dw,logdepthbuf_vertex:Nw,map_fragment:Ow,map_pars_fragment:Fw,map_particle_fragment:Bw,map_particle_pars_fragment:zw,metalnessmap_fragment:kw,metalnessmap_pars_fragment:Hw,morphinstance_vertex:Vw,morphcolor_vertex:Gw,morphnormal_vertex:Ww,morphtarget_pars_vertex:Xw,morphtarget_vertex:jw,normal_fragment_begin:qw,normal_fragment_maps:Yw,normal_pars_fragment:Zw,normal_pars_vertex:Kw,normal_vertex:Jw,normalmap_pars_fragment:Qw,clearcoat_normal_fragment_begin:$w,clearcoat_normal_fragment_maps:eE,clearcoat_pars_fragment:tE,iridescence_pars_fragment:nE,opaque_fragment:iE,packing:rE,premultiplied_alpha_fragment:sE,project_vertex:oE,dithering_fragment:aE,dithering_pars_fragment:lE,roughnessmap_fragment:cE,roughnessmap_pars_fragment:uE,shadowmap_pars_fragment:hE,shadowmap_pars_vertex:dE,shadowmap_vertex:fE,shadowmask_pars_fragment:pE,skinbase_vertex:mE,skinning_pars_vertex:gE,skinning_vertex:vE,skinnormal_vertex:_E,specularmap_fragment:xE,specularmap_pars_fragment:yE,tonemapping_fragment:SE,tonemapping_pars_fragment:ME,transmission_fragment:wE,transmission_pars_fragment:EE,uv_pars_fragment:TE,uv_pars_vertex:bE,uv_vertex:AE,worldpos_vertex:CE,background_vert:RE,background_frag:PE,backgroundCube_vert:IE,backgroundCube_frag:LE,cube_vert:UE,cube_frag:DE,depth_vert:NE,depth_frag:OE,distanceRGBA_vert:FE,distanceRGBA_frag:BE,equirect_vert:zE,equirect_frag:kE,linedashed_vert:HE,linedashed_frag:VE,meshbasic_vert:GE,meshbasic_frag:WE,meshlambert_vert:XE,meshlambert_frag:jE,meshmatcap_vert:qE,meshmatcap_frag:YE,meshnormal_vert:ZE,meshnormal_frag:KE,meshphong_vert:JE,meshphong_frag:QE,meshphysical_vert:$E,meshphysical_frag:eT,meshtoon_vert:tT,meshtoon_frag:nT,points_vert:iT,points_frag:rT,shadow_vert:sT,shadow_frag:oT,sprite_vert:aT,sprite_frag:lT},Ie={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Bi={basic:{uniforms:Kn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Kn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Kn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Kn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Kn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Kn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Kn([Ie.points,Ie.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Kn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Kn([Ie.common,Ie.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Kn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Kn([Ie.sprite,Ie.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Kn([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Kn([Ie.lights,Ie.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Bi.physical={uniforms:Kn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Vc={r:0,b:0,g:0},gs=new vi,cT=new rt;function uT(i,e,t,n,r,s,o){const c=new Ae(0);let u=s===!0?0:1,h,d,p=null,m=0,g=null;function x(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function w(E){let M=!1;const T=x(E);T===null?_(c,u):T&&T.isColor&&(_(T,1),M=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){const T=x(M);T&&(T.isCubeTexture||T.mapping===Go)?(d===void 0&&(d=new nn(new Hs(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:zo(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),gs.copy(M.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cT.makeRotationFromEuler(gs)),d.material.toneMapped=Nt.getTransfer(T.colorSpace)!==Gt,(p!==T||m!==T.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,p=T,m=T.version,g=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new nn(new Xo(2,2),new sn({name:"BackgroundMaterial",uniforms:zo(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(T.colorSpace)!==Gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||m!==T.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=T,m=T.version,g=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function _(E,M){E.getRGB(Vc,px(i)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,M,o)}return{getClearColor:function(){return c},setClearColor:function(E,M=1){c.set(E),u=M,_(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,_(c,u)},render:w,addToRenderList:y}}function hT(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null);let s=r,o=!1;function c(A,C,X,q,ee){let ue=!1;const Q=p(q,X,C);s!==Q&&(s=Q,h(s.object)),ue=g(A,q,X,ee),ue&&x(A,q,X,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,T(A,C,X,q),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function u(){return i.createVertexArray()}function h(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function p(A,C,X){const q=X.wireframe===!0;let ee=n[A.id];ee===void 0&&(ee={},n[A.id]=ee);let ue=ee[C.id];ue===void 0&&(ue={},ee[C.id]=ue);let Q=ue[q];return Q===void 0&&(Q=m(u()),ue[q]=Q),Q}function m(A){const C=[],X=[],q=[];for(let ee=0;ee<t;ee++)C[ee]=0,X[ee]=0,q[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:X,attributeDivisors:q,object:A,attributes:{},index:null}}function g(A,C,X,q){const ee=s.attributes,ue=C.attributes;let Q=0;const pe=X.getAttributes();for(const U in pe)if(pe[U].location>=0){const H=ee[U];let te=ue[U];if(te===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(te=A.instanceColor)),H===void 0||H.attribute!==te||te&&H.data!==te.data)return!0;Q++}return s.attributesNum!==Q||s.index!==q}function x(A,C,X,q){const ee={},ue=C.attributes;let Q=0;const pe=X.getAttributes();for(const U in pe)if(pe[U].location>=0){let H=ue[U];H===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(H=A.instanceColor));const te={};te.attribute=H,H&&H.data&&(te.data=H.data),ee[U]=te,Q++}s.attributes=ee,s.attributesNum=Q,s.index=q}function w(){const A=s.newAttributes;for(let C=0,X=A.length;C<X;C++)A[C]=0}function y(A){_(A,0)}function _(A,C){const X=s.newAttributes,q=s.enabledAttributes,ee=s.attributeDivisors;X[A]=1,q[A]===0&&(i.enableVertexAttribArray(A),q[A]=1),ee[A]!==C&&(i.vertexAttribDivisor(A,C),ee[A]=C)}function E(){const A=s.newAttributes,C=s.enabledAttributes;for(let X=0,q=C.length;X<q;X++)C[X]!==A[X]&&(i.disableVertexAttribArray(X),C[X]=0)}function M(A,C,X,q,ee,ue,Q){Q===!0?i.vertexAttribIPointer(A,C,X,ee,ue):i.vertexAttribPointer(A,C,X,q,ee,ue)}function T(A,C,X,q){w();const ee=q.attributes,ue=X.getAttributes(),Q=C.defaultAttributeValues;for(const pe in ue){const U=ue[pe];if(U.location>=0){let V=ee[pe];if(V===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){const H=V.normalized,te=V.itemSize,ve=e.get(V);if(ve===void 0)continue;const Se=ve.buffer,$=ve.type,oe=ve.bytesPerElement,_e=$===i.INT||$===i.UNSIGNED_INT||V.gpuType===yh;if(V.isInterleavedBufferAttribute){const ye=V.data,Ze=ye.stride,Te=V.offset;if(ye.isInstancedInterleavedBuffer){for(let Ke=0;Ke<U.locationSize;Ke++)_(U.location+Ke,ye.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ke=0;Ke<U.locationSize;Ke++)y(U.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let Ke=0;Ke<U.locationSize;Ke++)M(U.location+Ke,te/U.locationSize,$,H,Ze*oe,(Te+te/U.locationSize*Ke)*oe,_e)}else{if(V.isInstancedBufferAttribute){for(let ye=0;ye<U.locationSize;ye++)_(U.location+ye,V.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ye=0;ye<U.locationSize;ye++)y(U.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let ye=0;ye<U.locationSize;ye++)M(U.location+ye,te/U.locationSize,$,H,te*oe,te/U.locationSize*ye*oe,_e)}}else if(Q!==void 0){const H=Q[pe];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(U.location,H);break;case 3:i.vertexAttrib3fv(U.location,H);break;case 4:i.vertexAttrib4fv(U.location,H);break;default:i.vertexAttrib1fv(U.location,H)}}}}E()}function N(){O();for(const A in n){const C=n[A];for(const X in C){const q=C[X];for(const ee in q)d(q[ee].object),delete q[ee];delete C[X]}delete n[A]}}function P(A){if(n[A.id]===void 0)return;const C=n[A.id];for(const X in C){const q=C[X];for(const ee in q)d(q[ee].object),delete q[ee];delete C[X]}delete n[A.id]}function I(A){for(const C in n){const X=n[C];if(X[A.id]===void 0)continue;const q=X[A.id];for(const ee in q)d(q[ee].object),delete q[ee];delete X[A.id]}}function O(){G(),o=!0,s!==r&&(s=r,h(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:O,resetDefaultState:G,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:y,disableUnusedAttributes:E}}function dT(i,e,t){let n;function r(h){n=h}function s(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,p){p!==0&&(i.drawArraysInstanced(n,h,d,p),t.update(d,n,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];t.update(g,n,1)}function u(h,d,p,m){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<h.length;x++)o(h[x],d[x],m[x]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,d,0,m,0,p);let x=0;for(let w=0;w<p;w++)x+=d[w];for(let w=0;w<m.length;w++)t.update(x,n,m[w])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function fT(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==Hn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){const O=I===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==kn&&!O)}function u(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const d=u(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(m===!0){const I=e.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:N,maxSamples:P}}function pT(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Xr,c=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const g=p.length!==0||m||n!==0||r;return r=m,n=p.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){t=d(p,m,0)},this.setState=function(p,m,g){const x=p.clippingPlanes,w=p.clipIntersection,y=p.clipShadows,_=i.get(p);if(!r||x===null||x.length===0||s&&!y)s?d(null):h();else{const E=s?0:n,M=E*4;let T=_.clippingState||null;u.value=T,T=d(x,m,M,g);for(let N=0;N!==M;++N)T[N]=t[N];_.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,m,g,x){const w=p!==null?p.length:0;let y=null;if(w!==0){if(y=u.value,x!==!0||y===null){const _=g+w*4,E=m.matrixWorldInverse;c.getNormalMatrix(E),(y===null||y.length<_)&&(y=new Float32Array(_));for(let M=0,T=g;M!==w;++M,T+=4)o.copy(p[M]).applyMatrix4(E,c),o.normal.toArray(y,T),y[T+3]=o.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function mT(i){let e=new WeakMap;function t(o,c){return c===qa?o.mapping=wr:c===Ya&&(o.mapping=qr),o}function n(o){if(o&&o.isTexture){const c=o.mapping;if(c===qa||c===Ya)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const h=new gx(u.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const c=o.target;c.removeEventListener("dispose",r);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class jo extends vl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,c-=d*this.view.offsetY,u=c-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Io=4,Ev=[.125,.215,.35,.446,.526,.582],bs=20,bf=new jo,Tv=new Ae;let Af=null,Cf=0,Rf=0,Pf=!1;const Ts=(1+Math.sqrt(5))/2,xo=1/Ts,bv=[new D(-Ts,xo,0),new D(Ts,xo,0),new D(-xo,0,Ts),new D(xo,0,Ts),new D(0,Ts,-xo),new D(0,Ts,xo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class vp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Af,Cf,Rf),this._renderer.xr.enabled=Pf,e.scissorTest=!1,Gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:ks,format:Hn,colorSpace:Hi,depthBuffer:!1},r=Av(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Av(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gT(s)),this._blurMaterial=vT(s,e,t)}return r}_compileMaterial(e){const t=new nn(this._lodPlanes[0],e);this._renderer.compile(t,bf)}_sceneToCubeUV(e,t,n,r){const c=new pn(90,1,t,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,m=d.toneMapping;d.getClearColor(Tv),d.toneMapping=ki,d.autoClear=!1;const g=new es({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new nn(new Hs,g);let w=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,w=!0):(g.color.copy(Tv),w=!0);for(let _=0;_<6;_++){const E=_%3;E===0?(c.up.set(0,u[_],0),c.lookAt(h[_],0,0)):E===1?(c.up.set(0,0,u[_]),c.lookAt(0,h[_],0)):(c.up.set(0,u[_],0),c.lookAt(0,0,h[_]));const M=this._cubeSize;Gc(r,E*M,_>2?M:0,M,M),d.setRenderTarget(r),w&&d.render(x,c),d.render(e,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=p,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===wr||e.mapping===qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cv());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=e;const u=this._cubeSize;Gc(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,bf)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=bv[(r-s-1)%bv.length];this._blur(e,s-1,s,o,c)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,c){const u=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,p=new nn(this._lodPlanes[r],h),m=h.uniforms,g=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*bs-1),w=s/x,y=isFinite(s)?1+Math.floor(d*w):bs;y>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${bs}`);const _=[];let E=0;for(let I=0;I<bs;++I){const O=I/w,G=Math.exp(-O*O/2);_.push(G),I===0?E+=G:I<y&&(E+=2*G)}for(let I=0;I<_.length;I++)_[I]=_[I]/E;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=_,m.latitudinal.value=o==="latitudinal",c&&(m.poleAxis.value=c);const{_lodMax:M}=this;m.dTheta.value=x,m.mipInt.value=M-n;const T=this._sizeLods[r],N=3*T*(r>M-Io?r-M+Io:0),P=4*(this._cubeSize-T);Gc(t,N,P,3*T,2*T),u.setRenderTarget(t),u.render(p,bf)}}function gT(i){const e=[],t=[],n=[];let r=i;const s=i-Io+1+Ev.length;for(let o=0;o<s;o++){const c=Math.pow(2,r);t.push(c);let u=1/c;o>i-Io?u=Ev[o-i+Io-1]:o===0&&(u=0),n.push(u);const h=1/(c-2),d=-h,p=1+h,m=[d,d,p,d,p,p,d,d,p,p,d,p],g=6,x=6,w=3,y=2,_=1,E=new Float32Array(w*x*g),M=new Float32Array(y*x*g),T=new Float32Array(_*x*g);for(let P=0;P<g;P++){const I=P%3*2/3-1,O=P>2?0:-1,G=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];E.set(G,w*x*P),M.set(m,y*x*P);const A=[P,P,P,P,P,P];T.set(A,_*x*P)}const N=new vt;N.setAttribute("position",new Bt(E,w)),N.setAttribute("uv",new Bt(M,y)),N.setAttribute("faceIndex",new Bt(T,_)),e.push(N),r>Io&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Av(i,e,t){const n=new rn(i,e,t);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function vT(i,e,t){const n=new Float32Array(bs),r=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jp(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Cv(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jp(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rv(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function jp(){return`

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
	`}function _T(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const u=c.mapping,h=u===qa||u===Ya,d=u===wr||u===qr;if(h||d){let p=e.get(c);const m=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return t===null&&(t=new vp(i)),p=h?t.fromEquirectangular(c,p):t.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{const g=c.image;return h&&g&&g.height>0||d&&g&&r(g)?(t===null&&(t=new vp(i)),p=h?t.fromEquirectangular(c):t.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c}function r(c){let u=0;const h=6;for(let d=0;d<h;d++)c[d]!==void 0&&u++;return u===h}function s(c){const u=c.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function xT(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Tu("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function yT(i,e,t,n){const r={},s=new WeakMap;function o(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const x in m.attributes)e.remove(m.attributes[x]);for(const x in m.morphAttributes){const w=m.morphAttributes[x];for(let y=0,_=w.length;y<_;y++)e.remove(w[y])}m.removeEventListener("dispose",o),delete r[m.id];const g=s.get(m);g&&(e.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(p,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function u(p){const m=p.attributes;for(const x in m)e.update(m[x],i.ARRAY_BUFFER);const g=p.morphAttributes;for(const x in g){const w=g[x];for(let y=0,_=w.length;y<_;y++)e.update(w[y],i.ARRAY_BUFFER)}}function h(p){const m=[],g=p.index,x=p.attributes.position;let w=0;if(g!==null){const E=g.array;w=g.version;for(let M=0,T=E.length;M<T;M+=3){const N=E[M+0],P=E[M+1],I=E[M+2];m.push(N,P,P,I,I,N)}}else if(x!==void 0){const E=x.array;w=x.version;for(let M=0,T=E.length/3-1;M<T;M+=3){const N=M+0,P=M+1,I=M+2;m.push(N,P,P,I,I,N)}}else return;const y=new(cx(m)?Xp:Wp)(m,1);y.version=w;const _=s.get(p);_&&e.remove(_),s.set(p,y)}function d(p){const m=s.get(p);if(m){const g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return s.get(p)}return{get:c,update:u,getWireframeAttribute:d}}function ST(i,e,t){let n;function r(m){n=m}let s,o;function c(m){s=m.type,o=m.bytesPerElement}function u(m,g){i.drawElements(n,g,s,m*o),t.update(g,n,1)}function h(m,g,x){x!==0&&(i.drawElementsInstanced(n,g,s,m*o,x),t.update(g,n,x))}function d(m,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,x);let y=0;for(let _=0;_<x;_++)y+=g[_];t.update(y,n,1)}function p(m,g,x,w){if(x===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<m.length;_++)h(m[_]/o,g[_],w[_]);else{y.multiDrawElementsInstancedWEBGL(n,g,0,s,m,0,w,0,x);let _=0;for(let E=0;E<x;E++)_+=g[E];for(let E=0;E<w.length;E++)t.update(_,n,w[E])}}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function MT(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wT(i,e,t){const n=new WeakMap,r=new mt;function s(o,c,u){const h=o.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0;let m=n.get(c);if(m===void 0||m.count!==p){let G=function(){I.dispose(),n.delete(c),c.removeEventListener("dispose",G)};m!==void 0&&m.texture.dispose();const g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],E=c.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),w===!0&&(M=3);let T=c.attributes.position.count*M,N=1;T>e.maxTextureSize&&(N=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const P=new Float32Array(T*N*4*p),I=new Ch(P,T,N,p);I.type=kn,I.needsUpdate=!0;const O=M*4;for(let A=0;A<p;A++){const C=y[A],X=_[A],q=E[A],ee=T*N*4*A;for(let ue=0;ue<C.count;ue++){const Q=ue*O;g===!0&&(r.fromBufferAttribute(C,ue),P[ee+Q+0]=r.x,P[ee+Q+1]=r.y,P[ee+Q+2]=r.z,P[ee+Q+3]=0),x===!0&&(r.fromBufferAttribute(X,ue),P[ee+Q+4]=r.x,P[ee+Q+5]=r.y,P[ee+Q+6]=r.z,P[ee+Q+7]=0),w===!0&&(r.fromBufferAttribute(q,ue),P[ee+Q+8]=r.x,P[ee+Q+9]=r.y,P[ee+Q+10]=r.z,P[ee+Q+11]=q.itemSize===4?r.w:1)}}m={count:p,texture:I,size:new he(T,N)},n.set(c,m),c.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let w=0;w<h.length;w++)g+=h[w];const x=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function ET(i,e,t,n){let r=new WeakMap;function s(u){const h=n.render.frame,d=u.geometry,p=e.get(u,d);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function o(){r=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}class Oo extends Yt{constructor(e,t,n,r,s,o,c,u,h,d=Ls){if(d!==Ls&&d!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ls&&(n=Er),n===void 0&&d===Zr&&(n=Yr),super(null,r,s,o,c,u,d,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:tn,this.minFilter=u!==void 0?u:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _x=new Yt,Pv=new Oo(1,1),xx=new Ch,yx=new Gp,Sx=new _l,Iv=[],Lv=[],Uv=new Float32Array(16),Dv=new Float32Array(9),Nv=new Float32Array(4);function qo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Iv[r];if(s===void 0&&(s=new Float32Array(r),Iv[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rh(i,e){let t=Lv[e];t===void 0&&(t=new Int32Array(e),Lv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function AT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function CT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function RT(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Nv.set(n),i.uniformMatrix2fv(this.addr,!1,Nv),vn(t,n)}}function PT(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Dv.set(n),i.uniformMatrix3fv(this.addr,!1,Dv),vn(t,n)}}function IT(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Uv.set(n),i.uniformMatrix4fv(this.addr,!1,Uv),vn(t,n)}}function LT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function UT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function DT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function NT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function OT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function FT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function BT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function zT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function kT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Pv.compareFunction=Hp,s=Pv):s=_x,t.setTexture2D(e||s,r)}function HT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yx,r)}function VT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Sx,r)}function GT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xx,r)}function WT(i){switch(i){case 5126:return TT;case 35664:return bT;case 35665:return AT;case 35666:return CT;case 35674:return RT;case 35675:return PT;case 35676:return IT;case 5124:case 35670:return LT;case 35667:case 35671:return UT;case 35668:case 35672:return DT;case 35669:case 35673:return NT;case 5125:return OT;case 36294:return FT;case 36295:return BT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return HT;case 35680:case 36300:case 36308:case 36293:return VT;case 36289:case 36303:case 36311:case 36292:return GT}}function XT(i,e){i.uniform1fv(this.addr,e)}function jT(i,e){const t=qo(e,this.size,2);i.uniform2fv(this.addr,t)}function qT(i,e){const t=qo(e,this.size,3);i.uniform3fv(this.addr,t)}function YT(i,e){const t=qo(e,this.size,4);i.uniform4fv(this.addr,t)}function ZT(i,e){const t=qo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function KT(i,e){const t=qo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function JT(i,e){const t=qo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QT(i,e){i.uniform1iv(this.addr,e)}function $T(i,e){i.uniform2iv(this.addr,e)}function eb(i,e){i.uniform3iv(this.addr,e)}function tb(i,e){i.uniform4iv(this.addr,e)}function nb(i,e){i.uniform1uiv(this.addr,e)}function ib(i,e){i.uniform2uiv(this.addr,e)}function rb(i,e){i.uniform3uiv(this.addr,e)}function sb(i,e){i.uniform4uiv(this.addr,e)}function ob(i,e,t){const n=this.cache,r=e.length,s=Rh(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||_x,s[o])}function ab(i,e,t){const n=this.cache,r=e.length,s=Rh(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yx,s[o])}function lb(i,e,t){const n=this.cache,r=e.length,s=Rh(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sx,s[o])}function cb(i,e,t){const n=this.cache,r=e.length,s=Rh(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xx,s[o])}function ub(i){switch(i){case 5126:return XT;case 35664:return jT;case 35665:return qT;case 35666:return YT;case 35674:return ZT;case 35675:return KT;case 35676:return JT;case 5124:case 35670:return QT;case 35667:case 35671:return $T;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return rb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}class hb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=WT(t.type)}}class db{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}}class fb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const c=r[s];c.setValue(e,t[c.id],n)}}}const If=/(\w+)(\])?(\[|\.)?/g;function Ov(i,e){i.seq.push(e),i.map[e.id]=e}function pb(i,e,t){const n=i.name,r=n.length;for(If.lastIndex=0;;){const s=If.exec(n),o=If.lastIndex;let c=s[1];const u=s[2]==="]",h=s[3];if(u&&(c=c|0),h===void 0||h==="["&&o+2===r){Ov(t,h===void 0?new hb(c,i,e):new db(c,i,e));break}else{let p=t.map[c];p===void 0&&(p=new fb(c),Ov(t,p)),t=p}}}class bu{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);pb(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Fv(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mb=37297;let gb=0;function vb(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}function _b(i){const e=Nt.getPrimaries(Nt.workingColorSpace),t=Nt.getPrimaries(i);let n;switch(e===t?n="":e===tl&&t===el?n="LinearDisplayP3ToLinearSRGB":e===el&&t===tl&&(n="LinearSRGBToLinearDisplayP3"),i){case Hi:case gl:return[n,"LinearTransferOETF"];case Ht:case Ah:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bv(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+vb(i.getShaderSource(e),o)}else return r}function xb(i,e){const t=_b(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function yb(i,e){let t;switch(e){case W_:t="Linear";break;case X_:t="Reinhard";break;case j_:t="Cineon";break;case Rp:t="ACESFilmic";break;case Y_:t="AgX";break;case Z_:t="Neutral";break;case q_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wc=new D;function Sb(){Nt.getLuminanceCoefficients(Wc);const i=Wc.x.toFixed(4),e=Wc.y.toFixed(4),t=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function wb(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eb(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Da(i){return i!==""}function zv(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(i){return i.replace(Tb,Ab)}const bb=new Map;function Ab(i,e){let t=gt[e];if(t===void 0){const n=bb.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _p(t)}const Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hv(i){return i.replace(Cb,Rb)}function Rb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ib(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case qr:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ub(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:e="ENVMAP_BLENDING_MULTIPLY";break;case V_:e="ENVMAP_BLENDING_MIX";break;case G_:e="ENVMAP_BLENDING_ADD";break}return e}function Db(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Nb(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,c=t.fragmentShader;const u=Pb(t),h=Ib(t),d=Lb(t),p=Ub(t),m=Db(t),g=Mb(t),x=wb(s),w=r.createProgram();let y,_,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Da).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Da).join(`
`),_.length>0&&(_+=`
`)):(y=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),_=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?gt.tonemapping_pars_fragment:"",t.toneMapping!==ki?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,xb("linearToOutputTexel",t.outputColorSpace),Sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=_p(o),o=zv(o,t),o=kv(o,t),c=_p(c),c=zv(c,t),c=kv(c,t),o=Hv(o),c=Hv(c),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===gp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const M=E+y+o,T=E+_+c,N=Fv(r,r.VERTEX_SHADER,M),P=Fv(r,r.FRAGMENT_SHADER,T);r.attachShader(w,N),r.attachShader(w,P),t.index0AttributeName!==void 0?r.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(w,0,"position"),r.linkProgram(w);function I(C){if(i.debug.checkShaderErrors){const X=r.getProgramInfoLog(w).trim(),q=r.getShaderInfoLog(N).trim(),ee=r.getShaderInfoLog(P).trim();let ue=!0,Q=!0;if(r.getProgramParameter(w,r.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,w,N,P);else{const pe=Bv(r,N,"vertex"),U=Bv(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(w,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+pe+`
`+U)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(q===""||ee==="")&&(Q=!1);Q&&(C.diagnostics={runnable:ue,programLog:X,vertexShader:{log:q,prefix:y},fragmentShader:{log:ee,prefix:_}})}r.deleteShader(N),r.deleteShader(P),O=new bu(r,w),G=Eb(r,w)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let G;this.getAttributes=function(){return G===void 0&&I(this),G};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(w,mb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=P,this}let Ob=0;class Fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bb(e),t.set(e,n)),n}}class Bb{constructor(e){this.id=Ob++,this.code=e,this.usedTimes=0}}function zb(i,e,t,n,r,s,o){const c=new Ds,u=new Fb,h=new Set,d=[],p=r.logarithmicDepthBuffer,m=r.reverseDepthBuffer,g=r.vertexTextures;let x=r.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return h.add(A),A===0?"uv":`uv${A}`}function _(A,C,X,q,ee){const ue=q.fog,Q=ee.geometry,pe=A.isMeshStandardMaterial?q.environment:null,U=(A.isMeshStandardMaterial?t:e).get(A.envMap||pe),V=U&&U.mapping===Go?U.image.height:null,H=w[A.type];A.precision!==null&&(x=r.getMaxPrecision(A.precision),x!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));const te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ve=te!==void 0?te.length:0;let Se=0;Q.morphAttributes.position!==void 0&&(Se=1),Q.morphAttributes.normal!==void 0&&(Se=2),Q.morphAttributes.color!==void 0&&(Se=3);let $,oe,_e,ye;if(H){const Tn=Bi[H];$=Tn.vertexShader,oe=Tn.fragmentShader}else $=A.vertexShader,oe=A.fragmentShader,u.update(A),_e=u.getVertexShaderID(A),ye=u.getFragmentShaderID(A);const Ze=i.getRenderTarget(),Te=ee.isInstancedMesh===!0,Ke=ee.isBatchedMesh===!0,nt=!!A.map,me=!!A.matcap,F=!!U,Re=!!A.aoMap,Ce=!!A.lightMap,Me=!!A.bumpMap,Pe=!!A.normalMap,$e=!!A.displacementMap,Fe=!!A.emissiveMap,B=!!A.metalnessMap,R=!!A.roughnessMap,ne=A.anisotropy>0,de=A.clearcoat>0,ge=A.dispersion>0,fe=A.iridescence>0,Ye=A.sheen>0,Le=A.transmission>0,ke=ne&&!!A.anisotropyMap,wt=de&&!!A.clearcoatMap,we=de&&!!A.clearcoatNormalMap,He=de&&!!A.clearcoatRoughnessMap,at=fe&&!!A.iridescenceMap,lt=fe&&!!A.iridescenceThicknessMap,Ve=Ye&&!!A.sheenColorMap,Et=Ye&&!!A.sheenRoughnessMap,ut=!!A.specularMap,zt=!!A.specularColorMap,Y=!!A.specularIntensityMap,Be=Le&&!!A.transmissionMap,le=Le&&!!A.thicknessMap,xe=!!A.gradientMap,Ne=!!A.alphaMap,ze=A.alphaTest>0,Tt=!!A.alphaHash,Zt=!!A.extensions;let In=ki;A.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(In=i.toneMapping);const bt={shaderID:H,shaderType:A.type,shaderName:A.name,vertexShader:$,fragmentShader:oe,defines:A.defines,customVertexShaderID:_e,customFragmentShaderID:ye,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:Ke,batchingColor:Ke&&ee._colorsTexture!==null,instancing:Te,instancingColor:Te&&ee.instanceColor!==null,instancingMorph:Te&&ee.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Hi,alphaToCoverage:!!A.alphaToCoverage,map:nt,matcap:me,envMap:F,envMapMode:F&&U.mapping,envMapCubeUVHeight:V,aoMap:Re,lightMap:Ce,bumpMap:Me,normalMap:Pe,displacementMap:g&&$e,emissiveMap:Fe,normalMapObjectSpace:Pe&&A.normalMapType===tx,normalMapTangentSpace:Pe&&A.normalMapType===$r,metalnessMap:B,roughnessMap:R,anisotropy:ne,anisotropyMap:ke,clearcoat:de,clearcoatMap:wt,clearcoatNormalMap:we,clearcoatRoughnessMap:He,dispersion:ge,iridescence:fe,iridescenceMap:at,iridescenceThicknessMap:lt,sheen:Ye,sheenColorMap:Ve,sheenRoughnessMap:Et,specularMap:ut,specularColorMap:zt,specularIntensityMap:Y,transmission:Le,transmissionMap:Be,thicknessMap:le,gradientMap:xe,opaque:A.transparent===!1&&A.blending===Is&&A.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ze,alphaHash:Tt,combine:A.combine,mapUv:nt&&y(A.map.channel),aoMapUv:Re&&y(A.aoMap.channel),lightMapUv:Ce&&y(A.lightMap.channel),bumpMapUv:Me&&y(A.bumpMap.channel),normalMapUv:Pe&&y(A.normalMap.channel),displacementMapUv:$e&&y(A.displacementMap.channel),emissiveMapUv:Fe&&y(A.emissiveMap.channel),metalnessMapUv:B&&y(A.metalnessMap.channel),roughnessMapUv:R&&y(A.roughnessMap.channel),anisotropyMapUv:ke&&y(A.anisotropyMap.channel),clearcoatMapUv:wt&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:we&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:Et&&y(A.sheenRoughnessMap.channel),specularMapUv:ut&&y(A.specularMap.channel),specularColorMapUv:zt&&y(A.specularColorMap.channel),specularIntensityMapUv:Y&&y(A.specularIntensityMap.channel),transmissionMapUv:Be&&y(A.transmissionMap.channel),thicknessMapUv:le&&y(A.thicknessMap.channel),alphaMapUv:Ne&&y(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Pe||ne),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!Q.attributes.uv&&(nt||Ne),fog:!!ue,useFog:A.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:m,skinning:ee.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Se,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:In,decodeVideoTexture:nt&&A.map.isVideoTexture===!0&&Nt.getTransfer(A.map.colorSpace)===Gt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===zn,flipSided:A.side===ln,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Zt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&A.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function E(A){const C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(const X in A.defines)C.push(X),C.push(A.defines[X]);return A.isRawShaderMaterial===!1&&(M(C,A),T(C,A),C.push(i.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function M(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function T(A,C){c.disableAll(),C.supportsVertexTextures&&c.enable(0),C.instancing&&c.enable(1),C.instancingColor&&c.enable(2),C.instancingMorph&&c.enable(3),C.matcap&&c.enable(4),C.envMap&&c.enable(5),C.normalMapObjectSpace&&c.enable(6),C.normalMapTangentSpace&&c.enable(7),C.clearcoat&&c.enable(8),C.iridescence&&c.enable(9),C.alphaTest&&c.enable(10),C.vertexColors&&c.enable(11),C.vertexAlphas&&c.enable(12),C.vertexUv1s&&c.enable(13),C.vertexUv2s&&c.enable(14),C.vertexUv3s&&c.enable(15),C.vertexTangents&&c.enable(16),C.anisotropy&&c.enable(17),C.alphaHash&&c.enable(18),C.batching&&c.enable(19),C.dispersion&&c.enable(20),C.batchingColor&&c.enable(21),A.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reverseDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.alphaToCoverage&&c.enable(20),A.push(c.mask)}function N(A){const C=w[A.type];let X;if(C){const q=Bi[C];X=uh.clone(q.uniforms)}else X=A.uniforms;return X}function P(A,C){let X;for(let q=0,ee=d.length;q<ee;q++){const ue=d[q];if(ue.cacheKey===C){X=ue,++X.usedTimes;break}}return X===void 0&&(X=new Nb(i,C,A,s),d.push(X)),X}function I(A){if(--A.usedTimes===0){const C=d.indexOf(A);d[C]=d[d.length-1],d.pop(),A.destroy()}}function O(A){u.remove(A)}function G(){u.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:N,acquireProgram:P,releaseProgram:I,releaseShaderCache:O,programs:d,dispose:G}}function kb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,u){i.get(o)[c]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wv(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(p,m,g,x,w,y){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:m,material:g,groupOrder:x,renderOrder:p.renderOrder,z:w,group:y},i[e]=_):(_.id=p.id,_.object=p,_.geometry=m,_.material=g,_.groupOrder=x,_.renderOrder=p.renderOrder,_.z=w,_.group=y),e++,_}function c(p,m,g,x,w,y){const _=o(p,m,g,x,w,y);g.transmission>0?n.push(_):g.transparent===!0?r.push(_):t.push(_)}function u(p,m,g,x,w,y){const _=o(p,m,g,x,w,y);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function h(p,m){t.length>1&&t.sort(p||Hb),n.length>1&&n.sort(m||Gv),r.length>1&&r.sort(m||Gv)}function d(){for(let p=e,m=i.length;p<m;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:d,sort:h}}function Vb(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Wv,i.set(n,[o])):r>=s.length?(o=new Wv,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ae};break;case"SpotLight":t={position:new D,direction:new D,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Wb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xb=0;function jb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qb(i){const e=new Gb,t=Wb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);const r=new D,s=new rt,o=new rt;function c(h){let d=0,p=0,m=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let g=0,x=0,w=0,y=0,_=0,E=0,M=0,T=0,N=0,P=0,I=0;h.sort(jb);for(let G=0,A=h.length;G<A;G++){const C=h[G],X=C.color,q=C.intensity,ee=C.distance,ue=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=X.r*q,p+=X.g*q,m+=X.b*q;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(C.sh.coefficients[Q],q);I++}else if(C.isDirectionalLight){const Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const pe=C.shadow,U=t.get(C);U.shadowIntensity=pe.intensity,U.shadowBias=pe.bias,U.shadowNormalBias=pe.normalBias,U.shadowRadius=pe.radius,U.shadowMapSize=pe.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=ue,n.directionalShadowMatrix[g]=C.shadow.matrix,E++}n.directional[g]=Q,g++}else if(C.isSpotLight){const Q=e.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(X).multiplyScalar(q),Q.distance=ee,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,n.spot[w]=Q;const pe=C.shadow;if(C.map&&(n.spotLightMap[N]=C.map,N++,pe.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[w]=pe.matrix,C.castShadow){const U=t.get(C);U.shadowIntensity=pe.intensity,U.shadowBias=pe.bias,U.shadowNormalBias=pe.normalBias,U.shadowRadius=pe.radius,U.shadowMapSize=pe.mapSize,n.spotShadow[w]=U,n.spotShadowMap[w]=ue,T++}w++}else if(C.isRectAreaLight){const Q=e.get(C);Q.color.copy(X).multiplyScalar(q),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=Q,y++}else if(C.isPointLight){const Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){const pe=C.shadow,U=t.get(C);U.shadowIntensity=pe.intensity,U.shadowBias=pe.bias,U.shadowNormalBias=pe.normalBias,U.shadowRadius=pe.radius,U.shadowMapSize=pe.mapSize,U.shadowCameraNear=pe.camera.near,U.shadowCameraFar=pe.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=C.shadow.matrix,M++}n.point[x]=Q,x++}else if(C.isHemisphereLight){const Q=e.get(C);Q.skyColor.copy(C.color).multiplyScalar(q),Q.groundColor.copy(C.groundColor).multiplyScalar(q),n.hemi[_]=Q,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=m;const O=n.hash;(O.directionalLength!==g||O.pointLength!==x||O.spotLength!==w||O.rectAreaLength!==y||O.hemiLength!==_||O.numDirectionalShadows!==E||O.numPointShadows!==M||O.numSpotShadows!==T||O.numSpotMaps!==N||O.numLightProbes!==I)&&(n.directional.length=g,n.spot.length=w,n.rectArea.length=y,n.point.length=x,n.hemi.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,O.directionalLength=g,O.pointLength=x,O.spotLength=w,O.rectAreaLength=y,O.hemiLength=_,O.numDirectionalShadows=E,O.numPointShadows=M,O.numSpotShadows=T,O.numSpotMaps=N,O.numLightProbes=I,n.version=Xb++)}function u(h,d){let p=0,m=0,g=0,x=0,w=0;const y=d.matrixWorldInverse;for(let _=0,E=h.length;_<E;_++){const M=h[_];if(M.isDirectionalLight){const T=n.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),p++}else if(M.isSpotLight){const T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),g++}else if(M.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(y),o.identity(),s.copy(M.matrixWorld),s.premultiply(y),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=n.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(y),m++}else if(M.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(y),w++}}}return{setup:c,setupView:u,state:n}}function Xv(i){const e=new qb(i),t=[],n=[];function r(d){h.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:o}}function Yb(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let c;return o===void 0?(c=new Xv(i),e.set(r,[c])):s>=o.length?(c=new Xv(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}class qp extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yp extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`;function Jb(i,e,t){let n=new xl;const r=new he,s=new he,o=new mt,c=new qp({depthPacking:ex}),u=new Yp,h={},d=t.maxTextureSize,p={[sr]:ln,[ln]:sr,[zn]:zn},m=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Zb,fragmentShader:Kb}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const x=new vt;x.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new nn(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let _=this.type;this.render=function(P,I,O){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;const G=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Gn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const q=_!==Fi&&this.type===Fi,ee=_===Fi&&this.type!==Fi;for(let ue=0,Q=P.length;ue<Q;ue++){const pe=P[ue],U=pe.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const V=U.getFrameExtents();if(r.multiply(V),s.copy(U.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/V.x),r.x=s.x*V.x,U.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/V.y),r.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||q===!0||ee===!0){const te=this.type!==Fi?{minFilter:tn,magFilter:tn}:{};U.map!==null&&U.map.dispose(),U.map=new rn(r.x,r.y,te),U.map.texture.name=pe.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const H=U.getViewportCount();for(let te=0;te<H;te++){const ve=U.getViewport(te);o.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),X.viewport(o),U.updateMatrices(pe,te),n=U.getFrustum(),T(I,O,U.camera,pe,this.type)}U.isPointLightShadow!==!0&&this.type===Fi&&E(U,O),U.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(G,A,C)};function E(P,I){const O=e.update(w);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new rn(r.x,r.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(I,null,O,m,w,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(I,null,O,g,w,null)}function M(P,I,O,G){let A=null;const C=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)A=C;else if(A=O.isPointLight===!0?u:c,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const X=A.uuid,q=I.uuid;let ee=h[X];ee===void 0&&(ee={},h[X]=ee);let ue=ee[q];ue===void 0&&(ue=A.clone(),ee[q]=ue,I.addEventListener("dispose",N)),A=ue}if(A.visible=I.visible,A.wireframe=I.wireframe,G===Fi?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:p[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const X=i.properties.get(A);X.light=O}return A}function T(P,I,O,G,A){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===Fi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);const q=e.update(P),ee=P.material;if(Array.isArray(ee)){const ue=q.groups;for(let Q=0,pe=ue.length;Q<pe;Q++){const U=ue[Q],V=ee[U.materialIndex];if(V&&V.visible){const H=M(P,V,G,A);P.onBeforeShadow(i,P,I,O,q,H,U),i.renderBufferDirect(O,null,q,H,P,U),P.onAfterShadow(i,P,I,O,q,H,U)}}}else if(ee.visible){const ue=M(P,ee,G,A);P.onBeforeShadow(i,P,I,O,q,ue,null),i.renderBufferDirect(O,null,q,ue,P,null),P.onAfterShadow(i,P,I,O,q,ue,null)}}const X=P.children;for(let q=0,ee=X.length;q<ee;q++)T(X[q],I,O,G,A)}function N(P){P.target.removeEventListener("dispose",N);for(const O in h){const G=h[O],A=P.target.uuid;A in G&&(G[A].dispose(),delete G[A])}}}const Qb={[Iu]:ja,[Lu]:Nu,[Uu]:Ou,[Bs]:Du,[ja]:Iu,[Nu]:Lu,[Ou]:Uu,[Du]:Bs};function $b(i){function e(){let Y=!1;const Be=new mt;let le=null;const xe=new mt(0,0,0,0);return{setMask:function(Ne){le!==Ne&&!Y&&(i.colorMask(Ne,Ne,Ne,Ne),le=Ne)},setLocked:function(Ne){Y=Ne},setClear:function(Ne,ze,Tt,Zt,In){In===!0&&(Ne*=Zt,ze*=Zt,Tt*=Zt),Be.set(Ne,ze,Tt,Zt),xe.equals(Be)===!1&&(i.clearColor(Ne,ze,Tt,Zt),xe.copy(Be))},reset:function(){Y=!1,le=null,xe.set(-1,0,0,0)}}}function t(){let Y=!1,Be=!1,le=null,xe=null,Ne=null;return{setReversed:function(ze){Be=ze},setTest:function(ze){ze?_e(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(ze){le!==ze&&!Y&&(i.depthMask(ze),le=ze)},setFunc:function(ze){if(Be&&(ze=Qb[ze]),xe!==ze){switch(ze){case Iu:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Lu:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Uu:i.depthFunc(i.EQUAL);break;case Du:i.depthFunc(i.GEQUAL);break;case Nu:i.depthFunc(i.GREATER);break;case Ou:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ze}},setLocked:function(ze){Y=ze},setClear:function(ze){Ne!==ze&&(i.clearDepth(ze),Ne=ze)},reset:function(){Y=!1,le=null,xe=null,Ne=null}}}function n(){let Y=!1,Be=null,le=null,xe=null,Ne=null,ze=null,Tt=null,Zt=null,In=null;return{setTest:function(bt){Y||(bt?_e(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(bt){Be!==bt&&!Y&&(i.stencilMask(bt),Be=bt)},setFunc:function(bt,Tn,yi){(le!==bt||xe!==Tn||Ne!==yi)&&(i.stencilFunc(bt,Tn,yi),le=bt,xe=Tn,Ne=yi)},setOp:function(bt,Tn,yi){(ze!==bt||Tt!==Tn||Zt!==yi)&&(i.stencilOp(bt,Tn,yi),ze=bt,Tt=Tn,Zt=yi)},setLocked:function(bt){Y=bt},setClear:function(bt){In!==bt&&(i.clearStencil(bt),In=bt)},reset:function(){Y=!1,Be=null,le=null,xe=null,Ne=null,ze=null,Tt=null,Zt=null,In=null}}}const r=new e,s=new t,o=new n,c=new WeakMap,u=new WeakMap;let h={},d={},p=new WeakMap,m=[],g=null,x=!1,w=null,y=null,_=null,E=null,M=null,T=null,N=null,P=new Ae(0,0,0),I=0,O=!1,G=null,A=null,C=null,X=null,q=null;const ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,Q=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(pe)[1]),ue=Q>=1):pe.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),ue=Q>=2);let U=null,V={};const H=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),ve=new mt().fromArray(H),Se=new mt().fromArray(te);function $(Y,Be,le,xe){const Ne=new Uint8Array(4),ze=i.createTexture();i.bindTexture(Y,ze),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<le;Tt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Be,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(Be+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return ze}const oe={};oe[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),s.setFunc(Bs),Ce(!1),Me(hp),_e(i.CULL_FACE),F(Gn);function _e(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function ye(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Ze(Y,Be){return d[Y]!==Be?(i.bindFramebuffer(Y,Be),d[Y]=Be,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Be),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Be),!0):!1}function Te(Y,Be){let le=m,xe=!1;if(Y){le=p.get(Be),le===void 0&&(le=[],p.set(Be,le));const Ne=Y.textures;if(le.length!==Ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,Tt=Ne.length;ze<Tt;ze++)le[ze]=i.COLOR_ATTACHMENT0+ze;le.length=Ne.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function Ke(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}const nt={[jr]:i.FUNC_ADD,[T_]:i.FUNC_SUBTRACT,[b_]:i.FUNC_REVERSE_SUBTRACT};nt[A_]=i.MIN,nt[C_]=i.MAX;const me={[R_]:i.ZERO,[P_]:i.ONE,[I_]:i.SRC_COLOR,[Ru]:i.SRC_ALPHA,[F_]:i.SRC_ALPHA_SATURATE,[N_]:i.DST_COLOR,[U_]:i.DST_ALPHA,[L_]:i.ONE_MINUS_SRC_COLOR,[Pu]:i.ONE_MINUS_SRC_ALPHA,[O_]:i.ONE_MINUS_DST_COLOR,[D_]:i.ONE_MINUS_DST_ALPHA,[B_]:i.CONSTANT_COLOR,[z_]:i.ONE_MINUS_CONSTANT_COLOR,[k_]:i.CONSTANT_ALPHA,[H_]:i.ONE_MINUS_CONSTANT_ALPHA};function F(Y,Be,le,xe,Ne,ze,Tt,Zt,In,bt){if(Y===Gn){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(_e(i.BLEND),x=!0),Y!==E_){if(Y!==w||bt!==O){if((y!==jr||M!==jr)&&(i.blendEquation(i.FUNC_ADD),y=jr,M=jr),bt)switch(Y){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case dp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,E=null,T=null,N=null,P.set(0,0,0),I=0,w=Y,O=bt}return}Ne=Ne||Be,ze=ze||le,Tt=Tt||xe,(Be!==y||Ne!==M)&&(i.blendEquationSeparate(nt[Be],nt[Ne]),y=Be,M=Ne),(le!==_||xe!==E||ze!==T||Tt!==N)&&(i.blendFuncSeparate(me[le],me[xe],me[ze],me[Tt]),_=le,E=xe,T=ze,N=Tt),(Zt.equals(P)===!1||In!==I)&&(i.blendColor(Zt.r,Zt.g,Zt.b,In),P.copy(Zt),I=In),w=Y,O=!1}function Re(Y,Be){Y.side===zn?ye(i.CULL_FACE):_e(i.CULL_FACE);let le=Y.side===ln;Be&&(le=!le),Ce(le),Y.blending===Is&&Y.transparent===!1?F(Gn):F(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const xe=Y.stencilWrite;o.setTest(xe),xe&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),$e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(Y){G!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),G=Y)}function Me(Y){Y!==S_?(_e(i.CULL_FACE),Y!==A&&(Y===hp?i.cullFace(i.BACK):Y===M_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),A=Y}function Pe(Y){Y!==C&&(ue&&i.lineWidth(Y),C=Y)}function $e(Y,Be,le){Y?(_e(i.POLYGON_OFFSET_FILL),(X!==Be||q!==le)&&(i.polygonOffset(Be,le),X=Be,q=le)):ye(i.POLYGON_OFFSET_FILL)}function Fe(Y){Y?_e(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function B(Y){Y===void 0&&(Y=i.TEXTURE0+ee-1),U!==Y&&(i.activeTexture(Y),U=Y)}function R(Y,Be,le){le===void 0&&(U===null?le=i.TEXTURE0+ee-1:le=U);let xe=V[le];xe===void 0&&(xe={type:void 0,texture:void 0},V[le]=xe),(xe.type!==Y||xe.texture!==Be)&&(U!==le&&(i.activeTexture(le),U=le),i.bindTexture(Y,Be||oe[Y]),xe.type=Y,xe.texture=Be)}function ne(){const Y=V[U];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function de(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ke(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(Y){ve.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ve.copy(Y))}function Ve(Y){Se.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Se.copy(Y))}function Et(Y,Be){let le=u.get(Be);le===void 0&&(le=new WeakMap,u.set(Be,le));let xe=le.get(Y);xe===void 0&&(xe=i.getUniformBlockIndex(Be,Y.name),le.set(Y,xe))}function ut(Y,Be){const xe=u.get(Be).get(Y);c.get(Be)!==xe&&(i.uniformBlockBinding(Be,xe,Y.__bindingPointIndex),c.set(Be,xe))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,V={},d={},p=new WeakMap,m=[],g=null,x=!1,w=null,y=null,_=null,E=null,M=null,T=null,N=null,P=new Ae(0,0,0),I=0,O=!1,G=null,A=null,C=null,X=null,q=null,ve.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:_e,disable:ye,bindFramebuffer:Ze,drawBuffers:Te,useProgram:Ke,setBlending:F,setMaterial:Re,setFlipSided:Ce,setCullFace:Me,setLineWidth:Pe,setPolygonOffset:$e,setScissorTest:Fe,activeTexture:B,bindTexture:R,unbindTexture:ne,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:He,texImage3D:at,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:wt,texStorage3D:we,texSubImage2D:fe,texSubImage3D:Ye,compressedTexSubImage2D:Le,compressedTexSubImage3D:ke,scissor:lt,viewport:Ve,reset:zt}}function eA(i,e){const t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function tA(i,e){const t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function nA(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function xp(i,e,t,n){const r=iA(n);switch(t){case Dp:return i*e;case Op:return i*e;case Fp:return i*e*2;case wh:return i*e/r.components*r.byteLength;case ml:return i*e/r.components*r.byteLength;case Bp:return i*e*2/r.components*r.byteLength;case Eh:return i*e*2/r.components*r.byteLength;case Np:return i*e*3/r.components*r.byteLength;case Hn:return i*e*4/r.components*r.byteLength;case Th:return i*e*4/r.components*r.byteLength;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bu:case ku:return Math.max(i,16)*Math.max(e,8)/4;case Fu:case zu:return Math.max(i,8)*Math.max(e,8)/2;case Hu:case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ju:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $u:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Va:case rh:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zp:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ah:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iA(i){switch(i){case mn:case Ip:return{byteLength:1,components:1};case Fo:case Lp:case ks:return{byteLength:2,components:1};case Sh:case Mh:return{byteLength:2,components:4};case Er:case yh:case kn:return{byteLength:4,components:1};case Up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}const rA={contain:eA,cover:tA,fill:nA,getByteLength:xp};function sA(i,e,t,n,r,s,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new he,d=new WeakMap;let p;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,R){return g?new OffscreenCanvas(B,R):rl("canvas")}function w(B,R,ne){let de=1;const ge=Fe(B);if((ge.width>ne||ge.height>ne)&&(de=ne/Math.max(ge.width,ge.height)),de<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const fe=Math.floor(de*ge.width),Ye=Math.floor(de*ge.height);p===void 0&&(p=x(fe,Ye));const Le=R?x(fe,Ye):p;return Le.width=fe,Le.height=Ye,Le.getContext("2d").drawImage(B,0,0,fe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+fe+"x"+Ye+")."),Le}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),B;return B}function y(B){return B.generateMipmaps&&B.minFilter!==tn&&B.minFilter!==qt}function _(B){i.generateMipmap(B)}function E(B,R,ne,de,ge=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let fe=R;if(R===i.RED&&(ne===i.FLOAT&&(fe=i.R32F),ne===i.HALF_FLOAT&&(fe=i.R16F),ne===i.UNSIGNED_BYTE&&(fe=i.R8)),R===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(fe=i.R8UI),ne===i.UNSIGNED_SHORT&&(fe=i.R16UI),ne===i.UNSIGNED_INT&&(fe=i.R32UI),ne===i.BYTE&&(fe=i.R8I),ne===i.SHORT&&(fe=i.R16I),ne===i.INT&&(fe=i.R32I)),R===i.RG&&(ne===i.FLOAT&&(fe=i.RG32F),ne===i.HALF_FLOAT&&(fe=i.RG16F),ne===i.UNSIGNED_BYTE&&(fe=i.RG8)),R===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(fe=i.RG8UI),ne===i.UNSIGNED_SHORT&&(fe=i.RG16UI),ne===i.UNSIGNED_INT&&(fe=i.RG32UI),ne===i.BYTE&&(fe=i.RG8I),ne===i.SHORT&&(fe=i.RG16I),ne===i.INT&&(fe=i.RG32I)),R===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),ne===i.UNSIGNED_INT&&(fe=i.RGB32UI),ne===i.BYTE&&(fe=i.RGB8I),ne===i.SHORT&&(fe=i.RGB16I),ne===i.INT&&(fe=i.RGB32I)),R===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),ne===i.UNSIGNED_INT&&(fe=i.RGBA32UI),ne===i.BYTE&&(fe=i.RGBA8I),ne===i.SHORT&&(fe=i.RGBA16I),ne===i.INT&&(fe=i.RGBA32I)),R===i.RGB&&ne===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),R===i.RGBA){const Ye=ge?$a:Nt.getTransfer(de);ne===i.FLOAT&&(fe=i.RGBA32F),ne===i.HALF_FLOAT&&(fe=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(fe=Ye===Gt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(B,R){let ne;return B?R===null||R===Er||R===Yr?ne=i.DEPTH24_STENCIL8:R===kn?ne=i.DEPTH32F_STENCIL8:R===Fo&&(ne=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Er||R===Yr?ne=i.DEPTH_COMPONENT24:R===kn?ne=i.DEPTH_COMPONENT32F:R===Fo&&(ne=i.DEPTH_COMPONENT16),ne}function T(B,R){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==tn&&B.minFilter!==qt?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function N(B){const R=B.target;R.removeEventListener("dispose",N),I(R),R.isVideoTexture&&d.delete(R)}function P(B){const R=B.target;R.removeEventListener("dispose",P),G(R)}function I(B){const R=n.get(B);if(R.__webglInit===void 0)return;const ne=B.source,de=m.get(ne);if(de){const ge=de[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(B),Object.keys(de).length===0&&m.delete(ne)}n.remove(B)}function O(B){const R=n.get(B);i.deleteTexture(R.__webglTexture);const ne=B.source,de=m.get(ne);delete de[R.__cacheKey],o.memory.textures--}function G(B){const R=n.get(B);if(B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let ge=0;ge<R.__webglFramebuffer[de].length;ge++)i.deleteFramebuffer(R.__webglFramebuffer[de][ge]);else i.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)i.deleteFramebuffer(R.__webglFramebuffer[de]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ne=B.textures;for(let de=0,ge=ne.length;de<ge;de++){const fe=n.get(ne[de]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ne[de])}n.remove(B)}let A=0;function C(){A=0}function X(){const B=A;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),A+=1,B}function q(B){const R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function ee(B,R){const ne=n.get(B);if(B.isVideoTexture&&Pe(B),B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){const de=B.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Se(ne,B,R);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+R)}function ue(B,R){const ne=n.get(B);if(B.version>0&&ne.__version!==B.version){Se(ne,B,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+R)}function Q(B,R){const ne=n.get(B);if(B.version>0&&ne.__version!==B.version){Se(ne,B,R);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+R)}function pe(B,R){const ne=n.get(B);if(B.version>0&&ne.__version!==B.version){$(ne,B,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+R)}const U={[Za]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},V={[tn]:i.NEAREST,[Pp]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},H={[nx]:i.NEVER,[lx]:i.ALWAYS,[ix]:i.LESS,[Hp]:i.LEQUAL,[rx]:i.EQUAL,[ax]:i.GEQUAL,[sx]:i.GREATER,[ox]:i.NOTEQUAL};function te(B,R){if(R.type===kn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===qt||R.magFilter===Fa||R.magFilter===Ro||R.magFilter===tr||R.minFilter===qt||R.minFilter===Fa||R.minFilter===Ro||R.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,U[R.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,U[R.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,U[R.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,V[R.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,H[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==Ro&&R.minFilter!==tr||R.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ve(B,R){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",N));const de=R.source;let ge=m.get(de);ge===void 0&&(ge={},m.set(de,ge));const fe=q(R);if(fe!==B.__cacheKey){ge[fe]===void 0&&(ge[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),ge[fe].usedTimes++;const Ye=ge[B.__cacheKey];Ye!==void 0&&(ge[B.__cacheKey].usedTimes--,Ye.usedTimes===0&&O(R)),B.__cacheKey=fe,B.__webglTexture=ge[fe].texture}return ne}function Se(B,R,ne){let de=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(de=i.TEXTURE_3D);const ge=ve(B,R),fe=R.source;t.bindTexture(de,B.__webglTexture,i.TEXTURE0+ne);const Ye=n.get(fe);if(fe.version!==Ye.__version||ge===!0){t.activeTexture(i.TEXTURE0+ne);const Le=Nt.getPrimaries(Nt.workingColorSpace),ke=R.colorSpace===zi?null:Nt.getPrimaries(R.colorSpace),wt=R.colorSpace===zi||Le===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let we=w(R.image,!1,r.maxTextureSize);we=$e(R,we);const He=s.convert(R.format,R.colorSpace),at=s.convert(R.type);let lt=E(R.internalFormat,He,at,R.colorSpace,R.isVideoTexture);te(de,R);let Ve;const Et=R.mipmaps,ut=R.isVideoTexture!==!0,zt=Ye.__version===void 0||ge===!0,Y=fe.dataReady,Be=T(R,we);if(R.isDepthTexture)lt=M(R.format===Zr,R.type),zt&&(ut?t.texStorage2D(i.TEXTURE_2D,1,lt,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,lt,we.width,we.height,0,He,at,null));else if(R.isDataTexture)if(Et.length>0){ut&&zt&&t.texStorage2D(i.TEXTURE_2D,Be,lt,Et[0].width,Et[0].height);for(let le=0,xe=Et.length;le<xe;le++)Ve=Et[le],ut?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ve.width,Ve.height,He,at,Ve.data):t.texImage2D(i.TEXTURE_2D,le,lt,Ve.width,Ve.height,0,He,at,Ve.data);R.generateMipmaps=!1}else ut?(zt&&t.texStorage2D(i.TEXTURE_2D,Be,lt,we.width,we.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,He,at,we.data)):t.texImage2D(i.TEXTURE_2D,0,lt,we.width,we.height,0,He,at,we.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ut&&zt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,lt,Et[0].width,Et[0].height,we.depth);for(let le=0,xe=Et.length;le<xe;le++)if(Ve=Et[le],R.format!==Hn)if(He!==null)if(ut){if(Y)if(R.layerUpdates.size>0){const Ne=xp(Ve.width,Ve.height,R.format,R.type);for(const ze of R.layerUpdates){const Tt=Ve.data.subarray(ze*Ne/Ve.data.BYTES_PER_ELEMENT,(ze+1)*Ne/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ze,Ve.width,Ve.height,1,He,Tt,0,0)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ve.width,Ve.height,we.depth,He,Ve.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,lt,Ve.width,Ve.height,we.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ve.width,Ve.height,we.depth,He,at,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,lt,Ve.width,Ve.height,we.depth,0,He,at,Ve.data)}else{ut&&zt&&t.texStorage2D(i.TEXTURE_2D,Be,lt,Et[0].width,Et[0].height);for(let le=0,xe=Et.length;le<xe;le++)Ve=Et[le],R.format!==Hn?He!==null?ut?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Ve.width,Ve.height,He,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,le,lt,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ve.width,Ve.height,He,at,Ve.data):t.texImage2D(i.TEXTURE_2D,le,lt,Ve.width,Ve.height,0,He,at,Ve.data)}else if(R.isDataArrayTexture)if(ut){if(zt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,lt,we.width,we.height,we.depth),Y)if(R.layerUpdates.size>0){const le=xp(we.width,we.height,R.format,R.type);for(const xe of R.layerUpdates){const Ne=we.data.subarray(xe*le/we.data.BYTES_PER_ELEMENT,(xe+1)*le/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,we.width,we.height,1,He,at,Ne)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,He,at,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,we.width,we.height,we.depth,0,He,at,we.data);else if(R.isData3DTexture)ut?(zt&&t.texStorage3D(i.TEXTURE_3D,Be,lt,we.width,we.height,we.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,He,at,we.data)):t.texImage3D(i.TEXTURE_3D,0,lt,we.width,we.height,we.depth,0,He,at,we.data);else if(R.isFramebufferTexture){if(zt)if(ut)t.texStorage2D(i.TEXTURE_2D,Be,lt,we.width,we.height);else{let le=we.width,xe=we.height;for(let Ne=0;Ne<Be;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,lt,le,xe,0,He,at,null),le>>=1,xe>>=1}}else if(Et.length>0){if(ut&&zt){const le=Fe(Et[0]);t.texStorage2D(i.TEXTURE_2D,Be,lt,le.width,le.height)}for(let le=0,xe=Et.length;le<xe;le++)Ve=Et[le],ut?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,He,at,Ve):t.texImage2D(i.TEXTURE_2D,le,lt,He,at,Ve);R.generateMipmaps=!1}else if(ut){if(zt){const le=Fe(we);t.texStorage2D(i.TEXTURE_2D,Be,lt,le.width,le.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,at,we)}else t.texImage2D(i.TEXTURE_2D,0,lt,He,at,we);y(R)&&_(de),Ye.__version=fe.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function $(B,R,ne){if(R.image.length!==6)return;const de=ve(B,R),ge=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ne);const fe=n.get(ge);if(ge.version!==fe.__version||de===!0){t.activeTexture(i.TEXTURE0+ne);const Ye=Nt.getPrimaries(Nt.workingColorSpace),Le=R.colorSpace===zi?null:Nt.getPrimaries(R.colorSpace),ke=R.colorSpace===zi||Ye===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const wt=R.isCompressedTexture||R.image[0].isCompressedTexture,we=R.image[0]&&R.image[0].isDataTexture,He=[];for(let xe=0;xe<6;xe++)!wt&&!we?He[xe]=w(R.image[xe],!0,r.maxCubemapSize):He[xe]=we?R.image[xe].image:R.image[xe],He[xe]=$e(R,He[xe]);const at=He[0],lt=s.convert(R.format,R.colorSpace),Ve=s.convert(R.type),Et=E(R.internalFormat,lt,Ve,R.colorSpace),ut=R.isVideoTexture!==!0,zt=fe.__version===void 0||de===!0,Y=ge.dataReady;let Be=T(R,at);te(i.TEXTURE_CUBE_MAP,R);let le;if(wt){ut&&zt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Et,at.width,at.height);for(let xe=0;xe<6;xe++){le=He[xe].mipmaps;for(let Ne=0;Ne<le.length;Ne++){const ze=le[Ne];R.format!==Hn?lt!==null?ut?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,ze.width,ze.height,lt,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,Et,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,ze.width,ze.height,lt,Ve,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,Et,ze.width,ze.height,0,lt,Ve,ze.data)}}}else{if(le=R.mipmaps,ut&&zt){le.length>0&&Be++;const xe=Fe(He[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Et,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){ut?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,He[xe].width,He[xe].height,lt,Ve,He[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Et,He[xe].width,He[xe].height,0,lt,Ve,He[xe].data);for(let Ne=0;Ne<le.length;Ne++){const Tt=le[Ne].image[xe].image;ut?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,Tt.width,Tt.height,lt,Ve,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,Et,Tt.width,Tt.height,0,lt,Ve,Tt.data)}}else{ut?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,lt,Ve,He[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Et,lt,Ve,He[xe]);for(let Ne=0;Ne<le.length;Ne++){const ze=le[Ne];ut?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,lt,Ve,ze.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,Et,lt,Ve,ze.image[xe])}}}y(R)&&_(i.TEXTURE_CUBE_MAP),fe.__version=ge.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function oe(B,R,ne,de,ge,fe){const Ye=s.convert(ne.format,ne.colorSpace),Le=s.convert(ne.type),ke=E(ne.internalFormat,Ye,Le,ne.colorSpace);if(!n.get(R).__hasExternalTextures){const we=Math.max(1,R.width>>fe),He=Math.max(1,R.height>>fe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,fe,ke,we,He,R.depth,0,Ye,Le,null):t.texImage2D(ge,fe,ke,we,He,0,Ye,Le,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Me(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ge,n.get(ne).__webglTexture,0,Ce(R)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ge,n.get(ne).__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(B,R,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,B),R.depthBuffer){const de=R.depthTexture,ge=de&&de.isDepthTexture?de.type:null,fe=M(R.stencilBuffer,ge),Ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=Ce(R);Me(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,fe,R.width,R.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,fe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,B)}else{const de=R.textures;for(let ge=0;ge<de.length;ge++){const fe=de[ge],Ye=s.convert(fe.format,fe.colorSpace),Le=s.convert(fe.type),ke=E(fe.internalFormat,Ye,Le,fe.colorSpace),wt=Ce(R);ne&&Me(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ke,R.width,R.height):Me(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,ke,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ke,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ee(R.depthTexture,0);const de=n.get(R.depthTexture).__webglTexture,ge=Ce(R);if(R.depthTexture.format===Ls)Me(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(R.depthTexture.format===Zr)Me(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ze(B){const R=n.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){const de=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),de){const ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,de.removeEventListener("dispose",ge)};de.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=de}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");ye(R.__webglFramebuffer,B)}else if(ne){R.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[de]),R.__webglDepthbuffer[de]===void 0)R.__webglDepthbuffer[de]=i.createRenderbuffer(),_e(R.__webglDepthbuffer[de],B,!1);else{const ge=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),_e(R.__webglDepthbuffer,B,!1);else{const de=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(B,R,ne){const de=n.get(B);R!==void 0&&oe(de.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Ze(B)}function Ke(B){const R=B.texture,ne=n.get(B),de=n.get(R);B.addEventListener("dispose",P);const ge=B.textures,fe=B.isWebGLCubeRenderTarget===!0,Ye=ge.length>1;if(Ye||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=R.version,o.memory.textures++),fe){ne.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer[Le]=[];for(let ke=0;ke<R.mipmaps.length;ke++)ne.__webglFramebuffer[Le][ke]=i.createFramebuffer()}else ne.__webglFramebuffer[Le]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Le=0;Le<R.mipmaps.length;Le++)ne.__webglFramebuffer[Le]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Le=0,ke=ge.length;Le<ke;Le++){const wt=n.get(ge[Le]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Me(B)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Le=0;Le<ge.length;Le++){const ke=ge[Le];ne.__webglColorRenderbuffer[Le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[Le]);const wt=s.convert(ke.format,ke.colorSpace),we=s.convert(ke.type),He=E(ke.internalFormat,wt,we,ke.colorSpace,B.isXRRenderTarget===!0),at=Ce(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,He,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Le])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),te(i.TEXTURE_CUBE_MAP,R);for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)oe(ne.__webglFramebuffer[Le][ke],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ke);else oe(ne.__webglFramebuffer[Le],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);y(R)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Le=0,ke=ge.length;Le<ke;Le++){const wt=ge[Le],we=n.get(wt);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),te(i.TEXTURE_2D,wt),oe(ne.__webglFramebuffer,B,wt,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,0),y(wt)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let Le=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Le=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,de.__webglTexture),te(Le,R),R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)oe(ne.__webglFramebuffer[ke],B,R,i.COLOR_ATTACHMENT0,Le,ke);else oe(ne.__webglFramebuffer,B,R,i.COLOR_ATTACHMENT0,Le,0);y(R)&&_(Le),t.unbindTexture()}B.depthBuffer&&Ze(B)}function nt(B){const R=B.textures;for(let ne=0,de=R.length;ne<de;ne++){const ge=R[ne];if(y(ge)){const fe=B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ye=n.get(ge).__webglTexture;t.bindTexture(fe,Ye),_(fe),t.unbindTexture()}}}const me=[],F=[];function Re(B){if(B.samples>0){if(Me(B)===!1){const R=B.textures,ne=B.width,de=B.height;let ge=i.COLOR_BUFFER_BIT;const fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(B),Le=R.length>1;if(Le)for(let ke=0;ke<R.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ke=0;ke<R.length;ke++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[ke]);const wt=n.get(R[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,ne,de,0,0,ne,de,ge,i.NEAREST),u===!0&&(me.length=0,F.length=0,me.push(i.COLOR_ATTACHMENT0+ke),B.depthBuffer&&B.resolveDepthBuffer===!1&&(me.push(fe),F.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Le)for(let ke=0;ke<R.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[ke]);const wt=n.get(R[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,wt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&u){const R=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ce(B){return Math.min(r.maxSamples,B.samples)}function Me(B){const R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pe(B){const R=o.render.frame;d.get(B)!==R&&(d.set(B,R),B.update())}function $e(B,R){const ne=B.colorSpace,de=B.format,ge=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==Hi&&ne!==zi&&(Nt.getTransfer(ne)===Gt?(de!==Hn||ge!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),R}function Fe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=C,this.setTexture2D=ee,this.setTexture2DArray=ue,this.setTexture3D=Q,this.setTextureCube=pe,this.rebindTextures=Te,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Me}function Mx(i,e){function t(n,r=zi){let s;const o=Nt.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Up)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ip)return i.BYTE;if(n===Lp)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===yh)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ks)return i.HALF_FLOAT;if(n===Dp)return i.ALPHA;if(n===Np)return i.RGB;if(n===Hn)return i.RGBA;if(n===Op)return i.LUMINANCE;if(n===Fp)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Bp)return i.RG;if(n===Eh)return i.RG_INTEGER;if(n===Th)return i.RGBA_INTEGER;if(n===Ba||n===za||n===ka||n===Ha)if(o===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===Bu||n===zu||n===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hu||n===Vu||n===Gu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hu||n===Vu)return o===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wu||n===Xu||n===ju||n===qu||n===Yu||n===Zu||n===Ku||n===Ju||n===Qu||n===$u||n===eh||n===th||n===nh||n===ih)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ju)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ku)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ju)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qu)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$u)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===rh||n===sh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Va)return o===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zp||n===oh||n===ah||n===lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Va)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class wx extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lo extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oA={type:"move"};class Lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const w of e.hand.values()){const y=t.getJointPose(w,n),_=this._getHandJoint(h,w);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=d.position.distanceTo(p.position),g=.02,x=.005;h.inputState.pinching&&m>g+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(oA)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Lo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const aA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lA=`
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

}`;class cA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Yt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:aA,fragmentShader:lA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uA extends _i{constructor(e,t){super();const n=this;let r=null,s=1,o=null,c="local-floor",u=1,h=null,d=null,p=null,m=null,g=null,x=null;const w=new cA,y=t.getContextAttributes();let _=null,E=null;const M=[],T=[],N=new he;let P=null;const I=new pn;I.layers.enable(1),I.viewport=new mt;const O=new pn;O.layers.enable(2),O.viewport=new mt;const G=[I,O],A=new wx;A.layers.enable(1),A.layers.enable(2);let C=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=M[$];return oe===void 0&&(oe=new Lf,M[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=M[$];return oe===void 0&&(oe=new Lf,M[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=M[$];return oe===void 0&&(oe=new Lf,M[$]=oe),oe.getHandSpace()};function q($){const oe=T.indexOf($.inputSource);if(oe===-1)return;const _e=M[oe];_e!==void 0&&(_e.update($.inputSource,$.frame,h||o),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function ee(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",ue);for(let $=0;$<M.length;$++){const oe=T[$];oe!==null&&(T[$]=null,M[$].disconnect(oe))}C=null,X=null,w.reset(),e.setRenderTarget(_),g=null,m=null,p=null,r=null,E=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){const oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new rn(g.framebufferWidth,g.framebufferHeight,{format:Hn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let oe=null,_e=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Zr:Ls,_e=y.stencil?Yr:Er);const Ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};p=new XRWebGLBinding(r,t),m=p.createProjectionLayer(Ze),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new rn(m.textureWidth,m.textureHeight,{format:Hn,type:mn,depthTexture:new Oo(m.textureWidth,m.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await r.requestReferenceSpace(c),Se.setContext(r),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ue($){for(let oe=0;oe<$.removed.length;oe++){const _e=$.removed[oe],ye=T.indexOf(_e);ye>=0&&(T[ye]=null,M[ye].disconnect(_e))}for(let oe=0;oe<$.added.length;oe++){const _e=$.added[oe];let ye=T.indexOf(_e);if(ye===-1){for(let Te=0;Te<M.length;Te++)if(Te>=T.length){T.push(_e),ye=Te;break}else if(T[Te]===null){T[Te]=_e,ye=Te;break}if(ye===-1)break}const Ze=M[ye];Ze&&Ze.connect(_e)}}const Q=new D,pe=new D;function U($,oe,_e){Q.setFromMatrixPosition(oe.matrixWorld),pe.setFromMatrixPosition(_e.matrixWorld);const ye=Q.distanceTo(pe),Ze=oe.projectionMatrix.elements,Te=_e.projectionMatrix.elements,Ke=Ze[14]/(Ze[10]-1),nt=Ze[14]/(Ze[10]+1),me=(Ze[9]+1)/Ze[5],F=(Ze[9]-1)/Ze[5],Re=(Ze[8]-1)/Ze[0],Ce=(Te[8]+1)/Te[0],Me=Ke*Re,Pe=Ke*Ce,$e=ye/(-Re+Ce),Fe=$e*-Re;if(oe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Fe),$.translateZ($e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ze[10]===-1)$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const B=Ke+$e,R=nt+$e,ne=Me-Fe,de=Pe+(ye-Fe),ge=me*nt/R*B,fe=F*nt/R*B;$.projectionMatrix.makePerspective(ne,de,ge,fe,B,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let oe=$.near,_e=$.far;w.texture!==null&&(w.depthNear>0&&(oe=w.depthNear),w.depthFar>0&&(_e=w.depthFar)),A.near=O.near=I.near=oe,A.far=O.far=I.far=_e,(C!==A.near||X!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,X=A.far);const ye=$.parent,Ze=A.cameras;V(A,ye);for(let Te=0;Te<Ze.length;Te++)V(Ze[Te],ye);Ze.length===2?U(A,I,O):A.projectionMatrix.copy(I.projectionMatrix),H($,A,ye)};function H($,oe,_e){_e===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function($){u=$,m!==null&&(m.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let te=null;function ve($,oe){if(d=oe.getViewerPose(h||o),x=oe,d!==null){const _e=d.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let ye=!1;_e.length!==A.cameras.length&&(A.cameras.length=0,ye=!0);for(let Te=0;Te<_e.length;Te++){const Ke=_e[Te];let nt=null;if(g!==null)nt=g.getViewport(Ke);else{const F=p.getViewSubImage(m,Ke);nt=F.viewport,Te===0&&(e.setRenderTargetTextures(E,F.colorTexture,m.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(E))}let me=G[Te];me===void 0&&(me=new pn,me.layers.enable(Te),me.viewport=new mt,G[Te]=me),me.matrix.fromArray(Ke.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ke.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(nt.x,nt.y,nt.width,nt.height),Te===0&&(A.matrix.copy(me.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ye===!0&&A.cameras.push(me)}const Ze=r.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")){const Te=p.getDepthInformation(_e[0]);Te&&Te.isValid&&Te.texture&&w.init(e,Te,r.renderState)}}for(let _e=0;_e<M.length;_e++){const ye=T[_e],Ze=M[_e];ye!==null&&Ze!==void 0&&Ze.update(ye,oe,h||o)}te&&te($,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),x=null}const Se=new vx;Se.setAnimationLoop(ve),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}}const vs=new vi,hA=new rt;function dA(i,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,px(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function r(y,_,E,M,T){_.isMeshBasicMaterial||_.isMeshLambertMaterial?s(y,_):_.isMeshToonMaterial?(s(y,_),p(y,_)):_.isMeshPhongMaterial?(s(y,_),d(y,_)):_.isMeshStandardMaterial?(s(y,_),m(y,_),_.isMeshPhysicalMaterial&&g(y,_,T)):_.isMeshMatcapMaterial?(s(y,_),x(y,_)):_.isMeshDepthMaterial?s(y,_):_.isMeshDistanceMaterial?(s(y,_),w(y,_)):_.isMeshNormalMaterial?s(y,_):_.isLineBasicMaterial?(o(y,_),_.isLineDashedMaterial&&c(y,_)):_.isPointsMaterial?u(y,_,E,M):_.isSpriteMaterial?h(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===ln&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===ln&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const E=e.get(_),M=E.envMap,T=E.envMapRotation;M&&(y.envMap.value=M,vs.copy(T),vs.x*=-1,vs.y*=-1,vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),y.envMapRotation.value.setFromMatrix4(hA.makeRotationFromEuler(vs)),y.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function o(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function c(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function u(y,_,E,M){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*E,y.scale.value=M*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function d(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function p(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function g(y,_,E){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function w(y,_){const E=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fA(i,e,t,n){let r={},s={},o=[];const c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(E,M){const T=M.program;n.uniformBlockBinding(E,T)}function h(E,M){let T=r[E.id];T===void 0&&(x(E),T=d(E),r[E.id]=T,E.addEventListener("dispose",y));const N=M.program;n.updateUBOMapping(E,N);const P=e.render.frame;s[E.id]!==P&&(m(E),s[E.id]=P)}function d(E){const M=p();E.__bindingPointIndex=M;const T=i.createBuffer(),N=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,N,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function p(){for(let E=0;E<c;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){const M=r[E.id],T=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,I=T.length;P<I;P++){const O=Array.isArray(T[P])?T[P]:[T[P]];for(let G=0,A=O.length;G<A;G++){const C=O[G];if(g(C,P,G,N)===!0){const X=C.__offset,q=Array.isArray(C.value)?C.value:[C.value];let ee=0;for(let ue=0;ue<q.length;ue++){const Q=q[ue],pe=w(Q);typeof Q=="number"||typeof Q=="boolean"?(C.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,X+ee,C.__data)):Q.isMatrix3?(C.__data[0]=Q.elements[0],C.__data[1]=Q.elements[1],C.__data[2]=Q.elements[2],C.__data[3]=0,C.__data[4]=Q.elements[3],C.__data[5]=Q.elements[4],C.__data[6]=Q.elements[5],C.__data[7]=0,C.__data[8]=Q.elements[6],C.__data[9]=Q.elements[7],C.__data[10]=Q.elements[8],C.__data[11]=0):(Q.toArray(C.__data,ee),ee+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,M,T,N){const P=E.value,I=M+"_"+T;if(N[I]===void 0)return typeof P=="number"||typeof P=="boolean"?N[I]=P:N[I]=P.clone(),!0;{const O=N[I];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return N[I]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function x(E){const M=E.uniforms;let T=0;const N=16;for(let I=0,O=M.length;I<O;I++){const G=Array.isArray(M[I])?M[I]:[M[I]];for(let A=0,C=G.length;A<C;A++){const X=G[A],q=Array.isArray(X.value)?X.value:[X.value];for(let ee=0,ue=q.length;ee<ue;ee++){const Q=q[ee],pe=w(Q),U=T%N,V=U%pe.boundary,H=U+V;T+=V,H!==0&&N-H<pe.storage&&(T+=N-H),X.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=pe.storage}}}const P=T%N;return P>0&&(T+=N-P),E.__size=T,E.__cache={},this}function w(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function y(E){const M=E.target;M.removeEventListener("dispose",y);const T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function _(){for(const E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:u,update:h,dispose:_}}class Ex{constructor(e={}){const{canvas:t=ux(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),x=new Int32Array(4);let w=null,y=null;const _=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=ki,this.toneMappingExposure=1;const M=this;let T=!1,N=0,P=0,I=null,O=-1,G=null;const A=new mt,C=new mt;let X=null;const q=new Ae(0);let ee=0,ue=t.width,Q=t.height,pe=1,U=null,V=null;const H=new mt(0,0,ue,Q),te=new mt(0,0,ue,Q);let ve=!1;const Se=new xl;let $=!1,oe=!1;const _e=new rt,ye=new rt,Ze=new D,Te=new mt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function me(){return I===null?pe:1}let F=n;function Re(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jr}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ze,!1),F===null){const Z="webgl2";if(F=Re(Z,L),F===null)throw Re(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ce,Me,Pe,$e,Fe,B,R,ne,de,ge,fe,Ye,Le,ke,wt,we,He,at,lt,Ve,Et,ut,zt,Y;function Be(){Ce=new xT(F),Ce.init(),ut=new Mx(F,Ce),Me=new fT(F,Ce,e,ut),Pe=new $b(F),Me.reverseDepthBuffer&&Pe.buffers.depth.setReversed(!0),$e=new MT(F),Fe=new kb,B=new sA(F,Ce,Pe,Fe,Me,ut,$e),R=new mT(M),ne=new _T(M),de=new R1(F),zt=new hT(F,de),ge=new yT(F,de,$e,zt),fe=new ET(F,ge,de,$e),lt=new wT(F,Me,B),we=new pT(Fe),Ye=new zb(M,R,ne,Ce,Me,zt,we),Le=new dA(M,Fe),ke=new Vb,wt=new Yb(Ce),at=new uT(M,R,ne,Pe,fe,m,u),He=new Jb(M,fe,Me),Y=new fA(F,$e,Me,Pe),Ve=new dT(F,Ce,$e),Et=new ST(F,Ce,$e),$e.programs=Ye.programs,M.capabilities=Me,M.extensions=Ce,M.properties=Fe,M.renderLists=ke,M.shadowMap=He,M.state=Pe,M.info=$e}Be();const le=new uA(M,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const L=Ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(L){L!==void 0&&(pe=L,this.setSize(ue,Q,!1))},this.getSize=function(L){return L.set(ue,Q)},this.setSize=function(L,Z,re=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=L,Q=Z,t.width=Math.floor(L*pe),t.height=Math.floor(Z*pe),re===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(ue*pe,Q*pe).floor()},this.setDrawingBufferSize=function(L,Z,re){ue=L,Q=Z,pe=re,t.width=Math.floor(L*re),t.height=Math.floor(Z*re),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(H)},this.setViewport=function(L,Z,re,se){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,Z,re,se),Pe.viewport(A.copy(H).multiplyScalar(pe).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,Z,re,se){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,Z,re,se),Pe.scissor(C.copy(te).multiplyScalar(pe).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(L){Pe.setScissorTest(ve=L)},this.setOpaqueSort=function(L){U=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(L=!0,Z=!0,re=!0){let se=0;if(L){let J=!1;if(I!==null){const be=I.texture.format;J=be===Th||be===Eh||be===ml}if(J){const be=I.texture.type,Oe=be===mn||be===Er||be===Fo||be===Yr||be===Sh||be===Mh,Ge=at.getClearColor(),We=at.getClearAlpha(),st=Ge.r,ot=Ge.g,Je=Ge.b;Oe?(g[0]=st,g[1]=ot,g[2]=Je,g[3]=We,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=st,x[1]=ot,x[2]=Je,x[3]=We,F.clearBufferiv(F.COLOR,0,x))}else se|=F.COLOR_BUFFER_BIT}Z&&(se|=F.DEPTH_BUFFER_BIT,F.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),re&&(se|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ke.dispose(),wt.dispose(),Fe.dispose(),R.dispose(),ne.dispose(),fe.dispose(),zt.dispose(),Y.dispose(),Ye.dispose(),le.dispose(),le.removeEventListener("sessionstart",bl),le.removeEventListener("sessionend",Al),ar.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const L=$e.autoReset,Z=He.enabled,re=He.autoUpdate,se=He.needsUpdate,J=He.type;Be(),$e.autoReset=L,He.enabled=Z,He.autoUpdate=re,He.needsUpdate=se,He.type=J}function ze(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Tt(L){const Z=L.target;Z.removeEventListener("dispose",Tt),Zt(Z)}function Zt(L){In(L),Fe.remove(L)}function In(L){const Z=Fe.get(L).programs;Z!==void 0&&(Z.forEach(function(re){Ye.releaseProgram(re)}),L.isShaderMaterial&&Ye.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,re,se,J,be){Z===null&&(Z=Ke);const Oe=J.isMesh&&J.matrixWorld.determinant()<0,Ge=Kh(L,Z,re,se,J);Pe.setMaterial(se,Oe);let We=re.index,st=1;if(se.wireframe===!0){if(We=ge.getWireframeAttribute(re),We===void 0)return;st=2}const ot=re.drawRange,Je=re.attributes.position;let Rt=ot.start*st,It=(ot.start+ot.count)*st;be!==null&&(Rt=Math.max(Rt,be.start*st),It=Math.min(It,(be.start+be.count)*st)),We!==null?(Rt=Math.max(Rt,0),It=Math.min(It,We.count)):Je!=null&&(Rt=Math.max(Rt,0),It=Math.min(It,Je.count));const Ft=It-Rt;if(Ft<0||Ft===1/0)return;zt.setup(J,se,Ge,re,We);let xt,et=Ve;if(We!==null&&(xt=de.get(We),et=Et,et.setIndex(xt)),J.isMesh)se.wireframe===!0?(Pe.setLineWidth(se.wireframeLinewidth*me()),et.setMode(F.LINES)):et.setMode(F.TRIANGLES);else if(J.isLine){let je=se.linewidth;je===void 0&&(je=1),Pe.setLineWidth(je*me()),J.isLineSegments?et.setMode(F.LINES):J.isLineLoop?et.setMode(F.LINE_LOOP):et.setMode(F.LINE_STRIP)}else J.isPoints?et.setMode(F.POINTS):J.isSprite&&et.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)et.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))et.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const je=J._multiDrawStarts,At=J._multiDrawCounts,ct=J._multiDrawCount,dn=We?de.get(We).bytesPerElement:1,ai=Fe.get(se).currentProgram.getUniforms();for(let kt=0;kt<ct;kt++)ai.setValue(F,"_gl_DrawID",kt),et.render(je[kt]/dn,At[kt])}else if(J.isInstancedMesh)et.renderInstances(Rt,Ft,J.count);else if(re.isInstancedBufferGeometry){const je=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,At=Math.min(re.instanceCount,je);et.renderInstances(Rt,Ft,At)}else et.render(Rt,Ft)};function bt(L,Z,re){L.transparent===!0&&L.side===zn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,qs(L,Z,re),L.side=sr,L.needsUpdate=!0,qs(L,Z,re),L.side=zn):qs(L,Z,re)}this.compile=function(L,Z,re=null){re===null&&(re=L),y=wt.get(re),y.init(Z),E.push(y),re.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),L!==re&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights();const se=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const be=J.material;if(be)if(Array.isArray(be))for(let Oe=0;Oe<be.length;Oe++){const Ge=be[Oe];bt(Ge,re,J),se.add(Ge)}else bt(be,re,J),se.add(be)}),E.pop(),y=null,se},this.compileAsync=function(L,Z,re=null){const se=this.compile(L,Z,re);return new Promise(J=>{function be(){if(se.forEach(function(Oe){Fe.get(Oe).currentProgram.isReady()&&se.delete(Oe)}),se.size===0){J(L);return}setTimeout(be,10)}Ce.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Tn=null;function yi(L){Tn&&Tn(L)}function bl(){ar.stop()}function Al(){ar.start()}const ar=new vx;ar.setAnimationLoop(yi),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(L){Tn=L,le.setAnimationLoop(L),L===null?ar.stop():ar.start()},le.addEventListener("sessionstart",bl),le.addEventListener("sessionend",Al),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Z),Z=le.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,Z,I),y=wt.get(L,E.length),y.init(Z),E.push(y),ye.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Se.setFromProjectionMatrix(ye),oe=this.localClippingEnabled,$=we.init(this.clippingPlanes,oe),w=ke.get(L,_.length),w.init(),_.push(w),le.enabled===!0&&le.isPresenting===!0){const be=M.xr.getDepthSensingMesh();be!==null&&Xs(be,Z,-1/0,M.sortObjects)}Xs(L,Z,0,M.sortObjects),w.finish(),M.sortObjects===!0&&w.sort(U,V),nt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nt&&at.addToRenderList(w,L),this.info.render.frame++,$===!0&&we.beginShadows();const re=y.state.shadowsArray;He.render(re,L,Z),$===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=w.opaque,J=w.transmissive;if(y.setupLights(),Z.isArrayCamera){const be=Z.cameras;if(J.length>0)for(let Oe=0,Ge=be.length;Oe<Ge;Oe++){const We=be[Oe];Cl(se,J,L,We)}nt&&at.render(L);for(let Oe=0,Ge=be.length;Oe<Ge;Oe++){const We=be[Oe];js(w,L,We,We.viewport)}}else J.length>0&&Cl(se,J,L,Z),nt&&at.render(L),js(w,L,Z);I!==null&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(M,L,Z),zt.resetDefaultState(),O=-1,G=null,E.pop(),E.length>0?(y=E[E.length-1],$===!0&&we.setGlobalState(M.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?w=_[_.length-1]:w=null};function Xs(L,Z,re,se){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Se.intersectsSprite(L)){se&&Te.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ye);const Oe=fe.update(L),Ge=L.material;Ge.visible&&w.push(L,Oe,Ge,re,Te.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Se.intersectsObject(L))){const Oe=fe.update(L),Ge=L.material;if(se&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Te.copy(L.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Te.copy(Oe.boundingSphere.center)),Te.applyMatrix4(L.matrixWorld).applyMatrix4(ye)),Array.isArray(Ge)){const We=Oe.groups;for(let st=0,ot=We.length;st<ot;st++){const Je=We[st],Rt=Ge[Je.materialIndex];Rt&&Rt.visible&&w.push(L,Oe,Rt,re,Te.z,Je)}}else Ge.visible&&w.push(L,Oe,Ge,re,Te.z,null)}}const be=L.children;for(let Oe=0,Ge=be.length;Oe<Ge;Oe++)Xs(be[Oe],Z,re,se)}function js(L,Z,re,se){const J=L.opaque,be=L.transmissive,Oe=L.transparent;y.setupLightsView(re),$===!0&&we.setGlobalState(M.clippingPlanes,re),se&&Pe.viewport(A.copy(se)),J.length>0&&Wi(J,Z,re),be.length>0&&Wi(be,Z,re),Oe.length>0&&Wi(Oe,Z,re),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Cl(L,Z,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[se.id]===void 0&&(y.state.transmissionRenderTarget[se.id]=new rn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?ks:mn,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));const be=y.state.transmissionRenderTarget[se.id],Oe=se.viewport||A;be.setSize(Oe.z,Oe.w);const Ge=M.getRenderTarget();M.setRenderTarget(be),M.getClearColor(q),ee=M.getClearAlpha(),ee<1&&M.setClearColor(16777215,.5),M.clear(),nt&&at.render(re);const We=M.toneMapping;M.toneMapping=ki;const st=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),y.setupLightsView(se),$===!0&&we.setGlobalState(M.clippingPlanes,se),Wi(L,re,se),B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Je=0,Rt=Z.length;Je<Rt;Je++){const It=Z[Je],Ft=It.object,xt=It.geometry,et=It.material,je=It.group;if(et.side===zn&&Ft.layers.test(se.layers)){const At=et.side;et.side=ln,et.needsUpdate=!0,Rl(Ft,re,se,xt,et,je),et.side=At,et.needsUpdate=!0,ot=!0}}ot===!0&&(B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be))}M.setRenderTarget(Ge),M.setClearColor(q,ee),st!==void 0&&(se.viewport=st),M.toneMapping=We}function Wi(L,Z,re){const se=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,be=L.length;J<be;J++){const Oe=L[J],Ge=Oe.object,We=Oe.geometry,st=se===null?Oe.material:se,ot=Oe.group;Ge.layers.test(re.layers)&&Rl(Ge,Z,re,We,st,ot)}}function Rl(L,Z,re,se,J,be){L.onBeforeRender(M,Z,re,se,J,be),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(M,Z,re,se,L,be),J.transparent===!0&&J.side===zn&&J.forceSinglePass===!1?(J.side=ln,J.needsUpdate=!0,M.renderBufferDirect(re,Z,se,J,L,be),J.side=sr,J.needsUpdate=!0,M.renderBufferDirect(re,Z,se,J,L,be),J.side=zn):M.renderBufferDirect(re,Z,se,J,L,be),L.onAfterRender(M,Z,re,se,J,be)}function qs(L,Z,re){Z.isScene!==!0&&(Z=Ke);const se=Fe.get(L),J=y.state.lights,be=y.state.shadowsArray,Oe=J.state.version,Ge=Ye.getParameters(L,J.state,be,Z,re),We=Ye.getProgramCacheKey(Ge);let st=se.programs;se.environment=L.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(L.isMeshStandardMaterial?ne:R).get(L.envMap||se.environment),se.envMapRotation=se.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",Tt),st=new Map,se.programs=st);let ot=st.get(We);if(ot!==void 0){if(se.currentProgram===ot&&se.lightsStateVersion===Oe)return Il(L,Ge),ot}else Ge.uniforms=Ye.getUniforms(L),L.onBeforeCompile(Ge,M),ot=Ye.acquireProgram(Ge,We),st.set(We,ot),se.uniforms=Ge.uniforms;const Je=se.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=we.uniform),Il(L,Ge),se.needsLights=Qh(L),se.lightsStateVersion=Oe,se.needsLights&&(Je.ambientLightColor.value=J.state.ambient,Je.lightProbe.value=J.state.probe,Je.directionalLights.value=J.state.directional,Je.directionalLightShadows.value=J.state.directionalShadow,Je.spotLights.value=J.state.spot,Je.spotLightShadows.value=J.state.spotShadow,Je.rectAreaLights.value=J.state.rectArea,Je.ltc_1.value=J.state.rectAreaLTC1,Je.ltc_2.value=J.state.rectAreaLTC2,Je.pointLights.value=J.state.point,Je.pointLightShadows.value=J.state.pointShadow,Je.hemisphereLights.value=J.state.hemi,Je.directionalShadowMap.value=J.state.directionalShadowMap,Je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Je.spotShadowMap.value=J.state.spotShadowMap,Je.spotLightMatrix.value=J.state.spotLightMatrix,Je.spotLightMap.value=J.state.spotLightMap,Je.pointShadowMap.value=J.state.pointShadowMap,Je.pointShadowMatrix.value=J.state.pointShadowMatrix),se.currentProgram=ot,se.uniformsList=null,ot}function Pl(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=bu.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Il(L,Z){const re=Fe.get(L);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function Kh(L,Z,re,se,J){Z.isScene!==!0&&(Z=Ke),B.resetTextureUnits();const be=Z.fog,Oe=se.isMeshStandardMaterial?Z.environment:null,Ge=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Hi,We=(se.isMeshStandardMaterial?ne:R).get(se.envMap||Oe),st=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ot=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Je=!!re.morphAttributes.position,Rt=!!re.morphAttributes.normal,It=!!re.morphAttributes.color;let Ft=ki;se.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const xt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,et=xt!==void 0?xt.length:0,je=Fe.get(se),At=y.state.lights;if($===!0&&(oe===!0||L!==G)){const Xn=L===G&&se.id===O;we.setState(se,L,Xn)}let ct=!1;se.version===je.__version?(je.needsLights&&je.lightsStateVersion!==At.state.version||je.outputColorSpace!==Ge||J.isBatchedMesh&&je.batching===!1||!J.isBatchedMesh&&je.batching===!0||J.isBatchedMesh&&je.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&je.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&je.instancing===!1||!J.isInstancedMesh&&je.instancing===!0||J.isSkinnedMesh&&je.skinning===!1||!J.isSkinnedMesh&&je.skinning===!0||J.isInstancedMesh&&je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&je.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&je.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&je.instancingMorph===!1&&J.morphTexture!==null||je.envMap!==We||se.fog===!0&&je.fog!==be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==we.numPlanes||je.numIntersection!==we.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==ot||je.morphTargets!==Je||je.morphNormals!==Rt||je.morphColors!==It||je.toneMapping!==Ft||je.morphTargetsCount!==et)&&(ct=!0):(ct=!0,je.__version=se.version);let dn=je.currentProgram;ct===!0&&(dn=qs(se,Z,J));let ai=!1,kt=!1,br=!1;const Xt=dn.getUniforms(),Ii=je.uniforms;if(Pe.useProgram(dn.program)&&(ai=!0,kt=!0,br=!0),se.id!==O&&(O=se.id,kt=!0),ai||G!==L){Me.reverseDepthBuffer?(_e.copy(L.projectionMatrix),$M(_e),e1(_e),Xt.setValue(F,"projectionMatrix",_e)):Xt.setValue(F,"projectionMatrix",L.projectionMatrix),Xt.setValue(F,"viewMatrix",L.matrixWorldInverse);const Xn=Xt.map.cameraPosition;Xn!==void 0&&Xn.setValue(F,Ze.setFromMatrixPosition(L.matrixWorld)),Me.logarithmicDepthBuffer&&Xt.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Xt.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,kt=!0,br=!0)}if(J.isSkinnedMesh){Xt.setOptional(F,J,"bindMatrix"),Xt.setOptional(F,J,"bindMatrixInverse");const Xn=J.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Xt.setValue(F,"boneTexture",Xn.boneTexture,B))}J.isBatchedMesh&&(Xt.setOptional(F,J,"batchingTexture"),Xt.setValue(F,"batchingTexture",J._matricesTexture,B),Xt.setOptional(F,J,"batchingIdTexture"),Xt.setValue(F,"batchingIdTexture",J._indirectTexture,B),Xt.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Xt.setValue(F,"batchingColorTexture",J._colorsTexture,B));const Ar=re.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&lt.update(J,re,dn),(kt||je.receiveShadow!==J.receiveShadow)&&(je.receiveShadow=J.receiveShadow,Xt.setValue(F,"receiveShadow",J.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Ii.envMap.value=We,Ii.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Z.environment!==null&&(Ii.envMapIntensity.value=Z.environmentIntensity),kt&&(Xt.setValue(F,"toneMappingExposure",M.toneMappingExposure),je.needsLights&&Jh(Ii,br),be&&se.fog===!0&&Le.refreshFogUniforms(Ii,be),Le.refreshMaterialUniforms(Ii,se,pe,Q,y.state.transmissionRenderTarget[L.id]),bu.upload(F,Pl(je),Ii,B)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(bu.upload(F,Pl(je),Ii,B),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Xt.setValue(F,"center",J.center),Xt.setValue(F,"modelViewMatrix",J.modelViewMatrix),Xt.setValue(F,"normalMatrix",J.normalMatrix),Xt.setValue(F,"modelMatrix",J.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Xn=se.uniformsGroups;for(let jn=0,$h=Xn.length;jn<$h;jn++){const Ll=Xn[jn];Y.update(Ll,dn),Y.bind(Ll,dn)}}return dn}function Jh(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Qh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,Z,re){Fe.get(L.texture).__webglTexture=Z,Fe.get(L.depthTexture).__webglTexture=re;const se=Fe.get(L);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const re=Fe.get(L);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,re=0){I=L,N=Z,P=re;let se=!0,J=null,be=!1,Oe=!1;if(L){const We=Fe.get(L);if(We.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(F.FRAMEBUFFER,null),se=!1;else if(We.__webglFramebuffer===void 0)B.setupRenderTarget(L);else if(We.__hasExternalTextures)B.rebindTextures(L,Fe.get(L.texture).__webglTexture,Fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Je=L.depthTexture;if(We.__boundDepthTexture!==Je){if(Je!==null&&Fe.has(Je)&&(L.width!==Je.image.width||L.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(L)}}const st=L.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Oe=!0);const ot=Fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ot[Z])?J=ot[Z][re]:J=ot[Z],be=!0):L.samples>0&&B.useMultisampledRTT(L)===!1?J=Fe.get(L).__webglMultisampledFramebuffer:Array.isArray(ot)?J=ot[re]:J=ot,A.copy(L.viewport),C.copy(L.scissor),X=L.scissorTest}else A.copy(H).multiplyScalar(pe).floor(),C.copy(te).multiplyScalar(pe).floor(),X=ve;if(Pe.bindFramebuffer(F.FRAMEBUFFER,J)&&se&&Pe.drawBuffers(L,J),Pe.viewport(A),Pe.scissor(C),Pe.setScissorTest(X),be){const We=Fe.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,We.__webglTexture,re)}else if(Oe){const We=Fe.get(L.texture),st=Z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,re||0,st)}O=-1},this.readRenderTargetPixels=function(L,Z,re,se,J,be,Oe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){Pe.bindFramebuffer(F.FRAMEBUFFER,Ge);try{const We=L.texture,st=We.format,ot=We.type;if(!Me.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-se&&re>=0&&re<=L.height-J&&F.readPixels(Z,re,se,J,ut.convert(st),ut.convert(ot),be)}finally{const We=I!==null?Fe.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(L,Z,re,se,J,be,Oe){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){const We=L.texture,st=We.format,ot=We.type;if(!Me.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-se&&re>=0&&re<=L.height-J){Pe.bindFramebuffer(F.FRAMEBUFFER,Ge);const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(Z,re,se,J,ut.convert(st),ut.convert(ot),0);const Rt=I!==null?Fe.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,Rt);const It=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await QM(F,It,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.deleteBuffer(Je),F.deleteSync(It),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,re=0){L.isTexture!==!0&&(Tu("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const se=Math.pow(2,-re),J=Math.floor(L.image.width*se),be=Math.floor(L.image.height*se),Oe=Z!==null?Z.x:0,Ge=Z!==null?Z.y:0;B.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,re,0,0,Oe,Ge,J,be),Pe.unbindTexture()},this.copyTextureToTexture=function(L,Z,re=null,se=null,J=0){L.isTexture!==!0&&(Tu("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1],Z=arguments[2],J=arguments[3]||0,re=null);let be,Oe,Ge,We,st,ot;re!==null?(be=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Ge=re.min.x,We=re.min.y):(be=L.image.width,Oe=L.image.height,Ge=0,We=0),se!==null?(st=se.x,ot=se.y):(st=0,ot=0);const Je=ut.convert(Z.format),Rt=ut.convert(Z.type);B.setTexture2D(Z,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const It=F.getParameter(F.UNPACK_ROW_LENGTH),Ft=F.getParameter(F.UNPACK_IMAGE_HEIGHT),xt=F.getParameter(F.UNPACK_SKIP_PIXELS),et=F.getParameter(F.UNPACK_SKIP_ROWS),je=F.getParameter(F.UNPACK_SKIP_IMAGES),At=L.isCompressedTexture?L.mipmaps[J]:L.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,J,st,ot,be,Oe,Je,Rt,At.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,J,st,ot,At.width,At.height,Je,At.data):F.texSubImage2D(F.TEXTURE_2D,J,st,ot,be,Oe,Je,Rt,At),F.pixelStorei(F.UNPACK_ROW_LENGTH,It),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xt),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,je),J===0&&Z.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Pe.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,re=null,se=null,J=0){L.isTexture!==!0&&(Tu("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,L=arguments[2],Z=arguments[3],J=arguments[4]||0);let be,Oe,Ge,We,st,ot,Je,Rt,It;const Ft=L.isCompressedTexture?L.mipmaps[J]:L.image;re!==null?(be=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Ge=re.max.z-re.min.z,We=re.min.x,st=re.min.y,ot=re.min.z):(be=Ft.width,Oe=Ft.height,Ge=Ft.depth,We=0,st=0,ot=0),se!==null?(Je=se.x,Rt=se.y,It=se.z):(Je=0,Rt=0,It=0);const xt=ut.convert(Z.format),et=ut.convert(Z.type);let je;if(Z.isData3DTexture)B.setTexture3D(Z,0),je=F.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)B.setTexture2DArray(Z,0),je=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const At=F.getParameter(F.UNPACK_ROW_LENGTH),ct=F.getParameter(F.UNPACK_IMAGE_HEIGHT),dn=F.getParameter(F.UNPACK_SKIP_PIXELS),ai=F.getParameter(F.UNPACK_SKIP_ROWS),kt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,We),F.pixelStorei(F.UNPACK_SKIP_ROWS,st),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ot),L.isDataTexture||L.isData3DTexture?F.texSubImage3D(je,J,Je,Rt,It,be,Oe,Ge,xt,et,Ft.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(je,J,Je,Rt,It,be,Oe,Ge,xt,Ft.data):F.texSubImage3D(je,J,Je,Rt,It,be,Oe,Ge,xt,et,Ft),F.pixelStorei(F.UNPACK_ROW_LENGTH,At),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),F.pixelStorei(F.UNPACK_SKIP_PIXELS,dn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ai),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt),J===0&&Z.generateMipmaps&&F.generateMipmap(je),Pe.unbindTexture()},this.initRenderTarget=function(L){Fe.get(L).__webglFramebuffer===void 0&&B.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?B.setTextureCube(L,0):L.isData3DTexture?B.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?B.setTexture2DArray(L,0):B.setTexture2D(L,0),Pe.unbindTexture()},this.resetState=function(){N=0,P=0,I=null,Pe.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ah?"display-p3":"srgb",t.unpackColorSpace=Nt.workingColorSpace===gl?"display-p3":"srgb"}}class Ph{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new Ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ih{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new Ih(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}let sl=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};class Lh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zn=new D;class mi{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zp extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yo;const ya=new D,So=new D,Mo=new D,wo=new he,Sa=new he,Tx=new rt,Xc=new D,Ma=new D,jc=new D,jv=new he,Uf=new he,qv=new he;class bx extends Ct{constructor(e=new Zp){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lh(t,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new mi(n,3,0,!1)),yo.setAttribute("uv",new mi(n,2,3,!1))}this.geometry=yo,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),Tx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-Mo.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;qc(Xc.set(-.5,-.5,0),Mo,o,So,r,s),qc(Ma.set(.5,-.5,0),Mo,o,So,r,s),qc(jc.set(.5,.5,0),Mo,o,So,r,s),jv.set(0,0),Uf.set(1,0),qv.set(1,1);let c=e.ray.intersectTriangle(Xc,Ma,jc,!1,ya);if(c===null&&(qc(Ma.set(-.5,.5,0),Mo,o,So,r,s),Uf.set(0,1),c=e.ray.intersectTriangle(Xc,jc,Ma,!1,ya),c===null))return;const u=e.ray.origin.distanceTo(ya);u<e.near||u>e.far||t.push({distance:u,point:ya.clone(),uv:ri.getInterpolation(ya,Xc,Ma,jc,jv,Uf,qv,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qc(i,e,t,n,r,s){wo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Sa.x=s*wo.x-r*wo.y,Sa.y=r*wo.x+s*wo.y):Sa.copy(wo),i.copy(e),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(Tx)}const Yc=new D,Yv=new D;class Ax extends Ct{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,r=t.length;n<r;n++){const s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const r=this.levels;let s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Yc.setFromMatrixPosition(this.matrixWorld);const r=e.ray.origin.distanceTo(Yc);this.getObjectForDistance(r).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Yc.setFromMatrixPosition(e.matrixWorld),Yv.setFromMatrixPosition(this.matrixWorld);const n=Yc.distanceTo(Yv)/e.zoom;t[0].object.visible=!0;let r,s;for(r=1,s=t.length;r<s;r++){let o=t[r].distance;if(t[r].object.visible&&(o-=o*t[r].hysteresis),n>=o)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let r=0,s=n.length;r<s;r++){const o=n[r];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const Zv=new D,Kv=new mt,Jv=new mt,pA=new D,Qv=new rt,Zc=new D,Df=new wn,$v=new rt,Nf=new Wo;class Cx extends nn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pp,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Df.copy(this.boundingSphere),Df.applyMatrix4(r),e.ray.intersectsSphere(Df)!==!1&&($v.copy(r).invert(),Nf.copy(e.ray).applyMatrix4($v),!(this.boundingBox!==null&&Nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===K_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;Kv.fromBufferAttribute(r.attributes.skinIndex,e),Jv.fromBufferAttribute(r.attributes.skinWeight,e),Zv.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Jv.getComponent(s);if(o!==0){const c=Kv.getComponent(s);Qv.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(pA.copy(Zv).applyMatrix4(Qv),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Kp extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ir extends Yt{constructor(e=null,t=1,n=1,r,s,o,c,u,h=tn,d=tn,p,m){super(null,o,c,u,h,d,r,s,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const e0=new rt,mA=new rt;class Uh{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const c=e[s]?e[s].matrixWorld:mA;e0.multiplyMatrices(c,t[s]),e0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Uh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ir(t,e,e,Hn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Kp),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const c=n[r];e.boneInverses.push(c.toArray())}return e}}class ko extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Eo=new rt,t0=new rt,Kc=[],n0=new Mn,gA=new rt,wa=new nn,Ea=new wn;class Rx extends nn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,gA)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eo),n0.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(n0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eo),Ea.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Eo),t0.multiplyMatrices(n,Eo),wa.matrixWorld=t0,wa.raycast(e,Kc);for(let o=0,c=Kc.length;o<c;o++){const u=Kc[o];u.instanceId=s,u.object=this,t.push(u)}Kc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(r*this.count),r,this.count,wh,kn));const s=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const c=this.geometry.morphTargetsRelative?1:1-o,u=r*e;s[u]=c,s.set(n,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function vA(i,e){return i.z-e.z}function _A(i,e){return e.z-i.z}class xA{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n){const r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const o=r[this.index];s.push(o),this.index++,o.start=e.start,o.count=e.count,o.z=t,o.index=n}reset(){this.list.length=0,this.index=0}}const Vr=new rt,Of=new rt,yA=new rt,SA=new Ae(1,1,1),i0=new rt,Ff=new xl,Jc=new Mn,_s=new wn,Ta=new D,r0=new D,MA=new D,Bf=new xA,Bn=new nn,Qc=[];function wA(i,e,t=0){const n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){const r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,i.getComponent(s,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}class Px extends nn{get maxInstanceCount(){return this._maxInstanceCount}constructor(e,t,n=t*2,r){super(new vt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._availableInstanceIds=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new ir(t,e,e,Hn,kn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new ir(t,e,e,ml,Er);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new ir(t,e,e,Hn,kn);n.colorSpace=Nt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in e.attributes){const o=e.getAttribute(s),{array:c,itemSize:u,normalized:h}=o,d=new c.constructor(n*u),p=new Bt(d,u,h);t.setAttribute(s,p)}if(e.getIndex()!==null){const s=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Bt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const r=e.getAttribute(n),s=t.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.boundingBox,t=this._drawInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,Vr),this.getBoundingBoxAt(s,Jc).applyMatrix4(Vr),e.union(Jc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.boundingSphere,t=this._drawInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,Vr),this.getBoundingSphereAt(s,_s).applyMatrix4(Vr),e.union(_s)}}addInstance(e){if(this._drawInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let r=null;this._availableInstanceIds.length>0?(r=this._availableInstanceIds.pop(),this._drawInfo[r]=n):(r=this._drawInfo.length,this._drawInfo.push(n));const s=this._matricesTexture,o=s.image.data;yA.toArray(o,r*16),s.needsUpdate=!0;const c=this._colorsTexture;return c&&(SA.toArray(c.image.data,r*4),c.needsUpdate=!0),r}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");const r={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let s=null;const o=this._reservedRanges,c=this._drawRanges,u=this._bounds;this._geometryCount!==0&&(s=o[o.length-1]),t===-1?r.vertexCount=e.getAttribute("position").count:r.vertexCount=t,s===null?r.vertexStart=0:r.vertexStart=s.vertexStart+s.vertexCount;const h=e.getIndex(),d=h!==null;if(d&&(n===-1?r.indexCount=h.count:r.indexCount=n,s===null?r.indexStart=0:r.indexStart=s.indexStart+s.indexCount),r.indexStart!==-1&&r.indexStart+r.indexCount>this._maxIndexCount||r.vertexStart+r.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const p=this._geometryCount;return this._geometryCount++,o.push(r),c.push({start:d?r.indexStart:r.vertexStart,count:-1}),u.push({boxInitialized:!1,box:new Mn,sphereInitialized:!1,sphere:new wn}),this.setGeometryAt(p,e),p}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),c=this._reservedRanges[e];if(r&&o.count>c.indexCount||t.attributes.position.count>c.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const u=c.vertexStart,h=c.vertexCount;for(const g in n.attributes){const x=t.getAttribute(g),w=n.getAttribute(g);wA(x,w,u);const y=x.itemSize;for(let _=x.count,E=h;_<E;_++){const M=u+_;for(let T=0;T<y;T++)w.setComponent(M,T,0)}w.needsUpdate=!0,w.addUpdateRange(u*y,h*y)}if(r){const g=c.indexStart;for(let x=0;x<o.count;x++)s.setX(g+x,u+o.getX(x));for(let x=o.count,w=c.indexCount;x<w;x++)s.setX(g+x,u);s.needsUpdate=!0,s.addUpdateRange(g,c.indexCount)}const d=this._bounds[e];t.boundingBox!==null?(d.box.copy(t.boundingBox),d.boxInitialized=!0):d.boxInitialized=!1,t.boundingSphere!==null?(d.sphere.copy(t.boundingSphere),d.sphereInitialized=!0):d.sphereInitialized=!1;const p=this._drawRanges[e],m=t.getAttribute("position");return p.count=r?o.count:m.count,this._visibilityChanged=!0,e}deleteInstance(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this._bounds[e],r=n.box,s=this.geometry;if(n.boxInitialized===!1){r.makeEmpty();const o=s.index,c=s.attributes.position,u=this._drawRanges[e];for(let h=u.start,d=u.start+u.count;h<d;h++){let p=h;o&&(p=o.getX(p)),r.expandByPoint(Ta.fromBufferAttribute(c,p))}n.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this._bounds[e],r=n.sphere,s=this.geometry;if(n.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,Jc),Jc.getCenter(r.center);const o=s.index,c=s.attributes.position,u=this._drawRanges[e];let h=0;for(let d=u.start,p=u.start+u.count;d<p;d++){let m=d;o&&(m=o.getX(m)),Ta.fromBufferAttribute(c,m),h=Math.max(h,r.center.distanceToSquared(Ta))}r.radius=Math.sqrt(h),n.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){const n=this._drawInfo,r=this._matricesTexture,s=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(s,e*16),r.needsUpdate=!0,this)}getMatrixAt(e,t){const n=this._drawInfo,r=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(r,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,r=this._colorsTexture.image.data,s=this._drawInfo;return e>=s.length||s[e].active===!1?this:(t.toArray(r,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){const n=this._colorsTexture.image.data,r=this._drawInfo;return e>=r.length||r[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){const n=this._drawInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){const n=this._drawInfo;return e>=n.length||n[e].active===!1||t<0||t>=this._geometryCount?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;const n=this._drawRanges[e];return t.start=n.start,t.count=n.count,t}raycast(e,t){const n=this._drawInfo,r=this._drawRanges,s=this.matrixWorld,o=this.geometry;Bn.material=this.material,Bn.geometry.index=o.index,Bn.geometry.attributes=o.attributes,Bn.geometry.boundingBox===null&&(Bn.geometry.boundingBox=new Mn),Bn.geometry.boundingSphere===null&&(Bn.geometry.boundingSphere=new wn);for(let c=0,u=n.length;c<u;c++){if(!n[c].visible||!n[c].active)continue;const h=n[c].geometryIndex,d=r[h];Bn.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(c,Bn.matrixWorld).premultiply(s),this.getBoundingBoxAt(h,Bn.geometry.boundingBox),this.getBoundingSphereAt(h,Bn.geometry.boundingSphere),Bn.raycast(e,Qc);for(let p=0,m=Qc.length;p<m;p++){const g=Qc[p];g.object=this,g.batchId=c,t.push(g)}Qc.length=0}Bn.material=null,Bn.geometry.index=null,Bn.geometry.attributes={},Bn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._drawInfo=e._drawInfo.map(t=>({...t})),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=r.getIndex(),c=o===null?1:o.array.BYTES_PER_ELEMENT,u=this._drawInfo,h=this._multiDrawStarts,d=this._multiDrawCounts,p=this._drawRanges,m=this.perObjectFrustumCulled,g=this._indirectTexture,x=g.image.data;m&&(i0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Ff.setFromProjectionMatrix(i0,e.coordinateSystem));let w=0;if(this.sortObjects){Of.copy(this.matrixWorld).invert(),Ta.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Of),r0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Of);for(let E=0,M=u.length;E<M;E++)if(u[E].visible&&u[E].active){const T=u[E].geometryIndex;this.getMatrixAt(E,Vr),this.getBoundingSphereAt(T,_s).applyMatrix4(Vr);let N=!1;if(m&&(N=!Ff.intersectsSphere(_s)),!N){const P=MA.subVectors(_s.center,Ta).dot(r0);Bf.push(p[T],P,E)}}const y=Bf.list,_=this.customSort;_===null?y.sort(s.transparent?_A:vA):_.call(this,y,n);for(let E=0,M=y.length;E<M;E++){const T=y[E];h[w]=T.start*c,d[w]=T.count,x[w]=T.index,w++}Bf.reset()}else for(let y=0,_=u.length;y<_;y++)if(u[y].visible&&u[y].active){const E=u[y].geometryIndex;let M=!1;if(m&&(this.getMatrixAt(y,Vr),this.getBoundingSphereAt(E,_s).applyMatrix4(Vr),M=!Ff.intersectsSphere(_s)),!M){const T=p[E];h[w]=T.start*c,d[w]=T.count,x[w]=y,w++}}g.needsUpdate=!0,this._multiDrawCount=w,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,s,o){this.onBeforeRender(e,null,r,s,o)}}class Qn extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hh=new D,dh=new D,s0=new rt,ba=new Wo,$c=new wn,zf=new D,o0=new D;let Kr=class extends Ct{constructor(e=new vt,t=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)hh.fromBufferAttribute(t,r-1),dh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=hh.distanceTo(dh);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(r),$c.radius+=s,e.ray.intersectsSphere($c)===!1)return;s0.copy(r).invert(),ba.copy(e.ray).applyMatrix4(s0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,d=n.index,m=n.attributes.position;if(d!==null){const g=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let w=g,y=x-1;w<y;w+=h){const _=d.getX(w),E=d.getX(w+1),M=eu(this,e,ba,u,_,E);M&&t.push(M)}if(this.isLineLoop){const w=d.getX(x-1),y=d.getX(g),_=eu(this,e,ba,u,w,y);_&&t.push(_)}}else{const g=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let w=g,y=x-1;w<y;w+=h){const _=eu(this,e,ba,u,w,w+1);_&&t.push(_)}if(this.isLineLoop){const w=eu(this,e,ba,u,x-1,g);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function eu(i,e,t,n,r,s){const o=i.geometry.attributes.position;if(hh.fromBufferAttribute(o,r),dh.fromBufferAttribute(o,s),t.distanceSqToSegment(hh,dh,zf,o0)>n)return;zf.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(zf);if(!(u<e.near||u>e.far))return{distance:u,point:o0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const a0=new D,l0=new D;class or extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)a0.fromBufferAttribute(t,r),l0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+a0.distanceTo(l0);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ix extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jp extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const c0=new rt,yp=new Wo,tu=new wn,nu=new D;class Lx extends Ct{constructor(e=new vt,t=new Jp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=s,e.ray.intersectsSphere(tu)===!1)return;c0.copy(r).invert(),yp.copy(e.ray).applyMatrix4(c0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=n.index,p=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,w=g;x<w;x++){const y=h.getX(x);nu.fromBufferAttribute(p,y),u0(nu,y,u,r,e,t,this)}}else{const m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=m,w=g;x<w;x++)nu.fromBufferAttribute(p,x),u0(nu,x,u,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function u0(i,e,t,n,r,s,o){const c=yp.distanceSqToPoint(i);if(c<t){const u=new D;yp.closestPointToPoint(i,u),u.applyMatrix4(n);const h=r.ray.origin.distanceTo(u);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class EA extends Yt{constructor(e,t,n,r,s,o,c,u,h){super(e,t,n,r,s,o,c,u,h),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:qt,this.magFilter=s!==void 0?s:qt,this.generateMipmaps=!1;const d=this;function p(){d.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class TA extends Yt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=tn,this.minFilter=tn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Dh extends Yt{constructor(e,t,n,r,s,o,c,u,h,d,p,m){super(null,o,c,u,h,d,r,s,p,m),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class bA extends Dh{constructor(e,t,n,r,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Pi,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class AA extends Dh{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,wr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class CA extends Yt{constructor(e,t,n,r,s,o,c,u,h){super(e,t,n,r,s,o,c,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let c=0,u=s-1,h;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),h=n[r]-o,h<0)c=r+1;else if(h>0)u=r-1;else{u=r;break}if(r=u,n[r]===o)return r/(s-1);const d=n[r],m=n[r+1]-d,g=(o-d)/m;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),c=this.getPoint(s),u=t||(o.isVector2?new he:new D);return u.copy(c).sub(o).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,r=[],s=[],o=[],c=new D,u=new rt;for(let g=0;g<=e;g++){const x=g/e;r[g]=this.getTangentAt(x,new D)}s[0]=new D,o[0]=new D;let h=Number.MAX_VALUE;const d=Math.abs(r[0].x),p=Math.abs(r[0].y),m=Math.abs(r[0].z);d<=h&&(h=d,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),m<=h&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();const x=Math.acos(en(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(u.makeRotationAxis(c,x))}o[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(en(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(g=-g);for(let x=1;x<=e;x++)s[x].applyMatrix4(u.makeRotationAxis(r[x],g*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nh extends Vi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new he){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const c=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*d-g*p+this.aX,h=m*p+g*d+this.aY}return n.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ux extends Nh{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qp(){let i=0,e=0,t=0,n=0;function r(s,o,c,u){i=s,e=c,t=-3*s+3*o-2*c-u,n=2*s-2*o+c+u}return{initCatmullRom:function(s,o,c,u,h){r(o,c,h*(c-s),h*(u-o))},initNonuniformCatmullRom:function(s,o,c,u,h,d,p){let m=(o-s)/h-(c-s)/(h+d)+(c-o)/d,g=(c-o)/d-(u-o)/(d+p)+(u-c)/p;m*=d,g*=d,r(o,c,m,g)},calc:function(s){const o=s*s,c=o*s;return i+e*s+t*o+n*c}}}const iu=new D,kf=new Qp,Hf=new Qp,Vf=new Qp;class Dx extends Vi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let c=Math.floor(o),u=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1);let h,d;this.closed||c>0?h=r[(c-1)%s]:(iu.subVectors(r[0],r[1]).add(r[0]),h=iu);const p=r[c%s],m=r[(c+1)%s];if(this.closed||c+2<s?d=r[(c+2)%s]:(iu.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=iu),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let x=Math.pow(h.distanceToSquared(p),g),w=Math.pow(p.distanceToSquared(m),g),y=Math.pow(m.distanceToSquared(d),g);w<1e-4&&(w=1),x<1e-4&&(x=w),y<1e-4&&(y=w),kf.initNonuniformCatmullRom(h.x,p.x,m.x,d.x,x,w,y),Hf.initNonuniformCatmullRom(h.y,p.y,m.y,d.y,x,w,y),Vf.initNonuniformCatmullRom(h.z,p.z,m.z,d.z,x,w,y)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(h.x,p.x,m.x,d.x,this.tension),Hf.initCatmullRom(h.y,p.y,m.y,d.y,this.tension),Vf.initCatmullRom(h.z,p.z,m.z,d.z,this.tension));return n.set(kf.calc(u),Hf.calc(u),Vf.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function h0(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+s+o)*u+(-3*t+3*n-2*s-o)*c+s*i+t}function RA(i,e){const t=1-i;return t*t*e}function PA(i,e){return 2*(1-i)*i*e}function IA(i,e){return i*i*e}function Wa(i,e,t,n){return RA(i,e)+PA(i,t)+IA(i,n)}function LA(i,e){const t=1-i;return t*t*t*e}function UA(i,e){const t=1-i;return 3*t*t*i*e}function DA(i,e){return 3*(1-i)*i*i*e}function NA(i,e){return i*i*i*e}function Xa(i,e,t,n,r){return LA(i,e)+UA(i,t)+DA(i,n)+NA(i,r)}class $p extends Vi{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){const n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Xa(e,r.x,s.x,o.x,c.x),Xa(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nx extends Vi{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Xa(e,r.x,s.x,o.x,c.x),Xa(e,r.y,s.y,o.y,c.y),Xa(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends Vi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ox extends Vi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends Vi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Wa(e,r.x,s.x,o.x),Wa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends Vi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Wa(e,r.x,s.x,o.x),Wa(e,r.y,s.y,o.y),Wa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,u=r[o===0?o:o-1],h=r[o],d=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return n.set(h0(c,u.x,h.x,d.x,p.x),h0(c,u.y,h.y,d.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}}var fh=Object.freeze({__proto__:null,ArcCurve:Ux,CatmullRomCurve3:Dx,CubicBezierCurve:$p,CubicBezierCurve3:Nx,EllipseCurve:Nh,LineCurve:em,LineCurve3:Ox,QuadraticBezierCurve:tm,QuadraticBezierCurve3:nm,SplineCurve:im});class Fx extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,c=this.curves[s],u=c.getLength(),h=u===0?0:1-o/u;return c.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(c);for(let h=0;h<u.length;h++){const d=u[h];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new fh[r.type]().fromJSON(r))}return this}}class ol extends Fx{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new em(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new tm(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const c=new $p(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new im(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,u){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,n,r,s,o,c,u),this}absellipse(e,t,n,r,s,o,c,u){const h=new Nh(e,t,n,r,s,o,c,u);if(this.curves.length>0){const p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yl extends vt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=en(r,0,Math.PI*2);const s=[],o=[],c=[],u=[],h=[],d=1/t,p=new D,m=new he,g=new D,x=new D,w=new D;let y=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:y=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,g.x=_*1,g.y=-y,g.z=_*0,w.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case e.length-1:u.push(w.x,w.y,w.z);break;default:y=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,g.x=_*1,g.y=-y,g.z=_*0,x.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),u.push(g.x,g.y,g.z),w.copy(x)}for(let E=0;E<=t;E++){const M=n+E*d*r,T=Math.sin(M),N=Math.cos(M);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*T,p.y=e[P].y,p.z=e[P].x*N,o.push(p.x,p.y,p.z),m.x=E/t,m.y=P/(e.length-1),c.push(m.x,m.y);const I=u[3*P+0]*T,O=u[3*P+1],G=u[3*P+0]*N;h.push(I,O,G)}}for(let E=0;E<t;E++)for(let M=0;M<e.length-1;M++){const T=M+E*e.length,N=T,P=T+e.length,I=T+e.length+1,O=T+1;s.push(N,P,O),s.push(I,O,P)}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(c,2)),this.setAttribute("normal",new qe(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.points,e.segments,e.phiStart,e.phiLength)}}class Oh extends yl{constructor(e=1,t=1,n=4,r=8){const s=new ol;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new Oh(e.radius,e.length,e.capSegments,e.radialSegments)}}class Fh extends vt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],c=[],u=[],h=new D,d=new he;o.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){const g=n+p/t*r;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(o[m]/e+1)/2,d.y=(o[m+1]/e+1)/2,u.push(d.x,d.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yo extends vt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:u};const h=this;r=Math.floor(r),s=Math.floor(s);const d=[],p=[],m=[],g=[];let x=0;const w=[],y=n/2;let _=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(g,2));function E(){const T=new D,N=new D;let P=0;const I=(t-e)/n;for(let O=0;O<=s;O++){const G=[],A=O/s,C=A*(t-e)+e;for(let X=0;X<=r;X++){const q=X/r,ee=q*u+c,ue=Math.sin(ee),Q=Math.cos(ee);N.x=C*ue,N.y=-A*n+y,N.z=C*Q,p.push(N.x,N.y,N.z),T.set(ue,I,Q).normalize(),m.push(T.x,T.y,T.z),g.push(q,1-A),G.push(x++)}w.push(G)}for(let O=0;O<r;O++)for(let G=0;G<s;G++){const A=w[G][O],C=w[G+1][O],X=w[G+1][O+1],q=w[G][O+1];e>0&&(d.push(A,C,q),P+=3),t>0&&(d.push(C,X,q),P+=3)}h.addGroup(_,P,0),_+=P}function M(T){const N=x,P=new he,I=new D;let O=0;const G=T===!0?e:t,A=T===!0?1:-1;for(let X=1;X<=r;X++)p.push(0,y*A,0),m.push(0,A,0),g.push(.5,.5),x++;const C=x;for(let X=0;X<=r;X++){const ee=X/r*u+c,ue=Math.cos(ee),Q=Math.sin(ee);I.x=G*Q,I.y=y*A,I.z=G*ue,p.push(I.x,I.y,I.z),m.push(0,A,0),P.x=ue*.5+.5,P.y=Q*.5*A+.5,g.push(P.x,P.y),x++}for(let X=0;X<r;X++){const q=N+X,ee=C+X;T===!0?d.push(ee,ee+1,q):d.push(ee+1,ee,q),O+=3}h.addGroup(_,O,T===!0?1:2),_+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bh extends Yo{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,c=Math.PI*2){super(0,e,t,n,r,s,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c}}static fromJSON(e){return new Bh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];c(r),h(n),d(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(E){const M=new D,T=new D,N=new D;for(let P=0;P<t.length;P+=3)g(t[P+0],M),g(t[P+1],T),g(t[P+2],N),u(M,T,N,E)}function u(E,M,T,N){const P=N+1,I=[];for(let O=0;O<=P;O++){I[O]=[];const G=E.clone().lerp(T,O/P),A=M.clone().lerp(T,O/P),C=P-O;for(let X=0;X<=C;X++)X===0&&O===P?I[O][X]=G:I[O][X]=G.clone().lerp(A,X/C)}for(let O=0;O<P;O++)for(let G=0;G<2*(P-O)-1;G++){const A=Math.floor(G/2);G%2===0?(m(I[O][A+1]),m(I[O+1][A]),m(I[O][A])):(m(I[O][A+1]),m(I[O+1][A+1]),m(I[O+1][A]))}}function h(E){const M=new D;for(let T=0;T<s.length;T+=3)M.x=s[T+0],M.y=s[T+1],M.z=s[T+2],M.normalize().multiplyScalar(E),s[T+0]=M.x,s[T+1]=M.y,s[T+2]=M.z}function d(){const E=new D;for(let M=0;M<s.length;M+=3){E.x=s[M+0],E.y=s[M+1],E.z=s[M+2];const T=y(E)/2/Math.PI+.5,N=_(E)/Math.PI+.5;o.push(T,1-N)}x(),p()}function p(){for(let E=0;E<o.length;E+=6){const M=o[E+0],T=o[E+2],N=o[E+4],P=Math.max(M,T,N),I=Math.min(M,T,N);P>.9&&I<.1&&(M<.2&&(o[E+0]+=1),T<.2&&(o[E+2]+=1),N<.2&&(o[E+4]+=1))}}function m(E){s.push(E.x,E.y,E.z)}function g(E,M){const T=E*3;M.x=e[T+0],M.y=e[T+1],M.z=e[T+2]}function x(){const E=new D,M=new D,T=new D,N=new D,P=new he,I=new he,O=new he;for(let G=0,A=0;G<s.length;G+=9,A+=6){E.set(s[G+0],s[G+1],s[G+2]),M.set(s[G+3],s[G+4],s[G+5]),T.set(s[G+6],s[G+7],s[G+8]),P.set(o[A+0],o[A+1]),I.set(o[A+2],o[A+3]),O.set(o[A+4],o[A+5]),N.copy(E).add(M).add(T).divideScalar(3);const C=y(N);w(P,A+0,E,C),w(I,A+2,M,C),w(O,A+4,T,C)}}function w(E,M,T,N){N<0&&E.x===1&&(o[M]=E.x-1),T.x===0&&T.z===0&&(o[M]=N/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function _(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.vertices,e.indices,e.radius,e.details)}}class zh extends ts{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zh(e.radius,e.detail)}}const ru=new D,su=new D,Gf=new D,ou=new ri;class Bx extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Us*t),o=e.getIndex(),c=e.getAttribute("position"),u=o?o.count:c.count,h=[0,0,0],d=["a","b","c"],p=new Array(3),m={},g=[];for(let x=0;x<u;x+=3){o?(h[0]=o.getX(x),h[1]=o.getX(x+1),h[2]=o.getX(x+2)):(h[0]=x,h[1]=x+1,h[2]=x+2);const{a:w,b:y,c:_}=ou;if(w.fromBufferAttribute(c,h[0]),y.fromBufferAttribute(c,h[1]),_.fromBufferAttribute(c,h[2]),ou.getNormal(Gf),p[0]=`${Math.round(w.x*r)},${Math.round(w.y*r)},${Math.round(w.z*r)}`,p[1]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,p[2]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let E=0;E<3;E++){const M=(E+1)%3,T=p[E],N=p[M],P=ou[d[E]],I=ou[d[M]],O=`${T}_${N}`,G=`${N}_${T}`;G in m&&m[G]?(Gf.dot(m[G].normal)<=s&&(g.push(P.x,P.y,P.z),g.push(I.x,I.y,I.z)),m[G]=null):O in m||(m[O]={index0:h[E],index1:h[M],normal:Gf.clone()})}}for(const x in m)if(m[x]){const{index0:w,index1:y}=m[x];ru.fromBufferAttribute(c,w),su.fromBufferAttribute(c,y),g.push(ru.x,ru.y,ru.z),g.push(su.x,su.y,su.z)}this.setAttribute("position",new qe(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ns extends ol{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new ol().fromJSON(r))}return this}}const OA={triangulate:function(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=zx(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let c,u,h,d,p,m,g;if(n&&(s=HA(i,e,s,t)),i.length>80*t){c=h=i[0],u=d=i[1];for(let x=t;x<r;x+=t)p=i[x],m=i[x+1],p<c&&(c=p),m<u&&(u=m),p>h&&(h=p),m>d&&(d=m);g=Math.max(h-c,d-u),g=g!==0?32767/g:0}return al(s,o,t,c,u,g,0),o}};function zx(i,e,t,n,r){let s,o;if(r===QA(i,e,t,n)>0)for(s=e;s<t;s+=n)o=d0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=d0(s,i[s],i[s+1],o);return o&&kh(o,o.next)&&(cl(o),o=o.next),o}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kh(t,t.next)||Jt(t.prev,t,t.next)===0)){if(cl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function al(i,e,t,n,r,s,o){if(!i)return;!o&&s&&jA(i,n,r,s);let c=i,u,h;for(;i.prev!==i.next;){if(u=i.prev,h=i.next,s?BA(i,n,r,s):FA(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),cl(i),i=h.next,c=h.next;continue}if(i=h,i===c){o?o===1?(i=zA(zs(i),e,t),al(i,e,t,n,r,s,2)):o===2&&kA(i,e,t,n,r,s):al(zs(i),e,t,n,r,s,1);break}}}function FA(i){const e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,c=e.y,u=t.y,h=n.y,d=r<s?r<o?r:o:s<o?s:o,p=c<u?c<h?c:h:u<h?u:h,m=r>s?r>o?r:o:s>o?s:o,g=c>u?c>h?c:h:u>h?u:h;let x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&Uo(r,c,s,u,o,h,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function BA(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Jt(r,s,o)>=0)return!1;const c=r.x,u=s.x,h=o.x,d=r.y,p=s.y,m=o.y,g=c<u?c<h?c:h:u<h?u:h,x=d<p?d<m?d:m:p<m?p:m,w=c>u?c>h?c:h:u>h?u:h,y=d>p?d>m?d:m:p>m?p:m,_=Sp(g,x,e,t,n),E=Sp(w,y,e,t,n);let M=i.prevZ,T=i.nextZ;for(;M&&M.z>=_&&T&&T.z<=E;){if(M.x>=g&&M.x<=w&&M.y>=x&&M.y<=y&&M!==r&&M!==o&&Uo(c,d,u,p,h,m,M.x,M.y)&&Jt(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=g&&T.x<=w&&T.y>=x&&T.y<=y&&T!==r&&T!==o&&Uo(c,d,u,p,h,m,T.x,T.y)&&Jt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=_;){if(M.x>=g&&M.x<=w&&M.y>=x&&M.y<=y&&M!==r&&M!==o&&Uo(c,d,u,p,h,m,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=E;){if(T.x>=g&&T.x<=w&&T.y>=x&&T.y<=y&&T!==r&&T!==o&&Uo(c,d,u,p,h,m,T.x,T.y)&&Jt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function zA(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!kh(r,s)&&kx(r,n,n.next,s)&&ll(r,s)&&ll(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),cl(n),cl(n.next),n=i=s),n=n.next}while(n!==i);return zs(n)}function kA(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&ZA(o,c)){let u=Hx(o,c);o=zs(o,o.next),u=zs(u,u.next),al(o,e,t,n,r,s,0),al(u,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function HA(i,e,t,n){const r=[];let s,o,c,u,h;for(s=0,o=e.length;s<o;s++)c=e[s]*n,u=s<o-1?e[s+1]*n:i.length,h=zx(i,c,u,n,!1),h===h.next&&(h.steiner=!0),r.push(YA(h));for(r.sort(VA),s=0;s<r.length;s++)t=GA(r[s],t);return t}function VA(i,e){return i.x-e.x}function GA(i,e){const t=WA(i,e);if(!t)return e;const n=Hx(t,i);return zs(n,n.next),zs(t,t.next)}function WA(i,e){let t=e,n=-1/0,r;const s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=s&&m>n&&(n=m,r=t.x<t.next.x?t:t.next,m===s))return r}t=t.next}while(t!==e);if(!r)return null;const c=r,u=r.x,h=r.y;let d=1/0,p;t=r;do s>=t.x&&t.x>=u&&s!==t.x&&Uo(o<h?s:n,o,u,h,o<h?n:s,o,t.x,t.y)&&(p=Math.abs(o-t.y)/(s-t.x),ll(t,i)&&(p<d||p===d&&(t.x>r.x||t.x===r.x&&XA(r,t)))&&(r=t,d=p)),t=t.next;while(t!==c);return r}function XA(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function jA(i,e,t,n){let r=i;do r.z===0&&(r.z=Sp(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qA(r)}function qA(i){let e,t,n,r,s,o,c,u,h=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,c=0,e=0;e<h&&(c++,n=n.nextZ,!!n);e++);for(u=h;c>0||u>0&&n;)c!==0&&(u===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,c--):(r=n,n=n.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,h*=2}while(o>1);return i}function Sp(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function YA(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uo(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ZA(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!KA(i,e)&&(ll(i,e)&&ll(e,i)&&JA(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||kh(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kh(i,e){return i.x===e.x&&i.y===e.y}function kx(i,e,t,n){const r=lu(Jt(i,e,t)),s=lu(Jt(i,e,n)),o=lu(Jt(t,n,i)),c=lu(Jt(t,n,e));return!!(r!==s&&o!==c||r===0&&au(i,t,e)||s===0&&au(i,n,e)||o===0&&au(t,i,n)||c===0&&au(t,e,n))}function au(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lu(i){return i>0?1:i<0?-1:0}function KA(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kx(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ll(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function JA(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hx(i,e){const t=new Mp(i.i,i.x,i.y),n=new Mp(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function d0(i,e,t,n){const r=new Mp(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function cl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function QA(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class rr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return rr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];f0(e),p0(n,e);let o=e.length;t.forEach(f0);for(let u=0;u<t.length;u++)r.push(o),o+=t[u].length,p0(n,t[u]);const c=OA.triangulate(n,r);for(let u=0;u<c.length;u+=3)s.push(c.slice(u,u+3));return s}}function f0(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function p0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Hh extends vt{constructor(e=new Ns([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];o(h)}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals();function o(c){const u=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3;const _=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:$A;let M,T=!1,N,P,I,O;_&&(M=_.getSpacedPoints(d),T=!0,m=!1,N=_.computeFrenetFrames(d,!1),P=new D,I=new D,O=new D),m||(y=0,g=0,x=0,w=0);const G=c.extractPoints(h);let A=G.shape;const C=G.holes;if(!rr.isClockWise(A)){A=A.reverse();for(let me=0,F=C.length;me<F;me++){const Re=C[me];rr.isClockWise(Re)&&(C[me]=Re.reverse())}}const q=rr.triangulateShape(A,C),ee=A;for(let me=0,F=C.length;me<F;me++){const Re=C[me];A=A.concat(Re)}function ue(me,F,Re){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(F,Re)}const Q=A.length,pe=q.length;function U(me,F,Re){let Ce,Me,Pe;const $e=me.x-F.x,Fe=me.y-F.y,B=Re.x-me.x,R=Re.y-me.y,ne=$e*$e+Fe*Fe,de=$e*R-Fe*B;if(Math.abs(de)>Number.EPSILON){const ge=Math.sqrt(ne),fe=Math.sqrt(B*B+R*R),Ye=F.x-Fe/ge,Le=F.y+$e/ge,ke=Re.x-R/fe,wt=Re.y+B/fe,we=((ke-Ye)*R-(wt-Le)*B)/($e*R-Fe*B);Ce=Ye+$e*we-me.x,Me=Le+Fe*we-me.y;const He=Ce*Ce+Me*Me;if(He<=2)return new he(Ce,Me);Pe=Math.sqrt(He/2)}else{let ge=!1;$e>Number.EPSILON?B>Number.EPSILON&&(ge=!0):$e<-Number.EPSILON?B<-Number.EPSILON&&(ge=!0):Math.sign(Fe)===Math.sign(R)&&(ge=!0),ge?(Ce=-Fe,Me=$e,Pe=Math.sqrt(ne)):(Ce=$e,Me=Fe,Pe=Math.sqrt(ne/2))}return new he(Ce/Pe,Me/Pe)}const V=[];for(let me=0,F=ee.length,Re=F-1,Ce=me+1;me<F;me++,Re++,Ce++)Re===F&&(Re=0),Ce===F&&(Ce=0),V[me]=U(ee[me],ee[Re],ee[Ce]);const H=[];let te,ve=V.concat();for(let me=0,F=C.length;me<F;me++){const Re=C[me];te=[];for(let Ce=0,Me=Re.length,Pe=Me-1,$e=Ce+1;Ce<Me;Ce++,Pe++,$e++)Pe===Me&&(Pe=0),$e===Me&&($e=0),te[Ce]=U(Re[Ce],Re[Pe],Re[$e]);H.push(te),ve=ve.concat(te)}for(let me=0;me<y;me++){const F=me/y,Re=g*Math.cos(F*Math.PI/2),Ce=x*Math.sin(F*Math.PI/2)+w;for(let Me=0,Pe=ee.length;Me<Pe;Me++){const $e=ue(ee[Me],V[Me],Ce);ye($e.x,$e.y,-Re)}for(let Me=0,Pe=C.length;Me<Pe;Me++){const $e=C[Me];te=H[Me];for(let Fe=0,B=$e.length;Fe<B;Fe++){const R=ue($e[Fe],te[Fe],Ce);ye(R.x,R.y,-Re)}}}const Se=x+w;for(let me=0;me<Q;me++){const F=m?ue(A[me],ve[me],Se):A[me];T?(I.copy(N.normals[0]).multiplyScalar(F.x),P.copy(N.binormals[0]).multiplyScalar(F.y),O.copy(M[0]).add(I).add(P),ye(O.x,O.y,O.z)):ye(F.x,F.y,0)}for(let me=1;me<=d;me++)for(let F=0;F<Q;F++){const Re=m?ue(A[F],ve[F],Se):A[F];T?(I.copy(N.normals[me]).multiplyScalar(Re.x),P.copy(N.binormals[me]).multiplyScalar(Re.y),O.copy(M[me]).add(I).add(P),ye(O.x,O.y,O.z)):ye(Re.x,Re.y,p/d*me)}for(let me=y-1;me>=0;me--){const F=me/y,Re=g*Math.cos(F*Math.PI/2),Ce=x*Math.sin(F*Math.PI/2)+w;for(let Me=0,Pe=ee.length;Me<Pe;Me++){const $e=ue(ee[Me],V[Me],Ce);ye($e.x,$e.y,p+Re)}for(let Me=0,Pe=C.length;Me<Pe;Me++){const $e=C[Me];te=H[Me];for(let Fe=0,B=$e.length;Fe<B;Fe++){const R=ue($e[Fe],te[Fe],Ce);T?ye(R.x,R.y+M[d-1].y,M[d-1].x+Re):ye(R.x,R.y,p+Re)}}}$(),oe();function $(){const me=r.length/3;if(m){let F=0,Re=Q*F;for(let Ce=0;Ce<pe;Ce++){const Me=q[Ce];Ze(Me[2]+Re,Me[1]+Re,Me[0]+Re)}F=d+y*2,Re=Q*F;for(let Ce=0;Ce<pe;Ce++){const Me=q[Ce];Ze(Me[0]+Re,Me[1]+Re,Me[2]+Re)}}else{for(let F=0;F<pe;F++){const Re=q[F];Ze(Re[2],Re[1],Re[0])}for(let F=0;F<pe;F++){const Re=q[F];Ze(Re[0]+Q*d,Re[1]+Q*d,Re[2]+Q*d)}}n.addGroup(me,r.length/3-me,0)}function oe(){const me=r.length/3;let F=0;_e(ee,F),F+=ee.length;for(let Re=0,Ce=C.length;Re<Ce;Re++){const Me=C[Re];_e(Me,F),F+=Me.length}n.addGroup(me,r.length/3-me,1)}function _e(me,F){let Re=me.length;for(;--Re>=0;){const Ce=Re;let Me=Re-1;Me<0&&(Me=me.length-1);for(let Pe=0,$e=d+y*2;Pe<$e;Pe++){const Fe=Q*Pe,B=Q*(Pe+1),R=F+Ce+Fe,ne=F+Me+Fe,de=F+Me+B,ge=F+Ce+B;Te(R,ne,de,ge)}}}function ye(me,F,Re){u.push(me),u.push(F),u.push(Re)}function Ze(me,F,Re){Ke(me),Ke(F),Ke(Re);const Ce=r.length/3,Me=E.generateTopUV(n,r,Ce-3,Ce-2,Ce-1);nt(Me[0]),nt(Me[1]),nt(Me[2])}function Te(me,F,Re,Ce){Ke(me),Ke(F),Ke(Ce),Ke(F),Ke(Re),Ke(Ce);const Me=r.length/3,Pe=E.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);nt(Pe[0]),nt(Pe[1]),nt(Pe[3]),nt(Pe[1]),nt(Pe[2]),nt(Pe[3])}function Ke(me){r.push(u[me*3+0]),r.push(u[me*3+1]),r.push(u[me*3+2])}function nt(me){s.push(me.x),s.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return eC(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const c=t[e.shapes[s]];n.push(c)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new fh[r.type]().fromJSON(r)),new Hh(n,e.options)}}const $A={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],c=e[n*3],u=e[n*3+1],h=e[r*3],d=e[r*3+1];return[new he(s,o),new he(c,u),new he(h,d)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],c=e[t*3+1],u=e[t*3+2],h=e[n*3],d=e[n*3+1],p=e[n*3+2],m=e[r*3],g=e[r*3+1],x=e[r*3+2],w=e[s*3],y=e[s*3+1],_=e[s*3+2];return Math.abs(c-d)<Math.abs(o-h)?[new he(o,1-u),new he(h,1-p),new he(m,1-x),new he(w,1-_)]:[new he(c,1-u),new he(d,1-p),new he(g,1-x),new he(y,1-_)]}};function eC(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vh extends ts{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vh(e.radius,e.detail)}}class Sl extends ts{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sl(e.radius,e.detail)}}class Gh extends vt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const c=[],u=[],h=[],d=[];let p=e;const m=(t-e)/r,g=new D,x=new he;for(let w=0;w<=r;w++){for(let y=0;y<=n;y++){const _=s+y/n*o;g.x=p*Math.cos(_),g.y=p*Math.sin(_),u.push(g.x,g.y,g.z),h.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,d.push(x.x,x.y)}p+=m}for(let w=0;w<r;w++){const y=w*(n+1);for(let _=0;_<n;_++){const E=_+y,M=E,T=E+n+1,N=E+n+2,P=E+1;c.push(M,T,P),c.push(T,N,P)}}this.setIndex(c),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wh extends vt{constructor(e=new Ns([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let c=0,u=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(c,u,d),c+=u,u=0;this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(o,2));function h(d){const p=r.length/3,m=d.extractPoints(t);let g=m.shape;const x=m.holes;rr.isClockWise(g)===!1&&(g=g.reverse());for(let y=0,_=x.length;y<_;y++){const E=x[y];rr.isClockWise(E)===!0&&(x[y]=E.reverse())}const w=rr.triangulateShape(g,x);for(let y=0,_=x.length;y<_;y++){const E=x[y];g=g.concat(E)}for(let y=0,_=g.length;y<_;y++){const E=g[y];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let y=0,_=w.length;y<_;y++){const E=w[y],M=E[0]+p,T=E[1]+p,N=E[2]+p;n.push(M,T,N),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return tC(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Wh(n,e.curveSegments)}}function tC(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Ml extends vt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+c,Math.PI);let h=0;const d=[],p=new D,m=new D,g=[],x=[],w=[],y=[];for(let _=0;_<=n;_++){const E=[],M=_/n;let T=0;_===0&&o===0?T=.5/t:_===n&&u===Math.PI&&(T=-.5/t);for(let N=0;N<=t;N++){const P=N/t;p.x=-e*Math.cos(r+P*s)*Math.sin(o+M*c),p.y=e*Math.cos(o+M*c),p.z=e*Math.sin(r+P*s)*Math.sin(o+M*c),x.push(p.x,p.y,p.z),m.copy(p).normalize(),w.push(m.x,m.y,m.z),y.push(P+T,1-M),E.push(h++)}d.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){const M=d[_][E+1],T=d[_][E],N=d[_+1][E],P=d[_+1][E+1];(_!==0||o>0)&&g.push(M,T,P),(_!==n-1||u<Math.PI)&&g.push(T,N,P)}this.setIndex(g),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(w,3)),this.setAttribute("uv",new qe(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xh extends ts{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xh(e.radius,e.detail)}}class jh extends vt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],c=[],u=[],h=[],d=new D,p=new D,m=new D;for(let g=0;g<=n;g++)for(let x=0;x<=r;x++){const w=x/r*s,y=g/n*Math.PI*2;p.x=(e+t*Math.cos(y))*Math.cos(w),p.y=(e+t*Math.cos(y))*Math.sin(w),p.z=t*Math.sin(y),c.push(p.x,p.y,p.z),d.x=e*Math.cos(w),d.y=e*Math.sin(w),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),h.push(x/r),h.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=r;x++){const w=(r+1)*g+x-1,y=(r+1)*(g-1)+x-1,_=(r+1)*(g-1)+x,E=(r+1)*g+x;o.push(w,y,E),o.push(y,_,E)}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qh extends vt{constructor(e=1,t=.4,n=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:o},n=Math.floor(n),r=Math.floor(r);const c=[],u=[],h=[],d=[],p=new D,m=new D,g=new D,x=new D,w=new D,y=new D,_=new D;for(let M=0;M<=n;++M){const T=M/n*s*Math.PI*2;E(T,s,o,e,g),E(T+.01,s,o,e,x),y.subVectors(x,g),_.addVectors(x,g),w.crossVectors(y,_),_.crossVectors(w,y),w.normalize(),_.normalize();for(let N=0;N<=r;++N){const P=N/r*Math.PI*2,I=-t*Math.cos(P),O=t*Math.sin(P);p.x=g.x+(I*_.x+O*w.x),p.y=g.y+(I*_.y+O*w.y),p.z=g.z+(I*_.z+O*w.z),u.push(p.x,p.y,p.z),m.subVectors(p,g).normalize(),h.push(m.x,m.y,m.z),d.push(M/n),d.push(N/r)}}for(let M=1;M<=n;M++)for(let T=1;T<=r;T++){const N=(r+1)*(M-1)+(T-1),P=(r+1)*M+(T-1),I=(r+1)*M+T,O=(r+1)*(M-1)+T;c.push(N,P,O),c.push(P,I,O)}this.setIndex(c),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2));function E(M,T,N,P,I){const O=Math.cos(M),G=Math.sin(M),A=N/T*M,C=Math.cos(A);I.x=P*(2+C)*.5*O,I.y=P*(2+C)*G*.5,I.z=P*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Yh extends vt{constructor(e=new nm(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const c=new D,u=new D,h=new he;let d=new D;const p=[],m=[],g=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(g,2));function w(){for(let M=0;M<t;M++)y(M);y(s===!1?t:0),E(),_()}function y(M){d=e.getPointAt(M/t,d);const T=o.normals[M],N=o.binormals[M];for(let P=0;P<=r;P++){const I=P/r*Math.PI*2,O=Math.sin(I),G=-Math.cos(I);u.x=G*T.x+O*N.x,u.y=G*T.y+O*N.y,u.z=G*T.z+O*N.z,u.normalize(),m.push(u.x,u.y,u.z),c.x=d.x+n*u.x,c.y=d.y+n*u.y,c.z=d.z+n*u.z,p.push(c.x,c.y,c.z)}}function _(){for(let M=1;M<=t;M++)for(let T=1;T<=r;T++){const N=(r+1)*(M-1)+(T-1),P=(r+1)*M+(T-1),I=(r+1)*M+T,O=(r+1)*(M-1)+T;x.push(N,P,O),x.push(P,I,O)}}function E(){for(let M=0;M<=t;M++)for(let T=0;T<=r;T++)h.x=M/t,h.y=T/r,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Yh(new fh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class rm extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,r=new D,s=new D;if(e.index!==null){const o=e.attributes.position,c=e.index;let u=e.groups;u.length===0&&(u=[{start:0,count:c.count,materialIndex:0}]);for(let h=0,d=u.length;h<d;++h){const p=u[h],m=p.start,g=p.count;for(let x=m,w=m+g;x<w;x+=3)for(let y=0;y<3;y++){const _=c.getX(x+y),E=c.getX(x+(y+1)%3);r.fromBufferAttribute(o,_),s.fromBufferAttribute(o,E),m0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{const o=e.attributes.position;for(let c=0,u=o.count/3;c<u;c++)for(let h=0;h<3;h++){const d=3*c+h,p=3*c+(h+1)%3;r.fromBufferAttribute(o,d),s.fromBufferAttribute(o,p),m0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function m0(i,e,t){const n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}var g0=Object.freeze({__proto__:null,BoxGeometry:Hs,CapsuleGeometry:Oh,CircleGeometry:Fh,ConeGeometry:Bh,CylinderGeometry:Yo,DodecahedronGeometry:zh,EdgesGeometry:Bx,ExtrudeGeometry:Hh,IcosahedronGeometry:Vh,LatheGeometry:yl,OctahedronGeometry:Sl,PlaneGeometry:Xo,PolyhedronGeometry:ts,RingGeometry:Gh,ShapeGeometry:Wh,SphereGeometry:Ml,TetrahedronGeometry:Xh,TorusGeometry:jh,TorusKnotGeometry:qh,TubeGeometry:Yh,WireframeGeometry:rm});class Vx extends En{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ae(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Gx extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sm extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wx extends sm{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xx extends En{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jx extends En{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class om extends En{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class qx extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yx extends En{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ae(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zx extends Qn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Ps(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jx(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function wp(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const c=t[s]*e;for(let u=0;u!==e;++u)r[o++]=i[c+u]}return r}function am(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}function nC(i,e,t,n,r=30){const s=i.clone();s.name=e;const o=[];for(let u=0;u<s.tracks.length;++u){const h=s.tracks[u],d=h.getValueSize(),p=[],m=[];for(let g=0;g<h.times.length;++g){const x=h.times[g]*r;if(!(x<t||x>=n)){p.push(h.times[g]);for(let w=0;w<d;++w)m.push(h.values[g*d+w])}}p.length!==0&&(h.times=Ps(p,h.times.constructor),h.values=Ps(m,h.values.constructor),o.push(h))}s.tracks=o;let c=1/0;for(let u=0;u<s.tracks.length;++u)c>s.tracks[u].times[0]&&(c=s.tracks[u].times[0]);for(let u=0;u<s.tracks.length;++u)s.tracks[u].shift(-1*c);return s.resetDuration(),s}function iC(i,e=0,t=i,n=30){n<=0&&(n=30);const r=t.tracks.length,s=e/n;for(let o=0;o<r;++o){const c=t.tracks[o],u=c.ValueTypeName;if(u==="bool"||u==="string")continue;const h=i.tracks.find(function(_){return _.name===c.name&&_.ValueTypeName===u});if(h===void 0)continue;let d=0;const p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let m=0;const g=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(m=g/3);const x=c.times.length-1;let w;if(s<=c.times[0]){const _=d,E=p-d;w=c.values.slice(_,E)}else if(s>=c.times[x]){const _=x*p+d,E=_+p-d;w=c.values.slice(_,E)}else{const _=c.createInterpolant(),E=d,M=p-d;_.evaluate(s),w=_.resultBuffer.slice(E,M)}u==="quaternion"&&new Wn().fromArray(w).normalize().conjugate().toArray(w);const y=h.times.length;for(let _=0;_<y;++_){const E=_*g+m;if(u==="quaternion")Wn.multiplyQuaternionsFlat(h.values,E,w,0,h.values,E);else{const M=g-m*2;for(let T=0;T<M;++T)h.values[E+T]-=w[T]}}}return i.blendMode=kp,i}const rC={convertArray:Ps,isTypedArray:Kx,getKeyframeOrder:Jx,sortedArray:wp,flattenJSON:am,subclip:nC,makeClipAdditive:iC};class wl{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Qx extends wl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,c=r[s],u=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Cs:s=e,c=2*t-n;break;case Qa:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Cs:o=e,u=2*n-t;break;case Qa:o=1,u=n+r[1]-r[0];break;default:o=e-1,u=t}const h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-t)/(r-t),w=x*x,y=w*x,_=-m*y+2*m*w-m*x,E=(1+m)*y+(-1.5-2*m)*w+(-.5+m)*x+1,M=(-1-g)*y+(1.5+g)*w+.5*x,T=g*y-g*w;for(let N=0;N!==c;++N)s[N]=_*o[d+N]+E*o[h+N]+M*o[u+N]+T*o[p+N];return s}}class lm extends wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=(n-t)/(r-t),p=1-d;for(let m=0;m!==c;++m)s[m]=o[h+m]*p+o[u+m]*d;return s}}class $x extends wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Gi{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ja:t=this.InterpolantFactoryMethodDiscrete;break;case ch:t=this.InterpolantFactoryMethodLinear;break;case Eu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return ch;case this.InterpolantFactoryMethodSmooth:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){const u=n[c];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(o!==null&&o>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,u,o),e=!1;break}o=u}if(r!==void 0&&Kx(r))for(let c=0,u=r.length;c!==u;++c){const h=r[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Eu,s=e.length-1;let o=1;for(let c=1;c<s;++c){let u=!1;const h=e[c],d=e[c+1];if(h!==d&&(c!==1||h!==e[0]))if(r)u=!0;else{const p=c*n,m=p-n,g=p+n;for(let x=0;x!==n;++x){const w=t[p+x];if(w!==t[m+x]||w!==t[g+x]){u=!0;break}}}if(u){if(c!==o){e[o]=e[c];const p=c*n,m=o*n;for(let g=0;g!==n;++g)t[m+g]=t[p+g]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=ch;class Vs extends Gi{constructor(e,t,n){super(e,t,n)}}Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ja;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class cm extends Gi{}cm.prototype.ValueTypeName="color";class ul extends Gi{}ul.prototype.ValueTypeName="number";class ey extends wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t);let h=e*c;for(let d=h+c;h!==d;h+=4)Wn.slerpFlat(s,0,o,h-c,o,h,u);return s}}class El extends Gi{InterpolantFactoryMethodLinear(e){return new ey(this.times,this.values,this.getValueSize(),e)}}El.prototype.ValueTypeName="quaternion";El.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends Gi{constructor(e,t,n){super(e,t,n)}}Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ja;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class hl extends Gi{}hl.prototype.ValueTypeName="vector";class dl{constructor(e="",t=-1,n=[],r=bh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(oC(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Gi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let c=0;c<s;c++){let u=[],h=[];u.push((c+s-1)%s,c,(c+1)%s),h.push(0,1,0);const d=Jx(u);u=wp(u,1,d),h=wp(h,1,d),!r&&u[0]===0&&(u.push(s),h.push(h[0])),o.push(new ul(".morphTargetInfluences["+t[c].name+"]",u,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let c=0,u=e.length;c<u;c++){const h=e[c],d=h.name.match(s);if(d&&d.length>1){const p=d[1];let m=r[p];m||(r[p]=m=[]),m.push(h)}}const o=[];for(const c in r)o.push(this.CreateFromMorphTargetSequence(c,r[c],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(p,m,g,x,w){if(g.length!==0){const y=[],_=[];am(g,y,_,x),y.length!==0&&w.push(new p(m,y,_))}},r=[],s=e.name||"default",o=e.fps||30,c=e.blendMode;let u=e.length||-1;const h=e.hierarchy||[];for(let p=0;p<h.length;p++){const m=h[p].keys;if(!(!m||m.length===0))if(m[0].morphTargets){const g={};let x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let w=0;w<m[x].morphTargets.length;w++)g[m[x].morphTargets[w]]=-1;for(const w in g){const y=[],_=[];for(let E=0;E!==m[x].morphTargets.length;++E){const M=m[x];y.push(M.time),_.push(M.morphTarget===w?1:0)}r.push(new ul(".morphTargetInfluence["+w+"]",y,_))}u=g.length*o}else{const g=".bones["+t[p].name+"]";n(hl,g+".position",m,"pos",r),n(El,g+".quaternion",m,"rot",r),n(hl,g+".scale",m,"scl",r)}}return r.length===0?null:new this(s,u,r,c)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function sC(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ul;case"vector":case"vector2":case"vector3":case"vector4":return hl;case"color":return cm;case"quaternion":return El;case"bool":case"boolean":return Vs;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function oC(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=sC(i.type);if(i.times===void 0){const t=[],n=[];am(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Sr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class um{constructor(e,t,n){const r=this;let s=!1,o=0,c=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){c++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,c),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){const p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=h.length;p<m;p+=2){const g=h[p],x=h[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null}}}const ty=new um;class si{constructor(e){this.manager=e!==void 0?e:ty,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}si.DEFAULT_MATERIAL_NAME="__DEFAULT";const xr={};class aC extends Error{constructor(e,t){super(e),this.response=t}}class Tr extends si{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Sr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(xr[e]!==void 0){xr[e].push({onLoad:t,onProgress:n,onError:r});return}xr[e]=[],xr[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,u=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const d=xr[e],p=h.body.getReader(),m=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),g=m?parseInt(m):0,x=g!==0;let w=0;const y=new ReadableStream({start(_){E();function E(){p.read().then(({done:M,value:T})=>{if(M)_.close();else{w+=T.byteLength;const N=new ProgressEvent("progress",{lengthComputable:x,loaded:w,total:g});for(let P=0,I=d.length;P<I;P++){const O=d[P];O.onProgress&&O.onProgress(N)}_.enqueue(T),E()}},M=>{_.error(M)})}}});return new Response(y)}else throw new aC(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(d=>new DOMParser().parseFromString(d,c));case"json":return h.json();default:if(c===void 0)return h.text();{const p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,g=new TextDecoder(m);return h.arrayBuffer().then(x=>g.decode(x))}}}).then(h=>{Sr.add(e,h);const d=xr[e];delete xr[e];for(let p=0,m=d.length;p<m;p++){const g=d[p];g.onLoad&&g.onLoad(h)}}).catch(h=>{const d=xr[e];if(d===void 0)throw this.manager.itemError(e),h;delete xr[e];for(let p=0,m=d.length;p<m;p++){const g=d[p];g.onError&&g.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class lC extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Tr(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){r?r(u):console.error(u),s.manager.itemError(e)}},n,r)}parse(e){const t=[];for(let n=0;n<e.length;n++){const r=dl.parse(e[n]);t.push(r)}return t}}class cC extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=[],c=new Dh,u=new Tr(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(s.withCredentials);let h=0;function d(p){u.load(e[p],function(m){const g=s.parse(m,!0);o[p]={width:g.width,height:g.height,format:g.format,mipmaps:g.mipmaps},h+=1,h===6&&(g.mipmapCount===1&&(c.minFilter=qt),c.image=o,c.format=g.format,c.needsUpdate=!0,t&&t(c))},n,r)}if(Array.isArray(e))for(let p=0,m=e.length;p<m;++p)d(p);else u.load(e,function(p){const m=s.parse(p,!0);if(m.isCubemap){const g=m.mipmaps.length/m.mipmapCount;for(let x=0;x<g;x++){o[x]={mipmaps:[]};for(let w=0;w<m.mipmapCount;w++)o[x].mipmaps.push(m.mipmaps[x*m.mipmapCount+w]),o[x].format=m.format,o[x].width=m.width,o[x].height=m.height}c.image=o}else c.image.width=m.width,c.image.height=m.height,c.mipmaps=m.mipmaps;m.mipmapCount===1&&(c.minFilter=qt),c.format=m.format,c.needsUpdate=!0,t&&t(c)},n,r);return c}}class fl extends si{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Sr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const c=rl("img");function u(){d(),Sr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(p){d(),r&&r(p),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){c.removeEventListener("load",u,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",u,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),s.manager.itemStart(e),c.src=e,c}}class uC extends si{constructor(e){super(e)}load(e,t,n,r){const s=new _l;s.colorSpace=Ht;const o=new fl(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let c=0;function u(h){o.load(e[h],function(d){s.images[h]=d,c++,c===6&&(s.needsUpdate=!0,t&&t(s))},void 0,r)}for(let h=0;h<e.length;++h)u(h);return s}}class hC extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new ir,c=new Tr(this.manager);return c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setPath(this.path),c.setWithCredentials(s.withCredentials),c.load(e,function(u){let h;try{h=s.parse(u)}catch(d){if(r!==void 0)r(d);else{console.error(d);return}}h.image!==void 0?o.image=h.image:h.data!==void 0&&(o.image.width=h.width,o.image.height=h.height,o.image.data=h.data),o.wrapS=h.wrapS!==void 0?h.wrapS:Pi,o.wrapT=h.wrapT!==void 0?h.wrapT:Pi,o.magFilter=h.magFilter!==void 0?h.magFilter:qt,o.minFilter=h.minFilter!==void 0?h.minFilter:qt,o.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(o.colorSpace=h.colorSpace),h.flipY!==void 0&&(o.flipY=h.flipY),h.format!==void 0&&(o.format=h.format),h.type!==void 0&&(o.type=h.type),h.mipmaps!==void 0&&(o.mipmaps=h.mipmaps,o.minFilter=tr),h.mipmapCount===1&&(o.minFilter=qt),h.generateMipmaps!==void 0&&(o.generateMipmaps=h.generateMipmaps),o.needsUpdate=!0,t&&t(o,h)},n,r),o}}class dC extends si{constructor(e){super(e)}load(e,t,n,r){const s=new Yt,o=new fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class ns extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ny extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wf=new rt,v0=new D,_0=new D;class hm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;v0.setFromMatrixPosition(e.matrixWorld),t.position.copy(v0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),Wf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class fC extends hm{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Bo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class iy extends ns{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new fC}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const x0=new rt,Aa=new D,Xf=new D;class pC extends hm{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Aa),Xf.copy(n.position),Xf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xf),n.updateMatrixWorld(),r.makeTranslation(-Aa.x,-Aa.y,-Aa.z),x0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(x0)}}class ry extends ns{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pC}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class mC extends hm{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sy extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new mC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oy extends ns{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ay extends ns{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class ly{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*r),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*r)),t.addScaledVector(o[5],1.092548*(r*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*r),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*r),t.addScaledVector(o[5],2*.429043*r*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){const n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}}class cy extends ns{constructor(e=new ly,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class Zh extends si{constructor(e){super(e),this.textures={}}load(e,t,n,r){const s=this,o=new Tr(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){r?r(u):console.error(u),s.manager.itemError(e)}},n,r)}parse(e){const t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}const r=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(r.uuid=e.uuid),e.name!==void 0&&(r.name=e.name),e.color!==void 0&&r.color!==void 0&&r.color.setHex(e.color),e.roughness!==void 0&&(r.roughness=e.roughness),e.metalness!==void 0&&(r.metalness=e.metalness),e.sheen!==void 0&&(r.sheen=e.sheen),e.sheenColor!==void 0&&(r.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(r.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&r.emissive!==void 0&&r.emissive.setHex(e.emissive),e.specular!==void 0&&r.specular!==void 0&&r.specular.setHex(e.specular),e.specularIntensity!==void 0&&(r.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&r.specularColor!==void 0&&r.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(r.shininess=e.shininess),e.clearcoat!==void 0&&(r.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(r.dispersion=e.dispersion),e.iridescence!==void 0&&(r.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(r.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(r.transmission=e.transmission),e.thickness!==void 0&&(r.thickness=e.thickness),e.attenuationDistance!==void 0&&(r.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&r.attenuationColor!==void 0&&r.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(r.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(r.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(r.fog=e.fog),e.flatShading!==void 0&&(r.flatShading=e.flatShading),e.blending!==void 0&&(r.blending=e.blending),e.combine!==void 0&&(r.combine=e.combine),e.side!==void 0&&(r.side=e.side),e.shadowSide!==void 0&&(r.shadowSide=e.shadowSide),e.opacity!==void 0&&(r.opacity=e.opacity),e.transparent!==void 0&&(r.transparent=e.transparent),e.alphaTest!==void 0&&(r.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(r.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(r.depthFunc=e.depthFunc),e.depthTest!==void 0&&(r.depthTest=e.depthTest),e.depthWrite!==void 0&&(r.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(r.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(r.blendSrc=e.blendSrc),e.blendDst!==void 0&&(r.blendDst=e.blendDst),e.blendEquation!==void 0&&(r.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(r.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(r.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(r.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&r.blendColor!==void 0&&r.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(r.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(r.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(r.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(r.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(r.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(r.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(r.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(r.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(r.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(r.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(r.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(r.rotation=e.rotation),e.linewidth!==void 0&&(r.linewidth=e.linewidth),e.dashSize!==void 0&&(r.dashSize=e.dashSize),e.gapSize!==void 0&&(r.gapSize=e.gapSize),e.scale!==void 0&&(r.scale=e.scale),e.polygonOffset!==void 0&&(r.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(r.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(r.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(r.dithering=e.dithering),e.alphaToCoverage!==void 0&&(r.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(r.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(r.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(r.visible=e.visible),e.toneMapped!==void 0&&(r.toneMapped=e.toneMapped),e.userData!==void 0&&(r.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?r.vertexColors=e.vertexColors>0:r.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const s in e.uniforms){const o=e.uniforms[s];switch(r.uniforms[s]={},o.type){case"t":r.uniforms[s].value=n(o.value);break;case"c":r.uniforms[s].value=new Ae().setHex(o.value);break;case"v2":r.uniforms[s].value=new he().fromArray(o.value);break;case"v3":r.uniforms[s].value=new D().fromArray(o.value);break;case"v4":r.uniforms[s].value=new mt().fromArray(o.value);break;case"m3":r.uniforms[s].value=new ft().fromArray(o.value);break;case"m4":r.uniforms[s].value=new rt().fromArray(o.value);break;default:r.uniforms[s].value=o.value}}if(e.defines!==void 0&&(r.defines=e.defines),e.vertexShader!==void 0&&(r.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(r.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(r.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)r.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(r.lights=e.lights),e.clipping!==void 0&&(r.clipping=e.clipping),e.size!==void 0&&(r.size=e.size),e.sizeAttenuation!==void 0&&(r.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(r.map=n(e.map)),e.matcap!==void 0&&(r.matcap=n(e.matcap)),e.alphaMap!==void 0&&(r.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(r.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(r.bumpScale=e.bumpScale),e.normalMap!==void 0&&(r.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(r.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),r.normalScale=new he().fromArray(s)}return e.displacementMap!==void 0&&(r.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(r.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(r.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(r.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(r.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(r.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(r.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(r.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(r.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(r.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(r.envMap=n(e.envMap)),e.envMapRotation!==void 0&&r.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(r.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(r.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(r.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(r.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(r.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(r.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(r.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(r.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(r.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(r.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(r.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(r.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(r.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(r.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(r.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(r.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(r.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(r.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(r.sheenRoughnessMap=n(e.sheenRoughnessMap)),r}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return Zh.createMaterialFromType(e)}static createMaterialFromType(e){const t={ShadowMaterial:Vx,SpriteMaterial:Zp,RawShaderMaterial:Gx,ShaderMaterial:sn,PointsMaterial:Jp,MeshPhysicalMaterial:Wx,MeshStandardMaterial:sm,MeshPhongMaterial:Xx,MeshToonMaterial:jx,MeshNormalMaterial:om,MeshLambertMaterial:qx,MeshDepthMaterial:qp,MeshDistanceMaterial:Yp,MeshBasicMaterial:es,MeshMatcapMaterial:Yx,LineDashedMaterial:Zx,LineBasicMaterial:Qn,Material:En};return new t[e]}}class Ep{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class dm extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class uy extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Tr(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){r?r(u):console.error(u),s.manager.itemError(e)}},n,r)}parse(e){const t={},n={};function r(g,x){if(t[x]!==void 0)return t[x];const y=g.interleavedBuffers[x],_=s(g,y.buffer),E=Po(y.type,_),M=new Lh(E,y.stride);return M.uuid=y.uuid,t[x]=M,M}function s(g,x){if(n[x]!==void 0)return n[x];const y=g.arrayBuffers[x],_=new Uint32Array(y).buffer;return n[x]=_,_}const o=e.isInstancedBufferGeometry?new dm:new vt,c=e.data.index;if(c!==void 0){const g=Po(c.type,c.array);o.setIndex(new Bt(g,1))}const u=e.data.attributes;for(const g in u){const x=u[g];let w;if(x.isInterleavedBufferAttribute){const y=r(e.data,x.data);w=new mi(y,x.itemSize,x.offset,x.normalized)}else{const y=Po(x.type,x.array),_=x.isInstancedBufferAttribute?ko:Bt;w=new _(y,x.itemSize,x.normalized)}x.name!==void 0&&(w.name=x.name),x.usage!==void 0&&w.setUsage(x.usage),o.setAttribute(g,w)}const h=e.data.morphAttributes;if(h)for(const g in h){const x=h[g],w=[];for(let y=0,_=x.length;y<_;y++){const E=x[y];let M;if(E.isInterleavedBufferAttribute){const T=r(e.data,E.data);M=new mi(T,E.itemSize,E.offset,E.normalized)}else{const T=Po(E.type,E.array);M=new Bt(T,E.itemSize,E.normalized)}E.name!==void 0&&(M.name=E.name),w.push(M)}o.morphAttributes[g]=w}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);const p=e.data.groups||e.data.drawcalls||e.data.offsets;if(p!==void 0)for(let g=0,x=p.length;g!==x;++g){const w=p[g];o.addGroup(w.start,w.count,w.materialIndex)}const m=e.data.boundingSphere;if(m!==void 0){const g=new D;m.center!==void 0&&g.fromArray(m.center),o.boundingSphere=new wn(g,m.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}}class gC extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=this.path===""?Ep.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;const c=new Tr(this.manager);c.setPath(this.path),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){let h=null;try{h=JSON.parse(u)}catch(p){r!==void 0&&r(p),console.error("THREE:ObjectLoader: Can't parse "+e+".",p.message);return}const d=h.metadata;if(d===void 0||d.type===void 0||d.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(h,t)},n,r)}async loadAsync(e,t){const n=this,r=this.path===""?Ep.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;const s=new Tr(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);const o=await s.loadAsync(e,t),c=JSON.parse(o),u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(c)}parse(e,t){const n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,r),o=this.parseImages(e.images,function(){t!==void 0&&t(h)}),c=this.parseTextures(e.textures,o),u=this.parseMaterials(e.materials,c),h=this.parseObject(e.object,s,u,c,n),d=this.parseSkeletons(e.skeletons,h);if(this.bindSkeletons(h,d),this.bindLightTargets(h),t!==void 0){let p=!1;for(const m in o)if(o[m].data instanceof HTMLImageElement){p=!0;break}p===!1&&t(h)}return h}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,s),c=this.parseMaterials(e.materials,o),u=this.parseObject(e.object,r,c,o,t),h=this.parseSkeletons(e.skeletons,u);return this.bindSkeletons(u,h),this.bindLightTargets(u),u}parseShapes(e){const t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){const s=new Ns().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){const n={},r={};if(t.traverse(function(s){s.isBone&&(r[s.uuid]=s)}),e!==void 0)for(let s=0,o=e.length;s<o;s++){const c=new Uh().fromJSON(e[s],r);n[c.uuid]=c}return n}parseGeometries(e,t){const n={};if(e!==void 0){const r=new uy;for(let s=0,o=e.length;s<o;s++){let c;const u=e[s];switch(u.type){case"BufferGeometry":case"InstancedBufferGeometry":c=r.parse(u);break;default:u.type in g0?c=g0[u.type].fromJSON(u,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${u.type}"`)}c.uuid=u.uuid,u.name!==void 0&&(c.name=u.name),u.userData!==void 0&&(c.userData=u.userData),n[u.uuid]=c}}return n}parseMaterials(e,t){const n={},r={};if(e!==void 0){const s=new Zh;s.setTextures(t);for(let o=0,c=e.length;o<c;o++){const u=e[o];n[u.uuid]===void 0&&(n[u.uuid]=s.parse(u)),r[u.uuid]=n[u.uuid]}}return r}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const r=e[n],s=dl.parse(r);t[s.uuid]=s}return t}parseImages(e,t){const n=this,r={};let s;function o(u){return n.manager.itemStart(u),s.load(u,function(){n.manager.itemEnd(u)},void 0,function(){n.manager.itemError(u),n.manager.itemEnd(u)})}function c(u){if(typeof u=="string"){const h=u,d=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h)?h:n.resourcePath+h;return o(d)}else return u.data?{data:Po(u.type,u.data),width:u.width,height:u.height}:null}if(e!==void 0&&e.length>0){const u=new um(t);s=new fl(u),s.setCrossOrigin(this.crossOrigin);for(let h=0,d=e.length;h<d;h++){const p=e[h],m=p.url;if(Array.isArray(m)){const g=[];for(let x=0,w=m.length;x<w;x++){const y=m[x],_=c(y);_!==null&&(_ instanceof HTMLImageElement?g.push(_):g.push(new ir(_.data,_.width,_.height)))}r[p.uuid]=new Rs(g)}else{const g=c(p.url);r[p.uuid]=new Rs(g)}}}return r}async parseImagesAsync(e){const t=this,n={};let r;async function s(o){if(typeof o=="string"){const c=o,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:t.resourcePath+c;return await r.loadAsync(u)}else return o.data?{data:Po(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){r=new fl(this.manager),r.setCrossOrigin(this.crossOrigin);for(let o=0,c=e.length;o<c;o++){const u=e[o],h=u.url;if(Array.isArray(h)){const d=[];for(let p=0,m=h.length;p<m;p++){const g=h[p],x=await s(g);x!==null&&(x instanceof HTMLImageElement?d.push(x):d.push(new ir(x.data,x.width,x.height)))}n[u.uuid]=new Rs(d)}else{const d=await s(u.url);n[u.uuid]=new Rs(d)}}}return n}parseTextures(e,t){function n(s,o){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}const r={};if(e!==void 0)for(let s=0,o=e.length;s<o;s++){const c=e[s];c.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',c.uuid),t[c.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",c.image);const u=t[c.image],h=u.data;let d;Array.isArray(h)?(d=new _l,h.length===6&&(d.needsUpdate=!0)):(h&&h.data?d=new ir:d=new Yt,h&&(d.needsUpdate=!0)),d.source=u,d.uuid=c.uuid,c.name!==void 0&&(d.name=c.name),c.mapping!==void 0&&(d.mapping=n(c.mapping,vC)),c.channel!==void 0&&(d.channel=c.channel),c.offset!==void 0&&d.offset.fromArray(c.offset),c.repeat!==void 0&&d.repeat.fromArray(c.repeat),c.center!==void 0&&d.center.fromArray(c.center),c.rotation!==void 0&&(d.rotation=c.rotation),c.wrap!==void 0&&(d.wrapS=n(c.wrap[0],y0),d.wrapT=n(c.wrap[1],y0)),c.format!==void 0&&(d.format=c.format),c.internalFormat!==void 0&&(d.internalFormat=c.internalFormat),c.type!==void 0&&(d.type=c.type),c.colorSpace!==void 0&&(d.colorSpace=c.colorSpace),c.minFilter!==void 0&&(d.minFilter=n(c.minFilter,S0)),c.magFilter!==void 0&&(d.magFilter=n(c.magFilter,S0)),c.anisotropy!==void 0&&(d.anisotropy=c.anisotropy),c.flipY!==void 0&&(d.flipY=c.flipY),c.generateMipmaps!==void 0&&(d.generateMipmaps=c.generateMipmaps),c.premultiplyAlpha!==void 0&&(d.premultiplyAlpha=c.premultiplyAlpha),c.unpackAlignment!==void 0&&(d.unpackAlignment=c.unpackAlignment),c.compareFunction!==void 0&&(d.compareFunction=c.compareFunction),c.userData!==void 0&&(d.userData=c.userData),r[c.uuid]=d}return r}parseObject(e,t,n,r,s){let o;function c(m){return t[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",m),t[m]}function u(m){if(m!==void 0){if(Array.isArray(m)){const g=[];for(let x=0,w=m.length;x<w;x++){const y=m[x];n[y]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",y),g.push(n[y])}return g}return n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),n[m]}}function h(m){return r[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",m),r[m]}let d,p;switch(e.type){case"Scene":o=new sl,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Ae(e.background):o.background=h(e.background)),e.environment!==void 0&&(o.environment=h(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Ih(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Ph(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new pn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new jo(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new oy(e.color,e.intensity);break;case"DirectionalLight":o=new sy(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new ry(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new ay(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new iy(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new ny(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new cy().fromJSON(e);break;case"SkinnedMesh":d=c(e.geometry),p=u(e.material),o=new Cx(d,p),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":d=c(e.geometry),p=u(e.material),o=new nn(d,p);break;case"InstancedMesh":d=c(e.geometry),p=u(e.material);const m=e.count,g=e.instanceMatrix,x=e.instanceColor;o=new Rx(d,p,m),o.instanceMatrix=new ko(new Float32Array(g.array),16),x!==void 0&&(o.instanceColor=new ko(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":d=c(e.geometry),p=u(e.material),o=new Px(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,p),o.geometry=d,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(w=>{const y=new Mn;y.min.fromArray(w.boxMin),y.max.fromArray(w.boxMax);const _=new wn;return _.radius=w.sphereRadius,_.center.fromArray(w.sphereCenter),{boxInitialized:w.boxInitialized,box:y,sphereInitialized:w.sphereInitialized,sphere:_}}),o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=h(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=h(e.colorsTexture.uuid));break;case"LOD":o=new Ax;break;case"Line":o=new Kr(c(e.geometry),u(e.material));break;case"LineLoop":o=new Ix(c(e.geometry),u(e.material));break;case"LineSegments":o=new or(c(e.geometry),u(e.material));break;case"PointCloud":case"Points":o=new Lx(c(e.geometry),u(e.material));break;case"Sprite":o=new bx(u(e.material));break;case"Group":o=new Lo;break;case"Bone":o=new Kp;break;default:o=new Ct}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){const m=e.children;for(let g=0;g<m.length;g++)o.add(this.parseObject(m[g],t,n,r,s))}if(e.animations!==void 0){const m=e.animations;for(let g=0;g<m.length;g++){const x=m[g];o.animations.push(s[x])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);const m=e.levels;for(let g=0;g<m.length;g++){const x=m[g],w=o.getObjectByProperty("uuid",x.object);w!==void 0&&o.addLevel(w,x.distance,x.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const r=t[n.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(r,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,r=e.getObjectByProperty("uuid",n);r!==void 0?t.target=r:t.target=new Ct}})}}const vC={UVMapping:xh,CubeReflectionMapping:wr,CubeRefractionMapping:qr,EquirectangularReflectionMapping:qa,EquirectangularRefractionMapping:Ya,CubeUVReflectionMapping:Go},y0={RepeatWrapping:Za,ClampToEdgeWrapping:Pi,MirroredRepeatWrapping:Ka},S0={NearestFilter:tn,NearestMipmapNearestFilter:Pp,NearestMipmapLinearFilter:Ro,LinearFilter:qt,LinearMipmapNearestFilter:Fa,LinearMipmapLinearFilter:tr};class _C extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Sr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{r&&r(h)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;const u=fetch(e,c).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return Sr.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),Sr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Sr.add(e,u),s.manager.itemStart(e)}}let cu;class fm{static getContext(){return cu===void 0&&(cu=new(window.AudioContext||window.webkitAudioContext)),cu}static setContext(e){cu=e}}class xC extends si{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Tr(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(u){try{const h=u.slice(0);fm.getContext().decodeAudioData(h,function(p){t(p)}).catch(c)}catch(h){c(h)}},n,r);function c(u){r?r(u):console.error(u),s.manager.itemError(e)}}}const M0=new rt,w0=new rt,xs=new rt;class yC{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new pn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new pn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,xs.copy(e.projectionMatrix);const r=t.eyeSep/2,s=r*t.near/t.focus,o=t.near*Math.tan(Us*t.fov*.5)/t.zoom;let c,u;w0.elements[12]=-r,M0.elements[12]=r,c=-o*t.aspect+s,u=o*t.aspect+s,xs.elements[0]=2*t.near/(u-c),xs.elements[8]=(u+c)/(u-c),this.cameraL.projectionMatrix.copy(xs),c=-o*t.aspect-s,u=o*t.aspect-s,xs.elements[0]=2*t.near/(u-c),xs.elements[8]=(u+c)/(u-c),this.cameraR.projectionMatrix.copy(xs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(w0),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(M0)}}class pm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=E0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=E0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function E0(){return performance.now()}const ys=new D,T0=new Wn,SC=new D,Ss=new D;class MC extends Ct{constructor(){super(),this.type="AudioListener",this.context=fm.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new pm}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ys,T0,SC),Ss.set(0,0,-1).applyQuaternion(T0),t.positionX){const r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ys.x,r),t.positionY.linearRampToValueAtTime(ys.y,r),t.positionZ.linearRampToValueAtTime(ys.z,r),t.forwardX.linearRampToValueAtTime(Ss.x,r),t.forwardY.linearRampToValueAtTime(Ss.y,r),t.forwardZ.linearRampToValueAtTime(Ss.z,r),t.upX.linearRampToValueAtTime(n.x,r),t.upY.linearRampToValueAtTime(n.y,r),t.upZ.linearRampToValueAtTime(n.z,r)}else t.setPosition(ys.x,ys.y,ys.z),t.setOrientation(Ss.x,Ss.y,Ss.z,n.x,n.y,n.z)}}class hy extends Ct{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const Ms=new D,b0=new Wn,wC=new D,ws=new D;class EC extends hy{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ms,b0,wC),ws.set(0,0,1).applyQuaternion(b0);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ms.x,n),t.positionY.linearRampToValueAtTime(Ms.y,n),t.positionZ.linearRampToValueAtTime(Ms.z,n),t.orientationX.linearRampToValueAtTime(ws.x,n),t.orientationY.linearRampToValueAtTime(ws.y,n),t.orientationZ.linearRampToValueAtTime(ws.z,n)}else t.setPosition(Ms.x,Ms.y,Ms.z),t.setOrientation(ws.x,ws.y,ws.z)}}class TC{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class dy{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let c=0;c!==r;++c)n[s+c]=n[c];o=t}else{o+=t;const c=t/o;this._mixBufferRegion(n,s,0,c,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,c=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const u=t*this._origIndex;this._mixBufferRegion(n,r,u,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let u=t,h=t+t;u!==h;++u)if(n[u]!==n[u+t]){c.setValue(n,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Wn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){const o=this._workIndex*s;Wn.multiplyQuaternionsFlat(e,o,e,t,e,n),Wn.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){const o=1-r;for(let c=0;c!==s;++c){const u=t+c;e[u]=e[u]*o+e[n+c]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){const c=t+o;e[c]=e[c]+e[n+o]*r}}}const mm="\\[\\]\\.:\\/",bC=new RegExp("["+mm+"]","g"),gm="[^"+mm+"]",AC="[^"+mm.replace("\\.","")+"]",CC=/((?:WC+[\/:])*)/.source.replace("WC",gm),RC=/(WCOD+)?/.source.replace("WCOD",AC),PC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gm),IC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gm),LC=new RegExp("^"+CC+RC+PC+IC+"$"),UC=["material","materials","bones","map"];class DC{constructor(e,t,n){const r=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Pt{constructor(e,t,n){this.path=t,this.parsedPath=n||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Pt.Composite(e,t,n):new Pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bC,"")}static parseTrackName(e){const t=LC.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);UC.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const c=s[o];if(c.name===t||c.uuid===t)return c;const u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const o=e[r];if(o===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=DC;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class NC{constructor(){this.isAnimationObjectGroup=!0,this.uuid=gi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,s=this._bindings,o=s.length;let c,u=e.length,h=this.nCachedObjects_;for(let d=0,p=arguments.length;d!==p;++d){const m=arguments[d],g=m.uuid;let x=t[g];if(x===void 0){x=u++,t[g]=x,e.push(m);for(let w=0,y=o;w!==y;++w)s[w].push(new Pt(m,n[w],r[w]))}else if(x<h){c=e[x];const w=--h,y=e[w];t[y.uuid]=x,e[x]=y,t[g]=w,e[w]=m;for(let _=0,E=o;_!==E;++_){const M=s[_],T=M[w];let N=M[x];M[x]=T,N===void 0&&(N=new Pt(m,n[_],r[_])),M[w]=N}}else e[x]!==c&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=h}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length;let s=this.nCachedObjects_;for(let o=0,c=arguments.length;o!==c;++o){const u=arguments[o],h=u.uuid,d=t[h];if(d!==void 0&&d>=s){const p=s++,m=e[p];t[m.uuid]=d,e[d]=m,t[h]=p,e[p]=u;for(let g=0,x=r;g!==x;++g){const w=n[g],y=w[p],_=w[d];w[d]=y,w[p]=_}}}this.nCachedObjects_=s}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length;let s=this.nCachedObjects_,o=e.length;for(let c=0,u=arguments.length;c!==u;++c){const h=arguments[c],d=h.uuid,p=t[d];if(p!==void 0)if(delete t[d],p<s){const m=--s,g=e[m],x=--o,w=e[x];t[g.uuid]=p,e[p]=g,t[w.uuid]=m,e[m]=w,e.pop();for(let y=0,_=r;y!==_;++y){const E=n[y],M=E[m],T=E[x];E[p]=M,E[m]=T,E.pop()}}else{const m=--o,g=e[m];m>0&&(t[g.uuid]=p),e[p]=g,e.pop();for(let x=0,w=r;x!==w;++x){const y=n[x];y[p]=y[m],y.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){const n=this._bindingsIndicesByPath;let r=n[e];const s=this._bindings;if(r!==void 0)return s[r];const o=this._paths,c=this._parsedPaths,u=this._objects,h=u.length,d=this.nCachedObjects_,p=new Array(h);r=s.length,n[e]=r,o.push(e),c.push(t),s.push(p);for(let m=d,g=u.length;m!==g;++m){const x=u[m];p[m]=new Pt(x,e,t)}return p}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const r=this._paths,s=this._parsedPaths,o=this._bindings,c=o.length-1,u=o[c],h=e[c];t[h]=n,o[n]=u,o.pop(),s[n]=s[c],s.pop(),r[n]=r[c],r.pop()}}}class fy{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;const s=t.tracks,o=s.length,c=new Array(o),u={endingStart:As,endingEnd:As};for(let h=0;h!==o;++h){const d=s[h].createInterpolant(null);c[h]=d,d.settings=u}this._interpolantSettings=u,this._interpolants=c,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Q_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const r=this._clip.duration,s=e._clip.duration,o=s/r,c=r/s;e.warp(1,o,t),this.warp(c,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const r=this._mixer,s=r.time,o=this.timeScale;let c=this._timeScaleInterpolant;c===null&&(c=r._lendControlInterpolant(),this._timeScaleInterpolant=c);const u=c.parameterPositions,h=c.sampleValues;return u[0]=s,u[1]=s+n,h[0]=e/o,h[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const u=(e-s)*n;u<0||n===0?t=0:(this._startTime=null,t=n*u)}t*=this._updateTimeScale(e);const o=this._updateTime(t),c=this._updateWeight(e);if(c>0){const u=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case kp:for(let d=0,p=u.length;d!==p;++d)u[d].evaluate(o),h[d].accumulateAdditive(c);break;case bh:default:for(let d=0,p=u.length;d!==p;++d)u[d].evaluate(o),h[d].accumulate(r,c)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let r=this.time+e,s=this._loopCount;const o=n===$_;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===J_){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const c=Math.floor(r/t);r-=t*c,s+=Math.abs(c);const u=this.repetitions-s;if(u<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(u===1){const h=e<0;this._setEndings(h,!h,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:c})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){const r=this._interpolantSettings;n?(r.endingStart=Cs,r.endingEnd=Cs):(e?r.endingStart=this.zeroSlopeAtStart?Cs:As:r.endingStart=Qa,t?r.endingEnd=this.zeroSlopeAtEnd?Cs:As:r.endingEnd=Qa)}_scheduleFading(e,t,n){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const c=o.parameterPositions,u=o.sampleValues;return c[0]=s,u[0]=t,c[1]=s+e,u[1]=n,this}}const OC=new Float32Array(1);class FC extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,c=e._interpolants,u=n.uuid,h=this._bindingsByRootAndName;let d=h[u];d===void 0&&(d={},h[u]=d);for(let p=0;p!==s;++p){const m=r[p],g=m.name;let x=d[g];if(x!==void 0)++x.referenceCount,o[p]=x;else{if(x=o[p],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,u,g));continue}const w=t&&t._propertyBindings[p].binding.parsedPath;x=new dy(Pt.create(n,g,w),m.ValueTypeName,m.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,u,g),o[p]=x}c[p].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const c=o.knownActions;e._byClipCacheIndex=c.length,c.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,c=o[s],u=c.knownActions,h=u[u.length-1],d=e._byClipCacheIndex;h._byClipCacheIndex=d,u[d]=h,u.pop(),e._byClipCacheIndex=null;const p=c.actionByRoot,m=(e._localRoot||this._root).uuid;delete p[m],u.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,c=o[r],u=t[t.length-1],h=e._cacheIndex;u._cacheIndex=h,t[h]=u,t.pop(),delete c[s],Object.keys(c).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new lm(new Float32Array(2),new Float32Array(2),1,OC),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?dl.findByName(r,e):e;const c=o!==null?o.uuid:e,u=this._actionsByClip[c];let h=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bh),u!==void 0){const p=u.actionByRoot[s];if(p!==void 0&&p.blendMode===n)return p;h=u.knownActions[0],o===null&&(o=h._clip)}if(o===null)return null;const d=new fy(this,o,t,n);return this._bindAction(d,h),this._addInactiveAction(d,c,s),d}existingAction(e,t){const n=t||this._root,r=n.uuid,s=typeof e=="string"?dl.findByName(n,e):e,o=s?s.uuid:e,c=this._actionsByClip[o];return c!==void 0&&c.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let h=0;h!==n;++h)t[h]._update(r,e,s,o);const c=this._bindings,u=this._nActiveBindings;for(let h=0;h!==u;++h)c[h].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const o=s.knownActions;for(let c=0,u=o.length;c!==u;++c){const h=o[c];this._deactivateAction(h);const d=h._cacheIndex,p=t[t.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,p._cacheIndex=d,t[d]=p,t.pop(),this._removeInactiveBindingsForAction(h)}delete r[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const c=n[o].actionByRoot,u=c[t];u!==void 0&&(this._deactivateAction(u),this._removeInactiveAction(u))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const c=s[o];c.restoreOriginalState(),this._removeInactiveBinding(c)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Mt{constructor(e){this.value=e}clone(){return new Mt(this.value.clone===void 0?this.value:this.value.clone())}}let BC=0;class zC extends _i{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:BC++}),this.name="",this.usage=nl,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,r=t.length;n<r;n++){const s=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<s.length;o++)this.uniforms.push(s[o].clone())}return this}clone(){return new this.constructor().copy(this)}}class ph extends Lh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class kC{constructor(e,t,n,r,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const A0=new rt;class py{constructor(e,t,n=0,r=1/0){this.ray=new Wo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return A0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(e,t=!0,n=[]){return Tp(e,this,n,t),n.sort(C0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Tp(e[r],this,n,t);return n.sort(C0),n}}function C0(i,e){return i.distance-e.distance}function Tp(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,c=s.length;o<c;o++)Tp(s[o],e,t,!0)}}class vm{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(en(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class HC{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class _m{constructor(e,t,n,r){_m.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}}const R0=new he;class VC{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=R0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,R0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const P0=new D,uu=new D;class my{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){P0.subVectors(e,this.start),uu.subVectors(this.end,this.start);const n=uu.dot(uu);let s=uu.dot(P0)/n;return t&&(s=en(s,0,1)),s}closestPointToPoint(e,t,n){const r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const I0=new D;class GC extends Ct{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new vt,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,c=1,u=32;o<u;o++,c++){const h=o/u*Math.PI*2,d=c/u*Math.PI*2;r.push(Math.cos(h),Math.sin(h),1,Math.cos(d),Math.sin(d),1)}n.setAttribute("position",new qe(r,3));const s=new Qn({fog:!1,toneMapped:!1});this.cone=new or(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),I0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(I0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Gr=new D,hu=new rt,jf=new rt;class WC extends or{constructor(e){const t=gy(e),n=new vt,r=[],s=[],o=new Ae(0,0,1),c=new Ae(0,1,0);for(let h=0;h<t.length;h++){const d=t[h];d.parent&&d.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(o.r,o.g,o.b),s.push(c.r,c.g,c.b))}n.setAttribute("position",new qe(r,3)),n.setAttribute("color",new qe(s,3));const u=new Qn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,u),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,r=n.getAttribute("position");jf.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const c=t[s];c.parent&&c.parent.isBone&&(hu.multiplyMatrices(jf,c.matrixWorld),Gr.setFromMatrixPosition(hu),r.setXYZ(o,Gr.x,Gr.y,Gr.z),hu.multiplyMatrices(jf,c.parent.matrixWorld),Gr.setFromMatrixPosition(hu),r.setXYZ(o+1,Gr.x,Gr.y,Gr.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function gy(i){const e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,gy(i.children[t]));return e}class XC extends nn{constructor(e,t,n){const r=new Ml(t,4,2),s=new es({wireframe:!0,fog:!1,toneMapped:!1});super(r,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const jC=new D,L0=new Ae,U0=new Ae;class qC extends Ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const r=new Sl(t);r.rotateY(Math.PI*.5),this.material=new es({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const s=r.getAttribute("position"),o=new Float32Array(s.count*3);r.setAttribute("color",new Bt(o,3)),this.add(new nn(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");L0.copy(this.light.color),U0.copy(this.light.groundColor);for(let n=0,r=t.count;n<r;n++){const s=n<r/2?L0:U0;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(jC.setFromMatrixPosition(this.light.matrixWorld).negate())}}class YC extends or{constructor(e=10,t=10,n=4473924,r=8947848){n=new Ae(n),r=new Ae(r);const s=t/2,o=e/t,c=e/2,u=[],h=[];for(let m=0,g=0,x=-c;m<=t;m++,x+=o){u.push(-c,0,x,c,0,x),u.push(x,0,-c,x,0,c);const w=m===s?n:r;w.toArray(h,g),g+=3,w.toArray(h,g),g+=3,w.toArray(h,g),g+=3,w.toArray(h,g),g+=3}const d=new vt;d.setAttribute("position",new qe(u,3)),d.setAttribute("color",new qe(h,3));const p=new Qn({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ZC extends or{constructor(e=10,t=16,n=8,r=64,s=4473924,o=8947848){s=new Ae(s),o=new Ae(o);const c=[],u=[];if(t>1)for(let p=0;p<t;p++){const m=p/t*(Math.PI*2),g=Math.sin(m)*e,x=Math.cos(m)*e;c.push(0,0,0),c.push(g,0,x);const w=p&1?s:o;u.push(w.r,w.g,w.b),u.push(w.r,w.g,w.b)}for(let p=0;p<n;p++){const m=p&1?s:o,g=e-e/n*p;for(let x=0;x<r;x++){let w=x/r*(Math.PI*2),y=Math.sin(w)*g,_=Math.cos(w)*g;c.push(y,0,_),u.push(m.r,m.g,m.b),w=(x+1)/r*(Math.PI*2),y=Math.sin(w)*g,_=Math.cos(w)*g,c.push(y,0,_),u.push(m.r,m.g,m.b)}}const h=new vt;h.setAttribute("position",new qe(c,3)),h.setAttribute("color",new qe(u,3));const d=new Qn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const D0=new D,du=new D,N0=new D;class KC extends Ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new vt;r.setAttribute("position",new qe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const s=new Qn({fog:!1,toneMapped:!1});this.lightPlane=new Kr(r,s),this.add(this.lightPlane),r=new vt,r.setAttribute("position",new qe([0,0,0,0,0,1],3)),this.targetLine=new Kr(r,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),D0.setFromMatrixPosition(this.light.matrixWorld),du.setFromMatrixPosition(this.light.target.matrixWorld),N0.subVectors(du,D0),this.lightPlane.lookAt(du),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(du),this.targetLine.scale.z=N0.length()}}const fu=new D,$t=new vl;class JC extends or{constructor(e){const t=new vt,n=new Qn({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],s=[],o={};c("n1","n2"),c("n2","n4"),c("n4","n3"),c("n3","n1"),c("f1","f2"),c("f2","f4"),c("f4","f3"),c("f3","f1"),c("n1","f1"),c("n2","f2"),c("n3","f3"),c("n4","f4"),c("p","n1"),c("p","n2"),c("p","n3"),c("p","n4"),c("u1","u2"),c("u2","u3"),c("u3","u1"),c("c","t"),c("p","c"),c("cn1","cn2"),c("cn3","cn4"),c("cf1","cf2"),c("cf3","cf4");function c(x,w){u(x),u(w)}function u(x){r.push(0,0,0),s.push(0,0,0),o[x]===void 0&&(o[x]=[]),o[x].push(r.length/3-1)}t.setAttribute("position",new qe(r,3)),t.setAttribute("color",new qe(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const h=new Ae(16755200),d=new Ae(16711680),p=new Ae(43775),m=new Ae(16777215),g=new Ae(3355443);this.setColors(h,d,p,m,g)}setColors(e,t,n,r,s){const c=this.geometry.getAttribute("color");c.setXYZ(0,e.r,e.g,e.b),c.setXYZ(1,e.r,e.g,e.b),c.setXYZ(2,e.r,e.g,e.b),c.setXYZ(3,e.r,e.g,e.b),c.setXYZ(4,e.r,e.g,e.b),c.setXYZ(5,e.r,e.g,e.b),c.setXYZ(6,e.r,e.g,e.b),c.setXYZ(7,e.r,e.g,e.b),c.setXYZ(8,e.r,e.g,e.b),c.setXYZ(9,e.r,e.g,e.b),c.setXYZ(10,e.r,e.g,e.b),c.setXYZ(11,e.r,e.g,e.b),c.setXYZ(12,e.r,e.g,e.b),c.setXYZ(13,e.r,e.g,e.b),c.setXYZ(14,e.r,e.g,e.b),c.setXYZ(15,e.r,e.g,e.b),c.setXYZ(16,e.r,e.g,e.b),c.setXYZ(17,e.r,e.g,e.b),c.setXYZ(18,e.r,e.g,e.b),c.setXYZ(19,e.r,e.g,e.b),c.setXYZ(20,e.r,e.g,e.b),c.setXYZ(21,e.r,e.g,e.b),c.setXYZ(22,e.r,e.g,e.b),c.setXYZ(23,e.r,e.g,e.b),c.setXYZ(24,t.r,t.g,t.b),c.setXYZ(25,t.r,t.g,t.b),c.setXYZ(26,t.r,t.g,t.b),c.setXYZ(27,t.r,t.g,t.b),c.setXYZ(28,t.r,t.g,t.b),c.setXYZ(29,t.r,t.g,t.b),c.setXYZ(30,t.r,t.g,t.b),c.setXYZ(31,t.r,t.g,t.b),c.setXYZ(32,n.r,n.g,n.b),c.setXYZ(33,n.r,n.g,n.b),c.setXYZ(34,n.r,n.g,n.b),c.setXYZ(35,n.r,n.g,n.b),c.setXYZ(36,n.r,n.g,n.b),c.setXYZ(37,n.r,n.g,n.b),c.setXYZ(38,r.r,r.g,r.b),c.setXYZ(39,r.r,r.g,r.b),c.setXYZ(40,s.r,s.g,s.b),c.setXYZ(41,s.r,s.g,s.b),c.setXYZ(42,s.r,s.g,s.b),c.setXYZ(43,s.r,s.g,s.b),c.setXYZ(44,s.r,s.g,s.b),c.setXYZ(45,s.r,s.g,s.b),c.setXYZ(46,s.r,s.g,s.b),c.setXYZ(47,s.r,s.g,s.b),c.setXYZ(48,s.r,s.g,s.b),c.setXYZ(49,s.r,s.g,s.b),c.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,r=1;$t.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),an("c",t,e,$t,0,0,-1),an("t",t,e,$t,0,0,1),an("n1",t,e,$t,-n,-r,-1),an("n2",t,e,$t,n,-r,-1),an("n3",t,e,$t,-n,r,-1),an("n4",t,e,$t,n,r,-1),an("f1",t,e,$t,-n,-r,1),an("f2",t,e,$t,n,-r,1),an("f3",t,e,$t,-n,r,1),an("f4",t,e,$t,n,r,1),an("u1",t,e,$t,n*.7,r*1.1,-1),an("u2",t,e,$t,-n*.7,r*1.1,-1),an("u3",t,e,$t,0,r*2,-1),an("cf1",t,e,$t,-n,0,1),an("cf2",t,e,$t,n,0,1),an("cf3",t,e,$t,0,-r,1),an("cf4",t,e,$t,0,r,1),an("cn1",t,e,$t,-n,0,-1),an("cn2",t,e,$t,n,0,-1),an("cn3",t,e,$t,0,-r,-1),an("cn4",t,e,$t,0,r,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function an(i,e,t,n,r,s,o){fu.set(r,s,o).unproject(n);const c=e[i];if(c!==void 0){const u=t.getAttribute("position");for(let h=0,d=c.length;h<d;h++)u.setXYZ(c[h],fu.x,fu.y,fu.z)}}const pu=new Mn;class QC extends or{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(8*3),s=new vt;s.setIndex(new Bt(n,1)),s.setAttribute("position",new Bt(r,3)),super(s,new Qn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&pu.setFromObject(this.object),pu.isEmpty())return;const t=pu.min,n=pu.max,r=this.geometry.attributes.position,s=r.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class $C extends or{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new vt;s.setIndex(new Bt(n,1)),s.setAttribute("position",new qe(r,3)),super(s,new Qn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class e2 extends Kr{constructor(e,t=1,n=16776960){const r=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new vt;o.setAttribute("position",new qe(s,3)),o.computeBoundingSphere(),super(o,new Qn({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const c=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],u=new vt;u.setAttribute("position",new qe(c,3)),u.computeBoundingSphere(),this.add(new nn(u,new es({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const O0=new D;let mu,qf;class t2 extends Ct{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,r=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",mu===void 0&&(mu=new vt,mu.setAttribute("position",new qe([0,0,0,0,1,0],3)),qf=new Yo(0,.5,1,5,1),qf.translate(0,-.5,0)),this.position.copy(t),this.line=new Kr(mu,new Qn({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new nn(qf,new es({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{O0.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(O0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class n2 extends or{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new vt;r.setAttribute("position",new qe(t,3)),r.setAttribute("color",new qe(n,3));const s=new Qn({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,n){const r=new Ae,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class i2{constructor(){this.type="ShapePath",this.color=new Ae,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ol,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,o){return this.currentPath.bezierCurveTo(e,t,n,r,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(_){const E=[];for(let M=0,T=_.length;M<T;M++){const N=_[M],P=new Ns;P.curves=N.curves,E.push(P)}return E}function n(_,E){const M=E.length;let T=!1;for(let N=M-1,P=0;P<M;N=P++){let I=E[N],O=E[P],G=O.x-I.x,A=O.y-I.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(I=E[P],G=-G,O=E[N],A=-A),_.y<I.y||_.y>O.y)continue;if(_.y===I.y){if(_.x===I.x)return!0}else{const C=A*(_.x-I.x)-G*(_.y-I.y);if(C===0)return!0;if(C<0)continue;T=!T}}else{if(_.y!==I.y)continue;if(O.x<=_.x&&_.x<=I.x||I.x<=_.x&&_.x<=O.x)return!0}}return T}const r=rr.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,c,u;const h=[];if(s.length===1)return c=s[0],u=new Ns,u.curves=c.curves,h.push(u),h;let d=!r(s[0].getPoints());d=e?!d:d;const p=[],m=[];let g=[],x=0,w;m[x]=void 0,g[x]=[];for(let _=0,E=s.length;_<E;_++)c=s[_],w=c.getPoints(),o=r(w),o=e?!o:o,o?(!d&&m[x]&&x++,m[x]={s:new Ns,p:w},m[x].s.curves=c.curves,d&&x++,g[x]=[]):g[x].push({h:c,p:w[0]});if(!m[0])return t(s);if(m.length>1){let _=!1,E=0;for(let M=0,T=m.length;M<T;M++)p[M]=[];for(let M=0,T=m.length;M<T;M++){const N=g[M];for(let P=0;P<N.length;P++){const I=N[P];let O=!0;for(let G=0;G<m.length;G++)n(I.p,m[G].p)&&(M!==G&&E++,O?(O=!1,p[G].push(I)):_=!0);O&&p[M].push(I)}}E>0&&_===!1&&(g=p)}let y;for(let _=0,E=m.length;_<E;_++){u=m[_].s,h.push(u),y=g[_];for(let M=0,T=y.length;M<T;M++)u.holes.push(y[M].h)}return h}}class r2 extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class s2 extends rn{constructor(e=1,t=1,n=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);const o2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Rp,AddEquation:jr,AddOperation:G_,AdditiveAnimationBlendMode:kp,AdditiveBlending:pi,AgXToneMapping:Y_,AlphaFormat:Dp,AlwaysCompare:lx,AlwaysDepth:ja,AlwaysStencilFunc:mp,AmbientLight:oy,AnimationAction:fy,AnimationClip:dl,AnimationLoader:lC,AnimationMixer:FC,AnimationObjectGroup:NC,AnimationUtils:rC,ArcCurve:Ux,ArrayCamera:wx,ArrowHelper:t2,AttachedBindMode:pp,Audio:hy,AudioAnalyser:TC,AudioContext:fm,AudioListener:MC,AudioLoader:xC,AxesHelper:n2,BackSide:ln,BasicDepthPacking:Qr,BasicShadowMap:w_,BatchedMesh:Px,Bone:Kp,BooleanKeyframeTrack:Vs,Box2:VC,Box3:Mn,Box3Helper:$C,BoxGeometry:Hs,BoxHelper:QC,BufferAttribute:Bt,BufferGeometry:vt,BufferGeometryLoader:uy,ByteType:Ip,Cache:Sr,Camera:vl,CameraHelper:JC,CanvasTexture:CA,CapsuleGeometry:Oh,CatmullRomCurve3:Dx,CineonToneMapping:j_,CircleGeometry:Fh,ClampToEdgeWrapping:Pi,Clock:pm,Color:Ae,ColorKeyframeTrack:cm,ColorManagement:Nt,CompressedArrayTexture:bA,CompressedCubeTexture:AA,CompressedTexture:Dh,CompressedTextureLoader:cC,ConeGeometry:Bh,ConstantAlphaFactor:k_,ConstantColorFactor:B_,Controls:r2,CubeCamera:mx,CubeReflectionMapping:wr,CubeRefractionMapping:qr,CubeTexture:_l,CubeTextureLoader:uC,CubeUVReflectionMapping:Go,CubicBezierCurve:$p,CubicBezierCurve3:Nx,CubicInterpolant:Qx,CullFaceBack:hp,CullFaceFront:M_,CullFaceFrontBack:tM,CullFaceNone:S_,Curve:Vi,CurvePath:Fx,CustomBlending:E_,CustomToneMapping:q_,CylinderGeometry:Yo,Cylindrical:HC,Data3DTexture:Gp,DataArrayTexture:Ch,DataTexture:ir,DataTextureLoader:hC,DataUtils:m1,DecrementStencilOp:mM,DecrementWrapStencilOp:vM,DefaultLoadingManager:ty,DepthFormat:Ls,DepthStencilFormat:Zr,DepthTexture:Oo,DetachedBindMode:K_,DirectionalLight:sy,DirectionalLightHelper:KC,DiscreteInterpolant:$x,DisplayP3ColorSpace:Ah,DodecahedronGeometry:zh,DoubleSide:zn,DstAlphaFactor:U_,DstColorFactor:N_,DynamicCopyUsage:LM,DynamicDrawUsage:bM,DynamicReadUsage:RM,EdgesGeometry:Bx,EllipseCurve:Nh,EqualCompare:rx,EqualDepth:Uu,EqualStencilFunc:SM,EquirectangularReflectionMapping:qa,EquirectangularRefractionMapping:Ya,Euler:vi,EventDispatcher:_i,ExtrudeGeometry:Hh,FileLoader:Tr,Float16BufferAttribute:S1,Float32BufferAttribute:qe,FloatType:kn,Fog:Ih,FogExp2:Ph,FramebufferTexture:TA,FrontSide:sr,Frustum:xl,GLBufferAttribute:kC,GLSL1:DM,GLSL3:gp,GreaterCompare:sx,GreaterDepth:Nu,GreaterEqualCompare:ax,GreaterEqualDepth:Du,GreaterEqualStencilFunc:TM,GreaterStencilFunc:wM,GridHelper:YC,Group:Lo,HalfFloatType:ks,HemisphereLight:ny,HemisphereLightHelper:qC,IcosahedronGeometry:Vh,ImageBitmapLoader:_C,ImageLoader:fl,ImageUtils:hx,IncrementStencilOp:pM,IncrementWrapStencilOp:gM,InstancedBufferAttribute:ko,InstancedBufferGeometry:dm,InstancedInterleavedBuffer:ph,InstancedMesh:Rx,Int16BufferAttribute:x1,Int32BufferAttribute:y1,Int8BufferAttribute:g1,IntType:yh,InterleavedBuffer:Lh,InterleavedBufferAttribute:mi,Interpolant:wl,InterpolateDiscrete:Ja,InterpolateLinear:ch,InterpolateSmooth:Eu,InvertStencilOp:_M,KeepStencilOp:Es,KeyframeTrack:Gi,LOD:Ax,LatheGeometry:yl,Layers:Ds,LessCompare:ix,LessDepth:Lu,LessEqualCompare:Hp,LessEqualDepth:Bs,LessEqualStencilFunc:MM,LessStencilFunc:yM,Light:ns,LightProbe:cy,Line:Kr,Line3:my,LineBasicMaterial:Qn,LineCurve:em,LineCurve3:Ox,LineDashedMaterial:Zx,LineLoop:Ix,LineSegments:or,LinearDisplayP3ColorSpace:gl,LinearFilter:qt,LinearInterpolant:lm,LinearMipMapLinearFilter:sM,LinearMipMapNearestFilter:rM,LinearMipmapLinearFilter:tr,LinearMipmapNearestFilter:Fa,LinearSRGBColorSpace:Hi,LinearToneMapping:W_,LinearTransfer:$a,Loader:si,LoaderUtils:Ep,LoadingManager:um,LoopOnce:J_,LoopPingPong:$_,LoopRepeat:Q_,LuminanceAlphaFormat:Fp,LuminanceFormat:Op,MOUSE:$S,Material:En,MaterialLoader:Zh,MathUtils:Rn,Matrix2:_m,Matrix3:ft,Matrix4:rt,MaxEquation:C_,Mesh:nn,MeshBasicMaterial:es,MeshDepthMaterial:qp,MeshDistanceMaterial:Yp,MeshLambertMaterial:qx,MeshMatcapMaterial:Yx,MeshNormalMaterial:om,MeshPhongMaterial:Xx,MeshPhysicalMaterial:Wx,MeshStandardMaterial:sm,MeshToonMaterial:jx,MinEquation:A_,MirroredRepeatWrapping:Ka,MixOperation:V_,MultiplyBlending:fp,MultiplyOperation:pl,NearestFilter:tn,NearestMipMapLinearFilter:iM,NearestMipMapNearestFilter:nM,NearestMipmapLinearFilter:Ro,NearestMipmapNearestFilter:Pp,NeutralToneMapping:Z_,NeverCompare:nx,NeverDepth:Iu,NeverStencilFunc:xM,NoBlending:Gn,NoColorSpace:zi,NoToneMapping:ki,NormalAnimationBlendMode:bh,NormalBlending:Is,NotEqualCompare:ox,NotEqualDepth:Ou,NotEqualStencilFunc:EM,NumberKeyframeTrack:ul,Object3D:Ct,ObjectLoader:gC,ObjectSpaceNormalMap:tx,OctahedronGeometry:Sl,OneFactor:P_,OneMinusConstantAlphaFactor:H_,OneMinusConstantColorFactor:z_,OneMinusDstAlphaFactor:D_,OneMinusDstColorFactor:O_,OneMinusSrcAlphaFactor:Pu,OneMinusSrcColorFactor:L_,OrthographicCamera:jo,P3Primaries:tl,PCFShadowMap:_h,PCFSoftShadowMap:Oa,PMREMGenerator:vp,Path:ol,PerspectiveCamera:pn,Plane:Xr,PlaneGeometry:Xo,PlaneHelper:e2,PointLight:ry,PointLightHelper:XC,Points:Lx,PointsMaterial:Jp,PolarGridHelper:ZC,PolyhedronGeometry:ts,PositionalAudio:EC,PropertyBinding:Pt,PropertyMixer:dy,QuadraticBezierCurve:tm,QuadraticBezierCurve3:nm,Quaternion:Wn,QuaternionKeyframeTrack:El,QuaternionLinearInterpolant:ey,RED_GREEN_RGTC2_Format:ah,RED_RGTC1_Format:zp,REVISION:Jr,RGBADepthPacking:ex,RGBAFormat:Hn,RGBAIntegerFormat:Th,RGBA_ASTC_10x10_Format:th,RGBA_ASTC_10x5_Format:Qu,RGBA_ASTC_10x6_Format:$u,RGBA_ASTC_10x8_Format:eh,RGBA_ASTC_12x10_Format:nh,RGBA_ASTC_12x12_Format:ih,RGBA_ASTC_4x4_Format:Wu,RGBA_ASTC_5x4_Format:Xu,RGBA_ASTC_5x5_Format:ju,RGBA_ASTC_6x5_Format:qu,RGBA_ASTC_6x6_Format:Yu,RGBA_ASTC_8x5_Format:Zu,RGBA_ASTC_8x6_Format:Ku,RGBA_ASTC_8x8_Format:Ju,RGBA_BPTC_Format:Va,RGBA_ETC2_EAC_Format:Gu,RGBA_PVRTC_2BPPV1_Format:ku,RGBA_PVRTC_4BPPV1_Format:zu,RGBA_S3TC_DXT1_Format:za,RGBA_S3TC_DXT3_Format:ka,RGBA_S3TC_DXT5_Format:Ha,RGBDepthPacking:uM,RGBFormat:Np,RGBIntegerFormat:oM,RGB_BPTC_SIGNED_Format:rh,RGB_BPTC_UNSIGNED_Format:sh,RGB_ETC1_Format:Hu,RGB_ETC2_Format:Vu,RGB_PVRTC_2BPPV1_Format:Bu,RGB_PVRTC_4BPPV1_Format:Fu,RGB_S3TC_DXT1_Format:Ba,RGDepthPacking:hM,RGFormat:Bp,RGIntegerFormat:Eh,RawShaderMaterial:Gx,Ray:Wo,Raycaster:py,Rec709Primaries:el,RectAreaLight:ay,RedFormat:wh,RedIntegerFormat:ml,ReinhardToneMapping:X_,RenderTarget:dx,RepeatWrapping:Za,ReplaceStencilOp:fM,ReverseSubtractEquation:b_,RingGeometry:Gh,SIGNED_RED_GREEN_RGTC2_Format:lh,SIGNED_RED_RGTC1_Format:oh,SRGBColorSpace:Ht,SRGBTransfer:Gt,Scene:sl,ShaderChunk:gt,ShaderLib:Bi,ShaderMaterial:sn,ShadowMaterial:Vx,Shape:Ns,ShapeGeometry:Wh,ShapePath:i2,ShapeUtils:rr,ShortType:Lp,Skeleton:Uh,SkeletonHelper:WC,SkinnedMesh:Cx,Source:Rs,Sphere:wn,SphereGeometry:Ml,Spherical:vm,SphericalHarmonics3:ly,SplineCurve:im,SpotLight:iy,SpotLightHelper:GC,Sprite:bx,SpriteMaterial:Zp,SrcAlphaFactor:Ru,SrcAlphaSaturateFactor:F_,SrcColorFactor:I_,StaticCopyUsage:IM,StaticDrawUsage:nl,StaticReadUsage:CM,StereoCamera:yC,StreamCopyUsage:UM,StreamDrawUsage:AM,StreamReadUsage:PM,StringKeyframeTrack:Gs,SubtractEquation:T_,SubtractiveBlending:dp,TOUCH:eM,TangentSpaceNormalMap:$r,TetrahedronGeometry:Xh,Texture:Yt,TextureLoader:dC,TextureUtils:rA,TorusGeometry:jh,TorusKnotGeometry:qh,Triangle:ri,TriangleFanDrawMode:cM,TriangleStripDrawMode:lM,TrianglesDrawMode:aM,TubeGeometry:Yh,UVMapping:xh,Uint16BufferAttribute:Wp,Uint32BufferAttribute:Xp,Uint8BufferAttribute:v1,Uint8ClampedBufferAttribute:_1,Uniform:Mt,UniformsGroup:zC,UniformsLib:Ie,UniformsUtils:uh,UnsignedByteType:mn,UnsignedInt248Type:Yr,UnsignedInt5999Type:Up,UnsignedIntType:Er,UnsignedShort4444Type:Sh,UnsignedShort5551Type:Mh,UnsignedShortType:Fo,VSMShadowMap:Fi,Vector2:he,Vector3:D,Vector4:mt,VectorKeyframeTrack:hl,VideoTexture:EA,WebGL3DRenderTarget:s1,WebGLArrayRenderTarget:r1,WebGLCoordinateSystem:nr,WebGLCubeRenderTarget:gx,WebGLMultipleRenderTargets:s2,WebGLRenderTarget:rn,WebGLRenderer:Ex,WebGLUtils:Mx,WebGPUCoordinateSystem:il,WireframeGeometry:rm,WrapAroundEnding:Qa,ZeroCurvatureEnding:As,ZeroFactor:R_,ZeroSlopeEnding:Cs,ZeroStencilOp:dM,createCanvasElement:ux},Symbol.toStringTag,{value:"Module"}));var vy={exports:{}},Ws={};/**
 * @license React
 * react-reconciler-constants.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */Ws.ConcurrentRoot=1;Ws.ContinuousEventPriority=4;Ws.DefaultEventPriority=16;Ws.DiscreteEventPriority=1;Ws.IdleEventPriority=536870912;Ws.LegacyRoot=0;vy.exports=Ws;var Do=vy.exports;function a2(i){let e;const t=new Set,n=(h,d)=>{const p=typeof h=="function"?h(e):h;if(p!==e){const m=e;e=d?p:Object.assign({},e,p),t.forEach(g=>g(e,m))}},r=()=>e,s=(h,d=r,p=Object.is)=>{console.warn("[DEPRECATED] Please use `subscribeWithSelector` middleware");let m=d(e);function g(){const x=d(e);if(!p(m,x)){const w=m;h(m=x,w)}}return t.add(g),()=>t.delete(g)},u={setState:n,getState:r,subscribe:(h,d,p)=>d||p?s(h,d,p):(t.add(h),()=>t.delete(h)),destroy:()=>t.clear()};return e=i(n,r,u),u}const l2=typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent),F0=l2?W.useEffect:W.useLayoutEffect;function c2(i){const e=typeof i=="function"?a2(i):i,t=(n=e.getState,r=Object.is)=>{const[,s]=W.useReducer(y=>y+1,0),o=e.getState(),c=W.useRef(o),u=W.useRef(n),h=W.useRef(r),d=W.useRef(!1),p=W.useRef();p.current===void 0&&(p.current=n(o));let m,g=!1;(c.current!==o||u.current!==n||h.current!==r||d.current)&&(m=n(o),g=!r(p.current,m)),F0(()=>{g&&(p.current=m),c.current=o,u.current=n,h.current=r,d.current=!1});const x=W.useRef(o);F0(()=>{const y=()=>{try{const E=e.getState(),M=u.current(E);h.current(p.current,M)||(c.current=E,p.current=M,s())}catch{d.current=!0,s()}},_=e.subscribe(y);return e.getState()!==x.current&&y(),_},[]);const w=g?m:p.current;return W.useDebugValue(w),w};return Object.assign(t,e),t[Symbol.iterator]=function(){console.warn("[useStore, api] = create() is deprecated and will be removed in v4");const n=[t,e];return{next(){const r=n.length<=0;return{value:n.shift(),done:r}}}},t}var _y={exports:{}},Yf={exports:{}},Zf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B0;function u2(){return B0||(B0=1,function(i){function e(U,V){var H=U.length;U.push(V);e:for(;0<H;){var te=H-1>>>1,ve=U[te];if(0<r(ve,V))U[te]=V,U[H]=ve,H=te;else break e}}function t(U){return U.length===0?null:U[0]}function n(U){if(U.length===0)return null;var V=U[0],H=U.pop();if(H!==V){U[0]=H;e:for(var te=0,ve=U.length,Se=ve>>>1;te<Se;){var $=2*(te+1)-1,oe=U[$],_e=$+1,ye=U[_e];if(0>r(oe,H))_e<ve&&0>r(ye,oe)?(U[te]=ye,U[_e]=H,te=_e):(U[te]=oe,U[$]=H,te=$);else if(_e<ve&&0>r(ye,H))U[te]=ye,U[_e]=H,te=_e;else break e}}return V}function r(U,V){var H=U.sortIndex-V.sortIndex;return H!==0?H:U.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;i.unstable_now=function(){return s.now()}}else{var o=Date,c=o.now();i.unstable_now=function(){return o.now()-c}}var u=[],h=[],d=1,p=null,m=3,g=!1,x=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(U){for(var V=t(h);V!==null;){if(V.callback===null)n(h);else if(V.startTime<=U)n(h),V.sortIndex=V.expirationTime,e(u,V);else break;V=t(h)}}function T(U){if(w=!1,M(U),!x)if(t(u)!==null)x=!0,Q(N);else{var V=t(h);V!==null&&pe(T,V.startTime-U)}}function N(U,V){x=!1,w&&(w=!1,_(O),O=-1),g=!0;var H=m;try{for(M(V),p=t(u);p!==null&&(!(p.expirationTime>V)||U&&!C());){var te=p.callback;if(typeof te=="function"){p.callback=null,m=p.priorityLevel;var ve=te(p.expirationTime<=V);V=i.unstable_now(),typeof ve=="function"?p.callback=ve:p===t(u)&&n(u),M(V)}else n(u);p=t(u)}if(p!==null)var Se=!0;else{var $=t(h);$!==null&&pe(T,$.startTime-V),Se=!1}return Se}finally{p=null,m=H,g=!1}}var P=!1,I=null,O=-1,G=5,A=-1;function C(){return!(i.unstable_now()-A<G)}function X(){if(I!==null){var U=i.unstable_now();A=U;var V=!0;try{V=I(!0,U)}finally{V?q():(P=!1,I=null)}}else P=!1}var q;if(typeof E=="function")q=function(){E(X)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,ue=ee.port2;ee.port1.onmessage=X,q=function(){ue.postMessage(null)}}else q=function(){y(X,0)};function Q(U){I=U,P||(P=!0,q())}function pe(U,V){O=y(function(){U(i.unstable_now())},V)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_continueExecution=function(){x||g||(x=!0,Q(N))},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return m},i.unstable_getFirstCallbackNode=function(){return t(u)},i.unstable_next=function(U){switch(m){case 1:case 2:case 3:var V=3;break;default:V=m}var H=m;m=V;try{return U()}finally{m=H}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(U,V){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var H=m;m=U;try{return V()}finally{m=H}},i.unstable_scheduleCallback=function(U,V,H){var te=i.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?te+H:te):H=te,U){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=H+ve,U={id:d++,callback:V,priorityLevel:U,startTime:H,expirationTime:ve,sortIndex:-1},H>te?(U.sortIndex=H,e(h,U),t(u)===null&&U===t(h)&&(w?(_(O),O=-1):w=!0,pe(T,H-te))):(U.sortIndex=ve,e(u,U),x||g||(x=!0,Q(N))),U},i.unstable_shouldYield=C,i.unstable_wrapCallback=function(U){var V=m;return function(){var H=m;m=V;try{return U.apply(this,arguments)}finally{m=H}}}}(Zf)),Zf}var z0;function h2(){return z0||(z0=1,Yf.exports=u2()),Yf.exports}/**
 * @license React
 * react-reconciler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d2=function(e){var t={},n=W,r=h2(),s=Object.assign;function o(a){for(var l="https://reactjs.org/docs/error-decoder.html?invariant="+a,f=1;f<arguments.length;f++)l+="&args[]="+encodeURIComponent(arguments[f]);return"Minified React error #"+a+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,u=Symbol.for("react.element"),h=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),x=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),E=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),T=Symbol.for("react.offscreen"),N=Symbol.iterator;function P(a){return a===null||typeof a!="object"?null:(a=N&&a[N]||a["@@iterator"],typeof a=="function"?a:null)}function I(a){if(a==null)return null;if(typeof a=="function")return a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case d:return"Fragment";case h:return"Portal";case m:return"Profiler";case p:return"StrictMode";case y:return"Suspense";case _:return"SuspenseList"}if(typeof a=="object")switch(a.$$typeof){case x:return(a.displayName||"Context")+".Consumer";case g:return(a._context.displayName||"Context")+".Provider";case w:var l=a.render;return a=a.displayName,a||(a=l.displayName||l.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case E:return l=a.displayName||null,l!==null?l:I(a.type)||"Memo";case M:l=a._payload,a=a._init;try{return I(a(l))}catch{}}return null}function O(a){var l=a.type;switch(a.tag){case 24:return"Cache";case 9:return(l.displayName||"Context")+".Consumer";case 10:return(l._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=l.render,a=a.displayName||a.name||"",l.displayName||(a!==""?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return l;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return I(l);case 8:return l===p?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof l=="function")return l.displayName||l.name||null;if(typeof l=="string")return l}return null}function G(a){var l=a,f=a;if(a.alternate)for(;l.return;)l=l.return;else{a=l;do l=a,l.flags&4098&&(f=l.return),a=l.return;while(a)}return l.tag===3?f:null}function A(a){if(G(a)!==a)throw Error(o(188))}function C(a){var l=a.alternate;if(!l){if(l=G(a),l===null)throw Error(o(188));return l!==a?null:a}for(var f=a,v=l;;){var S=f.return;if(S===null)break;var b=S.alternate;if(b===null){if(v=S.return,v!==null){f=v;continue}break}if(S.child===b.child){for(b=S.child;b;){if(b===f)return A(S),a;if(b===v)return A(S),l;b=b.sibling}throw Error(o(188))}if(f.return!==v.return)f=S,v=b;else{for(var k=!1,j=S.child;j;){if(j===f){k=!0,f=S,v=b;break}if(j===v){k=!0,v=S,f=b;break}j=j.sibling}if(!k){for(j=b.child;j;){if(j===f){k=!0,f=b,v=S;break}if(j===v){k=!0,v=b,f=S;break}j=j.sibling}if(!k)throw Error(o(189))}}if(f.alternate!==v)throw Error(o(190))}if(f.tag!==3)throw Error(o(188));return f.stateNode.current===f?a:l}function X(a){return a=C(a),a!==null?q(a):null}function q(a){if(a.tag===5||a.tag===6)return a;for(a=a.child;a!==null;){var l=q(a);if(l!==null)return l;a=a.sibling}return null}function ee(a){if(a.tag===5||a.tag===6)return a;for(a=a.child;a!==null;){if(a.tag!==4){var l=ee(a);if(l!==null)return l}a=a.sibling}return null}var ue=Array.isArray,Q=e.getPublicInstance,pe=e.getRootHostContext,U=e.getChildHostContext,V=e.prepareForCommit,H=e.resetAfterCommit,te=e.createInstance,ve=e.appendInitialChild,Se=e.finalizeInitialChildren,$=e.prepareUpdate,oe=e.shouldSetTextContent,_e=e.createTextInstance,ye=e.scheduleTimeout,Ze=e.cancelTimeout,Te=e.noTimeout,Ke=e.isPrimaryRenderer,nt=e.supportsMutation,me=e.supportsPersistence,F=e.supportsHydration,Re=e.getInstanceFromNode,Ce=e.preparePortalMount,Me=e.getCurrentEventPriority,Pe=e.detachDeletedInstance,$e=e.supportsMicrotasks,Fe=e.scheduleMicrotask,B=e.supportsTestSelectors,R=e.findFiberRoot,ne=e.getBoundingRect,de=e.getTextContent,ge=e.isHiddenSubtree,fe=e.matchAccessibilityRole,Ye=e.setFocusIfFocusable,Le=e.setupIntersectionObserver,ke=e.appendChild,wt=e.appendChildToContainer,we=e.commitTextUpdate,He=e.commitMount,at=e.commitUpdate,lt=e.insertBefore,Ve=e.insertInContainerBefore,Et=e.removeChild,ut=e.removeChildFromContainer,zt=e.resetTextContent,Y=e.hideInstance,Be=e.hideTextInstance,le=e.unhideInstance,xe=e.unhideTextInstance,Ne=e.clearContainer,ze=e.cloneInstance,Tt=e.createContainerChildSet,Zt=e.appendChildToContainerChildSet,In=e.finalizeContainerChildren,bt=e.replaceContainerChildren,Tn=e.cloneHiddenInstance,yi=e.cloneHiddenTextInstance,bl=e.canHydrateInstance,Al=e.canHydrateTextInstance,ar=e.canHydrateSuspenseInstance,Xs=e.isSuspenseInstancePending,js=e.isSuspenseInstanceFallback,Cl=e.registerSuspenseInstanceRetry,Wi=e.getNextHydratableSibling,Rl=e.getFirstHydratableChild,qs=e.getFirstHydratableChildWithinContainer,Pl=e.getFirstHydratableChildWithinSuspenseInstance,Il=e.hydrateInstance,Kh=e.hydrateTextInstance,Jh=e.hydrateSuspenseInstance,Qh=e.getNextHydratableInstanceAfterSuspenseInstance,L=e.commitHydratedContainer,Z=e.commitHydratedSuspenseInstance,re=e.clearSuspenseBoundary,se=e.clearSuspenseBoundaryFromContainer,J=e.shouldDeleteUnhydratedTailInstances,be=e.didNotMatchHydratedContainerTextInstance,Oe=e.didNotMatchHydratedTextInstance,Ge;function We(a){if(Ge===void 0)try{throw Error()}catch(f){var l=f.stack.trim().match(/\n( *(at )?)/);Ge=l&&l[1]||""}return`
`+Ge+a}var st=!1;function ot(a,l){if(!a||st)return"";st=!0;var f=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(l)if(l=function(){throw Error()},Object.defineProperty(l.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(l,[])}catch(Ee){var v=Ee}Reflect.construct(a,[],l)}else{try{l.call()}catch(Ee){v=Ee}a.call(l.prototype)}else{try{throw Error()}catch(Ee){v=Ee}a()}}catch(Ee){if(Ee&&v&&typeof Ee.stack=="string"){for(var S=Ee.stack.split(`
`),b=v.stack.split(`
`),k=S.length-1,j=b.length-1;1<=k&&0<=j&&S[k]!==b[j];)j--;for(;1<=k&&0<=j;k--,j--)if(S[k]!==b[j]){if(k!==1||j!==1)do if(k--,j--,0>j||S[k]!==b[j]){var ce=`
`+S[k].replace(" at new "," at ");return a.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",a.displayName)),ce}while(1<=k&&0<=j);break}}}finally{st=!1,Error.prepareStackTrace=f}return(a=a?a.displayName||a.name:"")?We(a):""}var Je=Object.prototype.hasOwnProperty,Rt=[],It=-1;function Ft(a){return{current:a}}function xt(a){0>It||(a.current=Rt[It],Rt[It]=null,It--)}function et(a,l){It++,Rt[It]=a.current,a.current=l}var je={},At=Ft(je),ct=Ft(!1),dn=je;function ai(a,l){var f=a.type.contextTypes;if(!f)return je;var v=a.stateNode;if(v&&v.__reactInternalMemoizedUnmaskedChildContext===l)return v.__reactInternalMemoizedMaskedChildContext;var S={},b;for(b in f)S[b]=l[b];return v&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=l,a.__reactInternalMemoizedMaskedChildContext=S),S}function kt(a){return a=a.childContextTypes,a!=null}function br(){xt(ct),xt(At)}function Xt(a,l,f){if(At.current!==je)throw Error(o(168));et(At,l),et(ct,f)}function Ii(a,l,f){var v=a.stateNode;if(l=l.childContextTypes,typeof v.getChildContext!="function")return f;v=v.getChildContext();for(var S in v)if(!(S in l))throw Error(o(108,O(a)||"Unknown",S));return s({},f,v)}function Ar(a){return a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||je,dn=At.current,et(At,a),et(ct,ct.current),!0}function Xn(a,l,f){var v=a.stateNode;if(!v)throw Error(o(169));f?(a=Ii(a,l,dn),v.__reactInternalMemoizedMergedChildContext=a,xt(ct),xt(At),et(At,a)):xt(ct),et(ct,f)}var jn=Math.clz32?Math.clz32:Qy,$h=Math.log,Ll=Math.LN2;function Qy(a){return a>>>=0,a===0?32:31-($h(a)/Ll|0)|0}var Ul=64,Dl=4194304;function Ko(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return a}}function Nl(a,l){var f=a.pendingLanes;if(f===0)return 0;var v=0,S=a.suspendedLanes,b=a.pingedLanes,k=f&268435455;if(k!==0){var j=k&~S;j!==0?v=Ko(j):(b&=k,b!==0&&(v=Ko(b)))}else k=f&~S,k!==0?v=Ko(k):b!==0&&(v=Ko(b));if(v===0)return 0;if(l!==0&&l!==v&&!(l&S)&&(S=v&-v,b=l&-l,S>=b||S===16&&(b&4194240)!==0))return l;if(v&4&&(v|=f&16),l=a.entangledLanes,l!==0)for(a=a.entanglements,l&=v;0<l;)f=31-jn(l),S=1<<f,v|=a[f],l&=~S;return v}function $y(a,l){switch(a){case 1:case 2:case 4:return l+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eS(a,l){for(var f=a.suspendedLanes,v=a.pingedLanes,S=a.expirationTimes,b=a.pendingLanes;0<b;){var k=31-jn(b),j=1<<k,ce=S[k];ce===-1?(!(j&f)||j&v)&&(S[k]=$y(j,l)):ce<=l&&(a.expiredLanes|=j),b&=~j}}function ed(a){return a=a.pendingLanes&-1073741825,a!==0?a:a&1073741824?1073741824:0}function td(a){for(var l=[],f=0;31>f;f++)l.push(a);return l}function Jo(a,l,f){a.pendingLanes|=l,l!==536870912&&(a.suspendedLanes=0,a.pingedLanes=0),a=a.eventTimes,l=31-jn(l),a[l]=f}function tS(a,l){var f=a.pendingLanes&~l;a.pendingLanes=l,a.suspendedLanes=0,a.pingedLanes=0,a.expiredLanes&=l,a.mutableReadLanes&=l,a.entangledLanes&=l,l=a.entanglements;var v=a.eventTimes;for(a=a.expirationTimes;0<f;){var S=31-jn(f),b=1<<S;l[S]=0,v[S]=-1,a[S]=-1,f&=~b}}function nd(a,l){var f=a.entangledLanes|=l;for(a=a.entanglements;f;){var v=31-jn(f),S=1<<v;S&l|a[v]&l&&(a[v]|=l),f&=~S}}var Lt=0;function bm(a){return a&=-a,1<a?4<a?a&268435455?16:536870912:4:1}var id=r.unstable_scheduleCallback,Am=r.unstable_cancelCallback,nS=r.unstable_shouldYield,iS=r.unstable_requestPaint,_n=r.unstable_now,rd=r.unstable_ImmediatePriority,rS=r.unstable_UserBlockingPriority,sd=r.unstable_NormalPriority,sS=r.unstable_IdlePriority,Ol=null,Xi=null;function oS(a){if(Xi&&typeof Xi.onCommitFiberRoot=="function")try{Xi.onCommitFiberRoot(Ol,a,void 0,(a.current.flags&128)===128)}catch{}}function aS(a,l){return a===l&&(a!==0||1/a===1/l)||a!==a&&l!==l}var ji=typeof Object.is=="function"?Object.is:aS,lr=null,Fl=!1,od=!1;function Cm(a){lr===null?lr=[a]:lr.push(a)}function lS(a){Fl=!0,Cm(a)}function qi(){if(!od&&lr!==null){od=!0;var a=0,l=Lt;try{var f=lr;for(Lt=1;a<f.length;a++){var v=f[a];do v=v(!0);while(v!==null)}lr=null,Fl=!1}catch(S){throw lr!==null&&(lr=lr.slice(a+1)),id(rd,qi),S}finally{Lt=l,od=!1}}return null}var cS=c.ReactCurrentBatchConfig;function Bl(a,l){if(ji(a,l))return!0;if(typeof a!="object"||a===null||typeof l!="object"||l===null)return!1;var f=Object.keys(a),v=Object.keys(l);if(f.length!==v.length)return!1;for(v=0;v<f.length;v++){var S=f[v];if(!Je.call(l,S)||!ji(a[S],l[S]))return!1}return!0}function uS(a){switch(a.tag){case 5:return We(a.type);case 16:return We("Lazy");case 13:return We("Suspense");case 19:return We("SuspenseList");case 0:case 2:case 15:return a=ot(a.type,!1),a;case 11:return a=ot(a.type.render,!1),a;case 1:return a=ot(a.type,!0),a;default:return""}}function Li(a,l){if(a&&a.defaultProps){l=s({},l),a=a.defaultProps;for(var f in a)l[f]===void 0&&(l[f]=a[f]);return l}return l}var zl=Ft(null),kl=null,Ys=null,ad=null;function ld(){ad=Ys=kl=null}function Rm(a,l,f){Ke?(et(zl,l._currentValue),l._currentValue=f):(et(zl,l._currentValue2),l._currentValue2=f)}function cd(a){var l=zl.current;xt(zl),Ke?a._currentValue=l:a._currentValue2=l}function ud(a,l,f){for(;a!==null;){var v=a.alternate;if((a.childLanes&l)!==l?(a.childLanes|=l,v!==null&&(v.childLanes|=l)):v!==null&&(v.childLanes&l)!==l&&(v.childLanes|=l),a===f)break;a=a.return}}function Zs(a,l){kl=a,ad=Ys=null,a=a.dependencies,a!==null&&a.firstContext!==null&&(a.lanes&l&&(ui=!0),a.firstContext=null)}function Si(a){var l=Ke?a._currentValue:a._currentValue2;if(ad!==a)if(a={context:a,memoizedValue:l,next:null},Ys===null){if(kl===null)throw Error(o(308));Ys=a,kl.dependencies={lanes:0,firstContext:a}}else Ys=Ys.next=a;return l}var Yi=null,Cr=!1;function hd(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pm(a,l){a=a.updateQueue,l.updateQueue===a&&(l.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function cr(a,l){return{eventTime:a,lane:l,tag:0,payload:null,callback:null,next:null}}function Rr(a,l){var f=a.updateQueue;f!==null&&(f=f.shared,cn!==null&&a.mode&1&&!(yt&2)?(a=f.interleaved,a===null?(l.next=l,Yi===null?Yi=[f]:Yi.push(f)):(l.next=a.next,a.next=l),f.interleaved=l):(a=f.pending,a===null?l.next=l:(l.next=a.next,a.next=l),f.pending=l))}function Hl(a,l,f){if(l=l.updateQueue,l!==null&&(l=l.shared,(f&4194240)!==0)){var v=l.lanes;v&=a.pendingLanes,f|=v,l.lanes=f,nd(a,f)}}function Im(a,l){var f=a.updateQueue,v=a.alternate;if(v!==null&&(v=v.updateQueue,f===v)){var S=null,b=null;if(f=f.firstBaseUpdate,f!==null){do{var k={eventTime:f.eventTime,lane:f.lane,tag:f.tag,payload:f.payload,callback:f.callback,next:null};b===null?S=b=k:b=b.next=k,f=f.next}while(f!==null);b===null?S=b=l:b=b.next=l}else S=b=l;f={baseState:v.baseState,firstBaseUpdate:S,lastBaseUpdate:b,shared:v.shared,effects:v.effects},a.updateQueue=f;return}a=f.lastBaseUpdate,a===null?f.firstBaseUpdate=l:a.next=l,f.lastBaseUpdate=l}function Vl(a,l,f,v){var S=a.updateQueue;Cr=!1;var b=S.firstBaseUpdate,k=S.lastBaseUpdate,j=S.shared.pending;if(j!==null){S.shared.pending=null;var ce=j,Ee=ce.next;ce.next=null,k===null?b=Ee:k.next=Ee,k=ce;var Xe=a.alternate;Xe!==null&&(Xe=Xe.updateQueue,j=Xe.lastBaseUpdate,j!==k&&(j===null?Xe.firstBaseUpdate=Ee:j.next=Ee,Xe.lastBaseUpdate=ce))}if(b!==null){var ht=S.baseState;k=0,Xe=Ee=ce=null,j=b;do{var it=j.lane,Vt=j.eventTime;if((v&it)===it){Xe!==null&&(Xe=Xe.next={eventTime:Vt,lane:0,tag:j.tag,payload:j.payload,callback:j.callback,next:null});e:{var tt=a,Nn=j;switch(it=l,Vt=f,Nn.tag){case 1:if(tt=Nn.payload,typeof tt=="function"){ht=tt.call(Vt,ht,it);break e}ht=tt;break e;case 3:tt.flags=tt.flags&-65537|128;case 0:if(tt=Nn.payload,it=typeof tt=="function"?tt.call(Vt,ht,it):tt,it==null)break e;ht=s({},ht,it);break e;case 2:Cr=!0}}j.callback!==null&&j.lane!==0&&(a.flags|=64,it=S.effects,it===null?S.effects=[j]:it.push(j))}else Vt={eventTime:Vt,lane:it,tag:j.tag,payload:j.payload,callback:j.callback,next:null},Xe===null?(Ee=Xe=Vt,ce=ht):Xe=Xe.next=Vt,k|=it;if(j=j.next,j===null){if(j=S.shared.pending,j===null)break;it=j,j=it.next,it.next=null,S.lastBaseUpdate=it,S.shared.pending=null}}while(!0);if(Xe===null&&(ce=ht),S.baseState=ce,S.firstBaseUpdate=Ee,S.lastBaseUpdate=Xe,l=S.shared.interleaved,l!==null){S=l;do k|=S.lane,S=S.next;while(S!==l)}else b===null&&(S.shared.lanes=0);ro|=k,a.lanes=k,a.memoizedState=ht}}function Lm(a,l,f){if(a=l.effects,l.effects=null,a!==null)for(l=0;l<a.length;l++){var v=a[l],S=v.callback;if(S!==null){if(v.callback=null,v=f,typeof S!="function")throw Error(o(191,S));S.call(v)}}}var Um=new n.Component().refs;function dd(a,l,f,v){l=a.memoizedState,f=f(v,l),f=f==null?l:s({},l,f),a.memoizedState=f,a.lanes===0&&(a.updateQueue.baseState=f)}var Gl={isMounted:function(a){return(a=a._reactInternals)?G(a)===a:!1},enqueueSetState:function(a,l,f){a=a._reactInternals;var v=Yn(),S=Lr(a),b=cr(v,S);b.payload=l,f!=null&&(b.callback=f),Rr(a,b),l=bi(a,S,v),l!==null&&Hl(l,a,S)},enqueueReplaceState:function(a,l,f){a=a._reactInternals;var v=Yn(),S=Lr(a),b=cr(v,S);b.tag=1,b.payload=l,f!=null&&(b.callback=f),Rr(a,b),l=bi(a,S,v),l!==null&&Hl(l,a,S)},enqueueForceUpdate:function(a,l){a=a._reactInternals;var f=Yn(),v=Lr(a),S=cr(f,v);S.tag=2,l!=null&&(S.callback=l),Rr(a,S),l=bi(a,v,f),l!==null&&Hl(l,a,v)}};function Dm(a,l,f,v,S,b,k){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(v,b,k):l.prototype&&l.prototype.isPureReactComponent?!Bl(f,v)||!Bl(S,b):!0}function Nm(a,l,f){var v=!1,S=je,b=l.contextType;return typeof b=="object"&&b!==null?b=Si(b):(S=kt(l)?dn:At.current,v=l.contextTypes,b=(v=v!=null)?ai(a,S):je),l=new l(f,b),a.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Gl,a.stateNode=l,l._reactInternals=a,v&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=S,a.__reactInternalMemoizedMaskedChildContext=b),l}function Om(a,l,f,v){a=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(f,v),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(f,v),l.state!==a&&Gl.enqueueReplaceState(l,l.state,null)}function fd(a,l,f,v){var S=a.stateNode;S.props=f,S.state=a.memoizedState,S.refs=Um,hd(a);var b=l.contextType;typeof b=="object"&&b!==null?S.context=Si(b):(b=kt(l)?dn:At.current,S.context=ai(a,b)),S.state=a.memoizedState,b=l.getDerivedStateFromProps,typeof b=="function"&&(dd(a,l,b,f),S.state=a.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof S.getSnapshotBeforeUpdate=="function"||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(l=S.state,typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount(),l!==S.state&&Gl.enqueueReplaceState(S,S.state,null),Vl(a,f,S,v),S.state=a.memoizedState),typeof S.componentDidMount=="function"&&(a.flags|=4194308)}var Ks=[],Js=0,Wl=null,Xl=0,Mi=[],wi=0,is=null,ur=1,hr="";function rs(a,l){Ks[Js++]=Xl,Ks[Js++]=Wl,Wl=a,Xl=l}function Fm(a,l,f){Mi[wi++]=ur,Mi[wi++]=hr,Mi[wi++]=is,is=a;var v=ur;a=hr;var S=32-jn(v)-1;v&=~(1<<S),f+=1;var b=32-jn(l)+S;if(30<b){var k=S-S%5;b=(v&(1<<k)-1).toString(32),v>>=k,S-=k,ur=1<<32-jn(l)+S|f<<S|v,hr=b+a}else ur=1<<b|f<<S|v,hr=a}function pd(a){a.return!==null&&(rs(a,1),Fm(a,1,0))}function md(a){for(;a===Wl;)Wl=Ks[--Js],Ks[Js]=null,Xl=Ks[--Js],Ks[Js]=null;for(;a===is;)is=Mi[--wi],Mi[wi]=null,hr=Mi[--wi],Mi[wi]=null,ur=Mi[--wi],Mi[wi]=null}var li=null,ci=null,jt=!1,Qo=!1,Ui=null;function Bm(a,l){var f=Ai(5,null,null,0);f.elementType="DELETED",f.stateNode=l,f.return=a,l=a.deletions,l===null?(a.deletions=[f],a.flags|=16):l.push(f)}function zm(a,l){switch(a.tag){case 5:return l=bl(l,a.type,a.pendingProps),l!==null?(a.stateNode=l,li=a,ci=Rl(l),!0):!1;case 6:return l=Al(l,a.pendingProps),l!==null?(a.stateNode=l,li=a,ci=null,!0):!1;case 13:if(l=ar(l),l!==null){var f=is!==null?{id:ur,overflow:hr}:null;return a.memoizedState={dehydrated:l,treeContext:f,retryLane:1073741824},f=Ai(18,null,null,0),f.stateNode=l,f.return=a,a.child=f,li=a,ci=null,!0}return!1;default:return!1}}function gd(a){return(a.mode&1)!==0&&(a.flags&128)===0}function vd(a){if(jt){var l=ci;if(l){var f=l;if(!zm(a,l)){if(gd(a))throw Error(o(418));l=Wi(f);var v=li;l&&zm(a,l)?Bm(v,f):(a.flags=a.flags&-4097|2,jt=!1,li=a)}}else{if(gd(a))throw Error(o(418));a.flags=a.flags&-4097|2,jt=!1,li=a}}}function km(a){for(a=a.return;a!==null&&a.tag!==5&&a.tag!==3&&a.tag!==13;)a=a.return;li=a}function $o(a){if(!F||a!==li)return!1;if(!jt)return km(a),jt=!0,!1;if(a.tag!==3&&(a.tag!==5||J(a.type)&&!oe(a.type,a.memoizedProps))){var l=ci;if(l){if(gd(a)){for(a=ci;a;)a=Wi(a);throw Error(o(418))}for(;l;)Bm(a,l),l=Wi(l)}}if(km(a),a.tag===13){if(!F)throw Error(o(316));if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));ci=Qh(a)}else ci=li?Wi(a.stateNode):null;return!0}function Qs(){F&&(ci=li=null,Qo=jt=!1)}function _d(a){Ui===null?Ui=[a]:Ui.push(a)}function ea(a,l,f){if(a=f.ref,a!==null&&typeof a!="function"&&typeof a!="object"){if(f._owner){if(f=f._owner,f){if(f.tag!==1)throw Error(o(309));var v=f.stateNode}if(!v)throw Error(o(147,a));var S=v,b=""+a;return l!==null&&l.ref!==null&&typeof l.ref=="function"&&l.ref._stringRef===b?l.ref:(l=function(k){var j=S.refs;j===Um&&(j=S.refs={}),k===null?delete j[b]:j[b]=k},l._stringRef=b,l)}if(typeof a!="string")throw Error(o(284));if(!f._owner)throw Error(o(290,a))}return a}function jl(a,l){throw a=Object.prototype.toString.call(l),Error(o(31,a==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":a))}function Hm(a){var l=a._init;return l(a._payload)}function Vm(a){function l(ie,K){if(a){var ae=ie.deletions;ae===null?(ie.deletions=[K],ie.flags|=16):ae.push(K)}}function f(ie,K){if(!a)return null;for(;K!==null;)l(ie,K),K=K.sibling;return null}function v(ie,K){for(ie=new Map;K!==null;)K.key!==null?ie.set(K.key,K):ie.set(K.index,K),K=K.sibling;return ie}function S(ie,K){return ie=Dr(ie,K),ie.index=0,ie.sibling=null,ie}function b(ie,K,ae){return ie.index=ae,a?(ae=ie.alternate,ae!==null?(ae=ae.index,ae<K?(ie.flags|=2,K):ae):(ie.flags|=2,K)):(ie.flags|=1048576,K)}function k(ie){return a&&ie.alternate===null&&(ie.flags|=2),ie}function j(ie,K,ae,De){return K===null||K.tag!==6?(K=tf(ae,ie.mode,De),K.return=ie,K):(K=S(K,ae),K.return=ie,K)}function ce(ie,K,ae,De){var Qe=ae.type;return Qe===d?Xe(ie,K,ae.props.children,De,ae.key):K!==null&&(K.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===M&&Hm(Qe)===K.type)?(De=S(K,ae.props),De.ref=ea(ie,K,ae),De.return=ie,De):(De=wc(ae.type,ae.key,ae.props,null,ie.mode,De),De.ref=ea(ie,K,ae),De.return=ie,De)}function Ee(ie,K,ae,De){return K===null||K.tag!==4||K.stateNode.containerInfo!==ae.containerInfo||K.stateNode.implementation!==ae.implementation?(K=nf(ae,ie.mode,De),K.return=ie,K):(K=S(K,ae.children||[]),K.return=ie,K)}function Xe(ie,K,ae,De,Qe){return K===null||K.tag!==7?(K=hs(ae,ie.mode,De,Qe),K.return=ie,K):(K=S(K,ae),K.return=ie,K)}function ht(ie,K,ae){if(typeof K=="string"&&K!==""||typeof K=="number")return K=tf(""+K,ie.mode,ae),K.return=ie,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case u:return ae=wc(K.type,K.key,K.props,null,ie.mode,ae),ae.ref=ea(ie,null,K),ae.return=ie,ae;case h:return K=nf(K,ie.mode,ae),K.return=ie,K;case M:var De=K._init;return ht(ie,De(K._payload),ae)}if(ue(K)||P(K))return K=hs(K,ie.mode,ae,null),K.return=ie,K;jl(ie,K)}return null}function it(ie,K,ae,De){var Qe=K!==null?K.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return Qe!==null?null:j(ie,K,""+ae,De);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case u:return ae.key===Qe?ce(ie,K,ae,De):null;case h:return ae.key===Qe?Ee(ie,K,ae,De):null;case M:return Qe=ae._init,it(ie,K,Qe(ae._payload),De)}if(ue(ae)||P(ae))return Qe!==null?null:Xe(ie,K,ae,De,null);jl(ie,ae)}return null}function Vt(ie,K,ae,De,Qe){if(typeof De=="string"&&De!==""||typeof De=="number")return ie=ie.get(ae)||null,j(K,ie,""+De,Qe);if(typeof De=="object"&&De!==null){switch(De.$$typeof){case u:return ie=ie.get(De.key===null?ae:De.key)||null,ce(K,ie,De,Qe);case h:return ie=ie.get(De.key===null?ae:De.key)||null,Ee(K,ie,De,Qe);case M:var _t=De._init;return Vt(ie,K,ae,_t(De._payload),Qe)}if(ue(De)||P(De))return ie=ie.get(ae)||null,Xe(K,ie,De,Qe,null);jl(K,De)}return null}function tt(ie,K,ae,De){for(var Qe=null,_t=null,dt=K,Ut=K=0,yn=null;dt!==null&&Ut<ae.length;Ut++){dt.index>Ut?(yn=dt,dt=null):yn=dt.sibling;var Dt=it(ie,dt,ae[Ut],De);if(Dt===null){dt===null&&(dt=yn);break}a&&dt&&Dt.alternate===null&&l(ie,dt),K=b(Dt,K,Ut),_t===null?Qe=Dt:_t.sibling=Dt,_t=Dt,dt=yn}if(Ut===ae.length)return f(ie,dt),jt&&rs(ie,Ut),Qe;if(dt===null){for(;Ut<ae.length;Ut++)dt=ht(ie,ae[Ut],De),dt!==null&&(K=b(dt,K,Ut),_t===null?Qe=dt:_t.sibling=dt,_t=dt);return jt&&rs(ie,Ut),Qe}for(dt=v(ie,dt);Ut<ae.length;Ut++)yn=Vt(dt,ie,Ut,ae[Ut],De),yn!==null&&(a&&yn.alternate!==null&&dt.delete(yn.key===null?Ut:yn.key),K=b(yn,K,Ut),_t===null?Qe=yn:_t.sibling=yn,_t=yn);return a&&dt.forEach(function(Nr){return l(ie,Nr)}),jt&&rs(ie,Ut),Qe}function Nn(ie,K,ae,De){var Qe=P(ae);if(typeof Qe!="function")throw Error(o(150));if(ae=Qe.call(ae),ae==null)throw Error(o(151));for(var _t=Qe=null,dt=K,Ut=K=0,yn=null,Dt=ae.next();dt!==null&&!Dt.done;Ut++,Dt=ae.next()){dt.index>Ut?(yn=dt,dt=null):yn=dt.sibling;var Nr=it(ie,dt,Dt.value,De);if(Nr===null){dt===null&&(dt=yn);break}a&&dt&&Nr.alternate===null&&l(ie,dt),K=b(Nr,K,Ut),_t===null?Qe=Nr:_t.sibling=Nr,_t=Nr,dt=yn}if(Dt.done)return f(ie,dt),jt&&rs(ie,Ut),Qe;if(dt===null){for(;!Dt.done;Ut++,Dt=ae.next())Dt=ht(ie,Dt.value,De),Dt!==null&&(K=b(Dt,K,Ut),_t===null?Qe=Dt:_t.sibling=Dt,_t=Dt);return jt&&rs(ie,Ut),Qe}for(dt=v(ie,dt);!Dt.done;Ut++,Dt=ae.next())Dt=Vt(dt,ie,Ut,Dt.value,De),Dt!==null&&(a&&Dt.alternate!==null&&dt.delete(Dt.key===null?Ut:Dt.key),K=b(Dt,K,Ut),_t===null?Qe=Dt:_t.sibling=Dt,_t=Dt);return a&&dt.forEach(function(kS){return l(ie,kS)}),jt&&rs(ie,Ut),Qe}function Ci(ie,K,ae,De){if(typeof ae=="object"&&ae!==null&&ae.type===d&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case u:e:{for(var Qe=ae.key,_t=K;_t!==null;){if(_t.key===Qe){if(Qe=ae.type,Qe===d){if(_t.tag===7){f(ie,_t.sibling),K=S(_t,ae.props.children),K.return=ie,ie=K;break e}}else if(_t.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===M&&Hm(Qe)===_t.type){f(ie,_t.sibling),K=S(_t,ae.props),K.ref=ea(ie,_t,ae),K.return=ie,ie=K;break e}f(ie,_t);break}else l(ie,_t);_t=_t.sibling}ae.type===d?(K=hs(ae.props.children,ie.mode,De,ae.key),K.return=ie,ie=K):(De=wc(ae.type,ae.key,ae.props,null,ie.mode,De),De.ref=ea(ie,K,ae),De.return=ie,ie=De)}return k(ie);case h:e:{for(_t=ae.key;K!==null;){if(K.key===_t)if(K.tag===4&&K.stateNode.containerInfo===ae.containerInfo&&K.stateNode.implementation===ae.implementation){f(ie,K.sibling),K=S(K,ae.children||[]),K.return=ie,ie=K;break e}else{f(ie,K);break}else l(ie,K);K=K.sibling}K=nf(ae,ie.mode,De),K.return=ie,ie=K}return k(ie);case M:return _t=ae._init,Ci(ie,K,_t(ae._payload),De)}if(ue(ae))return tt(ie,K,ae,De);if(P(ae))return Nn(ie,K,ae,De);jl(ie,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,K!==null&&K.tag===6?(f(ie,K.sibling),K=S(K,ae),K.return=ie,ie=K):(f(ie,K),K=tf(ae,ie.mode,De),K.return=ie,ie=K),k(ie)):f(ie,K)}return Ci}var $s=Vm(!0),Gm=Vm(!1),ta={},Ei=Ft(ta),na=Ft(ta),eo=Ft(ta);function Zi(a){if(a===ta)throw Error(o(174));return a}function xd(a,l){et(eo,l),et(na,a),et(Ei,ta),a=pe(l),xt(Ei),et(Ei,a)}function to(){xt(Ei),xt(na),xt(eo)}function Wm(a){var l=Zi(eo.current),f=Zi(Ei.current);l=U(f,a.type,l),f!==l&&(et(na,a),et(Ei,l))}function yd(a){na.current===a&&(xt(Ei),xt(na))}var Kt=Ft(0);function ql(a){for(var l=a;l!==null;){if(l.tag===13){var f=l.memoizedState;if(f!==null&&(f=f.dehydrated,f===null||Xs(f)||js(f)))return l}else if(l.tag===19&&l.memoizedProps.revealOrder!==void 0){if(l.flags&128)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===a)break;for(;l.sibling===null;){if(l.return===null||l.return===a)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var Sd=[];function Md(){for(var a=0;a<Sd.length;a++){var l=Sd[a];Ke?l._workInProgressVersionPrimary=null:l._workInProgressVersionSecondary=null}Sd.length=0}var Yl=c.ReactCurrentDispatcher,Ti=c.ReactCurrentBatchConfig,no=0,Qt=null,Ln=null,xn=null,Zl=!1,ia=!1,ra=0,hS=0;function Un(){throw Error(o(321))}function wd(a,l){if(l===null)return!1;for(var f=0;f<l.length&&f<a.length;f++)if(!ji(a[f],l[f]))return!1;return!0}function Ed(a,l,f,v,S,b){if(no=b,Qt=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,Yl.current=a===null||a.memoizedState===null?mS:gS,a=f(v,S),ia){b=0;do{if(ia=!1,ra=0,25<=b)throw Error(o(301));b+=1,xn=Ln=null,l.updateQueue=null,Yl.current=vS,a=f(v,S)}while(ia)}if(Yl.current=ec,l=Ln!==null&&Ln.next!==null,no=0,xn=Ln=Qt=null,Zl=!1,l)throw Error(o(300));return a}function Td(){var a=ra!==0;return ra=0,a}function dr(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Qt.memoizedState=xn=a:xn=xn.next=a,xn}function Ki(){if(Ln===null){var a=Qt.alternate;a=a!==null?a.memoizedState:null}else a=Ln.next;var l=xn===null?Qt.memoizedState:xn.next;if(l!==null)xn=l,Ln=a;else{if(a===null)throw Error(o(310));Ln=a,a={memoizedState:Ln.memoizedState,baseState:Ln.baseState,baseQueue:Ln.baseQueue,queue:Ln.queue,next:null},xn===null?Qt.memoizedState=xn=a:xn=xn.next=a}return xn}function ss(a,l){return typeof l=="function"?l(a):l}function Kl(a){var l=Ki(),f=l.queue;if(f===null)throw Error(o(311));f.lastRenderedReducer=a;var v=Ln,S=v.baseQueue,b=f.pending;if(b!==null){if(S!==null){var k=S.next;S.next=b.next,b.next=k}v.baseQueue=S=b,f.pending=null}if(S!==null){b=S.next,v=v.baseState;var j=k=null,ce=null,Ee=b;do{var Xe=Ee.lane;if((no&Xe)===Xe)ce!==null&&(ce=ce.next={lane:0,action:Ee.action,hasEagerState:Ee.hasEagerState,eagerState:Ee.eagerState,next:null}),v=Ee.hasEagerState?Ee.eagerState:a(v,Ee.action);else{var ht={lane:Xe,action:Ee.action,hasEagerState:Ee.hasEagerState,eagerState:Ee.eagerState,next:null};ce===null?(j=ce=ht,k=v):ce=ce.next=ht,Qt.lanes|=Xe,ro|=Xe}Ee=Ee.next}while(Ee!==null&&Ee!==b);ce===null?k=v:ce.next=j,ji(v,l.memoizedState)||(ui=!0),l.memoizedState=v,l.baseState=k,l.baseQueue=ce,f.lastRenderedState=v}if(a=f.interleaved,a!==null){S=a;do b=S.lane,Qt.lanes|=b,ro|=b,S=S.next;while(S!==a)}else S===null&&(f.lanes=0);return[l.memoizedState,f.dispatch]}function Jl(a){var l=Ki(),f=l.queue;if(f===null)throw Error(o(311));f.lastRenderedReducer=a;var v=f.dispatch,S=f.pending,b=l.memoizedState;if(S!==null){f.pending=null;var k=S=S.next;do b=a(b,k.action),k=k.next;while(k!==S);ji(b,l.memoizedState)||(ui=!0),l.memoizedState=b,l.baseQueue===null&&(l.baseState=b),f.lastRenderedState=b}return[b,v]}function Xm(){}function jm(a,l){var f=Qt,v=Ki(),S=l(),b=!ji(v.memoizedState,S);if(b&&(v.memoizedState=S,ui=!0),v=v.queue,oa(Zm.bind(null,f,v,a),[a]),v.getSnapshot!==l||b||xn!==null&&xn.memoizedState.tag&1){if(f.flags|=2048,sa(9,Ym.bind(null,f,v,S,l),void 0,null),cn===null)throw Error(o(349));no&30||qm(f,l,S)}return S}function qm(a,l,f){a.flags|=16384,a={getSnapshot:l,value:f},l=Qt.updateQueue,l===null?(l={lastEffect:null,stores:null},Qt.updateQueue=l,l.stores=[a]):(f=l.stores,f===null?l.stores=[a]:f.push(a))}function Ym(a,l,f,v){l.value=f,l.getSnapshot=v,Km(l)&&bi(a,1,-1)}function Zm(a,l,f){return f(function(){Km(l)&&bi(a,1,-1)})}function Km(a){var l=a.getSnapshot;a=a.value;try{var f=l();return!ji(a,f)}catch{return!0}}function bd(a){var l=dr();return typeof a=="function"&&(a=a()),l.memoizedState=l.baseState=a,a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:a},l.queue=a,a=a.dispatch=pS.bind(null,Qt,a),[l.memoizedState,a]}function sa(a,l,f,v){return a={tag:a,create:l,destroy:f,deps:v,next:null},l=Qt.updateQueue,l===null?(l={lastEffect:null,stores:null},Qt.updateQueue=l,l.lastEffect=a.next=a):(f=l.lastEffect,f===null?l.lastEffect=a.next=a:(v=f.next,f.next=a,a.next=v,l.lastEffect=a)),a}function Jm(){return Ki().memoizedState}function Ql(a,l,f,v){var S=dr();Qt.flags|=a,S.memoizedState=sa(1|l,f,void 0,v===void 0?null:v)}function $l(a,l,f,v){var S=Ki();v=v===void 0?null:v;var b=void 0;if(Ln!==null){var k=Ln.memoizedState;if(b=k.destroy,v!==null&&wd(v,k.deps)){S.memoizedState=sa(l,f,b,v);return}}Qt.flags|=a,S.memoizedState=sa(1|l,f,b,v)}function Ad(a,l){return Ql(8390656,8,a,l)}function oa(a,l){return $l(2048,8,a,l)}function Qm(a,l){return $l(4,2,a,l)}function $m(a,l){return $l(4,4,a,l)}function eg(a,l){if(typeof l=="function")return a=a(),l(a),function(){l(null)};if(l!=null)return a=a(),l.current=a,function(){l.current=null}}function tg(a,l,f){return f=f!=null?f.concat([a]):null,$l(4,4,eg.bind(null,l,a),f)}function Cd(){}function ng(a,l){var f=Ki();l=l===void 0?null:l;var v=f.memoizedState;return v!==null&&l!==null&&wd(l,v[1])?v[0]:(f.memoizedState=[a,l],a)}function ig(a,l){var f=Ki();l=l===void 0?null:l;var v=f.memoizedState;return v!==null&&l!==null&&wd(l,v[1])?v[0]:(a=a(),f.memoizedState=[a,l],a)}function dS(a,l){var f=Lt;Lt=f!==0&&4>f?f:4,a(!0);var v=Ti.transition;Ti.transition={};try{a(!1),l()}finally{Lt=f,Ti.transition=v}}function rg(){return Ki().memoizedState}function fS(a,l,f){var v=Lr(a);f={lane:v,action:f,hasEagerState:!1,eagerState:null,next:null},sg(a)?og(l,f):(ag(a,l,f),f=Yn(),a=bi(a,v,f),a!==null&&lg(a,l,v))}function pS(a,l,f){var v=Lr(a),S={lane:v,action:f,hasEagerState:!1,eagerState:null,next:null};if(sg(a))og(l,S);else{ag(a,l,S);var b=a.alternate;if(a.lanes===0&&(b===null||b.lanes===0)&&(b=l.lastRenderedReducer,b!==null))try{var k=l.lastRenderedState,j=b(k,f);if(S.hasEagerState=!0,S.eagerState=j,ji(j,k))return}catch{}finally{}f=Yn(),a=bi(a,v,f),a!==null&&lg(a,l,v)}}function sg(a){var l=a.alternate;return a===Qt||l!==null&&l===Qt}function og(a,l){ia=Zl=!0;var f=a.pending;f===null?l.next=l:(l.next=f.next,f.next=l),a.pending=l}function ag(a,l,f){cn!==null&&a.mode&1&&!(yt&2)?(a=l.interleaved,a===null?(f.next=f,Yi===null?Yi=[l]:Yi.push(l)):(f.next=a.next,a.next=f),l.interleaved=f):(a=l.pending,a===null?f.next=f:(f.next=a.next,a.next=f),l.pending=f)}function lg(a,l,f){if(f&4194240){var v=l.lanes;v&=a.pendingLanes,f|=v,l.lanes=f,nd(a,f)}}var ec={readContext:Si,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},mS={readContext:Si,useCallback:function(a,l){return dr().memoizedState=[a,l===void 0?null:l],a},useContext:Si,useEffect:Ad,useImperativeHandle:function(a,l,f){return f=f!=null?f.concat([a]):null,Ql(4194308,4,eg.bind(null,l,a),f)},useLayoutEffect:function(a,l){return Ql(4194308,4,a,l)},useInsertionEffect:function(a,l){return Ql(4,2,a,l)},useMemo:function(a,l){var f=dr();return l=l===void 0?null:l,a=a(),f.memoizedState=[a,l],a},useReducer:function(a,l,f){var v=dr();return l=f!==void 0?f(l):l,v.memoizedState=v.baseState=l,a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:l},v.queue=a,a=a.dispatch=fS.bind(null,Qt,a),[v.memoizedState,a]},useRef:function(a){var l=dr();return a={current:a},l.memoizedState=a},useState:bd,useDebugValue:Cd,useDeferredValue:function(a){var l=bd(a),f=l[0],v=l[1];return Ad(function(){var S=Ti.transition;Ti.transition={};try{v(a)}finally{Ti.transition=S}},[a]),f},useTransition:function(){var a=bd(!1),l=a[0];return a=dS.bind(null,a[1]),dr().memoizedState=a,[l,a]},useMutableSource:function(){},useSyncExternalStore:function(a,l,f){var v=Qt,S=dr();if(jt){if(f===void 0)throw Error(o(407));f=f()}else{if(f=l(),cn===null)throw Error(o(349));no&30||qm(v,l,f)}S.memoizedState=f;var b={value:f,getSnapshot:l};return S.queue=b,Ad(Zm.bind(null,v,b,a),[a]),v.flags|=2048,sa(9,Ym.bind(null,v,b,f,l),void 0,null),f},useId:function(){var a=dr(),l=cn.identifierPrefix;if(jt){var f=hr,v=ur;f=(v&~(1<<32-jn(v)-1)).toString(32)+f,l=":"+l+"R"+f,f=ra++,0<f&&(l+="H"+f.toString(32)),l+=":"}else f=hS++,l=":"+l+"r"+f.toString(32)+":";return a.memoizedState=l},unstable_isNewReconciler:!1},gS={readContext:Si,useCallback:ng,useContext:Si,useEffect:oa,useImperativeHandle:tg,useInsertionEffect:Qm,useLayoutEffect:$m,useMemo:ig,useReducer:Kl,useRef:Jm,useState:function(){return Kl(ss)},useDebugValue:Cd,useDeferredValue:function(a){var l=Kl(ss),f=l[0],v=l[1];return oa(function(){var S=Ti.transition;Ti.transition={};try{v(a)}finally{Ti.transition=S}},[a]),f},useTransition:function(){var a=Kl(ss)[0],l=Ki().memoizedState;return[a,l]},useMutableSource:Xm,useSyncExternalStore:jm,useId:rg,unstable_isNewReconciler:!1},vS={readContext:Si,useCallback:ng,useContext:Si,useEffect:oa,useImperativeHandle:tg,useInsertionEffect:Qm,useLayoutEffect:$m,useMemo:ig,useReducer:Jl,useRef:Jm,useState:function(){return Jl(ss)},useDebugValue:Cd,useDeferredValue:function(a){var l=Jl(ss),f=l[0],v=l[1];return oa(function(){var S=Ti.transition;Ti.transition={};try{v(a)}finally{Ti.transition=S}},[a]),f},useTransition:function(){var a=Jl(ss)[0],l=Ki().memoizedState;return[a,l]},useMutableSource:Xm,useSyncExternalStore:jm,useId:rg,unstable_isNewReconciler:!1};function Rd(a,l){try{var f="",v=l;do f+=uS(v),v=v.return;while(v);var S=f}catch(b){S=`
Error generating stack: `+b.message+`
`+b.stack}return{value:a,source:l,stack:S}}function Pd(a,l){try{console.error(l.value)}catch(f){setTimeout(function(){throw f})}}var _S=typeof WeakMap=="function"?WeakMap:Map;function cg(a,l,f){f=cr(-1,f),f.tag=3,f.payload={element:null};var v=l.value;return f.callback=function(){gc||(gc=!0,Yd=v),Pd(a,l)},f}function ug(a,l,f){f=cr(-1,f),f.tag=3;var v=a.type.getDerivedStateFromError;if(typeof v=="function"){var S=l.value;f.payload=function(){return v(S)},f.callback=function(){Pd(a,l)}}var b=a.stateNode;return b!==null&&typeof b.componentDidCatch=="function"&&(f.callback=function(){Pd(a,l),typeof v!="function"&&(Pr===null?Pr=new Set([this]):Pr.add(this));var k=l.stack;this.componentDidCatch(l.value,{componentStack:k!==null?k:""})}),f}function hg(a,l,f){var v=a.pingCache;if(v===null){v=a.pingCache=new _S;var S=new Set;v.set(l,S)}else S=v.get(l),S===void 0&&(S=new Set,v.set(l,S));S.has(f)||(S.add(f),a=LS.bind(null,a,l,f),l.then(a,a))}function dg(a){do{var l;if((l=a.tag===13)&&(l=a.memoizedState,l=l!==null?l.dehydrated!==null:!0),l)return a;a=a.return}while(a!==null);return null}function fg(a,l,f,v,S){return a.mode&1?(a.flags|=65536,a.lanes=S,a):(a===l?a.flags|=65536:(a.flags|=128,f.flags|=131072,f.flags&=-52805,f.tag===1&&(f.alternate===null?f.tag=17:(l=cr(-1,1),l.tag=2,Rr(f,l))),f.lanes|=1),a)}function Ji(a){a.flags|=4}function pg(a,l){if(a!==null&&a.child===l.child)return!0;if(l.flags&16)return!1;for(a=l.child;a!==null;){if(a.flags&12854||a.subtreeFlags&12854)return!1;a=a.sibling}return!0}var aa,la,tc,nc;if(nt)aa=function(a,l){for(var f=l.child;f!==null;){if(f.tag===5||f.tag===6)ve(a,f.stateNode);else if(f.tag!==4&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===l)break;for(;f.sibling===null;){if(f.return===null||f.return===l)return;f=f.return}f.sibling.return=f.return,f=f.sibling}},la=function(){},tc=function(a,l,f,v,S){if(a=a.memoizedProps,a!==v){var b=l.stateNode,k=Zi(Ei.current);f=$(b,f,a,v,S,k),(l.updateQueue=f)&&Ji(l)}},nc=function(a,l,f,v){f!==v&&Ji(l)};else if(me){aa=function(a,l,f,v){for(var S=l.child;S!==null;){if(S.tag===5){var b=S.stateNode;f&&v&&(b=Tn(b,S.type,S.memoizedProps,S)),ve(a,b)}else if(S.tag===6)b=S.stateNode,f&&v&&(b=yi(b,S.memoizedProps,S)),ve(a,b);else if(S.tag!==4){if(S.tag===22&&S.memoizedState!==null)b=S.child,b!==null&&(b.return=S),aa(a,S,!0,!0);else if(S.child!==null){S.child.return=S,S=S.child;continue}}if(S===l)break;for(;S.sibling===null;){if(S.return===null||S.return===l)return;S=S.return}S.sibling.return=S.return,S=S.sibling}};var mg=function(a,l,f,v){for(var S=l.child;S!==null;){if(S.tag===5){var b=S.stateNode;f&&v&&(b=Tn(b,S.type,S.memoizedProps,S)),Zt(a,b)}else if(S.tag===6)b=S.stateNode,f&&v&&(b=yi(b,S.memoizedProps,S)),Zt(a,b);else if(S.tag!==4){if(S.tag===22&&S.memoizedState!==null)b=S.child,b!==null&&(b.return=S),mg(a,S,!0,!0);else if(S.child!==null){S.child.return=S,S=S.child;continue}}if(S===l)break;for(;S.sibling===null;){if(S.return===null||S.return===l)return;S=S.return}S.sibling.return=S.return,S=S.sibling}};la=function(a,l){var f=l.stateNode;if(!pg(a,l)){a=f.containerInfo;var v=Tt(a);mg(v,l,!1,!1),f.pendingChildren=v,Ji(l),In(a,v)}},tc=function(a,l,f,v,S){var b=a.stateNode,k=a.memoizedProps;if((a=pg(a,l))&&k===v)l.stateNode=b;else{var j=l.stateNode,ce=Zi(Ei.current),Ee=null;k!==v&&(Ee=$(j,f,k,v,S,ce)),a&&Ee===null?l.stateNode=b:(b=ze(b,Ee,f,k,v,l,a,j),Se(b,f,v,S,ce)&&Ji(l),l.stateNode=b,a?Ji(l):aa(b,l,!1,!1))}},nc=function(a,l,f,v){f!==v?(a=Zi(eo.current),f=Zi(Ei.current),l.stateNode=_e(v,a,f,l),Ji(l)):l.stateNode=a.stateNode}}else la=function(){},tc=function(){},nc=function(){};function ca(a,l){if(!jt)switch(a.tailMode){case"hidden":l=a.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?a.tail=null:f.sibling=null;break;case"collapsed":f=a.tail;for(var v=null;f!==null;)f.alternate!==null&&(v=f),f=f.sibling;v===null?l||a.tail===null?a.tail=null:a.tail.sibling=null:v.sibling=null}}function Dn(a){var l=a.alternate!==null&&a.alternate.child===a.child,f=0,v=0;if(l)for(var S=a.child;S!==null;)f|=S.lanes|S.childLanes,v|=S.subtreeFlags&14680064,v|=S.flags&14680064,S.return=a,S=S.sibling;else for(S=a.child;S!==null;)f|=S.lanes|S.childLanes,v|=S.subtreeFlags,v|=S.flags,S.return=a,S=S.sibling;return a.subtreeFlags|=v,a.childLanes=f,l}function xS(a,l,f){var v=l.pendingProps;switch(md(l),l.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(l),null;case 1:return kt(l.type)&&br(),Dn(l),null;case 3:return v=l.stateNode,to(),xt(ct),xt(At),Md(),v.pendingContext&&(v.context=v.pendingContext,v.pendingContext=null),(a===null||a.child===null)&&($o(l)?Ji(l):a===null||a.memoizedState.isDehydrated&&!(l.flags&256)||(l.flags|=1024,Ui!==null&&(Jd(Ui),Ui=null))),la(a,l),Dn(l),null;case 5:yd(l),f=Zi(eo.current);var S=l.type;if(a!==null&&l.stateNode!=null)tc(a,l,S,v,f),a.ref!==l.ref&&(l.flags|=512,l.flags|=2097152);else{if(!v){if(l.stateNode===null)throw Error(o(166));return Dn(l),null}if(a=Zi(Ei.current),$o(l)){if(!F)throw Error(o(175));a=Il(l.stateNode,l.type,l.memoizedProps,f,a,l,!Qo),l.updateQueue=a,a!==null&&Ji(l)}else{var b=te(S,v,f,a,l);aa(b,l,!1,!1),l.stateNode=b,Se(b,S,v,f,a)&&Ji(l)}l.ref!==null&&(l.flags|=512,l.flags|=2097152)}return Dn(l),null;case 6:if(a&&l.stateNode!=null)nc(a,l,a.memoizedProps,v);else{if(typeof v!="string"&&l.stateNode===null)throw Error(o(166));if(a=Zi(eo.current),f=Zi(Ei.current),$o(l)){if(!F)throw Error(o(176));if(a=l.stateNode,v=l.memoizedProps,(f=Kh(a,v,l,!Qo))&&(S=li,S!==null))switch(b=(S.mode&1)!==0,S.tag){case 3:be(S.stateNode.containerInfo,a,v,b);break;case 5:Oe(S.type,S.memoizedProps,S.stateNode,a,v,b)}f&&Ji(l)}else l.stateNode=_e(v,a,f,l)}return Dn(l),null;case 13:if(xt(Kt),v=l.memoizedState,jt&&ci!==null&&l.mode&1&&!(l.flags&128)){for(a=ci;a;)a=Wi(a);return Qs(),l.flags|=98560,l}if(v!==null&&v.dehydrated!==null){if(v=$o(l),a===null){if(!v)throw Error(o(318));if(!F)throw Error(o(344));if(a=l.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));Jh(a,l)}else Qs(),!(l.flags&128)&&(l.memoizedState=null),l.flags|=4;return Dn(l),null}return Ui!==null&&(Jd(Ui),Ui=null),l.flags&128?(l.lanes=f,l):(v=v!==null,f=!1,a===null?$o(l):f=a.memoizedState!==null,v&&!f&&(l.child.flags|=8192,l.mode&1&&(a===null||Kt.current&1?fn===0&&(fn=3):$d())),l.updateQueue!==null&&(l.flags|=4),Dn(l),null);case 4:return to(),la(a,l),a===null&&Ce(l.stateNode.containerInfo),Dn(l),null;case 10:return cd(l.type._context),Dn(l),null;case 17:return kt(l.type)&&br(),Dn(l),null;case 19:if(xt(Kt),S=l.memoizedState,S===null)return Dn(l),null;if(v=(l.flags&128)!==0,b=S.rendering,b===null)if(v)ca(S,!1);else{if(fn!==0||a!==null&&a.flags&128)for(a=l.child;a!==null;){if(b=ql(a),b!==null){for(l.flags|=128,ca(S,!1),a=b.updateQueue,a!==null&&(l.updateQueue=a,l.flags|=4),l.subtreeFlags=0,a=f,v=l.child;v!==null;)f=v,S=a,f.flags&=14680066,b=f.alternate,b===null?(f.childLanes=0,f.lanes=S,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=b.childLanes,f.lanes=b.lanes,f.child=b.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=b.memoizedProps,f.memoizedState=b.memoizedState,f.updateQueue=b.updateQueue,f.type=b.type,S=b.dependencies,f.dependencies=S===null?null:{lanes:S.lanes,firstContext:S.firstContext}),v=v.sibling;return et(Kt,Kt.current&1|2),l.child}a=a.sibling}S.tail!==null&&_n()>qd&&(l.flags|=128,v=!0,ca(S,!1),l.lanes=4194304)}else{if(!v)if(a=ql(b),a!==null){if(l.flags|=128,v=!0,a=a.updateQueue,a!==null&&(l.updateQueue=a,l.flags|=4),ca(S,!0),S.tail===null&&S.tailMode==="hidden"&&!b.alternate&&!jt)return Dn(l),null}else 2*_n()-S.renderingStartTime>qd&&f!==1073741824&&(l.flags|=128,v=!0,ca(S,!1),l.lanes=4194304);S.isBackwards?(b.sibling=l.child,l.child=b):(a=S.last,a!==null?a.sibling=b:l.child=b,S.last=b)}return S.tail!==null?(l=S.tail,S.rendering=l,S.tail=l.sibling,S.renderingStartTime=_n(),l.sibling=null,a=Kt.current,et(Kt,v?a&1|2:a&1),l):(Dn(l),null);case 22:case 23:return Qd(),v=l.memoizedState!==null,a!==null&&a.memoizedState!==null!==v&&(l.flags|=8192),v&&l.mode&1?hi&1073741824&&(Dn(l),nt&&l.subtreeFlags&6&&(l.flags|=8192)):Dn(l),null;case 24:return null;case 25:return null}throw Error(o(156,l.tag))}var yS=c.ReactCurrentOwner,ui=!1;function qn(a,l,f,v){l.child=a===null?Gm(l,null,f,v):$s(l,a.child,f,v)}function gg(a,l,f,v,S){f=f.render;var b=l.ref;return Zs(l,S),v=Ed(a,l,f,v,b,S),f=Td(),a!==null&&!ui?(l.updateQueue=a.updateQueue,l.flags&=-2053,a.lanes&=~S,fr(a,l,S)):(jt&&f&&pd(l),l.flags|=1,qn(a,l,v,S),l.child)}function vg(a,l,f,v,S){if(a===null){var b=f.type;return typeof b=="function"&&!ef(b)&&b.defaultProps===void 0&&f.compare===null&&f.defaultProps===void 0?(l.tag=15,l.type=b,_g(a,l,b,v,S)):(a=wc(f.type,null,v,l,l.mode,S),a.ref=l.ref,a.return=l,l.child=a)}if(b=a.child,!(a.lanes&S)){var k=b.memoizedProps;if(f=f.compare,f=f!==null?f:Bl,f(k,v)&&a.ref===l.ref)return fr(a,l,S)}return l.flags|=1,a=Dr(b,v),a.ref=l.ref,a.return=l,l.child=a}function _g(a,l,f,v,S){if(a!==null&&Bl(a.memoizedProps,v)&&a.ref===l.ref)if(ui=!1,(a.lanes&S)!==0)a.flags&131072&&(ui=!0);else return l.lanes=a.lanes,fr(a,l,S);return Id(a,l,f,v,S)}function xg(a,l,f){var v=l.pendingProps,S=v.children,b=a!==null?a.memoizedState:null;if(v.mode==="hidden")if(!(l.mode&1))l.memoizedState={baseLanes:0,cachePool:null},et(io,hi),hi|=f;else if(f&1073741824)l.memoizedState={baseLanes:0,cachePool:null},v=b!==null?b.baseLanes:f,et(io,hi),hi|=v;else return a=b!==null?b.baseLanes|f:f,l.lanes=l.childLanes=1073741824,l.memoizedState={baseLanes:a,cachePool:null},l.updateQueue=null,et(io,hi),hi|=a,null;else b!==null?(v=b.baseLanes|f,l.memoizedState=null):v=f,et(io,hi),hi|=v;return qn(a,l,S,f),l.child}function yg(a,l){var f=l.ref;(a===null&&f!==null||a!==null&&a.ref!==f)&&(l.flags|=512,l.flags|=2097152)}function Id(a,l,f,v,S){var b=kt(f)?dn:At.current;return b=ai(l,b),Zs(l,S),f=Ed(a,l,f,v,b,S),v=Td(),a!==null&&!ui?(l.updateQueue=a.updateQueue,l.flags&=-2053,a.lanes&=~S,fr(a,l,S)):(jt&&v&&pd(l),l.flags|=1,qn(a,l,f,S),l.child)}function Sg(a,l,f,v,S){if(kt(f)){var b=!0;Ar(l)}else b=!1;if(Zs(l,S),l.stateNode===null)a!==null&&(a.alternate=null,l.alternate=null,l.flags|=2),Nm(l,f,v),fd(l,f,v,S),v=!0;else if(a===null){var k=l.stateNode,j=l.memoizedProps;k.props=j;var ce=k.context,Ee=f.contextType;typeof Ee=="object"&&Ee!==null?Ee=Si(Ee):(Ee=kt(f)?dn:At.current,Ee=ai(l,Ee));var Xe=f.getDerivedStateFromProps,ht=typeof Xe=="function"||typeof k.getSnapshotBeforeUpdate=="function";ht||typeof k.UNSAFE_componentWillReceiveProps!="function"&&typeof k.componentWillReceiveProps!="function"||(j!==v||ce!==Ee)&&Om(l,k,v,Ee),Cr=!1;var it=l.memoizedState;k.state=it,Vl(l,v,k,S),ce=l.memoizedState,j!==v||it!==ce||ct.current||Cr?(typeof Xe=="function"&&(dd(l,f,Xe,v),ce=l.memoizedState),(j=Cr||Dm(l,f,j,v,it,ce,Ee))?(ht||typeof k.UNSAFE_componentWillMount!="function"&&typeof k.componentWillMount!="function"||(typeof k.componentWillMount=="function"&&k.componentWillMount(),typeof k.UNSAFE_componentWillMount=="function"&&k.UNSAFE_componentWillMount()),typeof k.componentDidMount=="function"&&(l.flags|=4194308)):(typeof k.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=v,l.memoizedState=ce),k.props=v,k.state=ce,k.context=Ee,v=j):(typeof k.componentDidMount=="function"&&(l.flags|=4194308),v=!1)}else{k=l.stateNode,Pm(a,l),j=l.memoizedProps,Ee=l.type===l.elementType?j:Li(l.type,j),k.props=Ee,ht=l.pendingProps,it=k.context,ce=f.contextType,typeof ce=="object"&&ce!==null?ce=Si(ce):(ce=kt(f)?dn:At.current,ce=ai(l,ce));var Vt=f.getDerivedStateFromProps;(Xe=typeof Vt=="function"||typeof k.getSnapshotBeforeUpdate=="function")||typeof k.UNSAFE_componentWillReceiveProps!="function"&&typeof k.componentWillReceiveProps!="function"||(j!==ht||it!==ce)&&Om(l,k,v,ce),Cr=!1,it=l.memoizedState,k.state=it,Vl(l,v,k,S);var tt=l.memoizedState;j!==ht||it!==tt||ct.current||Cr?(typeof Vt=="function"&&(dd(l,f,Vt,v),tt=l.memoizedState),(Ee=Cr||Dm(l,f,Ee,v,it,tt,ce)||!1)?(Xe||typeof k.UNSAFE_componentWillUpdate!="function"&&typeof k.componentWillUpdate!="function"||(typeof k.componentWillUpdate=="function"&&k.componentWillUpdate(v,tt,ce),typeof k.UNSAFE_componentWillUpdate=="function"&&k.UNSAFE_componentWillUpdate(v,tt,ce)),typeof k.componentDidUpdate=="function"&&(l.flags|=4),typeof k.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof k.componentDidUpdate!="function"||j===a.memoizedProps&&it===a.memoizedState||(l.flags|=4),typeof k.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&it===a.memoizedState||(l.flags|=1024),l.memoizedProps=v,l.memoizedState=tt),k.props=v,k.state=tt,k.context=ce,v=Ee):(typeof k.componentDidUpdate!="function"||j===a.memoizedProps&&it===a.memoizedState||(l.flags|=4),typeof k.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&it===a.memoizedState||(l.flags|=1024),v=!1)}return Ld(a,l,f,v,b,S)}function Ld(a,l,f,v,S,b){yg(a,l);var k=(l.flags&128)!==0;if(!v&&!k)return S&&Xn(l,f,!1),fr(a,l,b);v=l.stateNode,yS.current=l;var j=k&&typeof f.getDerivedStateFromError!="function"?null:v.render();return l.flags|=1,a!==null&&k?(l.child=$s(l,a.child,null,b),l.child=$s(l,null,j,b)):qn(a,l,j,b),l.memoizedState=v.state,S&&Xn(l,f,!0),l.child}function Mg(a){var l=a.stateNode;l.pendingContext?Xt(a,l.pendingContext,l.pendingContext!==l.context):l.context&&Xt(a,l.context,!1),xd(a,l.containerInfo)}function wg(a,l,f,v,S){return Qs(),_d(S),l.flags|=256,qn(a,l,f,v),l.child}var ic={dehydrated:null,treeContext:null,retryLane:0};function rc(a){return{baseLanes:a,cachePool:null}}function Eg(a,l,f){var v=l.pendingProps,S=Kt.current,b=!1,k=(l.flags&128)!==0,j;if((j=k)||(j=a!==null&&a.memoizedState===null?!1:(S&2)!==0),j?(b=!0,l.flags&=-129):(a===null||a.memoizedState!==null)&&(S|=1),et(Kt,S&1),a===null)return vd(l),a=l.memoizedState,a!==null&&(a=a.dehydrated,a!==null)?(l.mode&1?js(a)?l.lanes=8:l.lanes=1073741824:l.lanes=1,null):(S=v.children,a=v.fallback,b?(v=l.mode,b=l.child,S={mode:"hidden",children:S},!(v&1)&&b!==null?(b.childLanes=0,b.pendingProps=S):b=Ec(S,v,0,null),a=hs(a,v,f,null),b.return=l,a.return=l,b.sibling=a,l.child=b,l.child.memoizedState=rc(f),l.memoizedState=ic,a):Ud(l,S));if(S=a.memoizedState,S!==null){if(j=S.dehydrated,j!==null){if(k)return l.flags&256?(l.flags&=-257,sc(a,l,f,Error(o(422)))):l.memoizedState!==null?(l.child=a.child,l.flags|=128,null):(b=v.fallback,S=l.mode,v=Ec({mode:"visible",children:v.children},S,0,null),b=hs(b,S,f,null),b.flags|=2,v.return=l,b.return=l,v.sibling=b,l.child=v,l.mode&1&&$s(l,a.child,null,f),l.child.memoizedState=rc(f),l.memoizedState=ic,b);if(!(l.mode&1))l=sc(a,l,f,null);else if(js(j))l=sc(a,l,f,Error(o(419)));else if(v=(f&a.childLanes)!==0,ui||v){if(v=cn,v!==null){switch(f&-f){case 4:b=2;break;case 16:b=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:b=32;break;case 536870912:b=268435456;break;default:b=0}v=b&(v.suspendedLanes|f)?0:b,v!==0&&v!==S.retryLane&&(S.retryLane=v,bi(a,v,-1))}$d(),l=sc(a,l,f,Error(o(421)))}else Xs(j)?(l.flags|=128,l.child=a.child,l=US.bind(null,a),Cl(j,l),l=null):(f=S.treeContext,F&&(ci=Pl(j),li=l,jt=!0,Ui=null,Qo=!1,f!==null&&(Mi[wi++]=ur,Mi[wi++]=hr,Mi[wi++]=is,ur=f.id,hr=f.overflow,is=l)),l=Ud(l,l.pendingProps.children),l.flags|=4096);return l}return b?(v=bg(a,l,v.children,v.fallback,f),b=l.child,S=a.child.memoizedState,b.memoizedState=S===null?rc(f):{baseLanes:S.baseLanes|f,cachePool:null},b.childLanes=a.childLanes&~f,l.memoizedState=ic,v):(f=Tg(a,l,v.children,f),l.memoizedState=null,f)}return b?(v=bg(a,l,v.children,v.fallback,f),b=l.child,S=a.child.memoizedState,b.memoizedState=S===null?rc(f):{baseLanes:S.baseLanes|f,cachePool:null},b.childLanes=a.childLanes&~f,l.memoizedState=ic,v):(f=Tg(a,l,v.children,f),l.memoizedState=null,f)}function Ud(a,l){return l=Ec({mode:"visible",children:l},a.mode,0,null),l.return=a,a.child=l}function Tg(a,l,f,v){var S=a.child;return a=S.sibling,f=Dr(S,{mode:"visible",children:f}),!(l.mode&1)&&(f.lanes=v),f.return=l,f.sibling=null,a!==null&&(v=l.deletions,v===null?(l.deletions=[a],l.flags|=16):v.push(a)),l.child=f}function bg(a,l,f,v,S){var b=l.mode;a=a.child;var k=a.sibling,j={mode:"hidden",children:f};return!(b&1)&&l.child!==a?(f=l.child,f.childLanes=0,f.pendingProps=j,l.deletions=null):(f=Dr(a,j),f.subtreeFlags=a.subtreeFlags&14680064),k!==null?v=Dr(k,v):(v=hs(v,b,S,null),v.flags|=2),v.return=l,f.return=l,f.sibling=v,l.child=f,v}function sc(a,l,f,v){return v!==null&&_d(v),$s(l,a.child,null,f),a=Ud(l,l.pendingProps.children),a.flags|=2,l.memoizedState=null,a}function Ag(a,l,f){a.lanes|=l;var v=a.alternate;v!==null&&(v.lanes|=l),ud(a.return,l,f)}function Dd(a,l,f,v,S){var b=a.memoizedState;b===null?a.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:v,tail:f,tailMode:S}:(b.isBackwards=l,b.rendering=null,b.renderingStartTime=0,b.last=v,b.tail=f,b.tailMode=S)}function Cg(a,l,f){var v=l.pendingProps,S=v.revealOrder,b=v.tail;if(qn(a,l,v.children,f),v=Kt.current,v&2)v=v&1|2,l.flags|=128;else{if(a!==null&&a.flags&128)e:for(a=l.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&Ag(a,f,l);else if(a.tag===19)Ag(a,f,l);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===l)break e;for(;a.sibling===null;){if(a.return===null||a.return===l)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}v&=1}if(et(Kt,v),!(l.mode&1))l.memoizedState=null;else switch(S){case"forwards":for(f=l.child,S=null;f!==null;)a=f.alternate,a!==null&&ql(a)===null&&(S=f),f=f.sibling;f=S,f===null?(S=l.child,l.child=null):(S=f.sibling,f.sibling=null),Dd(l,!1,S,f,b);break;case"backwards":for(f=null,S=l.child,l.child=null;S!==null;){if(a=S.alternate,a!==null&&ql(a)===null){l.child=S;break}a=S.sibling,S.sibling=f,f=S,S=a}Dd(l,!0,f,null,b);break;case"together":Dd(l,!1,null,null,void 0);break;default:l.memoizedState=null}return l.child}function fr(a,l,f){if(a!==null&&(l.dependencies=a.dependencies),ro|=l.lanes,!(f&l.childLanes))return null;if(a!==null&&l.child!==a.child)throw Error(o(153));if(l.child!==null){for(a=l.child,f=Dr(a,a.pendingProps),l.child=f,f.return=l;a.sibling!==null;)a=a.sibling,f=f.sibling=Dr(a,a.pendingProps),f.return=l;f.sibling=null}return l.child}function SS(a,l,f){switch(l.tag){case 3:Mg(l),Qs();break;case 5:Wm(l);break;case 1:kt(l.type)&&Ar(l);break;case 4:xd(l,l.stateNode.containerInfo);break;case 10:Rm(l,l.type._context,l.memoizedProps.value);break;case 13:var v=l.memoizedState;if(v!==null)return v.dehydrated!==null?(et(Kt,Kt.current&1),l.flags|=128,null):f&l.child.childLanes?Eg(a,l,f):(et(Kt,Kt.current&1),a=fr(a,l,f),a!==null?a.sibling:null);et(Kt,Kt.current&1);break;case 19:if(v=(f&l.childLanes)!==0,a.flags&128){if(v)return Cg(a,l,f);l.flags|=128}var S=l.memoizedState;if(S!==null&&(S.rendering=null,S.tail=null,S.lastEffect=null),et(Kt,Kt.current),v)break;return null;case 22:case 23:return l.lanes=0,xg(a,l,f)}return fr(a,l,f)}function MS(a,l){switch(md(l),l.tag){case 1:return kt(l.type)&&br(),a=l.flags,a&65536?(l.flags=a&-65537|128,l):null;case 3:return to(),xt(ct),xt(At),Md(),a=l.flags,a&65536&&!(a&128)?(l.flags=a&-65537|128,l):null;case 5:return yd(l),null;case 13:if(xt(Kt),a=l.memoizedState,a!==null&&a.dehydrated!==null){if(l.alternate===null)throw Error(o(340));Qs()}return a=l.flags,a&65536?(l.flags=a&-65537|128,l):null;case 19:return xt(Kt),null;case 4:return to(),null;case 10:return cd(l.type._context),null;case 22:case 23:return Qd(),null;case 24:return null;default:return null}}var oc=!1,os=!1,wS=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function ac(a,l){var f=a.ref;if(f!==null)if(typeof f=="function")try{f(null)}catch(v){ti(a,l,v)}else f.current=null}function Nd(a,l,f){try{f()}catch(v){ti(a,l,v)}}var Rg=!1;function ES(a,l){for(V(a.containerInfo),Ue=l;Ue!==null;)if(a=Ue,l=a.child,(a.subtreeFlags&1028)!==0&&l!==null)l.return=a,Ue=l;else for(;Ue!==null;){a=Ue;try{var f=a.alternate;if(a.flags&1024)switch(a.tag){case 0:case 11:case 15:break;case 1:if(f!==null){var v=f.memoizedProps,S=f.memoizedState,b=a.stateNode,k=b.getSnapshotBeforeUpdate(a.elementType===a.type?v:Li(a.type,v),S);b.__reactInternalSnapshotBeforeUpdate=k}break;case 3:nt&&Ne(a.stateNode.containerInfo);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(j){ti(a,a.return,j)}if(l=a.sibling,l!==null){l.return=a.return,Ue=l;break}Ue=a.return}return f=Rg,Rg=!1,f}function as(a,l,f){var v=l.updateQueue;if(v=v!==null?v.lastEffect:null,v!==null){var S=v=v.next;do{if((S.tag&a)===a){var b=S.destroy;S.destroy=void 0,b!==void 0&&Nd(l,f,b)}S=S.next}while(S!==v)}}function ua(a,l){if(l=l.updateQueue,l=l!==null?l.lastEffect:null,l!==null){var f=l=l.next;do{if((f.tag&a)===a){var v=f.create;f.destroy=v()}f=f.next}while(f!==l)}}function Od(a){var l=a.ref;if(l!==null){var f=a.stateNode;switch(a.tag){case 5:a=Q(f);break;default:a=f}typeof l=="function"?l(a):l.current=a}}function Pg(a,l,f){if(Xi&&typeof Xi.onCommitFiberUnmount=="function")try{Xi.onCommitFiberUnmount(Ol,l)}catch{}switch(l.tag){case 0:case 11:case 14:case 15:if(a=l.updateQueue,a!==null&&(a=a.lastEffect,a!==null)){var v=a=a.next;do{var S=v,b=S.destroy;S=S.tag,b!==void 0&&(S&2||S&4)&&Nd(l,f,b),v=v.next}while(v!==a)}break;case 1:if(ac(l,f),a=l.stateNode,typeof a.componentWillUnmount=="function")try{a.props=l.memoizedProps,a.state=l.memoizedState,a.componentWillUnmount()}catch(k){ti(l,f,k)}break;case 5:ac(l,f);break;case 4:nt?Og(a,l,f):me&&me&&(l=l.stateNode.containerInfo,f=Tt(l),bt(l,f))}}function Ig(a,l,f){for(var v=l;;)if(Pg(a,v,f),v.child===null||nt&&v.tag===4){if(v===l)break;for(;v.sibling===null;){if(v.return===null||v.return===l)return;v=v.return}v.sibling.return=v.return,v=v.sibling}else v.child.return=v,v=v.child}function Lg(a){var l=a.alternate;l!==null&&(a.alternate=null,Lg(l)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(l=a.stateNode,l!==null&&Pe(l)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}function Ug(a){return a.tag===5||a.tag===3||a.tag===4}function Dg(a){e:for(;;){for(;a.sibling===null;){if(a.return===null||Ug(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.flags&2||a.child===null||a.tag===4)continue e;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function Ng(a){if(nt){e:{for(var l=a.return;l!==null;){if(Ug(l))break e;l=l.return}throw Error(o(160))}var f=l;switch(f.tag){case 5:l=f.stateNode,f.flags&32&&(zt(l),f.flags&=-33),f=Dg(a),Bd(a,f,l);break;case 3:case 4:l=f.stateNode.containerInfo,f=Dg(a),Fd(a,f,l);break;default:throw Error(o(161))}}}function Fd(a,l,f){var v=a.tag;if(v===5||v===6)a=a.stateNode,l?Ve(f,a,l):wt(f,a);else if(v!==4&&(a=a.child,a!==null))for(Fd(a,l,f),a=a.sibling;a!==null;)Fd(a,l,f),a=a.sibling}function Bd(a,l,f){var v=a.tag;if(v===5||v===6)a=a.stateNode,l?lt(f,a,l):ke(f,a);else if(v!==4&&(a=a.child,a!==null))for(Bd(a,l,f),a=a.sibling;a!==null;)Bd(a,l,f),a=a.sibling}function Og(a,l,f){for(var v=l,S=!1,b,k;;){if(!S){S=v.return;e:for(;;){if(S===null)throw Error(o(160));switch(b=S.stateNode,S.tag){case 5:k=!1;break e;case 3:b=b.containerInfo,k=!0;break e;case 4:b=b.containerInfo,k=!0;break e}S=S.return}S=!0}if(v.tag===5||v.tag===6)Ig(a,v,f),k?ut(b,v.stateNode):Et(b,v.stateNode);else if(v.tag===18)k?se(b,v.stateNode):re(b,v.stateNode);else if(v.tag===4){if(v.child!==null){b=v.stateNode.containerInfo,k=!0,v.child.return=v,v=v.child;continue}}else if(Pg(a,v,f),v.child!==null){v.child.return=v,v=v.child;continue}if(v===l)break;for(;v.sibling===null;){if(v.return===null||v.return===l)return;v=v.return,v.tag===4&&(S=!1)}v.sibling.return=v.return,v=v.sibling}}function zd(a,l){if(nt){switch(l.tag){case 0:case 11:case 14:case 15:as(3,l,l.return),ua(3,l),as(5,l,l.return);return;case 1:return;case 5:var f=l.stateNode;if(f!=null){var v=l.memoizedProps;a=a!==null?a.memoizedProps:v;var S=l.type,b=l.updateQueue;l.updateQueue=null,b!==null&&at(f,b,S,a,v,l)}return;case 6:if(l.stateNode===null)throw Error(o(162));f=l.memoizedProps,we(l.stateNode,a!==null?a.memoizedProps:f,f);return;case 3:F&&a!==null&&a.memoizedState.isDehydrated&&L(l.stateNode.containerInfo);return;case 12:return;case 13:lc(l);return;case 19:lc(l);return;case 17:return}throw Error(o(163))}switch(l.tag){case 0:case 11:case 14:case 15:as(3,l,l.return),ua(3,l),as(5,l,l.return);return;case 12:return;case 13:lc(l);return;case 19:lc(l);return;case 3:F&&a!==null&&a.memoizedState.isDehydrated&&L(l.stateNode.containerInfo);break;case 22:case 23:return}e:if(me){switch(l.tag){case 1:case 5:case 6:break e;case 3:case 4:l=l.stateNode,bt(l.containerInfo,l.pendingChildren);break e}throw Error(o(163))}}function lc(a){var l=a.updateQueue;if(l!==null){a.updateQueue=null;var f=a.stateNode;f===null&&(f=a.stateNode=new wS),l.forEach(function(v){var S=DS.bind(null,a,v);f.has(v)||(f.add(v),v.then(S,S))})}}function TS(a,l){for(Ue=l;Ue!==null;){l=Ue;var f=l.deletions;if(f!==null)for(var v=0;v<f.length;v++){var S=f[v];try{var b=a;nt?Og(b,S,l):Ig(b,S,l);var k=S.alternate;k!==null&&(k.return=null),S.return=null}catch(Qe){ti(S,l,Qe)}}if(f=l.child,l.subtreeFlags&12854&&f!==null)f.return=l,Ue=f;else for(;Ue!==null;){l=Ue;try{var j=l.flags;if(j&32&&nt&&zt(l.stateNode),j&512){var ce=l.alternate;if(ce!==null){var Ee=ce.ref;Ee!==null&&(typeof Ee=="function"?Ee(null):Ee.current=null)}}if(j&8192)switch(l.tag){case 13:if(l.memoizedState!==null){var Xe=l.alternate;(Xe===null||Xe.memoizedState===null)&&(jd=_n())}break;case 22:var ht=l.memoizedState!==null,it=l.alternate,Vt=it!==null&&it.memoizedState!==null;if(f=l,nt){e:if(v=f,S=ht,b=null,nt)for(var tt=v;;){if(tt.tag===5){if(b===null){b=tt;var Nn=tt.stateNode;S?Y(Nn):le(tt.stateNode,tt.memoizedProps)}}else if(tt.tag===6){if(b===null){var Ci=tt.stateNode;S?Be(Ci):xe(Ci,tt.memoizedProps)}}else if((tt.tag!==22&&tt.tag!==23||tt.memoizedState===null||tt===v)&&tt.child!==null){tt.child.return=tt,tt=tt.child;continue}if(tt===v)break;for(;tt.sibling===null;){if(tt.return===null||tt.return===v)break e;b===tt&&(b=null),tt=tt.return}b===tt&&(b=null),tt.sibling.return=tt.return,tt=tt.sibling}}if(ht&&!Vt&&f.mode&1){Ue=f;for(var ie=f.child;ie!==null;){for(f=Ue=ie;Ue!==null;){v=Ue;var K=v.child;switch(v.tag){case 0:case 11:case 14:case 15:as(4,v,v.return);break;case 1:ac(v,v.return);var ae=v.stateNode;if(typeof ae.componentWillUnmount=="function"){var De=v.return;try{ae.props=v.memoizedProps,ae.state=v.memoizedState,ae.componentWillUnmount()}catch(Qe){ti(v,De,Qe)}}break;case 5:ac(v,v.return);break;case 22:if(v.memoizedState!==null){zg(f);continue}}K!==null?(K.return=v,Ue=K):zg(f)}ie=ie.sibling}}}switch(j&4102){case 2:Ng(l),l.flags&=-3;break;case 6:Ng(l),l.flags&=-3,zd(l.alternate,l);break;case 4096:l.flags&=-4097;break;case 4100:l.flags&=-4097,zd(l.alternate,l);break;case 4:zd(l.alternate,l)}}catch(Qe){ti(l,l.return,Qe)}if(f=l.sibling,f!==null){f.return=l.return,Ue=f;break}Ue=l.return}}}function bS(a,l,f){Ue=a,Fg(a)}function Fg(a,l,f){for(var v=(a.mode&1)!==0;Ue!==null;){var S=Ue,b=S.child;if(S.tag===22&&v){var k=S.memoizedState!==null||oc;if(!k){var j=S.alternate,ce=j!==null&&j.memoizedState!==null||os;j=oc;var Ee=os;if(oc=k,(os=ce)&&!Ee)for(Ue=S;Ue!==null;)k=Ue,ce=k.child,k.tag===22&&k.memoizedState!==null?kg(S):ce!==null?(ce.return=k,Ue=ce):kg(S);for(;b!==null;)Ue=b,Fg(b),b=b.sibling;Ue=S,oc=j,os=Ee}Bg(a)}else S.subtreeFlags&8772&&b!==null?(b.return=S,Ue=b):Bg(a)}}function Bg(a){for(;Ue!==null;){var l=Ue;if(l.flags&8772){var f=l.alternate;try{if(l.flags&8772)switch(l.tag){case 0:case 11:case 15:os||ua(5,l);break;case 1:var v=l.stateNode;if(l.flags&4&&!os)if(f===null)v.componentDidMount();else{var S=l.elementType===l.type?f.memoizedProps:Li(l.type,f.memoizedProps);v.componentDidUpdate(S,f.memoizedState,v.__reactInternalSnapshotBeforeUpdate)}var b=l.updateQueue;b!==null&&Lm(l,b,v);break;case 3:var k=l.updateQueue;if(k!==null){if(f=null,l.child!==null)switch(l.child.tag){case 5:f=Q(l.child.stateNode);break;case 1:f=l.child.stateNode}Lm(l,k,f)}break;case 5:var j=l.stateNode;f===null&&l.flags&4&&He(j,l.type,l.memoizedProps,l);break;case 6:break;case 4:break;case 12:break;case 13:if(F&&l.memoizedState===null){var ce=l.alternate;if(ce!==null){var Ee=ce.memoizedState;if(Ee!==null){var Xe=Ee.dehydrated;Xe!==null&&Z(Xe)}}}break;case 19:case 17:case 21:case 22:case 23:break;default:throw Error(o(163))}os||l.flags&512&&Od(l)}catch(ht){ti(l,l.return,ht)}}if(l===a){Ue=null;break}if(f=l.sibling,f!==null){f.return=l.return,Ue=f;break}Ue=l.return}}function zg(a){for(;Ue!==null;){var l=Ue;if(l===a){Ue=null;break}var f=l.sibling;if(f!==null){f.return=l.return,Ue=f;break}Ue=l.return}}function kg(a){for(;Ue!==null;){var l=Ue;try{switch(l.tag){case 0:case 11:case 15:var f=l.return;try{ua(4,l)}catch(ce){ti(l,f,ce)}break;case 1:var v=l.stateNode;if(typeof v.componentDidMount=="function"){var S=l.return;try{v.componentDidMount()}catch(ce){ti(l,S,ce)}}var b=l.return;try{Od(l)}catch(ce){ti(l,b,ce)}break;case 5:var k=l.return;try{Od(l)}catch(ce){ti(l,k,ce)}}}catch(ce){ti(l,l.return,ce)}if(l===a){Ue=null;break}var j=l.sibling;if(j!==null){j.return=l.return,Ue=j;break}Ue=l.return}}var cc=0,uc=1,hc=2,dc=3,fc=4;if(typeof Symbol=="function"&&Symbol.for){var ha=Symbol.for;cc=ha("selector.component"),uc=ha("selector.has_pseudo_class"),hc=ha("selector.role"),dc=ha("selector.test_id"),fc=ha("selector.text")}function kd(a){var l=Re(a);if(l!=null){if(typeof l.memoizedProps["data-testname"]!="string")throw Error(o(364));return l}if(a=R(a),a===null)throw Error(o(362));return a.stateNode.current}function Hd(a,l){switch(l.$$typeof){case cc:if(a.type===l.value)return!0;break;case uc:e:{l=l.value,a=[a,0];for(var f=0;f<a.length;){var v=a[f++],S=a[f++],b=l[S];if(v.tag!==5||!ge(v)){for(;b!=null&&Hd(v,b);)S++,b=l[S];if(S===l.length){l=!0;break e}else for(v=v.child;v!==null;)a.push(v,S),v=v.sibling}}l=!1}return l;case hc:if(a.tag===5&&fe(a.stateNode,l.value))return!0;break;case fc:if((a.tag===5||a.tag===6)&&(a=de(a),a!==null&&0<=a.indexOf(l.value)))return!0;break;case dc:if(a.tag===5&&(a=a.memoizedProps["data-testname"],typeof a=="string"&&a.toLowerCase()===l.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function Vd(a){switch(a.$$typeof){case cc:return"<"+(I(a.value)||"Unknown")+">";case uc:return":has("+(Vd(a)||"")+")";case hc:return'[role="'+a.value+'"]';case fc:return'"'+a.value+'"';case dc:return'[data-testname="'+a.value+'"]';default:throw Error(o(365))}}function Hg(a,l){var f=[];a=[a,0];for(var v=0;v<a.length;){var S=a[v++],b=a[v++],k=l[b];if(S.tag!==5||!ge(S)){for(;k!=null&&Hd(S,k);)b++,k=l[b];if(b===l.length)f.push(S);else for(S=S.child;S!==null;)a.push(S,b),S=S.sibling}}return f}function Gd(a,l){if(!B)throw Error(o(363));a=kd(a),a=Hg(a,l),l=[],a=Array.from(a);for(var f=0;f<a.length;){var v=a[f++];if(v.tag===5)ge(v)||l.push(v.stateNode);else for(v=v.child;v!==null;)a.push(v),v=v.sibling}return l}var AS=Math.ceil,pc=c.ReactCurrentDispatcher,Wd=c.ReactCurrentOwner,on=c.ReactCurrentBatchConfig,yt=0,cn=null,un=null,bn=0,hi=0,io=Ft(0),fn=0,da=null,ro=0,mc=0,Xd=0,fa=null,$n=null,jd=0,qd=1/0;function so(){qd=_n()+500}var gc=!1,Yd=null,Pr=null,vc=!1,Ir=null,_c=0,pa=0,Zd=null,xc=-1,yc=0;function Yn(){return yt&6?_n():xc!==-1?xc:xc=_n()}function Lr(a){return a.mode&1?yt&2&&bn!==0?bn&-bn:cS.transition!==null?(yc===0&&(a=Ul,Ul<<=1,!(Ul&4194240)&&(Ul=64),yc=a),yc):(a=Lt,a!==0?a:Me()):1}function bi(a,l,f){if(50<pa)throw pa=0,Zd=null,Error(o(185));var v=Sc(a,l);return v===null?null:(Jo(v,l,f),(!(yt&2)||v!==cn)&&(v===cn&&(!(yt&2)&&(mc|=l),fn===4&&Ur(v,bn)),ei(v,f),l===1&&yt===0&&!(a.mode&1)&&(so(),Fl&&qi())),v)}function Sc(a,l){a.lanes|=l;var f=a.alternate;for(f!==null&&(f.lanes|=l),f=a,a=a.return;a!==null;)a.childLanes|=l,f=a.alternate,f!==null&&(f.childLanes|=l),f=a,a=a.return;return f.tag===3?f.stateNode:null}function ei(a,l){var f=a.callbackNode;eS(a,l);var v=Nl(a,a===cn?bn:0);if(v===0)f!==null&&Am(f),a.callbackNode=null,a.callbackPriority=0;else if(l=v&-v,a.callbackPriority!==l){if(f!=null&&Am(f),l===1)a.tag===0?lS(Gg.bind(null,a)):Cm(Gg.bind(null,a)),$e?Fe(function(){yt===0&&qi()}):id(rd,qi),f=null;else{switch(bm(v)){case 1:f=rd;break;case 4:f=rS;break;case 16:f=sd;break;case 536870912:f=sS;break;default:f=sd}f=Qg(f,Vg.bind(null,a))}a.callbackPriority=l,a.callbackNode=f}}function Vg(a,l){if(xc=-1,yc=0,yt&6)throw Error(o(327));var f=a.callbackNode;if(us()&&a.callbackNode!==f)return null;var v=Nl(a,a===cn?bn:0);if(v===0)return null;if(v&30||v&a.expiredLanes||l)l=Mc(a,v);else{l=v;var S=yt;yt|=2;var b=jg();(cn!==a||bn!==l)&&(so(),ls(a,l));do try{PS();break}catch(j){Xg(a,j)}while(!0);ld(),pc.current=b,yt=S,un!==null?l=0:(cn=null,bn=0,l=fn)}if(l!==0){if(l===2&&(S=ed(a),S!==0&&(v=S,l=Kd(a,S))),l===1)throw f=da,ls(a,0),Ur(a,v),ei(a,_n()),f;if(l===6)Ur(a,v);else{if(S=a.current.alternate,!(v&30)&&!CS(S)&&(l=Mc(a,v),l===2&&(b=ed(a),b!==0&&(v=b,l=Kd(a,b))),l===1))throw f=da,ls(a,0),Ur(a,v),ei(a,_n()),f;switch(a.finishedWork=S,a.finishedLanes=v,l){case 0:case 1:throw Error(o(345));case 2:cs(a,$n);break;case 3:if(Ur(a,v),(v&130023424)===v&&(l=jd+500-_n(),10<l)){if(Nl(a,0)!==0)break;if(S=a.suspendedLanes,(S&v)!==v){Yn(),a.pingedLanes|=a.suspendedLanes&S;break}a.timeoutHandle=ye(cs.bind(null,a,$n),l);break}cs(a,$n);break;case 4:if(Ur(a,v),(v&4194240)===v)break;for(l=a.eventTimes,S=-1;0<v;){var k=31-jn(v);b=1<<k,k=l[k],k>S&&(S=k),v&=~b}if(v=S,v=_n()-v,v=(120>v?120:480>v?480:1080>v?1080:1920>v?1920:3e3>v?3e3:4320>v?4320:1960*AS(v/1960))-v,10<v){a.timeoutHandle=ye(cs.bind(null,a,$n),v);break}cs(a,$n);break;case 5:cs(a,$n);break;default:throw Error(o(329))}}}return ei(a,_n()),a.callbackNode===f?Vg.bind(null,a):null}function Kd(a,l){var f=fa;return a.current.memoizedState.isDehydrated&&(ls(a,l).flags|=256),a=Mc(a,l),a!==2&&(l=$n,$n=f,l!==null&&Jd(l)),a}function Jd(a){$n===null?$n=a:$n.push.apply($n,a)}function CS(a){for(var l=a;;){if(l.flags&16384){var f=l.updateQueue;if(f!==null&&(f=f.stores,f!==null))for(var v=0;v<f.length;v++){var S=f[v],b=S.getSnapshot;S=S.value;try{if(!ji(b(),S))return!1}catch{return!1}}}if(f=l.child,l.subtreeFlags&16384&&f!==null)f.return=l,l=f;else{if(l===a)break;for(;l.sibling===null;){if(l.return===null||l.return===a)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function Ur(a,l){for(l&=~Xd,l&=~mc,a.suspendedLanes|=l,a.pingedLanes&=~l,a=a.expirationTimes;0<l;){var f=31-jn(l),v=1<<f;a[f]=-1,l&=~v}}function Gg(a){if(yt&6)throw Error(o(327));us();var l=Nl(a,0);if(!(l&1))return ei(a,_n()),null;var f=Mc(a,l);if(a.tag!==0&&f===2){var v=ed(a);v!==0&&(l=v,f=Kd(a,v))}if(f===1)throw f=da,ls(a,0),Ur(a,l),ei(a,_n()),f;if(f===6)throw Error(o(345));return a.finishedWork=a.current.alternate,a.finishedLanes=l,cs(a,$n),ei(a,_n()),null}function Wg(a){Ir!==null&&Ir.tag===0&&!(yt&6)&&us();var l=yt;yt|=1;var f=on.transition,v=Lt;try{if(on.transition=null,Lt=1,a)return a()}finally{Lt=v,on.transition=f,yt=l,!(yt&6)&&qi()}}function Qd(){hi=io.current,xt(io)}function ls(a,l){a.finishedWork=null,a.finishedLanes=0;var f=a.timeoutHandle;if(f!==Te&&(a.timeoutHandle=Te,Ze(f)),un!==null)for(f=un.return;f!==null;){var v=f;switch(md(v),v.tag){case 1:v=v.type.childContextTypes,v!=null&&br();break;case 3:to(),xt(ct),xt(At),Md();break;case 5:yd(v);break;case 4:to();break;case 13:xt(Kt);break;case 19:xt(Kt);break;case 10:cd(v.type._context);break;case 22:case 23:Qd()}f=f.return}if(cn=a,un=a=Dr(a.current,null),bn=hi=l,fn=0,da=null,Xd=mc=ro=0,$n=fa=null,Yi!==null){for(l=0;l<Yi.length;l++)if(f=Yi[l],v=f.interleaved,v!==null){f.interleaved=null;var S=v.next,b=f.pending;if(b!==null){var k=b.next;b.next=S,v.next=k}f.pending=v}Yi=null}return a}function Xg(a,l){do{var f=un;try{if(ld(),Yl.current=ec,Zl){for(var v=Qt.memoizedState;v!==null;){var S=v.queue;S!==null&&(S.pending=null),v=v.next}Zl=!1}if(no=0,xn=Ln=Qt=null,ia=!1,ra=0,Wd.current=null,f===null||f.return===null){fn=1,da=l,un=null;break}e:{var b=a,k=f.return,j=f,ce=l;if(l=bn,j.flags|=32768,ce!==null&&typeof ce=="object"&&typeof ce.then=="function"){var Ee=ce,Xe=j,ht=Xe.tag;if(!(Xe.mode&1)&&(ht===0||ht===11||ht===15)){var it=Xe.alternate;it?(Xe.updateQueue=it.updateQueue,Xe.memoizedState=it.memoizedState,Xe.lanes=it.lanes):(Xe.updateQueue=null,Xe.memoizedState=null)}var Vt=dg(k);if(Vt!==null){Vt.flags&=-257,fg(Vt,k,j,b,l),Vt.mode&1&&hg(b,Ee,l),l=Vt,ce=Ee;var tt=l.updateQueue;if(tt===null){var Nn=new Set;Nn.add(ce),l.updateQueue=Nn}else tt.add(ce);break e}else{if(!(l&1)){hg(b,Ee,l),$d();break e}ce=Error(o(426))}}else if(jt&&j.mode&1){var Ci=dg(k);if(Ci!==null){!(Ci.flags&65536)&&(Ci.flags|=256),fg(Ci,k,j,b,l),_d(ce);break e}}b=ce,fn!==4&&(fn=2),fa===null?fa=[b]:fa.push(b),ce=Rd(ce,j),j=k;do{switch(j.tag){case 3:j.flags|=65536,l&=-l,j.lanes|=l;var ie=cg(j,ce,l);Im(j,ie);break e;case 1:b=ce;var K=j.type,ae=j.stateNode;if(!(j.flags&128)&&(typeof K.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Pr===null||!Pr.has(ae)))){j.flags|=65536,l&=-l,j.lanes|=l;var De=ug(j,b,l);Im(j,De);break e}}j=j.return}while(j!==null)}Yg(f)}catch(Qe){l=Qe,un===f&&f!==null&&(un=f=f.return);continue}break}while(!0)}function jg(){var a=pc.current;return pc.current=ec,a===null?ec:a}function $d(){(fn===0||fn===3||fn===2)&&(fn=4),cn===null||!(ro&268435455)&&!(mc&268435455)||Ur(cn,bn)}function Mc(a,l){var f=yt;yt|=2;var v=jg();cn===a&&bn===l||ls(a,l);do try{RS();break}catch(S){Xg(a,S)}while(!0);if(ld(),yt=f,pc.current=v,un!==null)throw Error(o(261));return cn=null,bn=0,fn}function RS(){for(;un!==null;)qg(un)}function PS(){for(;un!==null&&!nS();)qg(un)}function qg(a){var l=Jg(a.alternate,a,hi);a.memoizedProps=a.pendingProps,l===null?Yg(a):un=l,Wd.current=null}function Yg(a){var l=a;do{var f=l.alternate;if(a=l.return,l.flags&32768){if(f=MS(f,l),f!==null){f.flags&=32767,un=f;return}if(a!==null)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else{fn=6,un=null;return}}else if(f=xS(f,l,hi),f!==null){un=f;return}if(l=l.sibling,l!==null){un=l;return}un=l=a}while(l!==null);fn===0&&(fn=5)}function cs(a,l){var f=Lt,v=on.transition;try{on.transition=null,Lt=1,IS(a,l,f)}finally{on.transition=v,Lt=f}return null}function IS(a,l,f){do us();while(Ir!==null);if(yt&6)throw Error(o(327));var v=a.finishedWork,S=a.finishedLanes;if(v===null)return null;if(a.finishedWork=null,a.finishedLanes=0,v===a.current)throw Error(o(177));a.callbackNode=null,a.callbackPriority=0;var b=v.lanes|v.childLanes;if(tS(a,b),a===cn&&(un=cn=null,bn=0),!(v.subtreeFlags&2064)&&!(v.flags&2064)||vc||(vc=!0,Qg(sd,function(){return us(),null})),b=(v.flags&15990)!==0,v.subtreeFlags&15990||b){b=on.transition,on.transition=null;var k=Lt;Lt=1;var j=yt;yt|=4,Wd.current=null,ES(a,v),TS(a,v),H(a.containerInfo),a.current=v,bS(v),iS(),yt=j,Lt=k,on.transition=b}else a.current=v;if(vc&&(vc=!1,Ir=a,_c=S),b=a.pendingLanes,b===0&&(Pr=null),oS(v.stateNode),ei(a,_n()),l!==null)for(f=a.onRecoverableError,v=0;v<l.length;v++)f(l[v]);if(gc)throw gc=!1,a=Yd,Yd=null,a;return _c&1&&a.tag!==0&&us(),b=a.pendingLanes,b&1?a===Zd?pa++:(pa=0,Zd=a):pa=0,qi(),null}function us(){if(Ir!==null){var a=bm(_c),l=on.transition,f=Lt;try{if(on.transition=null,Lt=16>a?16:a,Ir===null)var v=!1;else{if(a=Ir,Ir=null,_c=0,yt&6)throw Error(o(331));var S=yt;for(yt|=4,Ue=a.current;Ue!==null;){var b=Ue,k=b.child;if(Ue.flags&16){var j=b.deletions;if(j!==null){for(var ce=0;ce<j.length;ce++){var Ee=j[ce];for(Ue=Ee;Ue!==null;){var Xe=Ue;switch(Xe.tag){case 0:case 11:case 15:as(8,Xe,b)}var ht=Xe.child;if(ht!==null)ht.return=Xe,Ue=ht;else for(;Ue!==null;){Xe=Ue;var it=Xe.sibling,Vt=Xe.return;if(Lg(Xe),Xe===Ee){Ue=null;break}if(it!==null){it.return=Vt,Ue=it;break}Ue=Vt}}}var tt=b.alternate;if(tt!==null){var Nn=tt.child;if(Nn!==null){tt.child=null;do{var Ci=Nn.sibling;Nn.sibling=null,Nn=Ci}while(Nn!==null)}}Ue=b}}if(b.subtreeFlags&2064&&k!==null)k.return=b,Ue=k;else e:for(;Ue!==null;){if(b=Ue,b.flags&2048)switch(b.tag){case 0:case 11:case 15:as(9,b,b.return)}var ie=b.sibling;if(ie!==null){ie.return=b.return,Ue=ie;break e}Ue=b.return}}var K=a.current;for(Ue=K;Ue!==null;){k=Ue;var ae=k.child;if(k.subtreeFlags&2064&&ae!==null)ae.return=k,Ue=ae;else e:for(k=K;Ue!==null;){if(j=Ue,j.flags&2048)try{switch(j.tag){case 0:case 11:case 15:ua(9,j)}}catch(Qe){ti(j,j.return,Qe)}if(j===k){Ue=null;break e}var De=j.sibling;if(De!==null){De.return=j.return,Ue=De;break e}Ue=j.return}}if(yt=S,qi(),Xi&&typeof Xi.onPostCommitFiberRoot=="function")try{Xi.onPostCommitFiberRoot(Ol,a)}catch{}v=!0}return v}finally{Lt=f,on.transition=l}}return!1}function Zg(a,l,f){l=Rd(f,l),l=cg(a,l,1),Rr(a,l),l=Yn(),a=Sc(a,1),a!==null&&(Jo(a,1,l),ei(a,l))}function ti(a,l,f){if(a.tag===3)Zg(a,a,f);else for(;l!==null;){if(l.tag===3){Zg(l,a,f);break}else if(l.tag===1){var v=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof v.componentDidCatch=="function"&&(Pr===null||!Pr.has(v))){a=Rd(f,a),a=ug(l,a,1),Rr(l,a),a=Yn(),l=Sc(l,1),l!==null&&(Jo(l,1,a),ei(l,a));break}}l=l.return}}function LS(a,l,f){var v=a.pingCache;v!==null&&v.delete(l),l=Yn(),a.pingedLanes|=a.suspendedLanes&f,cn===a&&(bn&f)===f&&(fn===4||fn===3&&(bn&130023424)===bn&&500>_n()-jd?ls(a,0):Xd|=f),ei(a,l)}function Kg(a,l){l===0&&(a.mode&1?(l=Dl,Dl<<=1,!(Dl&130023424)&&(Dl=4194304)):l=1);var f=Yn();a=Sc(a,l),a!==null&&(Jo(a,l,f),ei(a,f))}function US(a){var l=a.memoizedState,f=0;l!==null&&(f=l.retryLane),Kg(a,f)}function DS(a,l){var f=0;switch(a.tag){case 13:var v=a.stateNode,S=a.memoizedState;S!==null&&(f=S.retryLane);break;case 19:v=a.stateNode;break;default:throw Error(o(314))}v!==null&&v.delete(l),Kg(a,f)}var Jg;Jg=function(a,l,f){if(a!==null)if(a.memoizedProps!==l.pendingProps||ct.current)ui=!0;else{if(!(a.lanes&f)&&!(l.flags&128))return ui=!1,SS(a,l,f);ui=!!(a.flags&131072)}else ui=!1,jt&&l.flags&1048576&&Fm(l,Xl,l.index);switch(l.lanes=0,l.tag){case 2:var v=l.type;a!==null&&(a.alternate=null,l.alternate=null,l.flags|=2),a=l.pendingProps;var S=ai(l,At.current);Zs(l,f),S=Ed(null,l,v,a,S,f);var b=Td();return l.flags|=1,typeof S=="object"&&S!==null&&typeof S.render=="function"&&S.$$typeof===void 0?(l.tag=1,l.memoizedState=null,l.updateQueue=null,kt(v)?(b=!0,Ar(l)):b=!1,l.memoizedState=S.state!==null&&S.state!==void 0?S.state:null,hd(l),S.updater=Gl,l.stateNode=S,S._reactInternals=l,fd(l,v,a,f),l=Ld(null,l,v,!0,b,f)):(l.tag=0,jt&&b&&pd(l),qn(null,l,S,f),l=l.child),l;case 16:v=l.elementType;e:{switch(a!==null&&(a.alternate=null,l.alternate=null,l.flags|=2),a=l.pendingProps,S=v._init,v=S(v._payload),l.type=v,S=l.tag=OS(v),a=Li(v,a),S){case 0:l=Id(null,l,v,a,f);break e;case 1:l=Sg(null,l,v,a,f);break e;case 11:l=gg(null,l,v,a,f);break e;case 14:l=vg(null,l,v,Li(v.type,a),f);break e}throw Error(o(306,v,""))}return l;case 0:return v=l.type,S=l.pendingProps,S=l.elementType===v?S:Li(v,S),Id(a,l,v,S,f);case 1:return v=l.type,S=l.pendingProps,S=l.elementType===v?S:Li(v,S),Sg(a,l,v,S,f);case 3:e:{if(Mg(l),a===null)throw Error(o(387));v=l.pendingProps,b=l.memoizedState,S=b.element,Pm(a,l),Vl(l,v,null,f);var k=l.memoizedState;if(v=k.element,F&&b.isDehydrated)if(b={element:v,isDehydrated:!1,cache:k.cache,transitions:k.transitions},l.updateQueue.baseState=b,l.memoizedState=b,l.flags&256){S=Error(o(423)),l=wg(a,l,v,f,S);break e}else if(v!==S){S=Error(o(424)),l=wg(a,l,v,f,S);break e}else for(F&&(ci=qs(l.stateNode.containerInfo),li=l,jt=!0,Ui=null,Qo=!1),f=Gm(l,null,v,f),l.child=f;f;)f.flags=f.flags&-3|4096,f=f.sibling;else{if(Qs(),v===S){l=fr(a,l,f);break e}qn(a,l,v,f)}l=l.child}return l;case 5:return Wm(l),a===null&&vd(l),v=l.type,S=l.pendingProps,b=a!==null?a.memoizedProps:null,k=S.children,oe(v,S)?k=null:b!==null&&oe(v,b)&&(l.flags|=32),yg(a,l),qn(a,l,k,f),l.child;case 6:return a===null&&vd(l),null;case 13:return Eg(a,l,f);case 4:return xd(l,l.stateNode.containerInfo),v=l.pendingProps,a===null?l.child=$s(l,null,v,f):qn(a,l,v,f),l.child;case 11:return v=l.type,S=l.pendingProps,S=l.elementType===v?S:Li(v,S),gg(a,l,v,S,f);case 7:return qn(a,l,l.pendingProps,f),l.child;case 8:return qn(a,l,l.pendingProps.children,f),l.child;case 12:return qn(a,l,l.pendingProps.children,f),l.child;case 10:e:{if(v=l.type._context,S=l.pendingProps,b=l.memoizedProps,k=S.value,Rm(l,v,k),b!==null)if(ji(b.value,k)){if(b.children===S.children&&!ct.current){l=fr(a,l,f);break e}}else for(b=l.child,b!==null&&(b.return=l);b!==null;){var j=b.dependencies;if(j!==null){k=b.child;for(var ce=j.firstContext;ce!==null;){if(ce.context===v){if(b.tag===1){ce=cr(-1,f&-f),ce.tag=2;var Ee=b.updateQueue;if(Ee!==null){Ee=Ee.shared;var Xe=Ee.pending;Xe===null?ce.next=ce:(ce.next=Xe.next,Xe.next=ce),Ee.pending=ce}}b.lanes|=f,ce=b.alternate,ce!==null&&(ce.lanes|=f),ud(b.return,f,l),j.lanes|=f;break}ce=ce.next}}else if(b.tag===10)k=b.type===l.type?null:b.child;else if(b.tag===18){if(k=b.return,k===null)throw Error(o(341));k.lanes|=f,j=k.alternate,j!==null&&(j.lanes|=f),ud(k,f,l),k=b.sibling}else k=b.child;if(k!==null)k.return=b;else for(k=b;k!==null;){if(k===l){k=null;break}if(b=k.sibling,b!==null){b.return=k.return,k=b;break}k=k.return}b=k}qn(a,l,S.children,f),l=l.child}return l;case 9:return S=l.type,v=l.pendingProps.children,Zs(l,f),S=Si(S),v=v(S),l.flags|=1,qn(a,l,v,f),l.child;case 14:return v=l.type,S=Li(v,l.pendingProps),S=Li(v.type,S),vg(a,l,v,S,f);case 15:return _g(a,l,l.type,l.pendingProps,f);case 17:return v=l.type,S=l.pendingProps,S=l.elementType===v?S:Li(v,S),a!==null&&(a.alternate=null,l.alternate=null,l.flags|=2),l.tag=1,kt(v)?(a=!0,Ar(l)):a=!1,Zs(l,f),Nm(l,v,S),fd(l,v,S,f),Ld(null,l,v,!0,a,f);case 19:return Cg(a,l,f);case 22:return xg(a,l,f)}throw Error(o(156,l.tag))};function Qg(a,l){return id(a,l)}function NS(a,l,f,v){this.tag=a,this.key=f,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=v,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ai(a,l,f,v){return new NS(a,l,f,v)}function ef(a){return a=a.prototype,!(!a||!a.isReactComponent)}function OS(a){if(typeof a=="function")return ef(a)?1:0;if(a!=null){if(a=a.$$typeof,a===w)return 11;if(a===E)return 14}return 2}function Dr(a,l){var f=a.alternate;return f===null?(f=Ai(a.tag,l,a.key,a.mode),f.elementType=a.elementType,f.type=a.type,f.stateNode=a.stateNode,f.alternate=a,a.alternate=f):(f.pendingProps=l,f.type=a.type,f.flags=0,f.subtreeFlags=0,f.deletions=null),f.flags=a.flags&14680064,f.childLanes=a.childLanes,f.lanes=a.lanes,f.child=a.child,f.memoizedProps=a.memoizedProps,f.memoizedState=a.memoizedState,f.updateQueue=a.updateQueue,l=a.dependencies,f.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},f.sibling=a.sibling,f.index=a.index,f.ref=a.ref,f}function wc(a,l,f,v,S,b){var k=2;if(v=a,typeof a=="function")ef(a)&&(k=1);else if(typeof a=="string")k=5;else e:switch(a){case d:return hs(f.children,S,b,l);case p:k=8,S|=8;break;case m:return a=Ai(12,f,l,S|2),a.elementType=m,a.lanes=b,a;case y:return a=Ai(13,f,l,S),a.elementType=y,a.lanes=b,a;case _:return a=Ai(19,f,l,S),a.elementType=_,a.lanes=b,a;case T:return Ec(f,S,b,l);default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case g:k=10;break e;case x:k=9;break e;case w:k=11;break e;case E:k=14;break e;case M:k=16,v=null;break e}throw Error(o(130,a==null?a:typeof a,""))}return l=Ai(k,f,l,S),l.elementType=a,l.type=v,l.lanes=b,l}function hs(a,l,f,v){return a=Ai(7,a,v,l),a.lanes=f,a}function Ec(a,l,f,v){return a=Ai(22,a,v,l),a.elementType=T,a.lanes=f,a.stateNode={},a}function tf(a,l,f){return a=Ai(6,a,null,l),a.lanes=f,a}function nf(a,l,f){return l=Ai(4,a.children!==null?a.children:[],a.key,l),l.lanes=f,l.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},l}function FS(a,l,f,v,S){this.tag=l,this.containerInfo=a,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=Te,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=td(0),this.expirationTimes=td(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=td(0),this.identifierPrefix=v,this.onRecoverableError=S,F&&(this.mutableSourceEagerHydrationData=null)}function $g(a,l,f,v,S,b,k,j,ce){return a=new FS(a,l,f,j,ce),l===1?(l=1,b===!0&&(l|=8)):l=0,b=Ai(3,null,null,l),a.current=b,b.stateNode=a,b.memoizedState={element:v,isDehydrated:f,cache:null,transitions:null},hd(b),a}function ev(a){if(!a)return je;a=a._reactInternals;e:{if(G(a)!==a||a.tag!==1)throw Error(o(170));var l=a;do{switch(l.tag){case 3:l=l.stateNode.context;break e;case 1:if(kt(l.type)){l=l.stateNode.__reactInternalMemoizedMergedChildContext;break e}}l=l.return}while(l!==null);throw Error(o(171))}if(a.tag===1){var f=a.type;if(kt(f))return Ii(a,f,l)}return l}function tv(a){var l=a._reactInternals;if(l===void 0)throw typeof a.render=="function"?Error(o(188)):(a=Object.keys(a).join(","),Error(o(268,a)));return a=X(l),a===null?null:a.stateNode}function nv(a,l){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var f=a.retryLane;a.retryLane=f!==0&&f<l?f:l}}function rf(a,l){nv(a,l),(a=a.alternate)&&nv(a,l)}function BS(a){return a=X(a),a===null?null:a.stateNode}function zS(){return null}return t.attemptContinuousHydration=function(a){if(a.tag===13){var l=Yn();bi(a,134217728,l),rf(a,134217728)}},t.attemptHydrationAtCurrentPriority=function(a){if(a.tag===13){var l=Yn(),f=Lr(a);bi(a,f,l),rf(a,f)}},t.attemptSynchronousHydration=function(a){switch(a.tag){case 3:var l=a.stateNode;if(l.current.memoizedState.isDehydrated){var f=Ko(l.pendingLanes);f!==0&&(nd(l,f|1),ei(l,_n()),!(yt&6)&&(so(),qi()))}break;case 13:var v=Yn();Wg(function(){return bi(a,1,v)}),rf(a,1)}},t.batchedUpdates=function(a,l){var f=yt;yt|=1;try{return a(l)}finally{yt=f,yt===0&&(so(),Fl&&qi())}},t.createComponentSelector=function(a){return{$$typeof:cc,value:a}},t.createContainer=function(a,l,f,v,S,b,k){return $g(a,l,!1,null,f,v,S,b,k)},t.createHasPseudoClassSelector=function(a){return{$$typeof:uc,value:a}},t.createHydrationContainer=function(a,l,f,v,S,b,k,j,ce){return a=$g(f,v,!0,a,S,b,k,j,ce),a.context=ev(null),f=a.current,v=Yn(),S=Lr(f),b=cr(v,S),b.callback=l??null,Rr(f,b),a.current.lanes=S,Jo(a,S,v),ei(a,v),a},t.createPortal=function(a,l,f){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:v==null?null:""+v,children:a,containerInfo:l,implementation:f}},t.createRoleSelector=function(a){return{$$typeof:hc,value:a}},t.createTestNameSelector=function(a){return{$$typeof:dc,value:a}},t.createTextSelector=function(a){return{$$typeof:fc,value:a}},t.deferredUpdates=function(a){var l=Lt,f=on.transition;try{return on.transition=null,Lt=16,a()}finally{Lt=l,on.transition=f}},t.discreteUpdates=function(a,l,f,v,S){var b=Lt,k=on.transition;try{return on.transition=null,Lt=1,a(l,f,v,S)}finally{Lt=b,on.transition=k,yt===0&&so()}},t.findAllNodes=Gd,t.findBoundingRects=function(a,l){if(!B)throw Error(o(363));l=Gd(a,l),a=[];for(var f=0;f<l.length;f++)a.push(ne(l[f]));for(l=a.length-1;0<l;l--){f=a[l];for(var v=f.x,S=v+f.width,b=f.y,k=b+f.height,j=l-1;0<=j;j--)if(l!==j){var ce=a[j],Ee=ce.x,Xe=Ee+ce.width,ht=ce.y,it=ht+ce.height;if(v>=Ee&&b>=ht&&S<=Xe&&k<=it){a.splice(l,1);break}else if(v!==Ee||f.width!==ce.width||it<b||ht>k){if(!(b!==ht||f.height!==ce.height||Xe<v||Ee>S)){Ee>v&&(ce.width+=Ee-v,ce.x=v),Xe<S&&(ce.width=S-Ee),a.splice(l,1);break}}else{ht>b&&(ce.height+=ht-b,ce.y=b),it<k&&(ce.height=k-ht),a.splice(l,1);break}}}return a},t.findHostInstance=tv,t.findHostInstanceWithNoPortals=function(a){return a=C(a),a=a!==null?ee(a):null,a===null?null:a.stateNode},t.findHostInstanceWithWarning=function(a){return tv(a)},t.flushControlled=function(a){var l=yt;yt|=1;var f=on.transition,v=Lt;try{on.transition=null,Lt=1,a()}finally{Lt=v,on.transition=f,yt=l,yt===0&&(so(),qi())}},t.flushPassiveEffects=us,t.flushSync=Wg,t.focusWithin=function(a,l){if(!B)throw Error(o(363));for(a=kd(a),l=Hg(a,l),l=Array.from(l),a=0;a<l.length;){var f=l[a++];if(!ge(f)){if(f.tag===5&&Ye(f.stateNode))return!0;for(f=f.child;f!==null;)l.push(f),f=f.sibling}}return!1},t.getCurrentUpdatePriority=function(){return Lt},t.getFindAllNodesFailureDescription=function(a,l){if(!B)throw Error(o(363));var f=0,v=[];a=[kd(a),0];for(var S=0;S<a.length;){var b=a[S++],k=a[S++],j=l[k];if((b.tag!==5||!ge(b))&&(Hd(b,j)&&(v.push(Vd(j)),k++,k>f&&(f=k)),k<l.length))for(b=b.child;b!==null;)a.push(b,k),b=b.sibling}if(f<l.length){for(a=[];f<l.length;f++)a.push(Vd(l[f]));return`findAllNodes was able to match part of the selector:
  `+(v.join(" > ")+`

No matching component was found for:
  `)+a.join(" > ")}return null},t.getPublicRootInstance=function(a){if(a=a.current,!a.child)return null;switch(a.child.tag){case 5:return Q(a.child.stateNode);default:return a.child.stateNode}},t.injectIntoDevTools=function(a){if(a={bundleType:a.bundleType,version:a.version,rendererPackageName:a.rendererPackageName,rendererConfig:a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:c.ReactCurrentDispatcher,findHostInstanceByFiber:BS,findFiberByHostInstance:a.findFiberByHostInstance||zS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.0.0-fc46dba67-20220329"},typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")a=!1;else{var l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(l.isDisabled||!l.supportsFiber)a=!0;else{try{Ol=l.inject(a),Xi=l}catch{}a=!!l.checkDCE}}return a},t.isAlreadyRendering=function(){return!1},t.observeVisibleRects=function(a,l,f,v){if(!B)throw Error(o(363));a=Gd(a,l);var S=Le(a,f,v).disconnect;return{disconnect:function(){S()}}},t.registerMutableSourceForHydration=function(a,l){var f=l._getVersion;f=f(l._source),a.mutableSourceEagerHydrationData==null?a.mutableSourceEagerHydrationData=[l,f]:a.mutableSourceEagerHydrationData.push(l,f)},t.runWithPriority=function(a,l){var f=Lt;try{return Lt=a,l()}finally{Lt=f}},t.shouldError=function(){return null},t.shouldSuspend=function(){return!1},t.updateContainer=function(a,l,f,v){var S=l.current,b=Yn(),k=Lr(S);return f=ev(f),l.context===null?l.context=f:l.pendingContext=f,l=cr(b,k),l.payload={element:a},v=v===void 0?null:v,v!==null&&(l.callback=v),Rr(S,l),a=bi(S,k,b),a!==null&&Hl(a,S,k),k},t};_y.exports=d2;var f2=_y.exports;const p2=HS(f2);var xy={exports:{}},yy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(i){function e(U,V){var H=U.length;U.push(V);e:for(;0<H;){var te=H-1>>>1,ve=U[te];if(0<r(ve,V))U[te]=V,U[H]=ve,H=te;else break e}}function t(U){return U.length===0?null:U[0]}function n(U){if(U.length===0)return null;var V=U[0],H=U.pop();if(H!==V){U[0]=H;e:for(var te=0,ve=U.length,Se=ve>>>1;te<Se;){var $=2*(te+1)-1,oe=U[$],_e=$+1,ye=U[_e];if(0>r(oe,H))_e<ve&&0>r(ye,oe)?(U[te]=ye,U[_e]=H,te=_e):(U[te]=oe,U[$]=H,te=$);else if(_e<ve&&0>r(ye,H))U[te]=ye,U[_e]=H,te=_e;else break e}}return V}function r(U,V){var H=U.sortIndex-V.sortIndex;return H!==0?H:U.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;i.unstable_now=function(){return s.now()}}else{var o=Date,c=o.now();i.unstable_now=function(){return o.now()-c}}var u=[],h=[],d=1,p=null,m=3,g=!1,x=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(U){for(var V=t(h);V!==null;){if(V.callback===null)n(h);else if(V.startTime<=U)n(h),V.sortIndex=V.expirationTime,e(u,V);else break;V=t(h)}}function T(U){if(w=!1,M(U),!x)if(t(u)!==null)x=!0,Q(N);else{var V=t(h);V!==null&&pe(T,V.startTime-U)}}function N(U,V){x=!1,w&&(w=!1,_(O),O=-1),g=!0;var H=m;try{for(M(V),p=t(u);p!==null&&(!(p.expirationTime>V)||U&&!C());){var te=p.callback;if(typeof te=="function"){p.callback=null,m=p.priorityLevel;var ve=te(p.expirationTime<=V);V=i.unstable_now(),typeof ve=="function"?p.callback=ve:p===t(u)&&n(u),M(V)}else n(u);p=t(u)}if(p!==null)var Se=!0;else{var $=t(h);$!==null&&pe(T,$.startTime-V),Se=!1}return Se}finally{p=null,m=H,g=!1}}var P=!1,I=null,O=-1,G=5,A=-1;function C(){return!(i.unstable_now()-A<G)}function X(){if(I!==null){var U=i.unstable_now();A=U;var V=!0;try{V=I(!0,U)}finally{V?q():(P=!1,I=null)}}else P=!1}var q;if(typeof E=="function")q=function(){E(X)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,ue=ee.port2;ee.port1.onmessage=X,q=function(){ue.postMessage(null)}}else q=function(){y(X,0)};function Q(U){I=U,P||(P=!0,q())}function pe(U,V){O=y(function(){U(i.unstable_now())},V)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_continueExecution=function(){x||g||(x=!0,Q(N))},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return m},i.unstable_getFirstCallbackNode=function(){return t(u)},i.unstable_next=function(U){switch(m){case 1:case 2:case 3:var V=3;break;default:V=m}var H=m;m=V;try{return U()}finally{m=H}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(U,V){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var H=m;m=U;try{return V()}finally{m=H}},i.unstable_scheduleCallback=function(U,V,H){var te=i.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?te+H:te):H=te,U){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=H+ve,U={id:d++,callback:V,priorityLevel:U,startTime:H,expirationTime:ve,sortIndex:-1},H>te?(U.sortIndex=H,e(h,U),t(u)===null&&U===t(h)&&(w?(_(O),O=-1):w=!0,pe(T,H-te))):(U.sortIndex=ve,e(u,U),x||g||(x=!0,Q(N))),U},i.unstable_shouldYield=C,i.unstable_wrapCallback=function(U){var V=m;return function(){var H=m;m=V;try{return U.apply(this,arguments)}finally{m=H}}}})(yy);xy.exports=yy;var k0=xy.exports;const xm={},ym=i=>void Object.assign(xm,i);function m2(i,e){function t(d,{args:p=[],attach:m,...g},x){let w=`${d[0].toUpperCase()}${d.slice(1)}`,y;if(d==="primitive"){if(g.object===void 0)throw new Error("R3F: Primitives without 'object' are invalid!");const _=g.object;y=Ao(_,{type:d,root:x,attach:m,primitive:!0})}else{const _=xm[w];if(!_)throw new Error(`R3F: ${w} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(!Array.isArray(p))throw new Error("R3F: The args prop must be an array!");y=Ao(new _(...p),{type:d,root:x,attach:m,memoizedProps:{args:p}})}return y.__r3f.attach===void 0&&(y.isBufferGeometry?y.__r3f.attach="geometry":y.isMaterial&&(y.__r3f.attach="material")),w!=="inject"&&Qf(y,g),y}function n(d,p){let m=!1;if(p){var g,x;(g=p.__r3f)!=null&&g.attach?Jf(d,p,p.__r3f.attach):p.isObject3D&&d.isObject3D&&(d.add(p),m=!0),m||(x=d.__r3f)==null||x.objects.push(p),p.__r3f||Ao(p,{}),p.__r3f.parent=d,Ap(p),Co(p)}}function r(d,p,m){let g=!1;if(p){var x,w;if((x=p.__r3f)!=null&&x.attach)Jf(d,p,p.__r3f.attach);else if(p.isObject3D&&d.isObject3D){p.parent=d,p.dispatchEvent({type:"added"}),d.dispatchEvent({type:"childadded",child:p});const y=d.children.filter(E=>E!==p),_=y.indexOf(m);d.children=[...y.slice(0,_),p,...y.slice(_)],g=!0}g||(w=d.__r3f)==null||w.objects.push(p),p.__r3f||Ao(p,{}),p.__r3f.parent=d,Ap(p),Co(p)}}function s(d,p,m=!1){d&&[...d].forEach(g=>o(p,g,m))}function o(d,p,m){if(p){var g,x,w;if(p.__r3f&&(p.__r3f.parent=null),(g=d.__r3f)!=null&&g.objects&&(d.__r3f.objects=d.__r3f.objects.filter(T=>T!==p)),(x=p.__r3f)!=null&&x.attach)X0(d,p,p.__r3f.attach);else if(p.isObject3D&&d.isObject3D){var y;d.remove(p),(y=p.__r3f)!=null&&y.root&&w2(Au(p),p)}const E=(w=p.__r3f)==null?void 0:w.primitive,M=!E&&(m===void 0?p.dispose!==null:m);if(!E){var _;s((_=p.__r3f)==null?void 0:_.objects,p,M),s(p.children,p,M)}if(delete p.__r3f,M&&p.dispose&&p.type!=="Scene"){const T=()=>{try{p.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT>"u"?k0.unstable_scheduleCallback(k0.unstable_IdlePriority,T):T()}Co(d)}}function c(d,p,m,g){var x;const w=(x=d.__r3f)==null?void 0:x.parent;if(!w)return;const y=t(p,m,d.__r3f.root);if(d.children){for(const _ of d.children)_.__r3f&&n(y,_);d.children=d.children.filter(_=>!_.__r3f)}d.__r3f.objects.forEach(_=>n(y,_)),d.__r3f.objects=[],d.__r3f.autoRemovedBeforeAppend||o(w,d),y.parent&&(y.__r3f.autoRemovedBeforeAppend=!0),n(w,y),y.raycast&&y.__r3f.eventCount&&Au(y).getState().internal.interaction.push(y),[g,g.alternate].forEach(_=>{_!==null&&(_.stateNode=y,_.ref&&(typeof _.ref=="function"?_.ref(y):_.ref.current=y))})}const u=()=>{};return{reconciler:p2({createInstance:t,removeChild:o,appendChild:n,appendInitialChild:n,insertBefore:r,supportsMutation:!0,isPrimaryRenderer:!1,supportsPersistence:!1,supportsHydration:!1,noTimeout:-1,appendChildToContainer:(d,p)=>{if(!p)return;const m=d.getState().scene;m.__r3f&&(m.__r3f.root=d,n(m,p))},removeChildFromContainer:(d,p)=>{p&&o(d.getState().scene,p)},insertInContainerBefore:(d,p,m)=>{if(!p||!m)return;const g=d.getState().scene;g.__r3f&&r(g,p,m)},getRootHostContext:()=>null,getChildHostContext:d=>d,finalizeInitialChildren(d){var p;return!!((p=d==null?void 0:d.__r3f)!=null?p:{}).handlers},prepareUpdate(d,p,m,g){var x;if(((x=d==null?void 0:d.__r3f)!=null?x:{}).primitive&&g.object&&g.object!==d)return[!0];{const{args:y=[],children:_,...E}=g,{args:M=[],children:T,...N}=m;if(!Array.isArray(y))throw new Error("R3F: the args prop must be an array!");if(y.some((I,O)=>I!==M[O]))return[!0];const P=Ay(d,E,N,!0);return P.changes.length?[!1,P]:null}},commitUpdate(d,[p,m],g,x,w,y){p?c(d,g,w,y):Qf(d,m)},commitMount(d,p,m,g){var x;const w=(x=d.__r3f)!=null?x:{};d.raycast&&w.handlers&&w.eventCount&&Au(d).getState().internal.interaction.push(d)},getPublicInstance:d=>d,prepareForCommit:()=>null,preparePortalMount:d=>Ao(d.getState().scene),resetAfterCommit:()=>{},shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance(d){var p;const{attach:m,parent:g}=(p=d.__r3f)!=null?p:{};m&&g&&X0(g,d,m),d.isObject3D&&(d.visible=!1),Co(d)},unhideInstance(d,p){var m;const{attach:g,parent:x}=(m=d.__r3f)!=null?m:{};g&&x&&Jf(x,d,g),(d.isObject3D&&p.visible==null||p.visible)&&(d.visible=!0),Co(d)},createTextInstance:u,hideTextInstance:u,unhideTextInstance:u,getCurrentEventPriority:()=>e?e():Do.DefaultEventPriority,beforeActiveInstanceBlur:()=>{},afterActiveInstanceBlur:()=>{},detachDeletedInstance:()=>{},now:typeof performance<"u"&&Wt.fun(performance.now)?performance.now:Wt.fun(Date.now)?Date.now:()=>0,scheduleTimeout:Wt.fun(setTimeout)?setTimeout:void 0,cancelTimeout:Wt.fun(clearTimeout)?clearTimeout:void 0}),applyProps:Qf}}var H0,V0;const Kf=i=>"colorSpace"in i||"outputColorSpace"in i,Sy=()=>{var i;return(i=xm.ColorManagement)!=null?i:null},My=i=>i&&i.isOrthographicCamera,g2=i=>i&&i.hasOwnProperty("current"),Tl=typeof window<"u"&&((H0=window.document)!=null&&H0.createElement||((V0=window.navigator)==null?void 0:V0.product)==="ReactNative")?W.useLayoutEffect:W.useEffect;function wy(i){const e=W.useRef(i);return Tl(()=>void(e.current=i),[i]),e}function v2({set:i}){return Tl(()=>(i(new Promise(()=>null)),()=>i(!1)),[i]),null}class Ey extends W.Component{constructor(...e){super(...e),this.state={error:!1}}componentDidCatch(e){this.props.set(e)}render(){return this.state.error?null:this.props.children}}Ey.getDerivedStateFromError=()=>({error:!0});const Ty="__default",G0=new Map,_2=i=>i&&!!i.memoized&&!!i.changes;function by(i){var e;const t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(i)?Math.min(Math.max(i[0],t),i[1]):i}const Ca=i=>{var e;return(e=i.__r3f)==null?void 0:e.root.getState()};function Au(i){let e=i.__r3f.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const Wt={obj:i=>i===Object(i)&&!Wt.arr(i)&&typeof i!="function",fun:i=>typeof i=="function",str:i=>typeof i=="string",num:i=>typeof i=="number",boo:i=>typeof i=="boolean",und:i=>i===void 0,arr:i=>Array.isArray(i),equ(i,e,{arrays:t="shallow",objects:n="reference",strict:r=!0}={}){if(typeof i!=typeof e||!!i!=!!e)return!1;if(Wt.str(i)||Wt.num(i)||Wt.boo(i))return i===e;const s=Wt.obj(i);if(s&&n==="reference")return i===e;const o=Wt.arr(i);if(o&&t==="reference")return i===e;if((o||s)&&i===e)return!0;let c;for(c in i)if(!(c in e))return!1;if(s&&t==="shallow"&&n==="shallow"){for(c in r?e:i)if(!Wt.equ(i[c],e[c],{strict:r,objects:"reference"}))return!1}else for(c in r?e:i)if(i[c]!==e[c])return!1;if(Wt.und(c)){if(o&&i.length===0&&e.length===0||s&&Object.keys(i).length===0&&Object.keys(e).length===0)return!0;if(i!==e)return!1}return!0}};function x2(i){i.dispose&&i.type!=="Scene"&&i.dispose();for(const e in i)e.dispose==null||e.dispose(),delete i[e]}function Ao(i,e){const t=i;return t.__r3f={type:"",root:null,previousAttach:null,memoizedProps:{},eventCount:0,handlers:{},objects:[],parent:null,...e},i}function bp(i,e){let t=i;if(e.includes("-")){const n=e.split("-"),r=n.pop();return t=n.reduce((s,o)=>s[o],i),{target:t,key:r}}else return{target:t,key:e}}const W0=/-\d+$/;function Jf(i,e,t){if(Wt.str(t)){if(W0.test(t)){const s=t.replace(W0,""),{target:o,key:c}=bp(i,s);Array.isArray(o[c])||(o[c]=[])}const{target:n,key:r}=bp(i,t);e.__r3f.previousAttach=n[r],n[r]=e}else e.__r3f.previousAttach=t(i,e)}function X0(i,e,t){var n,r;if(Wt.str(t)){const{target:s,key:o}=bp(i,t),c=e.__r3f.previousAttach;c===void 0?delete s[o]:s[o]=c}else(n=e.__r3f)==null||n.previousAttach==null||n.previousAttach(i,e);(r=e.__r3f)==null||delete r.previousAttach}function Ay(i,{children:e,key:t,ref:n,...r},{children:s,key:o,ref:c,...u}={},h=!1){const d=i.__r3f,p=Object.entries(r),m=[];if(h){const x=Object.keys(u);for(let w=0;w<x.length;w++)r.hasOwnProperty(x[w])||p.unshift([x[w],Ty+"remove"])}p.forEach(([x,w])=>{var y;if((y=i.__r3f)!=null&&y.primitive&&x==="object"||Wt.equ(w,u[x]))return;if(/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/.test(x))return m.push([x,w,!0,[]]);let _=[];x.includes("-")&&(_=x.split("-")),m.push([x,w,!1,_]);for(const E in r){const M=r[E];E.startsWith(`${x}-`)&&m.push([E,M,!1,E.split("-")])}});const g={...r};return d!=null&&d.memoizedProps&&d!=null&&d.memoizedProps.args&&(g.args=d.memoizedProps.args),d!=null&&d.memoizedProps&&d!=null&&d.memoizedProps.attach&&(g.attach=d.memoizedProps.attach),{memoized:g,changes:m}}const y2=typeof process<"u"&&!1;function Qf(i,e){var t;const n=i.__r3f,r=n==null?void 0:n.root,s=r==null||r.getState==null?void 0:r.getState(),{memoized:o,changes:c}=_2(e)?e:Ay(i,e),u=n==null?void 0:n.eventCount;i.__r3f&&(i.__r3f.memoizedProps=o);for(let m=0;m<c.length;m++){let[g,x,w,y]=c[m];if(Kf(i)){const T="srgb",N="srgb-linear";g==="encoding"?(g="colorSpace",x=x===3001?T:N):g==="outputEncoding"&&(g="outputColorSpace",x=x===3001?T:N)}let _=i,E=_[g];if(y.length&&(E=y.reduce((M,T)=>M[T],i),!(E&&E.set))){const[M,...T]=y.reverse();_=T.reverse().reduce((N,P)=>N[P],i),g=M}if(x===Ty+"remove")if(_.constructor){let M=G0.get(_.constructor);M||(M=new _.constructor,G0.set(_.constructor,M)),x=M[g]}else x=0;if(w&&n)x?n.handlers[g]=x:delete n.handlers[g],n.eventCount=Object.keys(n.handlers).length;else if(E&&E.set&&(E.copy||E instanceof Ds)){if(Array.isArray(x))E.fromArray?E.fromArray(x):E.set(...x);else if(E.copy&&x&&x.constructor&&(y2?E.constructor.name===x.constructor.name:E.constructor===x.constructor))E.copy(x);else if(x!==void 0){var h;const M=(h=E)==null?void 0:h.isColor;!M&&E.setScalar?E.setScalar(x):E instanceof Ds&&x instanceof Ds?E.mask=x.mask:E.set(x),!Sy()&&s&&!s.linear&&M&&E.convertSRGBToLinear()}}else{var d;if(_[g]=x,(d=_[g])!=null&&d.isTexture&&_[g].format===Hn&&_[g].type===mn&&s){const M=_[g];Kf(M)&&Kf(s.gl)?M.colorSpace=s.gl.outputColorSpace:M.encoding=s.gl.outputEncoding}}Co(i)}if(n&&n.parent&&i.raycast&&u!==n.eventCount){const m=Au(i).getState().internal,g=m.interaction.indexOf(i);g>-1&&m.interaction.splice(g,1),n.eventCount&&m.interaction.push(i)}return!(c.length===1&&c[0][0]==="onUpdate")&&c.length&&(t=i.__r3f)!=null&&t.parent&&Ap(i),i}function Co(i){var e,t;const n=(e=i.__r3f)==null||(t=e.root)==null||t.getState==null?void 0:t.getState();n&&n.internal.frames===0&&n.invalidate()}function Ap(i){i.onUpdate==null||i.onUpdate(i)}function S2(i,e){i.manual||(My(i)?(i.left=e.width/-2,i.right=e.width/2,i.top=e.height/2,i.bottom=e.height/-2):i.aspect=e.width/e.height,i.updateProjectionMatrix(),i.updateMatrixWorld())}function gu(i){return(i.eventObject||i.object).uuid+"/"+i.index+i.instanceId}function M2(){var i;const e=typeof self<"u"&&self||typeof window<"u"&&window;if(!e)return Do.DefaultEventPriority;switch((i=e.event)==null?void 0:i.type){case"click":case"contextmenu":case"dblclick":case"pointercancel":case"pointerdown":case"pointerup":return Do.DiscreteEventPriority;case"pointermove":case"pointerout":case"pointerover":case"pointerenter":case"pointerleave":case"wheel":return Do.ContinuousEventPriority;default:return Do.DefaultEventPriority}}function Cy(i,e,t,n){const r=t.get(e);r&&(t.delete(e),t.size===0&&(i.delete(n),r.target.releasePointerCapture(n)))}function w2(i,e){const{internal:t}=i.getState();t.interaction=t.interaction.filter(n=>n!==e),t.initialHits=t.initialHits.filter(n=>n!==e),t.hovered.forEach((n,r)=>{(n.eventObject===e||n.object===e)&&t.hovered.delete(r)}),t.capturedMap.forEach((n,r)=>{Cy(t.capturedMap,e,n,r)})}function E2(i){function e(u){const{internal:h}=i.getState(),d=u.offsetX-h.initialClick[0],p=u.offsetY-h.initialClick[1];return Math.round(Math.sqrt(d*d+p*p))}function t(u){return u.filter(h=>["Move","Over","Enter","Out","Leave"].some(d=>{var p;return(p=h.__r3f)==null?void 0:p.handlers["onPointer"+d]}))}function n(u,h){const d=i.getState(),p=new Set,m=[],g=h?h(d.internal.interaction):d.internal.interaction;for(let _=0;_<g.length;_++){const E=Ca(g[_]);E&&(E.raycaster.camera=void 0)}d.previousRoot||d.events.compute==null||d.events.compute(u,d);function x(_){const E=Ca(_);if(!E||!E.events.enabled||E.raycaster.camera===null)return[];if(E.raycaster.camera===void 0){var M;E.events.compute==null||E.events.compute(u,E,(M=E.previousRoot)==null?void 0:M.getState()),E.raycaster.camera===void 0&&(E.raycaster.camera=null)}return E.raycaster.camera?E.raycaster.intersectObject(_,!0):[]}let w=g.flatMap(x).sort((_,E)=>{const M=Ca(_.object),T=Ca(E.object);return!M||!T?_.distance-E.distance:T.events.priority-M.events.priority||_.distance-E.distance}).filter(_=>{const E=gu(_);return p.has(E)?!1:(p.add(E),!0)});d.events.filter&&(w=d.events.filter(w,d));for(const _ of w){let E=_.object;for(;E;){var y;(y=E.__r3f)!=null&&y.eventCount&&m.push({..._,eventObject:E}),E=E.parent}}if("pointerId"in u&&d.internal.capturedMap.has(u.pointerId))for(let _ of d.internal.capturedMap.get(u.pointerId).values())p.has(gu(_.intersection))||m.push(_.intersection);return m}function r(u,h,d,p){const m=i.getState();if(u.length){const g={stopped:!1};for(const x of u){const w=Ca(x.object)||m,{raycaster:y,pointer:_,camera:E,internal:M}=w,T=new D(_.x,_.y,0).unproject(E),N=A=>{var C,X;return(C=(X=M.capturedMap.get(A))==null?void 0:X.has(x.eventObject))!=null?C:!1},P=A=>{const C={intersection:x,target:h.target};M.capturedMap.has(A)?M.capturedMap.get(A).set(x.eventObject,C):M.capturedMap.set(A,new Map([[x.eventObject,C]])),h.target.setPointerCapture(A)},I=A=>{const C=M.capturedMap.get(A);C&&Cy(M.capturedMap,x.eventObject,C,A)};let O={};for(let A in h){let C=h[A];typeof C!="function"&&(O[A]=C)}let G={...x,...O,pointer:_,intersections:u,stopped:g.stopped,delta:d,unprojectedPoint:T,ray:y.ray,camera:E,stopPropagation(){const A="pointerId"in h&&M.capturedMap.get(h.pointerId);if((!A||A.has(x.eventObject))&&(G.stopped=g.stopped=!0,M.hovered.size&&Array.from(M.hovered.values()).find(C=>C.eventObject===x.eventObject))){const C=u.slice(0,u.indexOf(x));s([...C,x])}},target:{hasPointerCapture:N,setPointerCapture:P,releasePointerCapture:I},currentTarget:{hasPointerCapture:N,setPointerCapture:P,releasePointerCapture:I},nativeEvent:h};if(p(G),g.stopped===!0)break}}return u}function s(u){const{internal:h}=i.getState();for(const d of h.hovered.values())if(!u.length||!u.find(p=>p.object===d.object&&p.index===d.index&&p.instanceId===d.instanceId)){const m=d.eventObject.__r3f,g=m==null?void 0:m.handlers;if(h.hovered.delete(gu(d)),m!=null&&m.eventCount){const x={...d,intersections:u};g.onPointerOut==null||g.onPointerOut(x),g.onPointerLeave==null||g.onPointerLeave(x)}}}function o(u,h){for(let d=0;d<h.length;d++){const p=h[d].__r3f;p==null||p.handlers.onPointerMissed==null||p.handlers.onPointerMissed(u)}}function c(u){switch(u){case"onPointerLeave":case"onPointerCancel":return()=>s([]);case"onLostPointerCapture":return h=>{const{internal:d}=i.getState();"pointerId"in h&&d.capturedMap.has(h.pointerId)&&requestAnimationFrame(()=>{d.capturedMap.has(h.pointerId)&&(d.capturedMap.delete(h.pointerId),s([]))})}}return function(d){const{onPointerMissed:p,internal:m}=i.getState();m.lastEvent.current=d;const g=u==="onPointerMove",x=u==="onClick"||u==="onContextMenu"||u==="onDoubleClick",y=n(d,g?t:void 0),_=x?e(d):0;u==="onPointerDown"&&(m.initialClick=[d.offsetX,d.offsetY],m.initialHits=y.map(M=>M.eventObject)),x&&!y.length&&_<=2&&(o(d,m.interaction),p&&p(d)),g&&s(y);function E(M){const T=M.eventObject,N=T.__r3f,P=N==null?void 0:N.handlers;if(N!=null&&N.eventCount)if(g){if(P.onPointerOver||P.onPointerEnter||P.onPointerOut||P.onPointerLeave){const I=gu(M),O=m.hovered.get(I);O?O.stopped&&M.stopPropagation():(m.hovered.set(I,M),P.onPointerOver==null||P.onPointerOver(M),P.onPointerEnter==null||P.onPointerEnter(M))}P.onPointerMove==null||P.onPointerMove(M)}else{const I=P[u];I?(!x||m.initialHits.includes(T))&&(o(d,m.interaction.filter(O=>!m.initialHits.includes(O))),I(M)):x&&m.initialHits.includes(T)&&o(d,m.interaction.filter(O=>!m.initialHits.includes(O)))}}r(y,d,_,E)}}return{handlePointer:c}}const Ry=i=>!!(i!=null&&i.render),Py=W.createContext(null),T2=(i,e)=>{const t=c2((c,u)=>{const h=new D,d=new D,p=new D;function m(_=u().camera,E=d,M=u().size){const{width:T,height:N,top:P,left:I}=M,O=T/N;E.isVector3?p.copy(E):p.set(...E);const G=_.getWorldPosition(h).distanceTo(p);if(My(_))return{width:T/_.zoom,height:N/_.zoom,top:P,left:I,factor:1,distance:G,aspect:O};{const A=_.fov*Math.PI/180,C=2*Math.tan(A/2)*G,X=C*(T/N);return{width:X,height:C,top:P,left:I,factor:T/X,distance:G,aspect:O}}}let g;const x=_=>c(E=>({performance:{...E.performance,current:_}})),w=new he;return{set:c,get:u,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},xr:null,scene:null,invalidate:(_=1)=>i(u(),_),advance:(_,E)=>e(_,E,u()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new pm,pointer:w,mouse:w,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const _=u();g&&clearTimeout(g),_.performance.current!==_.performance.min&&x(_.performance.min),g=setTimeout(()=>x(u().performance.max),_.performance.debounce)}},size:{width:0,height:0,top:0,left:0,updateStyle:!1},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:m},setEvents:_=>c(E=>({...E,events:{...E.events,..._}})),setSize:(_,E,M,T,N)=>{const P=u().camera,I={width:_,height:E,top:T||0,left:N||0,updateStyle:M};c(O=>({size:I,viewport:{...O.viewport,...m(P,d,I)}}))},setDpr:_=>c(E=>{const M=by(_);return{viewport:{...E.viewport,dpr:M,initialDpr:E.viewport.initialDpr||M}}}),setFrameloop:(_="always")=>{const E=u().clock;E.stop(),E.elapsedTime=0,_!=="never"&&(E.start(),E.elapsedTime=0),c(()=>({frameloop:_}))},previousRoot:void 0,internal:{active:!1,priority:0,frames:0,lastEvent:W.createRef(),interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,subscribe:(_,E,M)=>{const T=u().internal;return T.priority=T.priority+(E>0?1:0),T.subscribers.push({ref:_,priority:E,store:M}),T.subscribers=T.subscribers.sort((N,P)=>N.priority-P.priority),()=>{const N=u().internal;N!=null&&N.subscribers&&(N.priority=N.priority-(E>0?1:0),N.subscribers=N.subscribers.filter(P=>P.ref!==_))}}}}}),n=t.getState();let r=n.size,s=n.viewport.dpr,o=n.camera;return t.subscribe(()=>{const{camera:c,size:u,viewport:h,gl:d,set:p}=t.getState();if(u.width!==r.width||u.height!==r.height||h.dpr!==s){var m;r=u,s=h.dpr,S2(c,u),d.setPixelRatio(h.dpr);const g=(m=u.updateStyle)!=null?m:typeof HTMLCanvasElement<"u"&&d.domElement instanceof HTMLCanvasElement;d.setSize(u.width,u.height,g)}c!==o&&(o=c,p(g=>({viewport:{...g.viewport,...g.viewport.getCurrentViewport(c)}})))}),t.subscribe(c=>i(c)),t};let vu,b2=new Set,A2=new Set,C2=new Set;function $f(i,e){if(i.size)for(const{callback:t}of i.values())t(e)}function Ra(i,e){switch(i){case"before":return $f(b2,e);case"after":return $f(A2,e);case"tail":return $f(C2,e)}}let ep,tp;function np(i,e,t){let n=e.clock.getDelta();for(e.frameloop==="never"&&typeof i=="number"&&(n=i-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=i),ep=e.internal.subscribers,vu=0;vu<ep.length;vu++)tp=ep[vu],tp.ref.current(tp.store.getState(),n,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}function R2(i){let e=!1,t=!1,n,r,s;function o(h){r=requestAnimationFrame(o),e=!0,n=0,Ra("before",h),t=!0;for(const p of i.values()){var d;s=p.store.getState(),s.internal.active&&(s.frameloop==="always"||s.internal.frames>0)&&!((d=s.gl.xr)!=null&&d.isPresenting)&&(n+=np(h,s))}if(t=!1,Ra("after",h),n===0)return Ra("tail",h),e=!1,cancelAnimationFrame(r)}function c(h,d=1){var p;if(!h)return i.forEach(m=>c(m.store.getState(),d));(p=h.gl.xr)!=null&&p.isPresenting||!h.internal.active||h.frameloop==="never"||(d>1?h.internal.frames=Math.min(60,h.internal.frames+d):t?h.internal.frames=2:h.internal.frames=1,e||(e=!0,requestAnimationFrame(o)))}function u(h,d=!0,p,m){if(d&&Ra("before",h),p)np(h,p,m);else for(const g of i.values())np(h,g.store.getState());d&&Ra("after",h)}return{loop:o,invalidate:c,advance:u}}function Iy(){const i=W.useContext(Py);if(!i)throw new Error("R3F: Hooks can only be used within the Canvas component!");return i}function Os(i=t=>t,e){return Iy()(i,e)}function xi(i,e=0){const t=Iy(),n=t.getState().internal.subscribe,r=wy(i);return Tl(()=>n(r,e,t),[e,n,t]),null}const Ho=new Map,{invalidate:j0,advance:q0}=R2(Ho),{reconciler:mh,applyProps:To}=m2(Ho,M2),bo={objects:"shallow",strict:!1},P2=(i,e)=>{const t=typeof i=="function"?i(e):i;return Ry(t)?t:new Ex({powerPreference:"high-performance",canvas:e,antialias:!0,alpha:!0,...i})};function I2(i,e){const t=typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement;if(e){const{width:n,height:r,top:s,left:o,updateStyle:c=t}=e;return{width:n,height:r,top:s,left:o,updateStyle:c}}else if(typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement&&i.parentElement){const{width:n,height:r,top:s,left:o}=i.parentElement.getBoundingClientRect();return{width:n,height:r,top:s,left:o,updateStyle:t}}else if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas)return{width:i.width,height:i.height,top:0,left:0,updateStyle:t};return{width:0,height:0,top:0,left:0}}function L2(i){const e=Ho.get(i),t=e==null?void 0:e.fiber,n=e==null?void 0:e.store;e&&console.warn("R3F.createRoot should only be called once!");const r=typeof reportError=="function"?reportError:console.error,s=n||T2(j0,q0),o=t||mh.createContainer(s,Do.ConcurrentRoot,null,!1,null,"",r,null);e||Ho.set(i,{fiber:o,store:s});let c,u=!1,h;return{configure(d={}){let{gl:p,size:m,scene:g,events:x,onCreated:w,shadows:y=!1,linear:_=!1,flat:E=!1,legacy:M=!1,orthographic:T=!1,frameloop:N="always",dpr:P=[1,2],performance:I,raycaster:O,camera:G,onPointerMissed:A}=d,C=s.getState(),X=C.gl;C.gl||C.set({gl:X=P2(p,i)});let q=C.raycaster;q||C.set({raycaster:q=new py});const{params:ee,...ue}=O||{};if(Wt.equ(ue,q,bo)||To(q,{...ue}),Wt.equ(ee,q.params,bo)||To(q,{params:{...q.params,...ee}}),!C.camera||C.camera===h&&!Wt.equ(h,G,bo)){h=G;const H=G instanceof vl,te=H?G:T?new jo(0,0,0,0,.1,1e3):new pn(75,0,.1,1e3);H||(te.position.z=5,G&&(To(te,G),("aspect"in G||"left"in G||"right"in G||"bottom"in G||"top"in G)&&(te.manual=!0,te.updateProjectionMatrix())),!C.camera&&!(G!=null&&G.rotation)&&te.lookAt(0,0,0)),C.set({camera:te}),q.camera=te}if(!C.scene){let H;g!=null&&g.isScene?H=g:(H=new sl,g&&To(H,g)),C.set({scene:Ao(H)})}if(!C.xr){var Q;const H=(Se,$)=>{const oe=s.getState();oe.frameloop!=="never"&&q0(Se,!0,oe,$)},te=()=>{const Se=s.getState();Se.gl.xr.enabled=Se.gl.xr.isPresenting,Se.gl.xr.setAnimationLoop(Se.gl.xr.isPresenting?H:null),Se.gl.xr.isPresenting||j0(Se)},ve={connect(){const Se=s.getState().gl;Se.xr.addEventListener("sessionstart",te),Se.xr.addEventListener("sessionend",te)},disconnect(){const Se=s.getState().gl;Se.xr.removeEventListener("sessionstart",te),Se.xr.removeEventListener("sessionend",te)}};typeof((Q=X.xr)==null?void 0:Q.addEventListener)=="function"&&ve.connect(),C.set({xr:ve})}if(X.shadowMap){const H=X.shadowMap.enabled,te=X.shadowMap.type;if(X.shadowMap.enabled=!!y,Wt.boo(y))X.shadowMap.type=Oa;else if(Wt.str(y)){var pe;const ve={basic:w_,percentage:_h,soft:Oa,variance:Fi};X.shadowMap.type=(pe=ve[y])!=null?pe:Oa}else Wt.obj(y)&&Object.assign(X.shadowMap,y);(H!==X.shadowMap.enabled||te!==X.shadowMap.type)&&(X.shadowMap.needsUpdate=!0)}const U=Sy();U&&("enabled"in U?U.enabled=!M:"legacyMode"in U&&(U.legacyMode=M)),u||To(X,{outputEncoding:_?3e3:3001,toneMapping:E?ki:Rp}),C.legacy!==M&&C.set(()=>({legacy:M})),C.linear!==_&&C.set(()=>({linear:_})),C.flat!==E&&C.set(()=>({flat:E})),p&&!Wt.fun(p)&&!Ry(p)&&!Wt.equ(p,X,bo)&&To(X,p),x&&!C.events.handlers&&C.set({events:x(s)});const V=I2(i,m);return Wt.equ(V,C.size,bo)||C.setSize(V.width,V.height,V.updateStyle,V.top,V.left),P&&C.viewport.dpr!==by(P)&&C.setDpr(P),C.frameloop!==N&&C.setFrameloop(N),C.onPointerMissed||C.set({onPointerMissed:A}),I&&!Wt.equ(I,C.performance,bo)&&C.set(H=>({performance:{...H.performance,...I}})),c=w,u=!0,this},render(d){return u||this.configure(),mh.updateContainer(z.jsx(U2,{store:s,children:d,onCreated:c,rootElement:i}),o,null,()=>{}),s},unmount(){Ly(i)}}}function U2({store:i,children:e,onCreated:t,rootElement:n}){return Tl(()=>{const r=i.getState();r.set(s=>({internal:{...s.internal,active:!0}})),t&&t(r),i.getState().events.connected||r.events.connect==null||r.events.connect(n)},[]),z.jsx(Py.Provider,{value:i,children:e})}function Ly(i,e){const t=Ho.get(i),n=t==null?void 0:t.fiber;if(n){const r=t==null?void 0:t.store.getState();r&&(r.internal.active=!1),mh.updateContainer(null,n,null,()=>{r&&setTimeout(()=>{try{var s,o,c,u;r.events.disconnect==null||r.events.disconnect(),(s=r.gl)==null||(o=s.renderLists)==null||o.dispose==null||o.dispose(),(c=r.gl)==null||c.forceContextLoss==null||c.forceContextLoss(),(u=r.gl)!=null&&u.xr&&r.xr.disconnect(),x2(r),Ho.delete(i)}catch{}},500)})}}mh.injectIntoDevTools({bundleType:0,rendererPackageName:"@react-three/fiber",version:W.version});const ip={onClick:["click",!1],onContextMenu:["contextmenu",!1],onDoubleClick:["dblclick",!1],onWheel:["wheel",!0],onPointerDown:["pointerdown",!0],onPointerUp:["pointerup",!0],onPointerLeave:["pointerleave",!0],onPointerMove:["pointermove",!0],onPointerCancel:["pointercancel",!0],onLostPointerCapture:["lostpointercapture",!0]};function D2(i){const{handlePointer:e}=E2(i);return{priority:1,enabled:!0,compute(t,n,r){n.pointer.set(t.offsetX/n.size.width*2-1,-(t.offsetY/n.size.height)*2+1),n.raycaster.setFromCamera(n.pointer,n.camera)},connected:void 0,handlers:Object.keys(ip).reduce((t,n)=>({...t,[n]:e(n)}),{}),update:()=>{var t;const{events:n,internal:r}=i.getState();(t=r.lastEvent)!=null&&t.current&&n.handlers&&n.handlers.onPointerMove(r.lastEvent.current)},connect:t=>{var n;const{set:r,events:s}=i.getState();s.disconnect==null||s.disconnect(),r(o=>({events:{...o.events,connected:t}})),Object.entries((n=s.handlers)!=null?n:[]).forEach(([o,c])=>{const[u,h]=ip[o];t.addEventListener(u,c,{passive:h})})},disconnect:()=>{const{set:t,events:n}=i.getState();if(n.connected){var r;Object.entries((r=n.handlers)!=null?r:[]).forEach(([s,o])=>{if(n&&n.connected instanceof HTMLElement){const[c]=ip[s];n.connected.removeEventListener(c,o)}}),t(s=>({events:{...s.events,connected:void 0}}))}}}}function Y0(i,e){let t;return(...n)=>{window.clearTimeout(t),t=window.setTimeout(()=>i(...n),e)}}function N2({debounce:i,scroll:e,polyfill:t,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){const r=t||(typeof window>"u"?class{}:window.ResizeObserver);if(!r)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[s,o]=W.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),c=W.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:s,orientationHandler:null}),u=i?typeof i=="number"?i:i.scroll:null,h=i?typeof i=="number"?i:i.resize:null,d=W.useRef(!1);W.useEffect(()=>(d.current=!0,()=>void(d.current=!1)));const[p,m,g]=W.useMemo(()=>{const _=()=>{if(!c.current.element)return;const{left:E,top:M,width:T,height:N,bottom:P,right:I,x:O,y:G}=c.current.element.getBoundingClientRect(),A={left:E,top:M,width:T,height:N,bottom:P,right:I,x:O,y:G};c.current.element instanceof HTMLElement&&n&&(A.height=c.current.element.offsetHeight,A.width=c.current.element.offsetWidth),Object.freeze(A),d.current&&!z2(c.current.lastBounds,A)&&o(c.current.lastBounds=A)};return[_,h?Y0(_,h):_,u?Y0(_,u):_]},[o,n,u,h]);function x(){c.current.scrollContainers&&(c.current.scrollContainers.forEach(_=>_.removeEventListener("scroll",g,!0)),c.current.scrollContainers=null),c.current.resizeObserver&&(c.current.resizeObserver.disconnect(),c.current.resizeObserver=null),c.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",c.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",c.current.orientationHandler))}function w(){c.current.element&&(c.current.resizeObserver=new r(g),c.current.resizeObserver.observe(c.current.element),e&&c.current.scrollContainers&&c.current.scrollContainers.forEach(_=>_.addEventListener("scroll",g,{capture:!0,passive:!0})),c.current.orientationHandler=()=>{g()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",c.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",c.current.orientationHandler))}const y=_=>{!_||_===c.current.element||(x(),c.current.element=_,c.current.scrollContainers=Uy(_),w())};return F2(g,!!e),O2(m),W.useEffect(()=>{x(),w()},[e,g,m]),W.useEffect(()=>x,[]),[y,s,p]}function O2(i){W.useEffect(()=>{const e=i;return window.addEventListener("resize",e),()=>void window.removeEventListener("resize",e)},[i])}function F2(i,e){W.useEffect(()=>{if(e){const t=i;return window.addEventListener("scroll",t,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",t,!0)}},[i,e])}function Uy(i){const e=[];if(!i||i===document.body)return e;const{overflow:t,overflowX:n,overflowY:r}=window.getComputedStyle(i);return[t,n,r].some(s=>s==="auto"||s==="scroll")&&e.push(i),[...e,...Uy(i.parentElement)]}const B2=["x","y","top","bottom","left","right","width","height"],z2=(i,e)=>B2.every(t=>i[t]===e[t]);var k2=Object.defineProperty,H2=Object.defineProperties,V2=Object.getOwnPropertyDescriptors,Z0=Object.getOwnPropertySymbols,G2=Object.prototype.hasOwnProperty,W2=Object.prototype.propertyIsEnumerable,K0=(i,e,t)=>e in i?k2(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,J0=(i,e)=>{for(var t in e||(e={}))G2.call(e,t)&&K0(i,t,e[t]);if(Z0)for(var t of Z0(e))W2.call(e,t)&&K0(i,t,e[t]);return i},X2=(i,e)=>H2(i,V2(e)),Q0,$0;typeof window<"u"&&((Q0=window.document)!=null&&Q0.createElement||(($0=window.navigator)==null?void 0:$0.product)==="ReactNative")?W.useLayoutEffect:W.useEffect;function Dy(i,e,t){if(!i)return;if(t(i)===!0)return i;let n=i.child;for(;n;){const r=Dy(n,e,t);if(r)return r;n=n.sibling}}function Ny(i){try{return Object.defineProperties(i,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return i}}const e_=console.error;console.error=function(){const i=[...arguments].join("");if(i!=null&&i.startsWith("Warning:")&&i.includes("useContext")){console.error=e_;return}return e_.apply(this,arguments)};const Sm=Ny(W.createContext(null));class Oy extends W.Component{render(){return W.createElement(Sm.Provider,{value:this._reactInternals},this.props.children)}}function j2(){const i=W.useContext(Sm);if(i===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const e=W.useId();return W.useMemo(()=>{for(const n of[i,i==null?void 0:i.alternate]){if(!n)continue;const r=Dy(n,!1,s=>{let o=s.memoizedState;for(;o;){if(o.memoizedState===e)return!0;o=o.next}});if(r)return r}},[i,e])}function q2(){const i=j2(),[e]=W.useState(()=>new Map);e.clear();let t=i;for(;t;){if(t.type&&typeof t.type=="object"){const r=t.type._context===void 0&&t.type.Provider===t.type?t.type:t.type._context;r&&r!==Sm&&!e.has(r)&&e.set(r,W.useContext(Ny(r)))}t=t.return}return e}function Y2(){const i=q2();return W.useMemo(()=>Array.from(i.keys()).reduce((e,t)=>n=>W.createElement(e,null,W.createElement(t.Provider,X2(J0({},n),{value:i.get(t)}))),e=>W.createElement(Oy,J0({},e))),[i])}const Z2=W.forwardRef(function({children:e,fallback:t,resize:n,style:r,gl:s,events:o=D2,eventSource:c,eventPrefix:u,shadows:h,linear:d,flat:p,legacy:m,orthographic:g,frameloop:x,dpr:w,performance:y,raycaster:_,camera:E,scene:M,onPointerMissed:T,onCreated:N,...P},I){W.useMemo(()=>ym(o2),[]);const O=Y2(),[G,A]=N2({scroll:!0,debounce:{scroll:50,resize:0},...n}),C=W.useRef(null),X=W.useRef(null);W.useImperativeHandle(I,()=>C.current);const q=wy(T),[ee,ue]=W.useState(!1),[Q,pe]=W.useState(!1);if(ee)throw ee;if(Q)throw Q;const U=W.useRef(null);Tl(()=>{const H=C.current;A.width>0&&A.height>0&&H&&(U.current||(U.current=L2(H)),U.current.configure({gl:s,events:o,shadows:h,linear:d,flat:p,legacy:m,orthographic:g,frameloop:x,dpr:w,performance:y,raycaster:_,camera:E,scene:M,size:A,onPointerMissed:(...te)=>q.current==null?void 0:q.current(...te),onCreated:te=>{te.events.connect==null||te.events.connect(c?g2(c)?c.current:c:X.current),u&&te.setEvents({compute:(ve,Se)=>{const $=ve[u+"X"],oe=ve[u+"Y"];Se.pointer.set($/Se.size.width*2-1,-(oe/Se.size.height)*2+1),Se.raycaster.setFromCamera(Se.pointer,Se.camera)}}),N==null||N(te)}}),U.current.render(z.jsx(O,{children:z.jsx(Ey,{set:pe,children:z.jsx(W.Suspense,{fallback:z.jsx(v2,{set:ue}),children:e??null})})})))}),W.useEffect(()=>{const H=C.current;if(H)return()=>Ly(H)},[]);const V=c?"none":"auto";return z.jsx("div",{ref:X,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:V,...r},...P,children:z.jsx("div",{ref:G,style:{width:"100%",height:"100%"},children:z.jsx("canvas",{ref:C,style:{display:"block"},children:t})})})}),K2=W.forwardRef(function(e,t){return z.jsx(Oy,{children:z.jsx(Z2,{...e,ref:t})})});function Vo(){return Vo=Object.assign?Object.assign.bind():function(i){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(i[n]=t[n])}return i},Vo.apply(null,arguments)}let Pa;function J2(){var i;if(Pa!==void 0)return Pa;try{let e;const t=document.createElement("canvas");return Pa=!!(window.WebGL2RenderingContext&&(e=t.getContext("webgl2"))),e&&((i=e.getExtension("WEBGL_lose_context"))==null||i.loseContext()),Pa}catch{return Pa=!1}}const Fy=parseInt(Jr.replace(/\D+/g,"")),By=Fy>=125?"uv1":"uv2",t_=new Mn,_u=new D;class Mm extends dm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new qe(e,3)),this.setAttribute("uv",new qe(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ph(t,6,1);return this.setAttribute("instanceStart",new mi(n,3,0)),this.setAttribute("instanceEnd",new mi(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const r=new ph(n,t*2,1);return this.setAttribute("instanceColorStart",new mi(r,t,0)),this.setAttribute("instanceColorEnd",new mi(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new rm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),t_.setFromBufferAttribute(t),this.boundingBox.union(t_))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)_u.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_u)),_u.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(_u));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}class zy extends Mm{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){const n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let s=0;s<n;s+=t)r[2*s]=e[s],r[2*s+1]=e[s+1],r[2*s+2]=e[s+2],r[2*s+3]=e[s+3],r[2*s+4]=e[s+4],r[2*s+5]=e[s+5];else for(let s=0;s<n;s+=t)r[2*s]=e[s],r[2*s+1]=e[s+1],r[2*s+2]=e[s+2],r[2*s+3]=e[s+3],r[2*s+4]=e[s+4],r[2*s+5]=e[s+5],r[2*s+6]=e[s+6],r[2*s+7]=e[s+7];return super.setColors(r,t),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class wm extends sn{constructor(e){super({type:"LineMaterial",uniforms:uh.clone(uh.merge([Ie.common,Ie.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new he(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Fy>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const rp=new mt,n_=new D,i_=new D,An=new mt,Cn=new mt,Qi=new mt,sp=new D,op=new rt,Pn=new my,r_=new D,xu=new Mn,yu=new wn,$i=new mt;let er,Fs;function s_(i,e,t){return $i.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),$i.multiplyScalar(1/$i.w),$i.x=Fs/t.width,$i.y=Fs/t.height,$i.applyMatrix4(i.projectionMatrixInverse),$i.multiplyScalar(1/$i.w),Math.abs(Math.max($i.x,$i.y))}function Q2(i,e){const t=i.matrixWorld,n=i.geometry,r=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,r.count);for(let c=0,u=o;c<u;c++){Pn.start.fromBufferAttribute(r,c),Pn.end.fromBufferAttribute(s,c),Pn.applyMatrix4(t);const h=new D,d=new D;er.distanceSqToSegment(Pn.start,Pn.end,d,h),d.distanceTo(h)<Fs*.5&&e.push({point:d,pointOnLine:h,distance:er.origin.distanceTo(d),object:i,face:null,faceIndex:c,uv:null,[By]:null})}}function $2(i,e,t){const n=e.projectionMatrix,s=i.material.resolution,o=i.matrixWorld,c=i.geometry,u=c.attributes.instanceStart,h=c.attributes.instanceEnd,d=Math.min(c.instanceCount,u.count),p=-e.near;er.at(1,Qi),Qi.w=1,Qi.applyMatrix4(e.matrixWorldInverse),Qi.applyMatrix4(n),Qi.multiplyScalar(1/Qi.w),Qi.x*=s.x/2,Qi.y*=s.y/2,Qi.z=0,sp.copy(Qi),op.multiplyMatrices(e.matrixWorldInverse,o);for(let m=0,g=d;m<g;m++){if(An.fromBufferAttribute(u,m),Cn.fromBufferAttribute(h,m),An.w=1,Cn.w=1,An.applyMatrix4(op),Cn.applyMatrix4(op),An.z>p&&Cn.z>p)continue;if(An.z>p){const M=An.z-Cn.z,T=(An.z-p)/M;An.lerp(Cn,T)}else if(Cn.z>p){const M=Cn.z-An.z,T=(Cn.z-p)/M;Cn.lerp(An,T)}An.applyMatrix4(n),Cn.applyMatrix4(n),An.multiplyScalar(1/An.w),Cn.multiplyScalar(1/Cn.w),An.x*=s.x/2,An.y*=s.y/2,Cn.x*=s.x/2,Cn.y*=s.y/2,Pn.start.copy(An),Pn.start.z=0,Pn.end.copy(Cn),Pn.end.z=0;const w=Pn.closestPointToPointParameter(sp,!0);Pn.at(w,r_);const y=Rn.lerp(An.z,Cn.z,w),_=y>=-1&&y<=1,E=sp.distanceTo(r_)<Fs*.5;if(_&&E){Pn.start.fromBufferAttribute(u,m),Pn.end.fromBufferAttribute(h,m),Pn.start.applyMatrix4(o),Pn.end.applyMatrix4(o);const M=new D,T=new D;er.distanceSqToSegment(Pn.start,Pn.end,T,M),t.push({point:T,pointOnLine:M,distance:er.origin.distanceTo(T),object:i,face:null,faceIndex:m,uv:null,[By]:null})}}}class ky extends nn{constructor(e=new Mm,t=new wm({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let o=0,c=0,u=t.count;o<u;o++,c+=2)n_.fromBufferAttribute(t,o),i_.fromBufferAttribute(n,o),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+n_.distanceTo(i_);const s=new ph(r,2,1);return e.setAttribute("instanceDistanceStart",new mi(s,1,0)),e.setAttribute("instanceDistanceEnd",new mi(s,1,1)),this}raycast(e,t){const n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;er=e.ray;const o=this.matrixWorld,c=this.geometry,u=this.material;Fs=u.linewidth+s,c.boundingSphere===null&&c.computeBoundingSphere(),yu.copy(c.boundingSphere).applyMatrix4(o);let h;if(n)h=Fs*.5;else{const p=Math.max(r.near,yu.distanceToPoint(er.origin));h=s_(r,p,u.resolution)}if(yu.radius+=h,er.intersectsSphere(yu)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),xu.copy(c.boundingBox).applyMatrix4(o);let d;if(n)d=Fs*.5;else{const p=Math.max(r.near,xu.distanceToPoint(er.origin));d=s_(r,p,u.resolution)}xu.expandByScalar(d),er.intersectsBox(xu)!==!1&&(n?Q2(this,t):$2(this,r,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(rp),this.material.uniforms.resolution.value.set(rp.z,rp.w))}}class eR extends ky{constructor(e=new zy,t=new wm({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const tR=W.forwardRef(function({children:e,follow:t=!0,lockX:n=!1,lockY:r=!1,lockZ:s=!1,...o},c){const u=W.useRef(null),h=W.useRef(null),d=new Wn;return xi(({camera:p})=>{if(!t||!h.current)return;const m=u.current.rotation.clone();h.current.updateMatrix(),h.current.updateWorldMatrix(!1,!1),h.current.getWorldQuaternion(d),p.getWorldQuaternion(u.current.quaternion).premultiply(d.invert()),n&&(u.current.rotation.x=m.x),r&&(u.current.rotation.y=m.y),s&&(u.current.rotation.z=m.z)}),W.useImperativeHandle(c,()=>h.current,[]),W.createElement("group",Vo({ref:h},o),W.createElement("group",{ref:u},e))}),Su=W.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:s,segments:o,dashed:c,...u},h){var d,p;const m=Os(_=>_.size),g=W.useMemo(()=>o?new ky:new eR,[o]),[x]=W.useState(()=>new wm),w=(n==null||(d=n[0])==null?void 0:d.length)===4?4:3,y=W.useMemo(()=>{const _=o?new Mm:new zy,E=e.map(M=>{const T=Array.isArray(M);return M instanceof D||M instanceof mt?[M.x,M.y,M.z]:M instanceof he?[M.x,M.y,0]:T&&M.length===3?[M[0],M[1],M[2]]:T&&M.length===2?[M[0],M[1],0]:M});if(_.setPositions(E.flat()),n){t=16777215;const M=n.map(T=>T instanceof Ae?T.toArray():T);_.setColors(M.flat(),w)}return _},[e,o,n,w]);return W.useLayoutEffect(()=>{g.computeLineDistances()},[e,g]),W.useLayoutEffect(()=>{c?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[c,x]),W.useEffect(()=>()=>{y.dispose(),x.dispose()},[y]),W.createElement("primitive",Vo({object:g,ref:h},u),W.createElement("primitive",{object:y,attach:"geometry"}),W.createElement("primitive",Vo({object:x,attach:"material",color:t,vertexColors:!!n,resolution:[m.width,m.height],linewidth:(p=r??s)!==null&&p!==void 0?p:1,dashed:c,transparent:w===4},u)))}),nR=()=>parseInt(Jr.replace(/\D+/g,"")),Hy=nR();class iR extends sn{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${Hy>=154?"colorspace_fragment":"encodings_fragment"}>
      }`})}}const rR=i=>new D().setFromSpherical(new vm(i,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),sR=W.forwardRef(({radius:i=100,depth:e=50,count:t=5e3,saturation:n=0,factor:r=4,fade:s=!1,speed:o=1},c)=>{const u=W.useRef(),[h,d,p]=W.useMemo(()=>{const g=[],x=[],w=Array.from({length:t},()=>(.5+.5*Math.random())*r),y=new Ae;let _=i+e;const E=e/t;for(let M=0;M<t;M++)_-=E*Math.random(),g.push(...rR(_).toArray()),y.setHSL(M/t,n,.9),x.push(y.r,y.g,y.b);return[new Float32Array(g),new Float32Array(x),new Float32Array(w)]},[t,e,r,i,n]);xi(g=>u.current&&(u.current.uniforms.time.value=g.clock.elapsedTime*o));const[m]=W.useState(()=>new iR);return W.createElement("points",{ref:c},W.createElement("bufferGeometry",null,W.createElement("bufferAttribute",{attach:"attributes-position",args:[h,3]}),W.createElement("bufferAttribute",{attach:"attributes-color",args:[d,3]}),W.createElement("bufferAttribute",{attach:"attributes-size",args:[p,1]})),W.createElement("primitive",{ref:u,object:m,attach:"material",blending:pi,"uniforms-fade-value":s,depthWrite:!1,transparent:!0,vertexColors:!0}))});class oR extends sn{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${Hy>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}}const Vy=i=>i&&i.constructor===Float32Array,aR=i=>[i.r,i.g,i.b],Gy=i=>i instanceof he||i instanceof D||i instanceof mt,Wy=i=>Array.isArray(i)?i:Gy(i)?i.toArray():[i,i,i];function Ia(i,e,t){return W.useMemo(()=>{if(e!==void 0){if(Vy(e))return e;if(e instanceof Ae){const n=Array.from({length:i*3},()=>aR(e)).flat();return Float32Array.from(n)}else if(Gy(e)||Array.isArray(e)){const n=Array.from({length:i*3},()=>Wy(e)).flat();return Float32Array.from(n)}return Float32Array.from({length:i},()=>e)}return Float32Array.from({length:i},t)},[e])}const o_=W.forwardRef(({noise:i=1,count:e=100,speed:t=1,opacity:n=1,scale:r=1,size:s,color:o,children:c,...u},h)=>{W.useMemo(()=>ym({SparklesImplMaterial:oR}),[]);const d=W.useRef(null),p=Os(M=>M.viewport.dpr),m=Wy(r),g=W.useMemo(()=>Float32Array.from(Array.from({length:e},()=>m.map(Rn.randFloatSpread)).flat()),[e,...m]),x=Ia(e,s,Math.random),w=Ia(e,n),y=Ia(e,t),_=Ia(e*3,i),E=Ia(o===void 0?e*3:e,Vy(o)?o:new Ae(o),()=>1);return xi(M=>{d.current&&d.current.material&&(d.current.material.time=M.clock.elapsedTime)}),W.useImperativeHandle(h,()=>d.current,[]),W.createElement("points",Vo({key:`particle-${e}-${JSON.stringify(r)}`},u,{ref:d}),W.createElement("bufferGeometry",null,W.createElement("bufferAttribute",{attach:"attributes-position",args:[g,3]}),W.createElement("bufferAttribute",{attach:"attributes-size",args:[x,1]}),W.createElement("bufferAttribute",{attach:"attributes-opacity",args:[w,1]}),W.createElement("bufferAttribute",{attach:"attributes-speed",args:[y,1]}),W.createElement("bufferAttribute",{attach:"attributes-color",args:[E,3]}),W.createElement("bufferAttribute",{attach:"attributes-noise",args:[_,3]})),c||W.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:p,depthWrite:!1}))});/**
 * postprocessing v6.39.6 build Sun Nov 01 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var lR=(()=>{const i=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new vt;return t.setAttribute("position",new Bt(i,3)),t.setAttribute("uv",new Bt(e,2)),t})(),oi=class Cp{static get fullscreenGeometry(){return lR}constructor(e="Pass",t=new sl,n=new jo){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new nn(Cp.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new sl),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=Qr){}render(e,t,n,r,s){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,n){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof rn||t instanceof En||t instanceof Yt||t instanceof Cp)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},cR=class extends oi{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(i,e,t,n,r){const s=i.state.buffers.stencil;s.setLocked(!1),s.setTest(!1)}},uR=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,Xy="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",jy=class extends sn{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new Mt(null),depthBuffer:new Mt(null),channelWeights:new Mt(null),opacity:new Mt(1)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:uR,vertexShader:Xy}),this.depthFunc=ja}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(i){const e=i!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){const e=i!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=i}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(i){this.colorSpaceConversion!==i&&(i?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(i){i!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=i):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(i){this.uniforms.inputBuffer.value=i}getOpacity(i){return this.uniforms.opacity.value}setOpacity(i){this.uniforms.opacity.value=i}},hR=class extends oi{constructor(i,e=!0){super("CopyPass"),this.fullscreenMaterial=new jy,this.needsSwap=!1,this.renderTarget=i,i===void 0&&(this.renderTarget=new rn(1,1,{minFilter:qt,magFilter:qt,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(i){this.autoResize=i}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(i){this.autoResize=i}render(i,e,t,n,r){this.fullscreenMaterial.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){this.autoResize&&this.renderTarget.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==mn?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":i!==null&&i.outputColorSpace===Ht&&(this.renderTarget.texture.colorSpace=Ht))}},a_=new Ae,qy=class extends oi{constructor(i=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=i,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(i,e,t){this.color=i,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(i){this.overrideClearColor=i}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(i){this.overrideClearAlpha=i}render(i,e,t,n,r){const s=this.overrideClearColor,o=this.overrideClearAlpha,c=i.getClearAlpha(),u=s!==null,h=o>=0;u?(i.getClearColor(a_),i.setClearColor(s,h?o:c)):h&&i.setClearAlpha(o),i.setRenderTarget(this.renderToScreen?null:e),i.clear(this.color,this.depth,this.stencil),u?i.setClearColor(a_,c):h&&i.setClearAlpha(c)}},dR=class extends oi{constructor(i,e){super("MaskPass",i,e),this.needsSwap=!1,this.clearPass=new qy(!1,!1,!0),this.inverse=!1}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get inverted(){return this.inverse}set inverted(i){this.inverse=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(i){this.inverted=i}render(i,e,t,n,r){const s=i.getContext(),o=i.state.buffers,c=this.scene,u=this.camera,h=this.clearPass,d=this.inverted?0:1,p=1-d;o.color.setMask(!1),o.depth.setMask(!1),o.color.setLocked(!0),o.depth.setLocked(!0),o.stencil.setTest(!0),o.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.stencil.setFunc(s.ALWAYS,d,4294967295),o.stencil.setClear(p),o.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?h.render(i,null):(h.render(i,e),h.render(i,t))),this.renderToScreen?(i.setRenderTarget(null),i.render(c,u)):(i.setRenderTarget(e),i.render(c,u),i.setRenderTarget(t),i.render(c,u)),o.color.setLocked(!1),o.depth.setLocked(!1),o.stencil.setLocked(!1),o.stencil.setFunc(s.EQUAL,1,4294967295),o.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.stencil.setLocked(!0)}};function fR(i,e){const t=i.getContext();if(e<=0||typeof t.renderbufferStorageMultisample!="function")return 0;const n=t.getParameter(t.MAX_SAMPLES),r=Math.min(e,n);if(r<=0)return 0;const s=t.getParameter(t.RENDERBUFFER_BINDING),o=t.createRenderbuffer();try{return t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.RGBA8,1,1),r}catch{return 0}finally{t.bindRenderbuffer(t.RENDERBUFFER,s),t.deleteRenderbuffer(o)}}var ap=1/1e3,pR=1e3,mR=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(i){typeof document<"u"&&document.hidden!==void 0&&(i?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=i)}get delta(){return this._delta*ap}get fixedDelta(){return this._fixedDelta*ap}set fixedDelta(i){this._fixedDelta=i*pR}get elapsed(){return this._elapsed*ap}update(i){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(i!==void 0?i:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(i){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},gR=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:n=!1,multisampling:r=0,frameBufferType:s=mn}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,n,s,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new hR,this.depthRenderTarget=null,this.passes=[],this.timer=new mR,this.autoRenderToScreen=!0,this.setRenderer(e)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(e){const t=this.renderer===null?e:fR(this.renderer,e);this.multisampling!==t&&(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){const t=e.getSize(new he),n=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===mn&&e.outputColorSpace===Ht&&(this.inputBuffer.texture.colorSpace=Ht,this.outputBuffer.texture.colorSpace=Ht,this.inputBuffer.dispose(),this.outputBuffer.dispose());const s=this.multisampling;this.multisampling=s,e.autoClear=!1,this.setSize(t.width,t.height);for(const o of this.passes)o.initialize(e,n,r)}}replaceRenderer(e,t=!0){const n=this.renderer,r=n.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(n.domElement),r.appendChild(e.domElement)),n}createDepthTexture(){const e=new Oo;e.name="EffectComposer.InputDepth",this.inputBuffer.stencilBuffer?(e.format=Zr,e.type=Yr):e.type=kn;const t=new Oo;t.format=e.format,t.type=e.type,t.name="EffectComposer.OutputDepth";const n=new Oo;n.format=e.format,n.type=e.type,n.name="EffectComposer.StableDepth",this.inputBuffer.depthTexture=e,this.outputBuffer.depthTexture=t,this.inputBuffer.dispose(),this.outputBuffer.dispose();const{width:r,height:s}=this.inputBuffer;this.depthRenderTarget=new rn(r,s,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:n})}blitDepthBuffer(e){const t=this.renderer,n=this.depthRenderTarget,r=t.properties,s=t.getContext();t.setRenderTarget(n);const o=r.get(e).__webglFramebuffer,c=r.get(n).__webglFramebuffer,u=e.stencilBuffer?s.DEPTH_BUFFER_BIT|s.STENCIL_BUFFER_BIT:s.DEPTH_BUFFER_BIT;s.bindFramebuffer(s.READ_FRAMEBUFFER,o),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,c),s.blitFramebuffer(0,0,e.width,e.height,0,0,n.width,n.height,u,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){const e=this.stableDepthTexture;for(const t of this.passes)t.getDepthTexture()===e&&t.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(e,t,n,r){const s=this.renderer,o=s===null?new he:s.getDrawingBufferSize(new he),c=new rn(o.width,o.height,{minFilter:qt,magFilter:qt,samples:r,stencilBuffer:t,depthBuffer:e,type:n});return n===mn&&s!==null&&s.outputColorSpace===Ht&&(c.texture.colorSpace=Ht),c.texture.name="EffectComposer.Buffer",c.texture.generateMipmaps=!1,c}setMainScene(e){for(const t of this.passes)t.mainScene=e}setMainCamera(e){for(const t of this.passes)t.mainCamera=e}addPass(e,t){const n=this.passes,r=this.renderer,s=r.getDrawingBufferSize(new he),o=r.getContext().getContextAttributes().alpha,c=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(s.width,s.height),e.initialize(r,o,c),this.autoRenderToScreen&&(n.length>0&&(n[n.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t!==void 0?n.splice(t,0,e):n.push(e),this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthRenderTarget!==null)if(this.depthRenderTarget===null){this.createDepthTexture();for(const u of n)u.setDepthTexture(this.stableDepthTexture)}else e.setDepthTexture(this.stableDepthTexture)}removePass(e){const t=this.passes,n=t.indexOf(e);if(n!==-1&&t.splice(n,1).length>0){const o=this.stableDepthTexture;if(o!==null){const c=(h,d)=>h||d.needsDepthTexture;t.reduce(c,!1)||(e.getDepthTexture()===o&&e.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&n===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){const e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){const t=this.renderer,n=this.copyPass;let r=this.inputBuffer,s=this.outputBuffer,o,c=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(const u of this.passes)if(u.enabled){if(u.render(t,r,s,e,c),u.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),u.needsSwap){if(c){n.renderToScreen=u.renderToScreen;const h=t.getContext(),d=t.state.buffers.stencil;d.setFunc(h.NOTEQUAL,1,4294967295),n.render(t,r,s,e,c),d.setFunc(h.EQUAL,1,4294967295)}o=r,r=s,s=o}u instanceof dR?c=!0:u instanceof cR&&(c=!1)}}setSize(e,t,n){const r=this.renderer,s=r.getSize(new he);(e===void 0||t===void 0)&&(e=s.width,t=s.height),(s.width!==e||s.height!==t)&&r.setSize(e,t,n);const o=r.getDrawingBufferSize(new he);this.inputBuffer.setSize(o.width,o.height),this.outputBuffer.setSize(o.width,o.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(o.width,o.height);for(const c of this.passes)c.setSize(o.width,o.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const e of this.passes)e.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],oi.fullscreenGeometry.dispose()}},Mr={NONE:0,DEPTH:1,CONVOLUTION:2},Ot={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},vR=class{constructor(){this.shaderParts=new Map([[Ot.FRAGMENT_HEAD,null],[Ot.FRAGMENT_MAIN_UV,null],[Ot.FRAGMENT_MAIN_IMAGE,null],[Ot.VERTEX_HEAD,null],[Ot.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Mr.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=Hi}},lp=!1,l_=class{constructor(i=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(i),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case zn:t=this.materialsFlatShadedDoubleSide;break;case ln:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case zn:t=this.materialsDoubleSide;break;case ln:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(i){if(!(i instanceof sn))return i.clone();const e=i.uniforms,t=new Map;for(const r in e){const s=e[r].value;s.isRenderTargetTexture&&(e[r].value=null,t.set(r,s))}const n=i.clone();for(const r of t)e[r[0]].value=r[1],n.uniforms[r[0]].value=r[1];return n}setMaterial(i){if(this.disposeMaterials(),this.material=i,i!==null){const e=this.materials=[this.cloneMaterial(i),this.cloneMaterial(i),this.cloneMaterial(i)];for(const t of e)t.uniforms=Object.assign({},i.uniforms),t.side=sr;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{const n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=ln,n}),this.materialsDoubleSide=e.map(t=>{const n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=zn,n}),this.materialsFlatShaded=e.map(t=>{const n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=e.map(t=>{const n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=ln,n}),this.materialsFlatShadedDoubleSide=e.map(t=>{const n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=zn,n})}}render(i,e,t){const n=i.shadowMap.enabled;if(i.shadowMap.enabled=!1,lp){const r=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),i.render(e,t);for(const s of r)s[0].material=s[1];this.meshCount!==r.size&&r.clear()}else{const r=e.overrideMaterial;e.overrideMaterial=this.material,i.render(e,t),e.overrideMaterial=r}i.shadowMap.enabled=n}disposeMaterials(){if(this.material!==null){const i=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const e of i)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return lp}static set workaroundEnabled(i){lp=i}},Wr=-1,Vn=class extends _i{constructor(i=null,e=Wr,t=Wr,n=1){super(),i!==null&&this.addEventListener("change",()=>i.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new he(1,1),this.preferredSize=new he(e,t),this.target=this.preferredSize,this.s=n,this.effectiveSize=new he,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const i=this.baseSize,e=this.preferredSize,t=this.effectiveSize,n=this.scale;e.width!==Wr?t.width=e.width:e.height!==Wr?t.width=Math.round(e.height*(i.width/Math.max(i.height,1))):t.width=Math.round(i.width*n),e.height!==Wr?t.height=e.height:e.width!==Wr?t.height=Math.round(e.width/Math.max(i.width/Math.max(i.height,1),1)):t.height=Math.round(i.height*n)}get width(){return this.effectiveSize.width}set width(i){this.preferredWidth=i}get height(){return this.effectiveSize.height}set height(i){this.preferredHeight=i}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(i){this.s!==i&&(this.s=i,this.preferredSize.setScalar(Wr),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(i){this.scale=i}get baseWidth(){return this.baseSize.width}set baseWidth(i){this.baseSize.width!==i&&(this.baseSize.width=i,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(i){this.baseWidth=i}get baseHeight(){return this.baseSize.height}set baseHeight(i){this.baseSize.height!==i&&(this.baseSize.height=i,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(i){this.baseHeight=i}setBaseSize(i,e){(this.baseSize.width!==i||this.baseSize.height!==e)&&(this.baseSize.set(i,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(i){this.preferredSize.width!==i&&(this.preferredSize.width=i,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(i){this.preferredWidth=i}get preferredHeight(){return this.preferredSize.height}set preferredHeight(i){this.preferredSize.height!==i&&(this.preferredSize.height=i,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(i){this.preferredHeight=i}setPreferredSize(i,e){(this.preferredSize.width!==i||this.preferredSize.height!==e)&&(this.preferredSize.set(i,e),this.dispatchEvent({type:"change"}))}copy(i){this.s=i.scale,this.baseSize.set(i.baseWidth,i.baseHeight),this.preferredSize.set(i.preferredWidth,i.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return Wr}},St={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},_R="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",yR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",SR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",MR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",wR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ER="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",TR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",bR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",AR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",CR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",RR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",PR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",IR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",LR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",UR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",DR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",NR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",OR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",FR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",BR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",HR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",VR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",GR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",WR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",XR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",YR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ZR="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",KR=new Map([[St.ADD,_R],[St.ALPHA,xR],[St.AVERAGE,yR],[St.COLOR,SR],[St.COLOR_BURN,MR],[St.COLOR_DODGE,wR],[St.DARKEN,ER],[St.DIFFERENCE,TR],[St.DIVIDE,bR],[St.DST,null],[St.EXCLUSION,AR],[St.HARD_LIGHT,CR],[St.HARD_MIX,RR],[St.HUE,PR],[St.INVERT,IR],[St.INVERT_RGB,LR],[St.LIGHTEN,UR],[St.LINEAR_BURN,DR],[St.LINEAR_DODGE,NR],[St.LINEAR_LIGHT,OR],[St.LUMINOSITY,FR],[St.MULTIPLY,BR],[St.NEGATION,zR],[St.NORMAL,kR],[St.OVERLAY,HR],[St.PIN_LIGHT,VR],[St.REFLECT,GR],[St.SATURATION,WR],[St.SCREEN,XR],[St.SOFT_LIGHT,jR],[St.SRC,qR],[St.SUBTRACT,YR],[St.VIVID_LIGHT,ZR]]),JR=class extends _i{constructor(i,e=1){super(),this._blendFunction=i,this.opacity=new Mt(e)}getOpacity(){return this.opacity.value}setOpacity(i){this.opacity.value=i}get blendFunction(){return this._blendFunction}set blendFunction(i){this._blendFunction=i,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(i){this.blendFunction=i}getShaderCode(){return KR.get(this.blendFunction)}},gh=class extends _i{constructor(i,e,{attributes:t=Mr.NONE,blendFunction:n=St.NORMAL,defines:r=new Map,uniforms:s=new Map,extensions:o=null,vertexShader:c=null}={}){super(),this.name=i,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=c,this.defines=r,this.uniforms=s,this.extensions=o,this.blendMode=new JR(n),this.blendMode.addEventListener("change",u=>this.setChanged()),this._inputColorSpace=Hi,this._outputColorSpace=zi}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(i){this._inputColorSpace=i,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(i){this._outputColorSpace=i,this.setChanged()}set mainScene(i){}set mainCamera(i){}getName(){return this.name}setRenderer(i){this.renderer=i}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(i){this.attributes=i,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(i){this.fragmentShader=i,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(i){this.vertexShader=i,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(i,e=Qr){}update(i,e,t){}setSize(i,e){}initialize(i,e,t){}dispose(){for(const i of Object.keys(this)){const e=this[i];(e instanceof rn||e instanceof En||e instanceof Yt||e instanceof oi)&&this[i].dispose()}}},Em={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},QR=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,$R="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",eP=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],tP=class extends sn{constructor(i=new mt){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new Mt(null),texelSize:new Mt(new mt),scale:new Mt(1),kernel:new Mt(0)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:QR,vertexShader:$R}),this.setTexelSize(i.x,i.y),this.kernelSize=Em.MEDIUM}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.inputBuffer=i}get kernelSequence(){return eP[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(i){this.uniforms.scale.value=i}getScale(){return this.uniforms.scale.value}setScale(i){this.uniforms.scale.value=i}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(i){this.uniforms.kernel.value=i}setKernel(i){this.kernel=i}setTexelSize(i,e){this.uniforms.texelSize.value.set(i,e,i*.5,e*.5)}setSize(i,e){const t=1/i,n=1/e;this.uniforms.texelSize.value.set(t,n,t*.5,n*.5)}},nP=class extends oi{constructor({kernelSize:i=Em.MEDIUM,resolutionScale:e=.5,width:t=Vn.AUTO_SIZE,height:n=Vn.AUTO_SIZE,resolutionX:r=t,resolutionY:s=n}={}){super("KawaseBlurPass"),this.renderTargetA=new rn(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const o=this.resolution=new Vn(this,r,s,e);o.addEventListener("change",c=>this.setSize(o.baseWidth,o.baseHeight)),this._blurMaterial=new tP,this._blurMaterial.kernelSize=i,this.copyMaterial=new jy}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(i){this._blurMaterial=i}get dithering(){return this.copyMaterial.dithering}set dithering(i){this.copyMaterial.dithering=i}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(i){this.blurMaterial.kernelSize=i}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get scale(){return this.blurMaterial.scale}set scale(i){this.blurMaterial.scale=i}getScale(){return this.blurMaterial.scale}setScale(i){this.blurMaterial.scale=i}getKernelSize(){return this.kernelSize}setKernelSize(i){this.kernelSize=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}render(i,e,t,n,r){const s=this.scene,o=this.camera,c=this.renderTargetA,u=this.renderTargetB,h=this.blurMaterial,d=h.kernelSequence;let p=e;this.fullscreenMaterial=h;for(let m=0,g=d.length;m<g;++m){const x=m&1?u:c;h.kernel=d[m],h.inputBuffer=p.texture,i.setRenderTarget(x),i.render(s,o),p=x}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=p.texture,i.setRenderTarget(this.renderToScreen?null:t),i.render(s,o)}setSize(i,e){const t=this.resolution;t.setBaseSize(i,e);const n=t.width,r=t.height;this.renderTargetA.setSize(n,r),this.renderTargetB.setSize(n,r),this.blurMaterial.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==mn?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):i!==null&&i.outputColorSpace===Ht&&(this.renderTargetA.texture.colorSpace=Ht,this.renderTargetB.texture.colorSpace=Ht))}static get AUTO_SIZE(){return Vn.AUTO_SIZE}},iP=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,rP=class extends sn{constructor(i=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:Jr.replace(/\D+/g,"")},uniforms:{inputBuffer:new Mt(null),threshold:new Mt(0),smoothing:new Mt(1),range:new Mt(null)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:iP,vertexShader:Xy}),this.colorOutput=i,this.luminanceRange=e}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get threshold(){return this.uniforms.threshold.value}set threshold(i){this.smoothing>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=i}getThreshold(){return this.threshold}setThreshold(i){this.threshold=i}get smoothing(){return this.uniforms.smoothing.value}set smoothing(i){this.threshold>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=i}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(i){this.smoothing=i}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(i){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(i){i?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(i){return this.colorOutput}setColorOutputEnabled(i){this.colorOutput=i}get useRange(){return this.luminanceRange!==null}set useRange(i){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(i){i!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=i,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(i){this.luminanceRange=i}},sP=class extends oi{constructor({renderTarget:i,luminanceRange:e,colorOutput:t,resolutionScale:n=1,width:r=Vn.AUTO_SIZE,height:s=Vn.AUTO_SIZE,resolutionX:o=r,resolutionY:c=s}={}){super("LuminancePass"),this.fullscreenMaterial=new rP(t,e),this.needsSwap=!1,this.renderTarget=i,this.renderTarget===void 0&&(this.renderTarget=new rn(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const u=this.resolution=new Vn(this,o,c,n);u.addEventListener("change",h=>this.setSize(u.baseWidth,u.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(i,e,t,n,r){const s=this.fullscreenMaterial;s.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){const t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height)}initialize(i,e,t){t!==void 0&&t!==mn&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},oP=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,aP="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",lP=class extends sn{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new Mt(null),texelSize:new Mt(new he)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:oP,vertexShader:aP})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},cP=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,uP="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",hP=class extends sn{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new Mt(null),supportBuffer:new Mt(null),texelSize:new Mt(new he),radius:new Mt(.85)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:cP,vertexShader:uP})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}set supportBuffer(i){this.uniforms.supportBuffer.value=i}get radius(){return this.uniforms.radius.value}set radius(i){this.uniforms.radius.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},dP=class extends oi{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new rn(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new lP,this.upsamplingMaterial=new hP,this.resolution=new he}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(i){if(this.levels!==i){const e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<i;++t){const n=e.clone();n.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(n)}this.upsamplingMipmaps.push(e);for(let t=1,n=i-1;t<n;++t){const r=e.clone();r.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(r)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(i){this.upsamplingMaterial.radius=i}render(i,e,t,n,r){const{scene:s,camera:o}=this,{downsamplingMaterial:c,upsamplingMaterial:u}=this,{downsamplingMipmaps:h,upsamplingMipmaps:d}=this;let p=e;this.fullscreenMaterial=c;for(let m=0,g=h.length;m<g;++m){const x=h[m];c.setSize(p.width,p.height),c.inputBuffer=p.texture,i.setRenderTarget(x),i.render(s,o),p=x}this.fullscreenMaterial=u;for(let m=d.length-1;m>=0;--m){const g=d[m];u.setSize(p.width,p.height),u.inputBuffer=p.texture,u.supportBuffer=h[m].texture,i.setRenderTarget(g),i.render(s,o),p=g}}setSize(i,e){const t=this.resolution;t.set(i,e);let n=t.width,r=t.height;for(let s=0,o=this.downsamplingMipmaps.length;s<o;++s)n=Math.round(n*.5),r=Math.round(r*.5),this.downsamplingMipmaps[s].setSize(n,r),s<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[s].setSize(n,r)}initialize(i,e,t){if(t!==void 0){const n=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const r of n)r.texture.type=t;if(t!==mn)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(i!==null&&i.outputColorSpace===Ht)for(const r of n)r.texture.colorSpace=Ht}}dispose(){super.dispose();for(const i of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))i.dispose()}},fP=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,pP=class extends gh{constructor({blendFunction:i=St.SCREEN,luminanceThreshold:e=1,luminanceSmoothing:t=.03,mipmapBlur:n=!0,intensity:r=1,radius:s=.85,levels:o=8,kernelSize:c=Em.LARGE,resolutionScale:u=.5,width:h=Vn.AUTO_SIZE,height:d=Vn.AUTO_SIZE,resolutionX:p=h,resolutionY:m=d}={}){super("BloomEffect",fP,{blendFunction:i,uniforms:new Map([["map",new Mt(null)],["intensity",new Mt(r)]])}),this.renderTarget=new rn(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new nP({kernelSize:c}),this.luminancePass=new sP({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new dP,this.mipmapBlurPass.enabled=n,this.mipmapBlurPass.radius=s,this.mipmapBlurPass.levels=o,this.uniforms.get("map").value=n?this.mipmapBlurPass.texture:this.renderTarget.texture;const g=this.resolution=new Vn(this,p,m,u);g.addEventListener("change",x=>this.setSize(g.baseWidth,g.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get dithering(){return this.blurPass.dithering}set dithering(i){this.blurPass.dithering=i}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(i){this.blurPass.kernelSize=i}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(i){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(i){this.uniforms.get("intensity").value=i}getIntensity(){return this.intensity}setIntensity(i){this.intensity=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}update(i,e,t){const n=this.renderTarget,r=this.luminancePass;r.enabled?(r.render(i,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,r.renderTarget):this.blurPass.render(i,r.renderTarget,n)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,e):this.blurPass.render(i,e,n)}setSize(i,e){const t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(i,e),this.mipmapBlurPass.setSize(i,e)}initialize(i,e,t){this.blurPass.initialize(i,e,t),this.luminancePass.initialize(i,e,t),this.mipmapBlurPass.initialize(i,e,t),t!==void 0&&(this.renderTarget.texture.type=t,i!==null&&i.outputColorSpace===Ht&&(this.renderTarget.texture.colorSpace=Ht))}},Yy=class extends oi{constructor(i,e,t=null){super("RenderPass",i,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new qy,this.overrideMaterialManager=t===null?null:new l_(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get renderToScreen(){return super.renderToScreen}set renderToScreen(i){super.renderToScreen=i,this.clearPass.renderToScreen=i}get overrideMaterial(){const i=this.overrideMaterialManager;return i!==null?i.material:null}set overrideMaterial(i){const e=this.overrideMaterialManager;i!==null?e!==null?e.setMaterial(i):this.overrideMaterialManager=new l_(i):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(i){this.overrideMaterial=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getSelection(){return this.selection}setSelection(i){this.selection=i}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(i){this.ignoreBackground=i}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(i){this.skipShadowMapUpdate=i}getClearPass(){return this.clearPass}render(i,e,t,n,r){const s=this.scene,o=this.camera,c=this.selection,u=o.layers.mask,h=s.background,d=i.shadowMap.autoUpdate,p=this.renderToScreen?null:e;c!==null&&o.layers.set(c.getLayer()),this.skipShadowMapUpdate&&(i.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(s.background=null),this.clearPass.enabled&&this.clearPass.render(i,e),i.setRenderTarget(p),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(i,s,o):i.render(s,o),o.layers.mask=u,s.background=h,i.shadowMap.autoUpdate=d}},La={DEFAULT:0,ESKIL:1},mP=`#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`,gP="uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}",vP=class extends sn{constructor(){super({name:"DepthDownsamplingMaterial",defines:{DEPTH_PACKING:"0"},uniforms:{depthBuffer:new Mt(null),normalBuffer:new Mt(null),texelSize:new Mt(new he)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:mP,vertexShader:gP})}set depthBuffer(i){this.uniforms.depthBuffer.value=i}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}setDepthBuffer(i,e=Qr){this.depthBuffer=i,this.depthPacking=e}set normalBuffer(i){this.uniforms.normalBuffer.value=i,i!==null?this.defines.DOWNSAMPLE_NORMALS="1":delete this.defines.DOWNSAMPLE_NORMALS,this.needsUpdate=!0}setNormalBuffer(i){this.normalBuffer=i}setTexelSize(i,e){this.uniforms.texelSize.value.set(i,e)}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},_P=class extends oi{constructor({normalBuffer:i=null,resolutionScale:e=.5,width:t=Vn.AUTO_SIZE,height:n=Vn.AUTO_SIZE,resolutionX:r=t,resolutionY:s=n}={}){super("DepthDownsamplingPass");const o=new vP;o.normalBuffer=i,this.fullscreenMaterial=o,this.needsDepthTexture=!0,this.needsSwap=!1,this.renderTarget=new rn(1,1,{minFilter:tn,magFilter:tn,depthBuffer:!1,type:kn}),this.renderTarget.texture.name="DepthDownsamplingPass.Target",this.renderTarget.texture.generateMipmaps=!1;const c=this.resolution=new Vn(this,r,s,e);c.addEventListener("change",u=>this.setSize(c.baseWidth,c.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}setDepthTexture(i,e=Qr){this.fullscreenMaterial.depthBuffer=i,this.fullscreenMaterial.depthPacking=e}render(i,e,t,n,r){i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){const t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height),this.fullscreenMaterial.setSize(i,e)}initialize(i,e,t){const n=i.getContext();if(!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")))throw new Error("Rendering to float texture is not supported.")}},xP=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,yP=class extends gh{constructor({blendFunction:i,eskil:e=!1,technique:t=e?La.ESKIL:La.DEFAULT,offset:n=.5,darkness:r=.5}={}){super("VignetteEffect",xP,{blendFunction:i,defines:new Map([["VIGNETTE_TECHNIQUE",t.toFixed(0)]]),uniforms:new Map([["offset",new Mt(n)],["darkness",new Mt(r)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(i){this.technique!==i&&(this.defines.set("VIGNETTE_TECHNIQUE",i.toFixed(0)),this.setChanged())}get eskil(){return this.technique===La.ESKIL}set eskil(i){this.technique=i?La.ESKIL:La.DEFAULT}getTechnique(){return this.technique}setTechnique(i){this.technique=i}get offset(){return this.uniforms.get("offset").value}set offset(i){this.uniforms.get("offset").value=i}getOffset(){return this.offset}setOffset(i){this.offset=i}get darkness(){return this.uniforms.get("darkness").value}set darkness(i){this.uniforms.get("darkness").value=i}getDarkness(){return this.darkness}setDarkness(i){this.darkness=i}},SP=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,MP="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",wP=class extends sn{constructor(i,e,t,n,r=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:Jr.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new Mt(null),depthBuffer:new Mt(null),resolution:new Mt(new he),texelSize:new Mt(new he),cameraNear:new Mt(.3),cameraFar:new Mt(1e3),aspect:new Mt(1),time:new Mt(0)},blending:Gn,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:r}),i&&this.setShaderParts(i),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(n)}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){this.uniforms.depthBuffer.value=i}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}setDepthBuffer(i,e=Qr){this.depthBuffer=i,this.depthPacking=e}setShaderData(i){this.setShaderParts(i.shaderParts),this.setDefines(i.defines),this.setUniforms(i.uniforms),this.setExtensions(i.extensions)}setShaderParts(i){return this.fragmentShader=SP.replace(Ot.FRAGMENT_HEAD,i.get(Ot.FRAGMENT_HEAD)||"").replace(Ot.FRAGMENT_MAIN_UV,i.get(Ot.FRAGMENT_MAIN_UV)||"").replace(Ot.FRAGMENT_MAIN_IMAGE,i.get(Ot.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=MP.replace(Ot.VERTEX_HEAD,i.get(Ot.VERTEX_HEAD)||"").replace(Ot.VERTEX_MAIN_SUPPORT,i.get(Ot.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(i){for(const e of i.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(i){for(const e of i.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(i){this.extensions={};for(const e of i)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(i){this.encodeOutput!==i&&(i?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(i){return this.encodeOutput}setOutputEncodingEnabled(i){this.encodeOutput=i}get time(){return this.uniforms.time.value}set time(i){this.uniforms.time.value=i}setDeltaTime(i){this.uniforms.time.value+=i}adoptCameraSettings(i){this.copyCameraSettings(i)}copyCameraSettings(i){i&&(this.uniforms.cameraNear.value=i.near,this.uniforms.cameraFar.value=i.far,i instanceof pn?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(i,e){const t=this.uniforms;t.resolution.value.set(i,e),t.texelSize.value.set(1/i,1/e),t.aspect.value=i/e}static get Section(){return Ot}};function c_(i,e,t){for(const n of e){const r="$1"+i+n.charAt(0).toUpperCase()+n.slice(1),s=new RegExp("([^\\.])(\\b"+n+"\\b)","g");for(const o of t.entries())o[1]!==null&&t.set(o[0],o[1].replace(s,r))}}function EP(i,e,t){let n=e.getFragmentShader(),r=e.getVertexShader();const s=n!==void 0&&/mainImage/.test(n),o=n!==void 0&&/mainUv/.test(n);if(t.attributes|=e.getAttributes(),n===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(o&&t.attributes&Mr.CONVOLUTION)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!s&&!o)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{const c=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,u=t.shaderParts;let h=u.get(Ot.FRAGMENT_HEAD)||"",d=u.get(Ot.FRAGMENT_MAIN_UV)||"",p=u.get(Ot.FRAGMENT_MAIN_IMAGE)||"",m=u.get(Ot.VERTEX_HEAD)||"",g=u.get(Ot.VERTEX_MAIN_SUPPORT)||"";const x=new Set,w=new Set;if(o&&(d+=`	${i}MainUv(UV);
`,t.uvTransformation=!0),r!==null&&/mainSupport/.test(r)){const E=/mainSupport *\([\w\s]*?uv\s*?\)/.test(r);g+=`	${i}MainSupport(`,g+=E?`vUv);
`:`);
`;for(const M of r.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const T of M[1].split(/\s*,\s*/))t.varyings.add(T),x.add(T),w.add(T);for(const M of r.matchAll(c))w.add(M[1])}for(const E of n.matchAll(c))w.add(E[1]);for(const E of e.defines.keys())w.add(E.replace(/\([\w\s,]*\)/g,""));for(const E of e.uniforms.keys())w.add(E);w.delete("while"),w.delete("for"),w.delete("if"),e.uniforms.forEach((E,M)=>t.uniforms.set(i+M.charAt(0).toUpperCase()+M.slice(1),E)),e.defines.forEach((E,M)=>t.defines.set(i+M.charAt(0).toUpperCase()+M.slice(1),E));const y=new Map([["fragment",n],["vertex",r]]);c_(i,w,t.defines),c_(i,w,y),n=y.get("fragment"),r=y.get("vertex");const _=e.blendMode;if(t.blendModes.set(_.blendFunction,_),s){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(p+=e.inputColorSpace===Ht?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==zi?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);const E=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;p+=`${i}MainImage(color0, UV, `,t.attributes&Mr.DEPTH&&E.test(n)&&(p+="depth, ",t.readDepth=!0),p+=`color1);
	`;const M=i+"BlendOpacity";t.uniforms.set(M,_.opacity),p+=`color0 = blend${_.blendFunction}(color0, color1, ${M});

	`,h+=`uniform float ${M};

`}if(h+=n+`
`,r!==null&&(m+=r+`
`),u.set(Ot.FRAGMENT_HEAD,h),u.set(Ot.FRAGMENT_MAIN_UV,d),u.set(Ot.FRAGMENT_MAIN_IMAGE,p),u.set(Ot.VERTEX_HEAD,m),u.set(Ot.VERTEX_MAIN_SUPPORT,g),e.extensions!==null)for(const E of e.extensions)t.extensions.add(E)}}var TP=class extends oi{constructor(i,...e){super("EffectPass"),this.fullscreenMaterial=new wP(null,null,null,i),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(i){for(const e of this.effects)e.mainScene=i}set mainCamera(i){this.fullscreenMaterial.copyCameraSettings(i);for(const e of this.effects)e.mainCamera=i}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(i){this.fullscreenMaterial.encodeOutput=i}get dithering(){return this.fullscreenMaterial.dithering}set dithering(i){const e=this.fullscreenMaterial;e.dithering=i,e.needsUpdate=!0}setEffects(i){for(const e of this.effects)e.removeEventListener("change",this.listener);this.effects=i.sort((e,t)=>t.attributes-e.attributes);for(const e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){const i=new vR;let e=0;for(const o of this.effects)if(o.blendMode.blendFunction===St.DST)i.attributes|=o.getAttributes()&Mr.DEPTH;else{if(i.attributes&o.getAttributes()&Mr.CONVOLUTION)throw new Error(`Convolution effects cannot be merged (${o.name})`);EP("e"+e++,o,i)}let t=i.shaderParts.get(Ot.FRAGMENT_HEAD),n=i.shaderParts.get(Ot.FRAGMENT_MAIN_IMAGE),r=i.shaderParts.get(Ot.FRAGMENT_MAIN_UV);const s=/\bblend\b/g;for(const o of i.blendModes.values())t+=o.getShaderCode().replace(s,`blend${o.blendFunction}`)+`
`;i.attributes&Mr.DEPTH?(i.readDepth&&(n=`float depth = readDepth(UV);

	`+n),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,i.colorSpace===Ht&&(n+=`color0 = sRGBToLinear(color0);
	`),i.uvTransformation?(r=`vec2 transformedUv = vUv;
`+r,i.defines.set("UV","transformedUv")):i.defines.set("UV","vUv"),i.shaderParts.set(Ot.FRAGMENT_HEAD,t),i.shaderParts.set(Ot.FRAGMENT_MAIN_IMAGE,n),i.shaderParts.set(Ot.FRAGMENT_MAIN_UV,r);for(const[o,c]of i.shaderParts)c!==null&&i.shaderParts.set(o,c.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(i)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(i,e=Qr){this.fullscreenMaterial.depthBuffer=i,this.fullscreenMaterial.depthPacking=e;for(const t of this.effects)t.setDepthTexture(i,e)}render(i,e,t,n,r){for(const s of this.effects)s.update(i,e,n);if(!this.skipRendering||this.renderToScreen){const s=this.fullscreenMaterial;s.inputBuffer=e.texture,s.time+=n*this.timeScale,i.setRenderTarget(this.renderToScreen?null:t),i.render(this.scene,this.camera)}}setSize(i,e){this.fullscreenMaterial.setSize(i,e);for(const t of this.effects)t.setSize(i,e)}initialize(i,e,t){this.renderer=i;for(const n of this.effects)n.initialize(i,e,t);this.updateMaterial(),t!==void 0&&t!==mn&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const i of this.effects)i.removeEventListener("change",this.listener),i.dispose()}handleEvent(i){switch(i.type){case"change":this.recompile();break}}},bP=class extends oi{constructor(i,e,{renderTarget:t,resolutionScale:n=1,width:r=Vn.AUTO_SIZE,height:s=Vn.AUTO_SIZE,resolutionX:o=r,resolutionY:c=s}={}){super("NormalPass"),this.needsSwap=!1,this.renderPass=new Yy(i,e,new om);const u=this.renderPass;u.ignoreBackground=!0,u.skipShadowMapUpdate=!0;const h=u.getClearPass();h.overrideClearColor=new Ae(7829503),h.overrideClearAlpha=1,this.renderTarget=t,this.renderTarget===void 0&&(this.renderTarget=new rn(1,1,{minFilter:tn,magFilter:tn}),this.renderTarget.texture.name="NormalPass.Target");const d=this.resolution=new Vn(this,o,c,n);d.addEventListener("change",p=>this.setSize(d.baseWidth,d.baseHeight))}set mainScene(i){this.renderPass.mainScene=i}set mainCamera(i){this.renderPass.mainCamera=i}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}render(i,e,t,n,r){const s=this.renderToScreen?null:this.renderTarget;this.renderPass.render(i,s,s)}setSize(i,e){const t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height)}};const AP=W.createContext(null),u_=i=>(i.getAttributes()&Mr.CONVOLUTION)===Mr.CONVOLUTION,CP=cp.memo(W.forwardRef(({children:i,camera:e,scene:t,resolutionScale:n,enabled:r=!0,renderPriority:s=1,autoClear:o=!0,depthBuffer:c,enableNormalPass:u,stencilBuffer:h,multisampling:d=8,frameBufferType:p=ks},m)=>{const{gl:g,scene:x,camera:w,size:y}=Os(),_=t||x,E=e||w,[M,T,N]=W.useMemo(()=>{const O=J2(),G=new gR(g,{depthBuffer:c,stencilBuffer:h,multisampling:d>0&&O?d:0,frameBufferType:p});G.addPass(new Yy(_,E));let A=null,C=null;return u&&(C=new bP(_,E),C.enabled=!1,G.addPass(C),n!==void 0&&O&&(A=new _P({normalBuffer:C.texture,resolutionScale:n}),A.enabled=!1,G.addPass(A))),[G,C,A]},[E,g,c,h,d,p,_,u,n]);W.useEffect(()=>M==null?void 0:M.setSize(y.width,y.height),[M,y]),xi((O,G)=>{if(r){const A=g.autoClear;g.autoClear=o,h&&!o&&g.clearStencil(),M.render(G),g.autoClear=A}},r?s:0);const P=W.useRef(null);W.useLayoutEffect(()=>{var O;const G=[],A=(O=P.current)==null?void 0:O.__r3f;if(A&&M){const C=A.objects;for(let X=0;X<C.length;X++){const q=C[X];if(q instanceof gh){const ee=[q];if(!u_(q)){let Q=null;for(;(Q=C[X+1])instanceof gh&&!u_(Q);)ee.push(Q),X++}const ue=new TP(E,...ee);G.push(ue)}else q instanceof oi&&G.push(q)}for(const X of G)M==null||M.addPass(X);T&&(T.enabled=!0),N&&(N.enabled=!0)}return()=>{for(const C of G)M==null||M.removePass(C);T&&(T.enabled=!1),N&&(N.enabled=!1)}},[M,i,E,T,N]),W.useEffect(()=>{const O=g.toneMapping;return g.toneMapping=ki,()=>{g.toneMapping=O}},[g]);const I=W.useMemo(()=>({composer:M,normalPass:T,downSamplingPass:N,resolutionScale:n,camera:E,scene:_}),[M,T,N,n,E,_]);return W.useImperativeHandle(m,()=>M,[M]),z.jsx(AP.Provider,{value:I,children:z.jsx("group",{ref:P,children:i})})}));let RP=0;const h_=new WeakMap,Zy=(i,e)=>cp.forwardRef(function({blendFunction:n=e==null?void 0:e.blendFunction,opacity:r=e==null?void 0:e.opacity,...s},o){let c=h_.get(i);if(!c){const d=`@react-three/postprocessing/${i.name}-${RP++}`;ym({[d]:i}),h_.set(i,c=d)}const u=Os(d=>d.camera),h=cp.useMemo(()=>{var d,p;return[...(d=e==null?void 0:e.args)!=null?d:[],...(p=s.args)!=null?p:[{...e,...s}]]},[JSON.stringify(s)]);return z.jsx(c,{camera:u,"blendMode-blendFunction":n,"blendMode-opacity-value":r,...s,ref:o,args:h})}),PP=Zy(pP,{blendFunction:St.ADD}),IP=Zy(yP),Zo=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * snoise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}
`,Cu=`
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,LP=`
uniform float uTime;
uniform float uHover;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${Zo}

void main() {
  vec3 p = normalize(vLocalPos) * 2.2;
  float n1 = fbm(p + vec3(uTime * 0.08, uTime * 0.05, 0.0));
  float n2 = fbm(p * 2.4 - vec3(0.0, uTime * 0.12, uTime * 0.07) + n1);
  float cells = smoothstep(-0.4, 0.8, n2);

  vec3 color = mix(uColorB, uColorA, cells);
  color = mix(color, uColorC, smoothstep(0.55, 1.0, n2));

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.5);
  color += uColorA * fresnel * 1.05;

  gl_FragColor = vec4(color * (1.45 + uHover * 0.3), 1.0);
}
`,UP=`
uniform float uTime;
uniform float uHover;
uniform float uGas;
uniform float uSeed;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${Zo}

void main() {
  vec3 p = normalize(vLocalPos);
  vec3 seedOffset = vec3(uSeed * 13.1, uSeed * 7.3, uSeed * 3.7);

  float rocky = fbm(p * 2.6 + seedOffset + uTime * 0.01);
  float rockyMask = smoothstep(-0.15, 0.35, rocky);
  vec3 rockyColor = mix(uColorB, uColorA, rockyMask);
  rockyColor = mix(rockyColor, uColorC, smoothstep(0.45, 0.8, rocky) * 0.6);

  float turbulence = fbm(p * 3.0 + seedOffset + vec3(uTime * 0.05, 0.0, 0.0));
  float bands = sin(p.y * 14.0 + turbulence * 3.2 + uSeed);
  float bandMask = smoothstep(-1.0, 1.0, bands);
  vec3 gasColor = mix(uColorB, uColorA, bandMask);
  gasColor = mix(gasColor, uColorC, smoothstep(0.7, 1.0, bandMask) * 0.5);

  vec3 surface = mix(rockyColor, gasColor, uGas);

  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(vNormal, lightDir), 0.0);
  float lit = 0.1 + diffuse * 0.85;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 3.0);

  vec3 color = surface * lit;
  color += uGlow * fresnel * (0.4 + uHover * 0.8);
  color += surface * uHover * 0.2;

  gl_FragColor = vec4(color, 1.0);
}
`,DP=`
uniform float uTime;
uniform float uHover;
uniform float uSeed;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${Zo}

void main() {
  vec3 p = normalize(vLocalPos);
  vec3 seedOffset = vec3(uSeed * 9.1, uSeed * 4.7, uSeed * 2.3);

  float continent = fbm(p * 1.55 + seedOffset);
  float ridges = fbm(p * 3.6 + seedOffset.zyx);
  float detail = fbm(p * 7.5 + seedOffset + uTime * 0.012);
  float height = continent * 0.66 + ridges * 0.26 + detail * 0.08;

  float lat = abs(p.y);
  float snowLine = mix(0.28, -0.02, smoothstep(0.2, 0.82, lat));
  float snow = smoothstep(snowLine, snowLine + 0.14, height);
  snow = max(snow, smoothstep(0.58, 0.86, lat));
  float rock = smoothstep(snowLine - 0.1, snowLine + 0.02, height) * (1.0 - snow);

  float lake = (1.0 - smoothstep(-0.28, -0.04, height)) * (1.0 - smoothstep(0.28, 0.55, lat));
  float forest = smoothstep(-0.04, 0.1, height) * (1.0 - smoothstep(snowLine - 0.08, snowLine + 0.04, height));
  forest *= 1.0 - lake;

  vec3 snowCol = mix(uColorC, vec3(0.8, 0.9, 0.96), 0.28 + detail * 0.1);
  vec3 forestCol = mix(uColorB, uColorA, smoothstep(-0.25, 0.55, detail));
  vec3 rockCol = vec3(0.45, 0.44, 0.42);
  vec3 lakeCol = mix(vec3(0.04, 0.16, 0.28), vec3(0.2, 0.5, 0.58), 0.45 + detail * 0.2);

  vec3 land = forestCol;
  land = mix(land, rockCol, rock);
  land = mix(land, snowCol, snow);
  vec3 surface = mix(land, lakeCol, lake);

  vec3 n = normalize(vNormal);
  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(n, lightDir), 0.0);
  float lit = 0.18 + diffuse * 0.92;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, n), 0.0, 1.0), 2.6);
  float spec = pow(max(dot(reflect(-lightDir, n), viewDir), 0.0), 42.0);

  vec3 color = surface * lit;
  color += vec3(0.75, 0.9, 1.0) * spec * lake * 1.6;
  color += snowCol * snow * diffuse * 0.12;
  color += uGlow * fresnel * (0.22 + uHover * 0.5);
  color += surface * uHover * 0.1;

  gl_FragColor = vec4(color, 1.0);
}
`,NP=`
uniform float uTime;
uniform float uHover;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${Zo}

void main() {
  vec3 p = normalize(vLocalPos);
  float waves = fbm(p * 3.4 + vec3(uTime * 0.18, uTime * 0.09, 0.0));
  float ripples = fbm(p * 8.0 - vec3(0.0, uTime * 0.22, uTime * 0.11) + waves);
  float foam = smoothstep(0.35, 0.85, ripples);

  vec3 deep = uColorB;
  vec3 mid = uColorA;
  vec3 hot = uColorC;
  vec3 surface = mix(deep, mid, waves * 0.5 + 0.5);
  surface = mix(surface, hot, foam * 0.55);

  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(normalize(vNormal), lightDir), 0.0);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.2);
  float specular = pow(max(dot(reflect(-lightDir, normalize(vNormal)), viewDir), 0.0), 48.0);

  vec3 color = surface * (0.22 + diffuse * 0.95);
  color += uGlow * fresnel * (1.1 + uHover * 1.4);
  color += vec3(0.75, 0.95, 1.0) * specular * (0.55 + uHover * 0.7);
  color += hot * foam * 0.2;

  gl_FragColor = vec4(color, 1.0);
}
`,OP=`
uniform vec3 uGlow;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vWorldPos;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float glow = pow(max(0.0, 0.5 - dot(vNormal, viewDir)), 3.0) * uIntensity;
  gl_FragColor = vec4(uGlow * glow, 1.0);
}
`,FP=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,BP=`
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
${Zo}

void main() {
  vec2 centered = vUv - 0.5;
  float dist = length(centered) * 2.0;
  vec2 dir = centered / max(length(centered), 1e-4);
  float flicker = snoise(vec3(dir * 2.0, uTime * 0.3)) * 0.12;
  float glow = 1.0 - smoothstep(0.18, 1.0, dist + flicker);
  glow = pow(clamp(glow, 0.0, 1.0), 2.4);
  gl_FragColor = vec4(uColor * glow * 1.05, glow * 0.85);
}
`,zP=`
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uInner;
uniform float uOuter;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

float hash(float n) { return fract(sin(n) * 43758.5453); }

void main() {
  float r = (length(vLocalPos.xy) - uInner) / (uOuter - uInner);
  float bands = hash(floor(r * 40.0)) * 0.6 + 0.4;
  float edge = smoothstep(0.0, 0.08, r) * (1.0 - smoothstep(0.85, 1.0, r));
  float gap = 1.0 - smoothstep(0.55, 0.58, r) * (1.0 - smoothstep(0.61, 0.64, r));
  vec3 color = mix(uColorA, uColorB, r);
  float alpha = bands * edge * gap * 0.75;
  gl_FragColor = vec4(color * 0.9, alpha);
}
`,kP=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,HP=`
uniform float uTime;
varying vec3 vDir;
${Zo}

void main() {
  vec3 p = vDir * 1.6;
  float n = fbm(p + vec3(0.0, uTime * 0.004, 0.0));
  float n2 = fbm(p * 2.0 + n * 1.5 + 4.0);

  vec3 deep = vec3(0.001, 0.002, 0.008);
  vec3 navy = vec3(0.004, 0.016, 0.045);
  vec3 blue = vec3(0.01, 0.045, 0.11);
  vec3 teal = vec3(0.01, 0.06, 0.1);

  vec3 color = deep;
  color = mix(color, navy, smoothstep(0.0, 0.75, n) * 0.55);
  color = mix(color, blue, smoothstep(0.25, 0.95, n2) * 0.28);
  color = mix(color, teal, smoothstep(0.5, 1.0, n * n2 * 1.4) * 0.12);

  gl_FragColor = vec4(color, 1.0);
}
`,Mu=1.5,VP=({system:i,hovered:e,onHover:t})=>{const n=W.useRef(null),r=W.useRef(null),s=W.useRef(null),o=W.useRef(0),c=e===ii.id,u=W.useMemo(()=>({uTime:{value:0},uHover:{value:0},uColorA:{value:new Ae(ii.colors[0])},uColorB:{value:new Ae(ii.colors[1])},uColorC:{value:new Ae(ii.colors[2])}}),[]),h=W.useMemo(()=>({uTime:{value:0},uColor:{value:new Ae("#ff9a3c")}}),[]);return W.useEffect(()=>{const d=n.current;if(d)return i.registry.set(ii.id,d),()=>{i.registry.delete(ii.id)}},[i]),xi((d,p)=>{const m=c?1:0;if(o.current+=(m-o.current)*(1-Math.exp(-p*6)),u.uTime.value=d.clock.elapsedTime,u.uHover.value=o.current,h.uTime.value=d.clock.elapsedTime,r.current&&(r.current.rotation.y+=p*.05),n.current){const g=1+Math.sin(d.clock.elapsedTime*1.4)*.01;n.current.scale.setScalar(g+o.current*.05)}s.current&&s.current.scale.setScalar(1+o.current*.1)}),z.jsxs("group",{ref:n,children:[z.jsxs("mesh",{ref:r,children:[z.jsx("sphereGeometry",{args:[Mu,128,128]}),z.jsx("shaderMaterial",{vertexShader:Cu,fragmentShader:LP,uniforms:u,toneMapped:!1})]}),z.jsx(tR,{children:z.jsxs("mesh",{ref:s,raycast:()=>null,children:[z.jsx("planeGeometry",{args:[Mu*5.4,Mu*5.4]}),z.jsx("shaderMaterial",{vertexShader:FP,fragmentShader:BP,uniforms:h,blending:pi,transparent:!0,depthWrite:!1,toneMapped:!1})]})}),z.jsxs("mesh",{onPointerOver:d=>{d.stopPropagation(),t(ii.id)},onPointerMove:d=>{d.stopPropagation(),e!==ii.id&&t(ii.id)},onPointerOut:()=>{e===ii.id&&t(null)},children:[z.jsx("sphereGeometry",{args:[Mu*1.6,16,16]}),z.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1})]})]})},d_=192,f_=36,GP=({planet:i,system:e,index:t,hovered:n,selected:r,onHover:s,onSelect:o})=>{const c=W.useRef(null),u=W.useRef(null),h=W.useRef(null),d=W.useRef(null),p=W.useRef(null),m=W.useRef(null),g=W.useRef(null),x=W.useRef(null),w=W.useRef(0),y=W.useRef(0),_=W.useRef(.22),E=W.useRef(1.35),M=W.useRef(i.phase),T=n===i.id,N=r===i.id,P=n==="sun",I=T||N||P,O=W.useMemo(()=>({uTime:{value:0},uHover:{value:0},uGas:{value:i.surface==="gas"?1:0},uSeed:{value:t*1.7+.3},uColorA:{value:new Ae(i.colors[0])},uColorB:{value:new Ae(i.colors[1])},uColorC:{value:new Ae(i.colors[2])},uGlow:{value:new Ae(i.glow)}}),[i,t]),G=W.useMemo(()=>({uGlow:{value:new Ae(i.glow)},uIntensity:{value:i.surface==="ocean"?1.1:.55}}),[i]),A=i.surface==="ocean"?NP:i.surface==="alpine"?DP:UP,C=W.useMemo(()=>({uColorA:{value:new Ae(i.colors[2])},uColorB:{value:new Ae(i.colors[0])},uInner:{value:i.size*1.4},uOuter:{value:i.size*2.15}}),[i]),X=W.useMemo(()=>Array.from({length:d_+1},(U,V)=>{const H=V/d_*Math.PI*2;return[Math.cos(H)*i.orbitRadius,0,Math.sin(H)*i.orbitRadius]}),[i.orbitRadius]),q=W.useMemo(()=>{const U=[],V=i.orbitRadius;for(let H=0;H<f_;H++){const te=H/f_*Math.PI*2,ve=H%3===0,Se=V-(ve?.14:.07),$=V+(ve?.14:.07),oe=Math.cos(te),_e=Math.sin(te);U.push([oe*Se,0,_e*Se],[oe*$,0,_e*$])}return U},[i.orbitRadius]);W.useEffect(()=>{const U=c.current;if(U)return e.registry.set(i.id,U),()=>{e.registry.delete(i.id)}},[i.id,e]),xi((U,V)=>{if(!c.current||!u.current)return;const H=i.phase+e.clock.current*i.speed;c.current.position.set(Math.cos(H)*i.orbitRadius,Math.sin(H*2)*.12,Math.sin(H)*i.orbitRadius),u.current.rotation.y+=V*(.15+i.speed*.4);const te=T||N?1:0;w.current+=(te-w.current)*(1-Math.exp(-V*8));const ve=1+w.current*.18;c.current.scale.setScalar(ve),I&&(_.current=P?.06:.24,E.current=P?1.05:1.65);const Se=I?1:0,$=I?4.2:5.5;y.current+=(Se-y.current)*(1-Math.exp(-V*$));const oe=y.current,_e=oe>.01,ye=!P&&(T||N);if(d.current){const Te=d.current.material;Te.transparent=!0,Te.opacity=oe*_.current*.28,Te.linewidth=6.5+E.current*1.4*oe,Te.needsUpdate=!0,d.current.visible=_e}if(p.current){const Te=p.current.material;Te.transparent=!0,Te.opacity=oe*_.current*.5,Te.linewidth=2.8+E.current*oe,Te.needsUpdate=!0,p.current.visible=_e}if(m.current){const Te=m.current.material;Te.transparent=!0,Te.opacity=oe*_.current*(ye?.95:.7),Te.linewidth=.65+E.current*.5*oe,Te.dashOffset-=V*(P?.18:.55),Te.needsUpdate=!0,m.current.visible=_e}if(g.current){const Te=g.current.material,Ke=ye?oe:oe*.35;Te.transparent=!0,Te.opacity=Ke*_.current*.7,Te.linewidth=1.1,Te.needsUpdate=!0,g.current.visible=Ke>.02}if(x.current){const Te=.7+Math.sin(U.clock.elapsedTime*5.5)*.3;M.current+=V*(ye?1.15:.55);const Ke=M.current;x.current.position.set(Math.cos(Ke)*i.orbitRadius,0,Math.sin(Ke)*i.orbitRadius),x.current.scale.setScalar(oe*Te*(ye?1:.65));const nt=x.current.material;nt.opacity=oe*.85*Te,x.current.visible=_e}O.uTime.value=U.clock.elapsedTime,O.uHover.value=w.current;const Ze=i.surface==="ocean"?1.1:.55;G.uIntensity.value=Ze+w.current*.9,h.current&&(h.current.rotation.y=U.clock.elapsedTime*.8)});const ee=U=>{U.stopPropagation(),s(i.id)},ue=U=>{U.stopPropagation(),n!==i.id&&s(i.id)},Q=()=>{n===i.id&&s(null)},pe=U=>{U.stopPropagation(),!(U.delta>6)&&o(i.id)};return z.jsxs("group",{rotation:[i.tilt,0,i.tilt*.5],children:[z.jsx(Su,{ref:d,points:X,color:i.glow,lineWidth:7,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,frustumCulled:!1,blending:pi}),z.jsx(Su,{ref:p,points:X,color:i.glow,lineWidth:3.2,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,frustumCulled:!1,blending:pi}),z.jsx(Su,{ref:m,points:X,color:"#eafcff",lineWidth:1,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,frustumCulled:!1,blending:pi,dashed:!0,dashSize:.42,gapSize:.28}),z.jsx(Su,{ref:g,points:q,color:i.glow,lineWidth:1.1,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,frustumCulled:!1,blending:pi,segments:!0}),z.jsxs("mesh",{ref:x,raycast:()=>null,visible:!1,children:[z.jsx("sphereGeometry",{args:[.07,12,12]}),z.jsx("meshBasicMaterial",{color:"#f4ffff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:pi})]}),z.jsxs("group",{ref:c,children:[z.jsxs("mesh",{ref:u,children:[z.jsx("sphereGeometry",{args:[i.size,96,96]}),z.jsx("shaderMaterial",{vertexShader:Cu,fragmentShader:A,uniforms:O,toneMapped:i.surface!=="ocean"})]}),z.jsxs("mesh",{scale:1.28,children:[z.jsx("sphereGeometry",{args:[i.size,64,64]}),z.jsx("shaderMaterial",{vertexShader:Cu,fragmentShader:OP,uniforms:G,side:ln,blending:pi,transparent:!0,depthWrite:!1})]}),z.jsxs("mesh",{onPointerOver:ee,onPointerMove:ue,onPointerOut:Q,onClick:pe,children:[z.jsx("sphereGeometry",{args:[Math.max(i.size*1.8,.8),16,16]}),z.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1})]}),i.rings&&z.jsxs("mesh",{rotation:[-Math.PI/2.4,.2,0],children:[z.jsx("ringGeometry",{args:[i.size*1.4,i.size*2.15,128]}),z.jsx("shaderMaterial",{vertexShader:Cu,fragmentShader:zP,uniforms:C,side:zn,transparent:!0,depthWrite:!1})]}),i.moon&&z.jsx("group",{ref:h,rotation:[.35,0,0],children:z.jsxs("mesh",{position:[i.size*1.7,0,0],children:[z.jsx("sphereGeometry",{args:[i.size*.2,32,32]}),z.jsx("meshStandardMaterial",{color:"#d5e3ee",roughness:.85})]})})]})]})},p_=({system:i,inner:e,outer:t,count:n=900})=>{const r=W.useRef(null),s=W.useRef(null),o=W.useMemo(()=>Array.from({length:n},()=>{const c=Math.random()*Math.PI*2,u=e+Math.pow(Math.random(),.8)*(t-e);return{position:[Math.cos(c)*u,(Math.random()-.5)*.35,Math.sin(c)*u],rotation:[Math.random()*6,Math.random()*6,Math.random()*6],scale:.015+Math.pow(Math.random(),3)*.07}}),[n,e,t]);return W.useLayoutEffect(()=>{if(!s.current)return;const c=new Ct;o.forEach((u,h)=>{c.position.set(...u.position),c.rotation.set(...u.rotation),c.scale.setScalar(u.scale),c.updateMatrix(),s.current.setMatrixAt(h,c.matrix)}),s.current.instanceMatrix.needsUpdate=!0},[o]),xi((c,u)=>{r.current&&(r.current.rotation.y+=u*.025*i.timeScale.current)}),z.jsx("group",{ref:r,rotation:[.03,0,0],children:z.jsxs("instancedMesh",{ref:s,args:[void 0,void 0,n],raycast:()=>null,children:[z.jsx("icosahedronGeometry",{args:[1,0]}),z.jsx("meshStandardMaterial",{color:"#9c93b8",roughness:.95,flatShading:!0})]})})},WP=()=>{const i=W.useMemo(()=>({uTime:{value:0}}),[]);return xi(e=>{i.uTime.value=e.clock.elapsedTime}),z.jsxs("mesh",{raycast:()=>null,children:[z.jsx("sphereGeometry",{args:[220,48,48]}),z.jsx("shaderMaterial",{vertexShader:kP,fragmentShader:HP,uniforms:i,side:ln,depthWrite:!1})]})},m_=6,XP=38,jP=1.4,qP=new D(0,1,0),YP=`
varying float vAlong;
void main() {
  vAlong = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ZP=`
uniform float uOpacity;
varying float vAlong;
void main() {
  float a = clamp(vAlong, 0.0, 1.0);
  float glow = a * a * uOpacity;
  gl_FragColor = vec4(vec3(0.8, 0.97, 1.0) * glow * 1.5, glow);
}
`,KP=()=>{const i=W.useRef(null),e=W.useRef({active:!1,age:0,cooldown:2.5,from:new D,direction:new D}),t=W.useMemo(()=>new Wn,[]),n=W.useMemo(()=>({uOpacity:{value:0}}),[]);return xi((r,s)=>{const o=i.current;if(!o)return;const c=Math.min(s,.1),u=e.current;if(!u.active){if(o.visible=!1,u.cooldown-=c,u.cooldown>0)return;const d=Math.random()*Math.PI*2;u.from.set(Math.cos(d)*45,8+Math.random()*20,Math.sin(d)*45),u.direction.set((Math.random()-.5)*30,-5+Math.random()*8,(Math.random()-.5)*30).sub(u.from).normalize(),t.setFromUnitVectors(qP,u.direction),o.quaternion.copy(t),u.age=0,u.active=!0}u.age+=c;const h=u.age/jP;o.visible=!0,o.position.copy(u.from).addScaledVector(u.direction,u.age*XP-m_/2),n.uOpacity.value=Math.sin(Math.min(h,1)*Math.PI),h>=1&&(u.active=!1,u.cooldown=3+Math.random()*5)}),z.jsxs("mesh",{ref:i,visible:!1,raycast:()=>null,frustumCulled:!1,children:[z.jsx("cylinderGeometry",{args:[.035,0,m_,6,1,!0]}),z.jsx("shaderMaterial",{vertexShader:YP,fragmentShader:ZP,uniforms:n,blending:pi,transparent:!0,depthWrite:!1,toneMapped:!1})]})},g_=45,v_=420,JP=16,QP=52,$P=58,e3=72,t3=14,n3=17,i3=22,__=i=>{const e=Rn.clamp(i,0,1);if(e<.58){const n=e/.58;return .16*n*n}const t=(e-.58)/.42;return .16+.84*(t*t*(2.2-1.2*t))},r3=({phase:i,hovered:e,selected:t,selectedRadius:n,system:r,onSelect:s,onDiveComplete:o,onReturnComplete:c})=>{const u=Os(U=>U.camera),h=Os(U=>U.gl),d=Os(U=>U.size),p=W.useRef({theta:.5,phi:1.12,dragging:!1,lastX:0,lastY:0,velocity:0}),m=W.useRef(new D),g=W.useRef(new vm),x=W.useRef(new D),w=W.useRef(new D),y=W.useRef(new D),_=W.useRef(new D),E=W.useRef(new D),M=W.useRef(!0),T=W.useRef(0),N=W.useRef(0),P=W.useRef(0),I=W.useRef(0),O=W.useRef(null),G=W.useRef(!1),A=W.useRef(i),C=W.useRef(e),X=W.useRef(s);A.current=i,C.current=e,X.current=s;const q=d.width<d.height,ee=d.width<1100,ue=q?e3:ee?$P:QP,Q=q?i3:ee?n3:t3,pe=(U,V)=>{var Te;const{theta:H,phi:te}=p.current,ve=Math.max(r.scroll.current,0),Se=Rn.smootherstep(Rn.clamp(ve/VS,0,1),0,1);P.current=Se;const $=Se>.02?0:I.current,oe=O.current,_e=oe?r.registry.get(oe):void 0;if(_e&&$>.001){_e.getWorldPosition(y.current);const Ke=((Te=up.find(Ce=>Ce.id===oe))==null?void 0:Te.size)??.6,nt=Math.max(Ke*2.8,1.35),me=ue*.92;_.current.copy(u.position).sub(y.current),_.current.lengthSq()<1e-4&&_.current.set(.35,.25,1),_.current.normalize();const F=__($),Re=Rn.lerp(me,nt,F);return x.current.copy(y.current).addScaledVector(_.current,Re),Se>0&&(g.current.set(Rn.lerp(x.current.length(),v_,Se),.86,H),x.current.setFromSpherical(g.current)),w.current.lerpVectors(E.current,y.current,Math.min(1,.2+F*.95)),x.current}const ye=Rn.lerp(ue,Q,$),Ze=Rn.clamp(te-V*.08,.5,1.48);return g.current.set(Rn.lerp(ye,v_,Se),Rn.lerp(Ze,.86,Se),H+U*.12*(1-Se*.7)+Se*.4),w.current.set(0,Rn.lerp(0,6,Se),0),x.current.setFromSpherical(g.current)};return W.useEffect(()=>{const U=h.domElement,V=p.current,H=$=>{V.dragging=!0,V.lastX=$.clientX,V.lastY=$.clientY},te=$=>{if(!V.dragging)return;const oe=$.clientX-V.lastX,_e=$.clientY-V.lastY;V.lastX=$.clientX,V.lastY=$.clientY,V.velocity=-oe*.005,V.theta+=V.velocity,$.pointerType==="mouse"&&(V.phi=Rn.clamp(V.phi-_e*.004,.5,1.48))},ve=()=>{V.dragging=!1},Se=$=>{if(A.current!=="orbit"||window.scrollY>8||Math.abs($.deltaY)<.4)return;const oe=$.deltaY<0,_e=C.current,Ze=!!O.current?I.current<.58?.00135:.0046:.0028,Te=Math.abs($.deltaY)*Ze;if(oe&&I.current<1){$.preventDefault(),$.stopPropagation(),!O.current&&_e&&_e!=="sun"&&r.registry.has(_e)&&(O.current=_e,G.current=!0),I.current=Math.min(1,I.current+Te);return}!oe&&I.current>0&&($.preventDefault(),$.stopPropagation(),I.current=Math.max(0,I.current-Te),I.current<=.001&&(I.current=0,O.current=null,G.current=!1))};return U.addEventListener("pointerdown",H),window.addEventListener("wheel",Se,{passive:!1,capture:!0}),window.addEventListener("pointermove",te),window.addEventListener("pointerup",ve),window.addEventListener("pointercancel",ve),()=>{U.removeEventListener("pointerdown",H),window.removeEventListener("wheel",Se,!0),window.removeEventListener("pointermove",te),window.removeEventListener("pointerup",ve),window.removeEventListener("pointercancel",ve)}},[h]),W.useEffect(()=>{if(i!=="diving"||!t)return;const U=r.registry.get(t);if(!U)return;u.near=.05,u.far=800,u.updateProjectionMatrix();const V=u.position.clone(),H=m.current.clone(),te=u.fov,ve=new D,Se=new D,$=new D,oe={k:0};let _e=!1;const ye=t==="abyss",Ze=n*(ye?-.45:-.25),Te=ye?3.2:2.6,Ke=iv.to(oe,{k:1,duration:Te,ease:"power3.in",onUpdate:()=>{U.getWorldPosition(ve),$.copy(V).sub(ve).normalize(),$.y+=ye?.35:.1,$.normalize(),Se.copy(ve).addScaledVector($,Ze);const nt=oe.k<.55?oe.k*.55:.55*.55+Math.pow((oe.k-.55)/.45,1.7)*(1-.55*.55);u.position.lerpVectors(V,Se,nt),m.current.lerpVectors(H,ve,Math.min(1,oe.k*1.5)),u.lookAt(m.current),u.fov=Rn.lerp(te,ye?110:92,Math.pow(oe.k,1.6)),u.updateProjectionMatrix(),!_e&&oe.k>.985&&(_e=!0,o())},onComplete:()=>{_e||(_e=!0,o())}});return()=>{Ke.kill()}},[i,t,n,u,r,o]),W.useEffect(()=>{if(i!=="returning")return;const U=u.position.clone(),V=m.current.clone(),H=u.fov,te={k:0},ve=iv.to(te,{k:1,duration:1.8,delay:.25,ease:"power3.inOut",onUpdate:()=>{const Se=pe(0,0);u.position.lerpVectors(U,Se,te.k),m.current.lerpVectors(V,w.current,te.k),u.lookAt(m.current),u.fov=Rn.lerp(H,g_,te.k),u.updateProjectionMatrix()},onComplete:c});return()=>{ve.kill()}},[i,u,c]),xi((U,V)=>{if(i!=="orbit")return;const H=p.current;H.dragging||(H.velocity*=Math.exp(-V*3),H.theta+=H.velocity+V*.035);const te=pe(U.pointer.x,U.pointer.y),ve=!!O.current&&I.current>.02,Se=ve?__(I.current):0,$=M.current?1.4:ve?Rn.lerp(1.6,9.5,Se):2.5,oe=1-Math.exp(-V*$);u.position.lerp(te,oe),m.current.lerp(w.current,oe),u.lookAt(m.current);const _e=Math.abs(r.scroll.current-T.current)/Math.max(V,.001);if(T.current=r.scroll.current,r.scroll.current>.04&&(I.current+=(0-I.current)*(1-Math.exp(-V*6)),I.current<.02&&(I.current=0,O.current=null,G.current=!1)),G.current&&O.current&&I.current>=.985){const Te=O.current;G.current=!1,O.current=null,I.current=0,X.current(Te);return}const ye=Math.min(_e*7,JP);N.current+=(ye-N.current)*(1-Math.exp(-V*4)),u.fov=g_+N.current*(1-P.current*.65);const Ze=u.position.length();u.near=Math.max(.15,Ze/600),u.far=Math.max(900,Ze*14),u.updateProjectionMatrix(),M.current&&u.position.distanceTo(te)<1.5&&(M.current=!1)}),null},wu=()=>null,s3=[{position:[132,8,-28],scale:.95,sun:"#ffb15a",tilt:.5,planets:[{orbit:2.3,size:.22,color:"#f4d7b0",speed:.46,phase:.4},{orbit:3.5,size:.36,color:"#7ec8ff",speed:.3,phase:1.7},{orbit:5,size:.26,color:"#e7b1ff",speed:.2,phase:3.1},{orbit:6.5,size:.18,color:"#d9fff2",speed:.13,phase:4.4}]},{position:[-118,-10,64],scale:1.08,sun:"#ff7ac6",tilt:-.35,planets:[{orbit:2.1,size:.2,color:"#ffd0ea",speed:.52,phase:2.2},{orbit:3.4,size:.32,color:"#9ad7ff",speed:.28,phase:.6},{orbit:4.8,size:.42,color:"#ffe1a8",speed:.18,phase:4.8},{orbit:6.3,size:.16,color:"#ffffff",speed:.12,phase:1.1}]},{position:[48,16,168],scale:.72,sun:"#8af3ff",tilt:.7,planets:[{orbit:2.2,size:.24,color:"#d7fbff",speed:.4,phase:1.2},{orbit:3.7,size:.3,color:"#c9b6ff",speed:.24,phase:3.4},{orbit:5.4,size:.2,color:"#fff4d2",speed:.15,phase:5.2}]},{position:[-78,12,-156],scale:.82,sun:"#d2b4ff",tilt:.25,planets:[{orbit:2,size:.18,color:"#efe4ff",speed:.55,phase:.8},{orbit:3.2,size:.28,color:"#ffb7d5",speed:.33,phase:2.5},{orbit:4.6,size:.34,color:"#9ee7ff",speed:.2,phase:4},{orbit:6.1,size:.15,color:"#fff",speed:.11,phase:5.5}]},{position:[188,-14,96],scale:.64,sun:"#ffd27a",tilt:-.55,planets:[{orbit:2.4,size:.22,color:"#fff1cc",speed:.42,phase:2.8},{orbit:3.8,size:.3,color:"#8af3ff",speed:.26,phase:.3},{orbit:5.5,size:.18,color:"#ffb3c7",speed:.16,phase:4.6}]}],o3=({spec:i})=>{const e=W.useRef(null);return xi(({clock:t})=>{const n=e.current;if(!n)return;const r=t.elapsedTime;i.planets.forEach((s,o)=>{const c=n.children[o];if(!c)return;const u=r*s.speed+s.phase;c.position.set(Math.cos(u)*s.orbit,0,Math.sin(u)*s.orbit)})}),z.jsxs("group",{position:i.position,scale:i.scale,rotation:[i.tilt,.4,0],children:[z.jsxs("mesh",{raycast:wu,children:[z.jsx("sphereGeometry",{args:[1.15,20,20]}),z.jsx("meshBasicMaterial",{color:i.sun,toneMapped:!1})]}),z.jsxs("mesh",{raycast:wu,children:[z.jsx("sphereGeometry",{args:[2.7,18,18]}),z.jsx("meshBasicMaterial",{color:i.sun,transparent:!0,opacity:.2,blending:pi,depthWrite:!1,toneMapped:!1})]}),i.planets.map(t=>z.jsxs("mesh",{rotation:[-Math.PI/2,0,0],raycast:wu,children:[z.jsx("ringGeometry",{args:[t.orbit-.018,t.orbit+.018,72]}),z.jsx("meshBasicMaterial",{color:"#ffffff",transparent:!0,opacity:.2,side:zn,depthWrite:!1})]},t.orbit)),z.jsx("group",{ref:e,children:i.planets.map(t=>z.jsxs("mesh",{raycast:wu,children:[z.jsx("sphereGeometry",{args:[t.size,12,12]}),z.jsx("meshBasicMaterial",{color:t.color,toneMapped:!1})]},t.orbit))})]})},a3=()=>z.jsx("group",{children:s3.map(i=>z.jsx(o3,{spec:i},i.sun+i.position.join(",")))}),l3=.85,c3=({phase:i,system:e,hovered:t,selected:n,onHover:r,onSelect:s,onDiveComplete:o,onReturnComplete:c})=>{var p;const u=((p=up.find(m=>m.id===n))==null?void 0:p.size)??1,h=W.useRef(null);xi((m,g)=>{var y;(y=h.current)==null||y.position.copy(m.camera.position).multiplyScalar(l3);const x=i==="orbit"?t?.12:1:0,w=i==="diving"?5:2;e.timeScale.current+=(x-e.timeScale.current)*(1-Math.exp(-g*w)),e.clock.current+=g*e.timeScale.current});const d={hovered:t,selected:n,onHover:r,onSelect:s};return z.jsxs(z.Fragment,{children:[z.jsx("color",{attach:"background",args:["#000208"]}),z.jsx("ambientLight",{intensity:.07}),z.jsx("pointLight",{position:[0,0,0],intensity:2.2,decay:0,color:"#ffd9a8"}),z.jsxs("group",{ref:h,children:[z.jsx(WP,{}),z.jsx(sR,{radius:90,depth:70,count:5200,factor:3.2,saturation:.04,fade:!0,speed:.4})]}),z.jsx(o_,{count:70,scale:[26,6,26],size:1.7,speed:.18,opacity:.22,color:"#4a9fd4"}),z.jsx(o_,{count:28,scale:[8,4,8],size:2.2,speed:.25,opacity:.28,color:"#e0a060"}),z.jsx(KP,{}),z.jsx(VP,{system:e,hovered:t,onHover:r}),up.map((m,g)=>z.jsx(GP,{planet:m,index:g,system:e,...d},m.id)),z.jsx(p_,{system:e,inner:8.6,outer:9.5}),z.jsx(p_,{system:e,inner:13,outer:13.8,count:480}),z.jsx(a3,{}),z.jsx(r3,{phase:i,hovered:t,selected:n,selectedRadius:u,system:e,onSelect:s,onDiveComplete:o,onReturnComplete:c}),z.jsxs(CP,{children:[z.jsx(PP,{mipmapBlur:!0,luminanceThreshold:.88,intensity:1.05,radius:.7}),z.jsx(IP,{offset:.2,darkness:.88})]})]})},Ky={sv:{back:"Tillbaka till rymden",descend:"Ner från toppen",range:"Projektberg",zoom:"Zooma till",summit:"på toppen"},en:{back:"Back to space",descend:"Down from the peak",range:"Project mountains",zoom:"Zoom to",summit:"on the summit"}},x_=[{body:"M 6 100 L 24 58 L 34 68 L 48 22 L 62 54 L 74 44 L 94 100 Z",shade:"M 48 22 L 62 54 L 74 44 L 94 100 L 48 100 Z",snow:"M 38 40 L 48 22 L 58 42 L 48 38 Z",ridge:"M 34 68 L 48 22 L 62 54"},{body:"M 4 100 L 18 62 L 30 74 L 44 28 L 56 48 L 68 18 L 84 58 L 96 100 Z",shade:"M 68 18 L 84 58 L 96 100 L 68 100 Z",snow:"M 58 34 L 68 18 L 78 42 L 68 36 Z M 38 42 L 44 28 L 50 44 L 44 40 Z",ridge:"M 30 74 L 44 28 L 56 48 L 68 18 L 84 58"},{body:"M 8 100 L 26 52 L 40 66 L 52 14 L 66 48 L 78 34 L 92 100 Z",shade:"M 52 14 L 66 48 L 78 34 L 92 100 L 52 100 Z",snow:"M 42 32 L 52 14 L 64 40 L 52 34 Z",ridge:"M 40 66 L 52 14 L 66 48 L 78 34"},{body:"M 10 100 L 32 46 L 44 60 L 58 20 L 80 56 L 90 100 Z",shade:"M 58 20 L 80 56 L 90 100 L 58 100 Z",snow:"M 48 36 L 58 20 L 70 44 L 58 38 Z",ridge:"M 44 60 L 58 20 L 80 56"},{body:"M 2 100 L 16 70 L 28 82 L 40 40 L 54 58 L 66 24 L 82 62 L 98 100 Z",shade:"M 66 24 L 82 62 L 98 100 L 66 100 Z",snow:"M 56 40 L 66 24 L 76 48 L 66 42 Z",ridge:"M 40 40 L 54 58 L 66 24 L 82 62"}],Na=(i,e,t,n)=>{const r=e-t,s=e-t*.42,o=e-t*.18;return[`M ${i-n*.22} ${e} L ${i-n*.12} ${e-t*.12} L ${i+n*.12} ${e-t*.12} L ${i+n*.22} ${e} Z`,`M ${i-n*.72} ${o} L ${i} ${s} L ${i+n*.72} ${o} Z`,`M ${i-n*.55} ${s+t*.08} L ${i} ${r+t*.22} L ${i+n*.55} ${s+t*.08} Z`,`M ${i-n*.34} ${r+t*.28} L ${i} ${r} L ${i+n*.34} ${r+t*.28} Z`].join(" ")},Tm=(i,e,t,n,r=47,s)=>Array.from({length:i},(o,c)=>{const u=(c+.18)/i*1200+c*17%13-6;if(s!=null&&s(u))return"";const h=t+c*r%n,d=16+c%6*4;return Na(u,e,h,d)}).join(" "),Jy=i=>i>545&&i<710,u3=Tm(58,200,118,62,53,Jy),h3=Tm(48,180,88,48,41,Jy),d3=Tm(40,160,70,38,37),f3=[Na(470,200,136,28),Na(515,200,118,24),Na(780,200,140,28),Na(825,200,122,24)].join(" "),p3=({projects:i,title:e,tagline:t,description:n,closing:r})=>{const s=Ky[vh().lang],[o,c]=W.useState(null),u=o===null?null:i[o],h=o!==null,d=o===null?"0%":`${((i.length-1)/2-o)*16}%`;return z.jsxs("div",{className:`alpine-range ${r?"is-closing":""} ${h?"is-zoomed":""}`,style:{"--pan-x":d,"--focus-i":o??0},children:[z.jsxs("div",{className:"alpine-range__sky","aria-hidden":!0,children:[z.jsx("span",{className:"alpine-range__veil"}),z.jsx("span",{className:"alpine-range__sun"}),z.jsx("span",{className:"alpine-range__cloud alpine-range__cloud--one"}),z.jsx("span",{className:"alpine-range__cloud alpine-range__cloud--two"})]}),z.jsxs("header",{className:"alpine-range__intro",children:[z.jsx("p",{children:t}),z.jsx("h2",{id:"planet-panel-title",children:e}),z.jsx("p",{className:"alpine-range__lead",children:n})]}),h&&z.jsxs("button",{type:"button",className:"alpine-range__descend",onClick:()=>c(null),children:[z.jsx(y_,{"aria-hidden":!0})," ",s.descend]}),z.jsxs("div",{className:"alpine-range__world",children:[z.jsxs("div",{className:"alpine-range__scene",children:[z.jsxs("svg",{className:"alpine-range__far-range",viewBox:"0 0 1440 320",preserveAspectRatio:"none","aria-hidden":!0,children:[z.jsx("path",{fill:"#b7c4c8",d:"M0 320 V210 L90 178 180 206 290 140 410 188 520 118 640 172 760 96 880 160 1000 112 1120 168 1240 128 1340 170 1440 148 V320 Z"}),z.jsx("path",{fill:"#eef3f4",opacity:"0.7",d:"M290 140 340 188 318 168 410 188 360 160 Z M520 118 575 170 548 148 640 172 585 142 Z M760 96 820 158 790 132 880 160 820 128 Z M1000 112 1055 162 1030 140 1120 168 1065 138 Z"})]}),z.jsx("div",{className:"alpine-range__peaks",role:"group","aria-label":s.range,children:i.map((p,m)=>{const g=x_[m%x_.length],x=o===m;return z.jsx("button",{type:"button",className:`alpine-peak ${x?"is-active":""}`,style:{"--peak-i":m},"aria-pressed":x,"aria-label":`${s.zoom} ${p.name}`,tabIndex:h&&!x?-1:0,onClick:()=>c(m),children:z.jsxs("span",{className:"alpine-peak__stack",children:[z.jsxs("svg",{className:"alpine-peak__shape",viewBox:"0 0 100 100","aria-hidden":!0,children:[z.jsx("defs",{children:z.jsxs("linearGradient",{id:`peak-body-${m}`,x1:"0",y1:"0",x2:"1",y2:"1",children:[z.jsx("stop",{offset:"0%",stopColor:"var(--rock-light)"}),z.jsx("stop",{offset:"48%",stopColor:"var(--rock)"}),z.jsx("stop",{offset:"100%",stopColor:"var(--rock-deep)"})]})}),z.jsx("path",{className:"alpine-peak__body",d:g.body,fill:`url(#peak-body-${m})`}),z.jsx("path",{className:"alpine-peak__shade",d:g.shade}),z.jsx("path",{className:"alpine-peak__snowcap",d:g.snow}),z.jsx("path",{className:"alpine-peak__ridge",d:g.ridge})]}),z.jsx("span",{className:"alpine-peak__name",children:p.name})]})},p.name)})}),z.jsx("div",{className:"alpine-range__haze","aria-hidden":!0}),z.jsx("svg",{className:"alpine-range__woods alpine-range__woods--far",viewBox:"0 0 1200 160",preserveAspectRatio:"none","aria-hidden":!0,children:z.jsx("path",{fill:"#3d5a48",d:d3})}),z.jsx("svg",{className:"alpine-range__woods alpine-range__woods--mid",viewBox:"0 0 1200 180",preserveAspectRatio:"none","aria-hidden":!0,children:z.jsx("path",{fill:"#243f32",d:h3})}),z.jsxs("svg",{className:"alpine-range__stream-run",viewBox:"0 0 1440 280",preserveAspectRatio:"none","aria-hidden":!0,children:[z.jsx("defs",{children:z.jsxs("linearGradient",{id:"stream-fill",x1:"0",y1:"0",x2:"0",y2:"1",children:[z.jsx("stop",{offset:"0%",stopColor:"#b7d4da"}),z.jsx("stop",{offset:"55%",stopColor:"#6a949e"}),z.jsx("stop",{offset:"100%",stopColor:"#3a5c64"})]})}),z.jsx("path",{className:"alpine-range__water alpine-range__water--run",fill:"none",stroke:"url(#stream-fill)",strokeWidth:"15",strokeLinecap:"round",strokeLinejoin:"round",d:`M700 40\r
                C740 70 660 95 710 125\r
                C760 155 690 180 725 210\r
                C755 235 705 255 720 280`}),z.jsx("path",{className:"alpine-range__glint alpine-range__glint--run",fill:"none",stroke:"rgba(255,255,255,0.4)",strokeWidth:"4",strokeLinecap:"round",d:`M700 42\r
                C738 72 662 97 710 127\r
                C758 157 692 182 725 212\r
                C752 236 708 256 720 278`})]}),z.jsx("svg",{className:"alpine-range__woods",viewBox:"0 0 1200 200",preserveAspectRatio:"none","aria-hidden":!0,children:z.jsx("path",{fill:"#101f17",d:u3})}),z.jsx("svg",{className:"alpine-range__woods alpine-range__woods--cover",viewBox:"0 0 1200 200",preserveAspectRatio:"none","aria-hidden":!0,children:z.jsx("path",{fill:"#0c1812",d:f3})}),z.jsxs("svg",{className:"alpine-range__shore",viewBox:"0 0 1440 56",preserveAspectRatio:"none","aria-hidden":!0,children:[z.jsx("path",{fill:"#6f7468",d:"M0 56 V18 C80 8 160 28 260 14 360 2 460 24 580 10 700 0 820 22 960 8 1100 -2 1240 18 1440 10 V56 Z"}),z.jsx("path",{fill:"#9a9f92",opacity:"0.5",d:"M0 56 V28 C100 20 220 34 360 24 520 12 680 30 860 18 1060 8 1260 24 1440 16 V56 Z"})]})]}),z.jsxs("div",{className:"alpine-range__lake","aria-hidden":!0,children:[z.jsx("div",{className:"alpine-range__bank-mask"}),z.jsxs("svg",{className:"alpine-range__stream",viewBox:"0 0 1440 200",preserveAspectRatio:"none",children:[z.jsxs("defs",{children:[z.jsxs("linearGradient",{id:"pond-fill",x1:"0",y1:"0",x2:"0",y2:"1",children:[z.jsx("stop",{offset:"0%",stopColor:"#9ebec4"}),z.jsx("stop",{offset:"35%",stopColor:"#5f8f98"}),z.jsx("stop",{offset:"100%",stopColor:"#2a474e"})]}),z.jsxs("radialGradient",{id:"pond-sheen",cx:"42%",cy:"28%",r:"55%",children:[z.jsx("stop",{offset:"0%",stopColor:"#fff",stopOpacity:"0.35"}),z.jsx("stop",{offset:"55%",stopColor:"#fff",stopOpacity:"0.06"}),z.jsx("stop",{offset:"100%",stopColor:"#fff",stopOpacity:"0"})]})]}),z.jsx("path",{className:"alpine-range__water alpine-range__water--pond",fill:"url(#pond-fill)",d:`M-40 42\r
                C140 18 300 48 470 28\r
                S780 8 980 34\r
                S1240 68 1480 30\r
                L1480 210 L-40 210 Z`}),z.jsx("path",{fill:"url(#pond-sheen)",d:`M40 48\r
                C210 28 390 54 560 36\r
                S880 16 1060 42\r
                S1300 72 1440 48\r
                C1300 82 1120 96 920 80\r
                S500 62 260 88\r
                S40 68 40 48 Z`})]})]})]}),z.jsx("div",{className:"alpine-range__grain","aria-hidden":!0}),u&&z.jsxs("article",{className:"alpine-range__summit",children:[z.jsx("p",{className:"alpine-range__summit-kicker",children:s.summit}),z.jsx("h3",{children:u.name}),z.jsx("p",{children:u.description}),z.jsx("p",{className:"alpine-range__tech",children:u.tech.join(" · ")}),z.jsxs("div",{className:"alpine-range__links",children:[z.jsxs("a",{href:u.repo,target:"_blank",rel:"noopener noreferrer",children:[z.jsx(jS,{"aria-hidden":!0})," Repo"]}),u.live&&z.jsxs("a",{href:u.live,target:"_blank",rel:"noopener noreferrer",children:[z.jsx(qS,{"aria-hidden":!0})," Live"]})]})]},u.name)]})},m3=({body:i,closing:e,onClose:t})=>{var d;const n=Ky[vh().lang],r=W.useRef(null),s=W.useRef(null),o=i.climate==="alpine"&&(((d=i.projects)==null?void 0:d.length)??0)>0,c=i.id==="cv";W.useEffect(()=>{var p;(p=r.current)==null||p.focus({preventScroll:!0})},[]),W.useEffect(()=>{const p=s.current;if(!p)return;const m=g=>{if(g.ctrlKey)return;const x=g.deltaMode===WheelEvent.DOM_DELTA_LINE?g.deltaY*16:g.deltaMode===WheelEvent.DOM_DELTA_PAGE?g.deltaY*p.clientHeight:g.deltaY;if(x===0)return;const w=p.scrollHeight-p.clientHeight;if(w<=0)return;const y=Math.min(w,Math.max(0,p.scrollTop+x));y!==p.scrollTop&&(p.scrollTop=y,g.preventDefault())};return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[c]);const u=i.icon,h={"--c1":i.colors[0],"--c2":i.colors[1],"--c3":i.colors[2],"--glow":i.glow};return z.jsxs("div",{className:`planet-panel planet-panel--${i.climate} ${o?"planet-panel--range":""} ${c?"planet-panel--document":""} ${e?"is-closing":""}`,style:h,"data-lenis-prevent":!0,role:"dialog","aria-modal":"true","aria-labelledby":"planet-panel-title",children:[!o&&z.jsxs("div",{className:"planet-panel__climate","aria-hidden":!0,children:[z.jsx("span",{className:"planet-panel__climate-glow"}),z.jsx("span",{className:"planet-panel__climate-layer"}),z.jsx("span",{className:"planet-panel__climate-layer planet-panel__climate-layer--two"}),z.jsx("span",{className:"planet-panel__climate-dust"})]}),z.jsxs("button",{ref:r,className:"planet-panel__back",onClick:t,children:[z.jsx(y_,{"aria-hidden":!0})," ",n.back]}),o&&i.projects?z.jsx(p3,{projects:i.projects,title:i.name,tagline:i.tagline,description:i.description,closing:e}):c?z.jsx("div",{ref:s,className:"planet-panel__document","data-lenis-prevent":!0,children:z.jsx("div",{className:"planet-panel__sheet",children:z.jsx(GS,{titleId:"planet-panel-title"})})}):z.jsxs("div",{className:"planet-panel__content",children:[z.jsx("div",{className:"planet-panel__orb",children:z.jsx(u,{"aria-hidden":!0})}),z.jsx("p",{className:"planet-panel__tagline",children:i.tagline}),z.jsx("h2",{id:"planet-panel-title",className:"planet-panel__title",children:i.name}),z.jsx("p",{className:"planet-panel__description",children:i.description}),i.facts.length>0&&z.jsx("ul",{className:"planet-panel__facts",children:i.facts.map(p=>z.jsxs("li",{children:[z.jsx("span",{children:p.label}),z.jsx("strong",{children:p.value})]},p.label))}),i.links.length>0&&z.jsx("div",{className:"planet-panel__ctas",children:i.links.map(p=>{const m=p.icon,g=z.jsxs(z.Fragment,{children:[m&&z.jsx(m,{"aria-hidden":!0}),p.label,z.jsx(WS,{"aria-hidden":!0})]});return p.internal?z.jsx(XS,{className:"planet-panel__cta",to:p.href,children:g},p.href):z.jsx("a",{className:"planet-panel__cta",href:p.href,target:p.href.startsWith("mailto:")?void 0:"_blank",rel:"noopener noreferrer",children:g},p.href)})})]})]})},g3=({target:i})=>{const e=i?{"--c1":i.colors[0],"--c2":i.colors[1],"--glow":i.glow}:void 0;return z.jsx("div",{className:`target-readout ${i?"is-locked":""}`,style:e,"aria-live":"polite","aria-hidden":!i,children:z.jsxs("div",{className:"target-readout__frame",children:[z.jsx("span",{className:"target-readout__corner target-readout__corner--tl","aria-hidden":!0}),z.jsx("span",{className:"target-readout__corner target-readout__corner--tr","aria-hidden":!0}),z.jsx("span",{className:"target-readout__corner target-readout__corner--bl","aria-hidden":!0}),z.jsx("span",{className:"target-readout__corner target-readout__corner--br","aria-hidden":!0}),z.jsx("span",{className:"target-readout__scanline","aria-hidden":!0}),i&&z.jsxs("div",{className:"target-readout__content",children:[z.jsx("h3",{className:"target-readout__title",children:i.title}),z.jsx("p",{className:"target-readout__ingress",children:i.text}),i.hint&&z.jsx("p",{className:"target-readout__hint",children:i.hint})]},i.id)]})})},v3={sv:{up:"Upp till ytan",title:"Under ytan",ingress:"Här finns det som inte syns på CV:t först. Det som håller igång resten — musik, banor i skogen och grejer som byggs när det är tyst.",hint:"Scrolla ner för att dyka djupare",depths:"Ju längre ner man kommer, desto tystare blir det. Det är där idéerna får plats att växa utan brådska.",notes:[{title:"Musik under ytan",text:"Två band i Malmö. Scener, övningsrum och låtar som växer fram när ingen tittar."},{title:"Discgolf i skogen",text:"Banor, rundor och siffror. En plats där fokus blir tyst och konkret."},{title:"Bygga på natten",text:"Sidoprojekt som börjar som idéer och blir riktiga grejer när dagen är slut."}]},en:{up:"Up to the surface",title:"Beneath the surface",ingress:"This is what you don't see on the CV at first. The things that keep everything else going — music, courses in the forest and stuff built when it's quiet.",hint:"Scroll down to dive deeper",depths:"The deeper you go, the quieter it gets. That's where ideas get room to grow without hurry.",notes:[{title:"Music beneath the surface",text:"Two bands in Malmö. Stages, rehearsal rooms and songs that grow when nobody's looking."},{title:"Disc golf in the forest",text:"Courses, rounds and numbers. A place where focus gets quiet and concrete."},{title:"Building at night",text:"Side projects that start as ideas and become real things once the day is over."}]}},_3=({body:i,closing:e,onClose:t})=>{const n=v3[vh().lang],r=W.useRef(null),s=W.useRef(null);return W.useEffect(()=>{var o;(o=r.current)==null||o.focus({preventScroll:!0})},[]),W.useEffect(()=>{const o=s.current;if(!o)return;const c=o.getContext("2d");if(!c)return;let u=0,h=0;const d=Array.from({length:48},()=>({x:Math.random(),y:Math.random(),r:1.5+Math.random()*4.5,speed:35e-5+Math.random()*.0011,sway:Math.random()*Math.PI*2})),p=()=>{o.width=o.clientWidth*devicePixelRatio,o.height=o.clientHeight*devicePixelRatio};p(),window.addEventListener("resize",p);const m=()=>{u+=1;const{width:g,height:x}=o;c.clearRect(0,0,g,x);const w=g*.5;for(let y=0;y<7;y++){const _=-.55+y*.18+Math.sin(u*.008+y)*.04,E=.08+y%3*.02,M=c.createLinearGradient(w,0,w+Math.sin(_)*g,x);M.addColorStop(0,"rgba(90, 230, 255, 0.16)"),M.addColorStop(.55,"rgba(30, 140, 220, 0.05)"),M.addColorStop(1,"rgba(0, 20, 40, 0)"),c.fillStyle=M,c.beginPath(),c.moveTo(w+Math.sin(_-E)*40,0),c.lineTo(w+Math.sin(_+E)*40,0),c.lineTo(w+Math.sin(_+E)*g*.7,x),c.lineTo(w+Math.sin(_-E)*g*.7,x),c.closePath(),c.fill()}for(let y=0;y<5;y++){const _=(u*.55+y*150)%(x+120)-60,E=c.createLinearGradient(0,_,0,_+80);E.addColorStop(0,"rgba(120, 255, 240, 0)"),E.addColorStop(.5,"rgba(120, 255, 240, 0.045)"),E.addColorStop(1,"rgba(120, 255, 240, 0)"),c.fillStyle=E,c.fillRect(0,_,g,80)}d.forEach(y=>{y.y-=y.speed,y.sway+=.02,y.y<-.05&&(y.y=1.05,y.x=Math.random());const _=(y.x+Math.sin(y.sway)*.02)*g,E=y.y*x,M=y.r*devicePixelRatio;c.beginPath(),c.arc(_,E,M,0,Math.PI*2),c.strokeStyle="rgba(190, 255, 255, 0.5)",c.fillStyle="rgba(150, 240, 255, 0.08)",c.fill(),c.stroke()}),h=requestAnimationFrame(m)};return h=requestAnimationFrame(m),()=>{cancelAnimationFrame(h),window.removeEventListener("resize",p)}},[]),z.jsxs("div",{className:`water-world is-exploring ${e?"is-closing":""}`,"data-lenis-prevent":!0,role:"dialog","aria-modal":"true","aria-labelledby":"water-world-title",children:[z.jsxs("button",{ref:r,className:"water-world__back",onClick:t,children:[z.jsx(YS,{"aria-hidden":!0})," ",n.up]}),z.jsx("div",{className:"water-world__scroll",style:{overflowY:e?"hidden":"auto"},children:z.jsxs("section",{className:"water-world__under","data-underwater":!0,children:[z.jsx("canvas",{ref:s,className:"water-world__canvas","aria-hidden":!0}),z.jsx("div",{className:"water-world__haze","aria-hidden":!0}),z.jsx("div",{className:"water-world__surface-glow","aria-hidden":!0}),z.jsx("div",{className:"water-world__fish","aria-hidden":!0,children:z.jsxs("svg",{viewBox:"0 0 120 48",className:"water-world__fish-svg",children:[z.jsx("ellipse",{cx:"52",cy:"24",rx:"34",ry:"14",fill:"#3ec7d6"}),z.jsx("path",{d:"M86 24 L112 10 L104 24 L112 38 Z",fill:"#2aa8b8"}),z.jsx("path",{d:"M30 12 L42 24 L30 36 Z",fill:"#7dfff0",opacity:"0.85"}),z.jsx("circle",{cx:"34",cy:"20",r:"3.2",fill:"#041828"}),z.jsx("circle",{cx:"33.2",cy:"19.4",r:"1",fill:"#e8fbff"}),z.jsx("path",{d:"M44 30 Q52 36 64 32",fill:"none",stroke:"#1a6f7a",strokeWidth:"1.5",strokeLinecap:"round"})]})}),z.jsx("div",{className:"water-world__fish water-world__fish--two","aria-hidden":!0,children:z.jsxs("svg",{viewBox:"0 0 120 48",className:"water-world__fish-svg",children:[z.jsx("ellipse",{cx:"52",cy:"24",rx:"28",ry:"11",fill:"#7dfff0"}),z.jsx("path",{d:"M80 24 L104 12 L96 24 L104 36 Z",fill:"#4ad4c8"}),z.jsx("circle",{cx:"36",cy:"21",r:"2.6",fill:"#041828"})]})}),z.jsxs("div",{className:"water-world__content",children:[z.jsx("p",{className:"water-world__kind",children:i.kind}),z.jsx("h2",{id:"water-world-title",className:"water-world__title",children:n.title}),z.jsx("p",{className:"water-world__ingress",children:n.ingress}),z.jsx("p",{className:"water-world__scroll-hint",children:n.hint}),z.jsx("ul",{className:"water-world__notes",children:n.notes.map((o,c)=>z.jsxs("li",{className:"water-world__note",style:{animationDelay:`${.2+c*.15}s`},children:[z.jsx("h3",{children:o.title}),z.jsx("p",{children:o.text})]},o.title))})]}),z.jsx("div",{className:"water-world__depths",children:z.jsx("p",{children:n.depths})})]})})]})},x3={sv:{role:"Webbutvecklare",place:"Malmö",planet:"Planet",land:"Tryck för att landa",dive:"Tryck för att dyka",label:"Solsystem"},en:{role:"Web Developer",place:"Malmö",planet:"Planet",land:"Click to land",dive:"Click to dive",label:"Solar system"}},y3=({onReady:i})=>{const e=W.useRef(0);return xi(()=>{e.current+=1,e.current===4&&(QS("scene"),i())}),null},T3=()=>{const{lang:i}=vh(),e=x3[i],[t,n]=W.useState("orbit"),[r,s]=W.useState(null),[o,c]=W.useState(null),[u,h]=W.useState(!1),[d,p]=W.useState(!1),[m,g]=W.useState(!1),[x,w]=W.useState(!1),y=W.useRef(null),_=W.useRef(null),E=W.useRef(t),M=W.useRef(o);E.current=t,M.current=o;const T=W.useMemo(()=>({clock:{current:0},timeScale:{current:1},scroll:{current:0},registry:new Map}),[]),N=JS(i),P=N.find(H=>H.id===o),I=N.find(H=>H.id===r)??null,O=r===ii.id?{id:ii.id,title:rv[i].name,text:rv[i].teaser,colors:ii.colors,glow:ii.glow}:I&&{id:I.id,title:`${e.planet}: ${I.name}`,text:I.teaser,hint:I.underwater?e.dive:e.land,colors:I.colors,glow:I.glow},G=t!=="orbit",A=t==="orbit"&&!u,C=(P==null?void 0:P.underwater)===!0,X=W.useCallback(H=>{t!=="orbit"||u||(s(null),c(H),n("diving"))},[t,u]),q=W.useCallback(H=>{ZS(),T.scroll.current=0,h(!1),s(null),c(H),n("diving")},[T]),ee=W.useCallback(H=>{if(u){s(null);return}if(y.current&&window.clearTimeout(y.current),H){s(H);return}y.current=window.setTimeout(()=>s(null),120)},[u]);W.useEffect(()=>{const H=()=>{T.scroll.current=window.scrollY/window.innerHeight,h(T.scroll.current>.9),p(T.scroll.current>4.4)};return H(),window.addEventListener("scroll",H,{passive:!0}),window.addEventListener("resize",H),()=>{window.removeEventListener("scroll",H),window.removeEventListener("resize",H)}},[T]),W.useEffect(()=>{if(x)return KS(H=>{const te=E.current;if(te==="orbit"){q(H);return}M.current===H&&te!=="returning"||(_.current=H,te==="inside"&&n("returning"))})},[x,q]);const ue=W.useCallback(()=>w(!0),[]),Q=W.useCallback(()=>n(_.current?"returning":"inside"),[]),pe=W.useCallback(()=>n("returning"),[]),U=W.useCallback(()=>{n("orbit"),c(null);const H=_.current;H&&(_.current=null,q(H))},[q]);W.useEffect(()=>{if(!m)return;const H=()=>g(!1);return window.addEventListener("pointerup",H),window.addEventListener("pointercancel",H),()=>{window.removeEventListener("pointerup",H),window.removeEventListener("pointercancel",H)}},[m]),W.useEffect(()=>{if(G)return document.documentElement.classList.add("is-space-locked"),sv(!0),()=>{document.documentElement.classList.remove("is-space-locked"),sv(!1)}},[G]),W.useEffect(()=>{if(t!=="inside")return;const H=te=>{te.key==="Escape"&&pe()};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[t,pe]);const V=[G&&"is-focused",d&&"is-in-flight",r&&A&&"is-hovering",m&&"is-dragging",C&&t!=="orbit"&&"is-abyss"].filter(Boolean).join(" ");return z.jsxs("section",{className:`solar ${V}`,"aria-label":e.label,onPointerDown:H=>{H.target instanceof HTMLCanvasElement&&g(!0)},children:[z.jsx(K2,{className:"solar__canvas",camera:{position:[0,38,78],fov:45,near:.15,far:4e3},dpr:[1,2],frameloop:t==="inside"?"never":"always",gl:{antialias:!1,powerPreference:"high-performance"},children:z.jsxs(W.Suspense,{fallback:null,children:[z.jsx(c3,{phase:t,system:T,hovered:r,selected:o,onHover:ee,onSelect:X,onDiveComplete:Q,onReturnComplete:U}),z.jsx(y3,{onReady:ue})]})}),z.jsxs("div",{className:"solar__intro",children:[z.jsxs("div",{className:"solar__headline",children:[z.jsxs("p",{className:"solar__mark","aria-hidden":"true",children:[z.jsx("span",{className:"solar__orbit"}),z.jsx("span",{className:"solar__spark"})]}),z.jsxs("h1",{className:"solar__id",children:[z.jsx("span",{className:"solar__person",children:"Hannes Linnér"}),z.jsx("span",{className:"solar__role",children:e.role}),z.jsx("span",{className:"solar__place",children:e.place})]})]}),z.jsx(g3,{target:A?O:null})]}),z.jsx("div",{className:"solar__scroll","aria-hidden":"true",children:z.jsx("span",{})}),P&&(t==="inside"||t==="returning")&&(P.underwater?z.jsx(_3,{body:P,closing:t==="returning",onClose:pe},P.id):z.jsx(m3,{body:P,closing:t==="returning",onClose:pe},P.id))]})};export{T3 as default};
