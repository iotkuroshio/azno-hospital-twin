var Gh="170",vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$m=0,ff=1,qm=2;var Cd=1,Wh=2,yi=3,Bi=0,rn=1,Fe=2,Xe=0,js=1,df=2,pf=3,mf=4,Xh=5,Un=100,Ym=101,Zm=102,Jm=103,jm=104,mr=200,Km=201,Qm=202,t0=203,Ec=204,wc=205,el=206,e0=207,nl=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,Tc=0,Ac=1,Rc=2,nr=3,Cc=4,Pc=5,Ic=6,Dc=7,Pd=0,l0=1,c0=2,Oi=0,$h=1,qh=2,Yh=3,lo=4,h0=5,Zh=6,Jh=7;var Id=300,ir=301,sr=302,Lc=303,Uc=304,il=306,pn=1e3,Yn=1001,Nc=1002,on=1003,u0=1004;var Vo=1005;var si=1006,Gl=1007;var cs=1008;var Zn=1009,Dd=1010,Ld=1011,qr=1012,jh=1013,hs=1014,ri=1015,kn=1016,Kh=1017,Qh=1018,zi=1020,Ud=35902,Nd=1021,kd=1022,wn=1023,Fd=1024,Od=1025,Ks=1026,Hi=1027,tu=1028,eu=1029,Bd=1030,nu=1031;var iu=1033,_a=33776,xa=33777,Ma=33778,ba=33779,kc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,Hc=37492,Vc=37496,Gc=37808,Wc=37809,Xc=37810,$c=37811,qc=37812,Yc=37813,Zc=37814,Jc=37815,jc=37816,Kc=37817,Qc=37818,th=37819,eh=37820,nh=37821,Sa=36492,ih=36494,sh=36495,zd=36283,rh=36284,oh=36285,ah=36286;var Ea=2300,lh=2301,Wl=2302,gf=2400,vf=2401,yf=2402;var f0=3200,d0=3201;var su=0,p0=1,ki="",Je="srgb",gr="srgb-linear",sl="linear",be="srgb";var Ls=7680;var _f=519,m0=512,g0=513,v0=514,Hd=515,y0=516,_0=517,x0=518,M0=519,xf=35044;var Mf="300 es",_i=2e3,wa=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,Qs=Math.PI/180,Yr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function ru(i,t){return(i%t+t)%t}function b0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function S0(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function E0(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function w0(i,t=1){return t-Math.abs(ru(i,t*2)-t)}function T0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function A0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function R0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function C0(i,t){return i+Math.random()*(t-i)}function P0(i){return i*(.5-Math.random())}function I0(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D0(i){return i*Qs}function L0(i){return i*Yr}function U0(i){return(i&i-1)===0&&i!==0}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function k0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vd={DEG2RAD:Qs,RAD2DEG:Yr,generateUUID:_s,clamp:We,euclideanModulo:ru,mapLinear:b0,inverseLerp:S0,lerp:Vr,damp:E0,pingpong:w0,smoothstep:T0,smootherstep:A0,randInt:R0,randFloat:C0,randFloatSpread:P0,seededRandom:I0,degToRad:D0,radToDeg:L0,isPowerOfTwo:U0,ceilPowerOfTwo:N0,floorPowerOfTwo:k0,setQuaternionFromProperEuler:F0,normalize:un,denormalize:Ys},ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],y=s[0],g=s[3],m=s[6],w=s[1],E=s[4],M=s[7],U=s[2],C=s[5],_=s[8];return r[0]=o*y+a*w+l*U,r[3]=o*g+a*E+l*C,r[6]=o*m+a*M+l*_,r[1]=c*y+h*w+u*U,r[4]=c*g+h*E+u*C,r[7]=c*m+h*M+u*_,r[2]=f*y+d*w+v*U,r[5]=f*g+d*E+v*C,r[8]=f*m+d*M+v*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,v=e*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new le;function Gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O0(){let i=Ta("canvas");return i.style.display="block",i}var Sf={};function zr(i){i in Sf||(Sf[i]=!0,console.warn(i))}function B0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function z0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function H0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ef=[.64,.33,.3,.6,.15,.06],wf=[.2126,.7152,.0722],Tf=[.3127,.329],Af=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[gr]:{primaries:Ef,whitePoint:Tf,transfer:sl,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:wf,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:Ef,whitePoint:Tf,transfer:be,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:wf,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Us,ch=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Ta("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,vn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=si,o=cs,a=wn,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=_s(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Id;vn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(d+1)/2,U=(m+1)/2,C=(h+f)/4,_=(u+y)/4,T=(v+g)/4;return E>M&&E>U?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=_/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=T/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=_/r,s=T/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-v)*(g-v)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-v)/w,this.y=(u-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hh=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends hh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uh=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],v=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=y;return}if(u!==y||l!==f||c!==d||h!==v){let g=1-a,m=l*f+c*d+h*v+u*y,w=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let U=Math.sqrt(E),C=Math.atan2(U,m*w);g=Math.sin(g*C)/U,a=Math.sin(a*C)/U}let M=a*w;if(l=l*g+f*M,c=c*g+d*M,h=h*g+v*M,u=u*g+y*M,g===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-a*d,t[e+2]=c*v+h*d+a*f-l*u,t[e+3]=h*v-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new I,Cf=new an,Tn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Wo.subVectors(this.max,Dr),Ns.subVectors(t.a,Dr),ks.subVectors(t.b,Dr),Fs.subVectors(t.c,Dr),Pi.subVectors(ks,Ns),Ii.subVectors(Fs,ks),es.subVectors(Ns,Fs);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return!Yl(e,Ns,ks,Fs,Wo)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,Ns,ks,Fs,Wo))?!1:(Xo.crossVectors(Pi,Ii),e=[Xo.x,Xo.y,Xo.z],Yl(e,Ns,ks,Fs,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,Go=new Tn,Ns=new I,ks=new I,Fs=new I,Pi=new I,Ii=new I,es=new I,Dr=new I,Wo=new I,Xo=new I,ns=new I;function Yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var W0=new Tn,Lr=new I,Zl=new I,Vi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Zl)),this.expandByPoint(Lr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new I,Jl=new I,$o=new I,Di=new I,jl=new I,qo=new I,Kl=new I,us=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jl.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=Di.dot(this.direction),l=-Di.dot($o),c=Di.lengthSq(),h=Math.abs(1-o*o),u,f,d,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector($o,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){jl.subVectors(e,t),qo.subVectors(n,t),Kl.crossVectors(jl,qo);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(qo.crossVectors(Di,qo));if(l<0)return null;let c=a*this.direction.dot(jl.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,v,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,v,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,v,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,v=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,v=c*h,y=c*u;e[0]=f+y*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,v=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,v=a*h,y=a*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=v*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,$0)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Li.crossVectors(n,Sn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Li.crossVectors(n,Sn)),Li.normalize(),Yo.crossVectors(Sn,Li),s[0]=Li.x,s[4]=Yo.x,s[8]=Sn.x,s[1]=Li.y,s[5]=Yo.y,s[9]=Sn.y,s[2]=Li.z,s[6]=Yo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],y=n[6],g=n[10],m=n[14],w=n[3],E=n[7],M=n[11],U=n[15],C=s[0],_=s[4],T=s[8],x=s[12],S=s[1],L=s[5],H=s[9],O=s[13],V=s[2],j=s[6],X=s[10],D=s[14],k=s[3],nt=s[7],lt=s[11],Mt=s[15];return r[0]=o*C+a*S+l*V+c*k,r[4]=o*_+a*L+l*j+c*nt,r[8]=o*T+a*H+l*X+c*lt,r[12]=o*x+a*O+l*D+c*Mt,r[1]=h*C+u*S+f*V+d*k,r[5]=h*_+u*L+f*j+d*nt,r[9]=h*T+u*H+f*X+d*lt,r[13]=h*x+u*O+f*D+d*Mt,r[2]=v*C+y*S+g*V+m*k,r[6]=v*_+y*L+g*j+m*nt,r[10]=v*T+y*H+g*X+m*lt,r[14]=v*x+y*O+g*D+m*Mt,r[3]=w*C+E*S+M*V+U*k,r[7]=w*_+E*L+M*j+U*nt,r[11]=w*T+E*H+M*X+U*lt,r[15]=w*x+E*O+M*D+U*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],y=t[7],g=t[11],m=t[15];return v*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],y=t[13],g=t[14],m=t[15],w=u*g*c-y*f*c+y*l*d-a*g*d-u*l*m+a*f*m,E=v*f*c-h*g*c-v*l*d+o*g*d+h*l*m-o*f*m,M=h*y*c-v*u*c+v*a*d-o*y*d-h*a*m+o*u*m,U=v*u*l-h*y*l-v*a*f+o*y*f+h*a*g-o*u*g,C=e*w+n*E+s*M+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/C;return t[0]=w*_,t[1]=(y*f*r-u*g*r-y*s*d+n*g*d+u*s*m-n*f*m)*_,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*_,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*_,t[4]=E*_,t[5]=(h*g*r-v*f*r+v*s*d-e*g*d-h*s*m+e*f*m)*_,t[6]=(v*l*r-o*g*r-v*s*c+e*g*c+o*s*m-e*l*m)*_,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*_,t[8]=M*_,t[9]=(v*u*r-h*y*r-v*n*d+e*y*d+h*n*m-e*u*m)*_,t[10]=(o*y*r-v*a*r+v*n*c-e*y*c-o*n*m+e*a*m)*_,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*_,t[12]=U*_,t[13]=(h*y*s-v*u*s+v*n*f-e*y*f-h*n*g+e*u*g)*_,t[14]=(v*a*s-o*y*s-v*n*l+e*y*l+o*n*g-e*a*g)*_,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,v=r*u,y=o*h,g=o*u,m=a*u,w=l*c,E=l*h,M=l*u,U=n.x,C=n.y,_=n.z;return s[0]=(1-(y+m))*U,s[1]=(d+M)*U,s[2]=(v-E)*U,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+m))*C,s[6]=(g+w)*C,s[7]=0,s[8]=(v+E)*_,s[9]=(g-w)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,v;if(a===_i)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wa)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,v,y;if(a===_i)v=(o+r)*u,y=-2*u;else if(a===wa)v=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new I,Xn=new Kt,X0=new I(0,0,0),$0=new I(1,1,1),Li=new I,Yo=new I,Sn=new I,Pf=new Kt,If=new an,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,Df=new I,Bs=new an,mi=new Kt,Zo=new I,Ur=new I,Y0=new I,Z0=new an,Lf=new I(1,0,0),Uf=new I(0,1,0),Nf=new I(0,0,1),kf={type:"added"},J0={type:"removed"},zs={type:"childadded",child:null},Ql={type:"childremoved",child:null},ln=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new yn,n=new an,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new le}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ur,Zo,this.up):mi.lookAt(Zo,Ur,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(mi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new I,gi=new I,tc=new I,vi=new I,Hs=new I,Vs=new I,Ff=new I,ec=new I,nc=new I,ic=new I,sc=new Ee,rc=new Ee,oc=new Ee,Fi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),gi.subVectors(n,e),tc.subVectors(t,e);let o=$n.dot($n),a=$n.dot(gi),l=$n.dot(tc),c=gi.dot(gi),h=gi.dot(tc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),gi.subVectors(t,e),$n.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$n.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Vs.subVectors(r,n),ec.subVectors(t,n);let l=Hs.dot(ec),c=Vs.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let h=Hs.dot(nc),u=Vs.dot(nc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);ic.subVectors(t,r);let d=Hs.dot(ic),v=Vs.dot(ic);if(v>=0&&d<=v)return e.copy(r);let y=d*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Vs,a);let g=h*v-d*u;if(g<=0&&u-h>=0&&d-v>=0)return Ff.subVectors(r,s),a=(u-h)/(u-h+(d-v)),e.copy(s).addScaledVector(Ff,a);let m=1/(g+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=ru(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ac(o,r,t+1/3),this.g=ac(o,r,t),this.b=ac(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return pe.fromWorkingColorSpace(sn.copy(this),t),Math.round(We(sn.r*255,0,255))*65536+Math.round(We(sn.g*255,0,255))*256+Math.round(We(sn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Je){pe.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Jo);let n=Vr(Ui.h,Jo.h,e),s=Vr(Ui.s,Jo.s,e),r=Vr(Ui.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new $t;$t.NAMES=Wd;var j0=0,bi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=_s(),this.name="",this.blending=js,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=wc,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ec&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==Un&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jn=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new I,jo=new ct,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xf&&(t.usage=this.usage),t}};var Ca=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},K0=0,Ln=new Kt,lc=new ln,Gs=new I,En=new Tn,Nr=new Tn,Ze=new I,Ne=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gd(t)?Pa:Ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(En.min,Nr.min),En.expandByPoint(Ze),Ze.addVectors(En.max,Nr.max),En.expandByPoint(Ze)):(En.expandByPoint(Nr.min),En.expandByPoint(Nr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),Ze.add(Gs)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,f=new ct,d=new ct,v=new ct,y=new I,g=new I;function m(T,x,S){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,x),v.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),v.sub(f);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(y.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(L),a[T].add(y),a[x].add(y),a[S].add(y),l[T].add(g),l[x].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,x=w.length;T<x;++T){let S=w[T],L=S.start,H=S.count;for(let O=L,V=L+H;O<V;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new I,M=new I,U=new I,C=new I;function _(T){U.fromBufferAttribute(s,T),C.copy(U);let x=a[T];E.copy(x),E.sub(U.multiplyScalar(U.dot(x))).normalize(),M.crossVectors(C,x);let L=M.dot(l[T])<0?-1:1;o.setXYZW(T,E.x,E.y,E.z,L)}for(let T=0,x=w.length;T<x;++T){let S=w[T],L=S.start,H=S.count;for(let O=L,V=L+H;O<V;O+=3)_(t.getX(O+0)),_(t.getX(O+1)),_(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new dn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new Kt,is=new us,Ko=new Vi,Bf=new I,Qo=new I,ta=new I,ea=new I,cc=new I,na=new I,zf=new I,ia=new I,ut=class extends ln{constructor(t=new Ne,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(cc.fromBufferAttribute(u,t),o?na.addScaledVector(cc,h):na.addScaledVector(cc.sub(e),h))}e.add(na)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ko.containsPoint(is.origin)===!1&&(is.intersectSphere(Ko,Bf)===null||is.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Of.copy(r).invert(),is.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){let g=f[v],m=o[g.materialIndex],w=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,U=E;M<U;M+=3){let C=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);s=sa(this,m,t,n,c,h,u,C,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=v,m=y;g<m;g+=3){let w=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=sa(this,o,t,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){let g=f[v],m=o[g.materialIndex],w=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,U=E;M<U;M+=3){let C=M,_=M+1,T=M+2;s=sa(this,m,t,n,c,h,u,C,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=v,m=y;g<m;g+=3){let w=g,E=g+1,M=g+2;s=sa(this,o,t,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Q0(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qo),i.getVertexPosition(l,ta),i.getVertexPosition(c,ea);let h=Q0(i,t,e,n,Qo,ta,ea,zf);if(h){let u=new I;Fi.getBarycoord(zf,Qo,ta,ea,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Fi.getNormal(Qo,ta,ea,f.normal),h.face=f,h.barycoord=u}return h}var ze=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function v(y,g,m,w,E,M,U,C,_,T,x){let S=M/_,L=U/T,H=M/2,O=U/2,V=C/2,j=_+1,X=T+1,D=0,k=0,nt=new I;for(let lt=0;lt<X;lt++){let Mt=lt*L-O;for(let Ht=0;Ht<j;Ht++){let se=Ht*S-H;nt[y]=se*w,nt[g]=Mt*E,nt[m]=V,c.push(nt.x,nt.y,nt.z),nt[y]=0,nt[g]=0,nt[m]=C>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ht/_),u.push(1-lt/T),D+=1}}for(let lt=0;lt<T;lt++)for(let Mt=0;Mt<_;Mt++){let Ht=f+Mt+j*lt,se=f+Mt+j*(lt+1),et=f+(Mt+1)+j*(lt+1),pt=f+(Mt+1)+j*lt;l.push(Ht,se,pt),l.push(se,et,pt),k+=6}a.addGroup(d,k,x),d+=k,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Kn={clone:rr,merge:fn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ia=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new I,Hf=new ct,Vf=new ct,je=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Vf),e.subVectors(Vf,Hf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,fh=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new je(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new je(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new je(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new je(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new je(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Da=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dh=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Xe});r.uniforms.tEquirect.value=e;let o=new ut(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=si),new fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hc=new I,ig=new I,sg=new le,qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sg.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Vi,ra=new I,Jr=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],y=s[10],g=s[11],m=s[12],w=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,g-d,M-m).normalize(),n[1].setComponents(l+r,f+c,g+d,M+m).normalize(),n[2].setComponents(l+o,f+h,g+v,M+w).normalize(),n[3].setComponents(l-o,f-h,g-v,M-w).normalize(),n[4].setComponents(l-a,f-u,g-y,M-E).normalize(),e===_i)n[5].setComponents(l+a,f+u,g+y,M+E).normalize();else if(e===wa)n[5].setComponents(a,u,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],y=u[d];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Le=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],v=[],y=[],g=[];for(let m=0;m<h;m++){let w=m*f-o;for(let E=0;E<c;E++){let M=E*u-r;v.push(M,-w,0),y.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let E=w+c*m,M=w+c*(m+1),U=w+1+c*(m+1),C=w+1+c*m;d.push(E,M,C),d.push(M,U,C)}this.setIndex(d),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,r1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,wv=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:yg,iridescence_fragment:_g,bumpmap_pars_fragment:xg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:wg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Dg,displacementmap_vertex:Lg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Ng,colorspace_fragment:kg,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Kg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:$g,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:v1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:x1,morphtarget_pars_vertex:M1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:E1,normal_pars_fragment:w1,normal_pars_vertex:T1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:D1,opaque_fragment:L1,packing:U1,premultiplied_alpha_fragment:N1,project_vertex:k1,dithering_fragment:F1,dithering_pars_fragment:O1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:V1,shadowmap_vertex:G1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:$1,skinning_vertex:q1,skinnormal_vertex:Y1,specularmap_fragment:Z1,specularmap_pars_fragment:J1,tonemapping_fragment:j1,tonemapping_pars_fragment:K1,transmission_fragment:Q1,transmission_pars_fragment:tv,uv_pars_fragment:ev,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distanceRGBA_vert:dv,distanceRGBA_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:vv,linedashed_frag:yv,meshbasic_vert:_v,meshbasic_frag:xv,meshlambert_vert:Mv,meshlambert_frag:bv,meshmatcap_vert:Sv,meshmatcap_frag:Ev,meshnormal_vert:wv,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Dv,points_vert:Lv,points_frag:Uv,shadow_vert:Nv,shadow_frag:kv,sprite_vert:Fv,sprite_frag:Ov},Et={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ii={basic:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:fn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:fn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new $t(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:fn([Et.points,Et.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:fn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:fn([Et.common,Et.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:fn([Et.sprite,Et.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:fn([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:fn([Et.lights,Et.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ii.physical={uniforms:fn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var oa={r:0,b:0,g:0},rs=new yn,Bv=new Kt;function zv(i,t,e,n,s,r,o){let a=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?e:t).get(E)),E}function y(w){let E=!1,M=v(w);M===null?m(a,l):M&&M.isColor&&(m(M,1),E=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,E){let M=v(E);M&&(M.isCubeTexture||M.mapping===il)?(h===void 0&&(h=new ut(new ze(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:rr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(E.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(rs)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ut(new Le(2,2),new Oe({name:"BackgroundMaterial",uniforms:rr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,E){w.getRGB(oa,Xd(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),l=E,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:y,addToRenderList:g}}function Hv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,L,H,O,V){let j=!1,X=u(O,H,L);r!==X&&(r=X,c(r.object)),j=d(S,O,H,V),j&&v(S,O,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(S,L,H,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,H){let O=H.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let j=V[L.id];j===void 0&&(j={},V[L.id]=j);let X=j[O];return X===void 0&&(X=f(l()),j[O]=X),X}function f(S){let L=[],H=[],O=[];for(let V=0;V<e;V++)L[V]=0,H[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,L,H,O){let V=r.attributes,j=L.attributes,X=0,D=H.getAttributes();for(let k in D)if(D[k].location>=0){let lt=V[k],Mt=j[k];if(Mt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),lt===void 0||lt.attribute!==Mt||Mt&&lt.data!==Mt.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function v(S,L,H,O){let V={},j=L.attributes,X=0,D=H.getAttributes();for(let k in D)if(D[k].location>=0){let lt=j[k];lt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let Mt={};Mt.attribute=lt,lt&&lt.data&&(Mt.data=lt.data),V[k]=Mt,X++}r.attributes=V,r.attributesNum=X,r.index=O}function y(){let S=r.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function g(S){m(S,0)}function m(S,L){let H=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;H[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),V[S]!==L&&(i.vertexAttribDivisor(S,L),V[S]=L)}function w(){let S=r.newAttributes,L=r.enabledAttributes;for(let H=0,O=L.length;H<O;H++)L[H]!==S[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function E(S,L,H,O,V,j,X){X===!0?i.vertexAttribIPointer(S,L,H,V,j):i.vertexAttribPointer(S,L,H,O,V,j)}function M(S,L,H,O){y();let V=O.attributes,j=H.getAttributes(),X=L.defaultAttributeValues;for(let D in j){let k=j[D];if(k.location>=0){let nt=V[D];if(nt===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){let lt=nt.normalized,Mt=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;let se=Ht.buffer,et=Ht.type,pt=Ht.bytesPerElement,At=et===i.INT||et===i.UNSIGNED_INT||nt.gpuType===jh;if(nt.isInterleavedBufferAttribute){let mt=nt.data,kt=mt.stride,Wt=nt.offset;if(mt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<k.locationSize;Vt++)m(k.location+Vt,mt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Vt=0;Vt<k.locationSize;Vt++)g(k.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Vt=0;Vt<k.locationSize;Vt++)E(k.location+Vt,Mt/k.locationSize,et,lt,kt*pt,(Wt+Mt/k.locationSize*Vt)*pt,At)}else{if(nt.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let mt=0;mt<k.locationSize;mt++)E(k.location+mt,Mt/k.locationSize,et,lt,Mt*pt,Mt/k.locationSize*mt*pt,At)}}else if(X!==void 0){let lt=X[D];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(k.location,lt);break;case 3:i.vertexAttrib3fv(k.location,lt);break;case 4:i.vertexAttrib4fv(k.location,lt);break;default:i.vertexAttrib1fv(k.location,lt)}}}}w()}function U(){T();for(let S in n){let L=n[S];for(let H in L){let O=L[H];for(let V in O)h(O[V].object),delete O[V];delete L[H]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let H in L){let O=L[H];for(let V in O)h(O[V].object),delete O[V];delete L[H]}delete n[S.id]}function _(S){for(let L in n){let H=n[L];if(H[S.id]===void 0)continue;let O=H[S.id];for(let V in O)h(O[V].object),delete O[V];delete H[S.id]}}function T(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:x,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function Vv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let y=0;y<u;y++)v+=h[y]*f[y];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==ri&&!T)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:U,maxSamples:C}}function Wv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,E=w*4,M=m.clippingState||null;l.value=M,M=h(v,f,E,d);for(let U=0;U!==E;++U)M[U]=e[U];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,v){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let m=d+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=d;E!==y;++E,M+=4)o.copy(u[E]).applyMatrix4(w,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Xv(i){let t=new WeakMap;function e(o,a){return a===Lc?o.mapping=ir:a===Uc&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gi=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,Gf=[.125,.215,.35,.446,.526,.582],ls=20,uc=new Gi,Wf=new $t,fc=null,dc=0,pc=0,mc=!1,as=(1+Math.sqrt(5))/2,$s=1/as,Xf=[new I(-as,$s,0),new I(as,$s,0),new I(-$s,0,as),new I($s,0,as),new I(0,as,-$s),new I(0,as,$s),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:kn,format:wn,colorSpace:gr,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(r)),this._blurMaterial=qv(r,t,e)}return s}_compileMaterial(t){let e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,n,s){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wf),h.toneMapping=Oi,h.autoClear=!1;let d=new Jn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),v=new ut(new ze,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(Wf),y=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let E=this._cubeSize;aa(s,w*E,m>2?E:0,E,E),h.setRenderTarget(s),y&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xf[(s-r-1)%Xf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ls-1),y=r/v,g=isFinite(r)?1+Math.floor(h*y):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let m=[],w=0;for(let _=0;_<ls;++_){let T=_/y,x=Math.exp(-T*T/2);m.push(x),_===0?w+=x:_<g&&(w+=2*x)}for(let _=0;_<m.length;_++)m[_]=m[_]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=v,f.mipInt.value=E-n;let M=this._sizeLods[s],U=3*M*(s>E-Zs?s-E+Zs:0),C=4*(this._cubeSize-M);aa(e,U,C,3*M,2*M),l.setRenderTarget(e),l.render(u,uc)}};function $v(i){let t=[],e=[],n=[],s=i,r=i-Zs+1+Gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Zs?l=Gf[o-i+Zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,y=3,g=2,m=1,w=new Float32Array(y*v*d),E=new Float32Array(g*v*d),M=new Float32Array(m*v*d);for(let C=0;C<d;C++){let _=C%3*2/3-1,T=C>2?0:-1,x=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];w.set(x,y*v*C),E.set(f,g*v*C);let S=[C,C,C,C,C,C];M.set(S,m*v*C)}let U=new Ne;U.setAttribute("position",new dn(w,y)),U.setAttribute("uv",new dn(E,g)),U.setAttribute("faceIndex",new dn(M,m)),t.push(U),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(i,t,e){let n=new Ke(i,t,e);return n.texture.mapping=il,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qv(i,t,e){let n=new Float32Array(ls),s=new I(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function qf(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function Yf(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function Yv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Lc||l===Uc,h=l===ir||l===sr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new or(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new or(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Zv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let y=f.morphAttributes[v];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let y=d[v];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,v=u.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let E=0,M=w.length;E<M;E+=3){let U=w[E+0],C=w[E+1],_=w[E+2];f.push(U,C,C,_,_,U)}}else if(v!==void 0){let w=v.array;y=v.version;for(let E=0,M=w.length/3-1;E<M;E+=3){let U=E+0,C=E+1,_=E+2;f.push(U,C,C,_,_,U)}}else return;let g=new(Gd(f)?Pa:Ca)(f,1);g.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*o,v),e.update(d,n,v))}function h(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let g=0;for(let m=0;m<v;m++)g+=d[m];e.update(g,n,1)}function u(f,d,v,y){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,v);let m=0;for(let w=0;w<v;w++)m+=d[w]*y[w];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qv(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;d===!0&&(E=1),v===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,U=1;M>t.maxTextureSize&&(U=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*U*4*u),_=new Ra(C,M,U,u);_.type=ri,_.needsUpdate=!0;let T=E*4;for(let S=0;S<u;S++){let L=g[S],H=m[S],O=w[S],V=M*U*4*S;for(let j=0;j<L.count;j++){let X=j*T;d===!0&&(s.fromBufferAttribute(L,j),C[V+X+0]=s.x,C[V+X+1]=s.y,C[V+X+2]=s.z,C[V+X+3]=0),v===!0&&(s.fromBufferAttribute(H,j),C[V+X+4]=s.x,C[V+X+5]=s.y,C[V+X+6]=s.z,C[V+X+7]=0),y===!0&&(s.fromBufferAttribute(O,j),C[V+X+8]=s.x,C[V+X+9]=s.y,C[V+X+10]=s.z,C[V+X+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ct(M,U)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ty(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ar=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h=Ks){if(h!==Ks&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=hs),n===void 0&&h===Hi&&(n=zi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qd=new vn,Zf=new ar(1,1),Yd=new Ra,Zd=new uh,Jd=new Da,Jf=[],jf=[],Kf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rl(i,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),qe(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),qe(e,n)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),qe(e,n)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zf.compareFunction=Hd,r=Zf):r=qd,e.setTexture2D(t||r,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jd,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function xy(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}function My(i,t){i.uniform1fv(this.addr,t)}function by(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Sy(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ey(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function wy(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ty(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ay(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ry(i,t){i.uniform1iv(this.addr,t)}function Cy(i,t){i.uniform2iv(this.addr,t)}function Py(i,t){i.uniform3iv(this.addr,t)}function Iy(i,t){i.uniform4iv(this.addr,t)}function Dy(i,t){i.uniform1uiv(this.addr,t)}function Ly(i,t){i.uniform2uiv(this.addr,t)}function Uy(i,t){i.uniform3uiv(this.addr,t)}function Ny(i,t){i.uniform4uiv(this.addr,t)}function ky(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function Fy(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function Oy(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jd,r[o])}function By(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yd,r[o])}function zy(i){switch(i){case 5126:return My;case 35664:return by;case 35665:return Sy;case 35666:return Ey;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Ly;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xy(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function Hy(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),o=gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ed(e,c===void 0?new ph(a,i,t):new mh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new gh(a),ed(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vy=37297,Gy=0;function Wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var id=new le;function Xy(i){pe._getMatrix(id,pe.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case sl:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wy(i.getShaderSource(t),o)}else return s}function $y(i,t){let e=Xy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qy(i,t){let e;switch(t){case $h:e="Linear";break;case qh:e="Reinhard";break;case Yh:e="Cineon";break;case lo:e="ACESFilmic";break;case Zh:e="AgX";break;case Jh:e="Neutral";break;case h0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var la=new I;function Yy(){pe.getLuminanceCoefficients(la);let i=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Jy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Ky,t2)}var Qy=new Map;function t2(i,t){let e=ce[t];if(e===void 0){let n=Qy.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vh(e)}var e2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(e2,n2)}function n2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function s2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function o2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case l0:t="ENVMAP_BLENDING_MIX";break;case c0:t="ENVMAP_BLENDING_ADD";break}return t}function a2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function l2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=i2(e),c=s2(e),h=r2(e),u=o2(e),f=a2(e),d=Zy(e),v=Jy(r),y=s.createProgram(),g,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Hr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Hr).join(`
`),m.length>0&&(m+=`
`)):(g=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),m=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Oi?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,$y("linearToOutputTexel",e.outputColorSpace),Yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=vh(o),o=rd(o,e),o=od(o,e),a=vh(a),a=rd(a,e),a=od(a,e),o=ad(o),a=ad(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=w+g+o,M=w+m+a,U=nd(s,s.VERTEX_SHADER,E),C=nd(s,s.FRAGMENT_SHADER,M);s.attachShader(y,U),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(C).trim(),j=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,U,C);else{let D=sd(s,U,"vertex"),k=sd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+D+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||V==="")&&(X=!1);X&&(L.diagnostics={runnable:j,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(U),s.deleteShader(C),T=new er(s,y),x=jy(s,y)}let T;this.getUniforms=function(){return T===void 0&&_(this),T};let x;this.getAttributes=function(){return x===void 0&&_(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,Vy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=C,this}var c2=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=c2++,this.code=t,this.usedTimes=0}};function h2(i,t,e,n,s,r,o){let a=new Zr,l=new yh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,L,H,O){let V=H.fog,j=O.geometry,X=x.isMeshStandardMaterial?H.environment:null,D=(x.isMeshStandardMaterial?e:t).get(x.envMap||X),k=D&&D.mapping===il?D.image.height:null,nt=v[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mt=lt!==void 0?lt.length:0,Ht=0;j.morphAttributes.position!==void 0&&(Ht=1),j.morphAttributes.normal!==void 0&&(Ht=2),j.morphAttributes.color!==void 0&&(Ht=3);let se,et,pt,At;if(nt){let Se=ii[nt];se=Se.vertexShader,et=Se.fragmentShader}else se=x.vertexShader,et=x.fragmentShader,l.update(x),pt=l.getVertexShaderID(x),At=l.getFragmentShaderID(x);let mt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Wt=O.isInstancedMesh===!0,Vt=O.isBatchedMesh===!0,ue=!!x.map,rt=!!x.matcap,vt=!!D,N=!!x.aoMap,Ft=!!x.lightMap,ft=!!x.bumpMap,It=!!x.normalMap,_t=!!x.displacementMap,Xt=!!x.emissiveMap,Rt=!!x.metalnessMap,P=!!x.roughnessMap,A=x.anisotropy>0,q=x.clearcoat>0,it=x.dispersion>0,at=x.iridescence>0,st=x.sheen>0,Nt=x.transmission>0,bt=A&&!!x.anisotropyMap,Tt=q&&!!x.clearcoatMap,re=q&&!!x.clearcoatNormalMap,gt=q&&!!x.clearcoatRoughnessMap,Lt=at&&!!x.iridescenceMap,qt=at&&!!x.iridescenceThicknessMap,Yt=st&&!!x.sheenColorMap,Ut=st&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Zt=!!x.specularColorMap,ge=!!x.specularIntensityMap,F=Nt&&!!x.transmissionMap,St=Nt&&!!x.thicknessMap,K=!!x.gradientMap,ot=!!x.alphaMap,Dt=x.alphaTest>0,Ct=!!x.alphaHash,oe=!!x.extensions,ke=Oi;x.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ke=i.toneMapping);let en={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:et,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Vt,batchingColor:Vt&&O._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&O.instanceColor!==null,instancingMorph:Wt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:gr,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:rt,envMap:vt,envMapMode:vt&&D.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:Ft,bumpMap:ft,normalMap:It,displacementMap:f&&_t,emissiveMap:Xt,normalMapObjectSpace:It&&x.normalMapType===p0,normalMapTangentSpace:It&&x.normalMapType===su,metalnessMap:Rt,roughnessMap:P,anisotropy:A,anisotropyMap:bt,clearcoat:q,clearcoatMap:Tt,clearcoatNormalMap:re,clearcoatRoughnessMap:gt,dispersion:it,iridescence:at,iridescenceMap:Lt,iridescenceThicknessMap:qt,sheen:st,sheenColorMap:Yt,sheenRoughnessMap:Ut,specularMap:fe,specularColorMap:Zt,specularIntensityMap:ge,transmission:Nt,transmissionMap:F,thicknessMap:St,gradientMap:K,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:Dt,alphaHash:Ct,combine:x.combine,mapUv:ue&&y(x.map.channel),aoMapUv:N&&y(x.aoMap.channel),lightMapUv:Ft&&y(x.lightMap.channel),bumpMapUv:ft&&y(x.bumpMap.channel),normalMapUv:It&&y(x.normalMap.channel),displacementMapUv:_t&&y(x.displacementMap.channel),emissiveMapUv:Xt&&y(x.emissiveMap.channel),metalnessMapUv:Rt&&y(x.metalnessMap.channel),roughnessMapUv:P&&y(x.roughnessMap.channel),anisotropyMapUv:bt&&y(x.anisotropyMap.channel),clearcoatMapUv:Tt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&y(x.sheenRoughnessMap.channel),specularMapUv:fe&&y(x.specularMap.channel),specularColorMapUv:Zt&&y(x.specularColorMap.channel),specularIntensityMapUv:ge&&y(x.specularIntensityMap.channel),transmissionMapUv:F&&y(x.transmissionMap.channel),thicknessMapUv:St&&y(x.thicknessMap.channel),alphaMapUv:ot&&y(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(It||A),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(ue||ot),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(w(S,x),E(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function w(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function E(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let S=v[x.type],L;if(S){let H=ii[S];L=Kn.clone(H.uniforms)}else L=x.uniforms;return L}function U(x,S){let L;for(let H=0,O=h.length;H<O;H++){let V=h[H];if(V.cacheKey===S){L=V,++L.usedTimes;break}}return L===void 0&&(L=new l2(i,S,x,r),h.push(L)),L}function C(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function _(x){l.remove(x)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:U,releaseProgram:C,releaseShaderCache:_,programs:h,dispose:T}}function u2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,v,y,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:y,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function a(u,f,d,v,y,g){let m=o(u,f,d,v,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,v,y,g){let m=o(u,f,d,v,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||f2),n.length>1&&n.sort(f||cd),s.length>1&&s.sort(f||cd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function d2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hd,i.set(n,[o])):s>=r.length?(o=new hd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function m2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g2=0;function v2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y2(i){let t=new p2,e=m2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Kt,o=new Kt;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,v=0,y=0,g=0,m=0,w=0,E=0,M=0,U=0,C=0,_=0;c.sort(v2);for(let x=0,S=c.length;x<S;x++){let L=c[x],H=L.color,O=L.intensity,V=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*O,u+=H.g*O,f+=H.b*O;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],O);_++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let D=L.shadow,k=e.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=L.shadow.matrix,w++}n.directional[d]=X,d++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(H).multiplyScalar(O),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[y]=X;let D=L.shadow;if(L.map&&(n.spotLightMap[U]=L.map,U++,D.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[y]=D.matrix,L.castShadow){let k=e.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=j,M++}y++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(H).multiplyScalar(O),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let D=L.shadow,k=e.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=j,n.pointShadowMatrix[v]=L.shadow.matrix,E++}n.point[v]=X,v++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(O),X.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[m]=X,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==v||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==w||T.numPointShadows!==E||T.numSpotShadows!==M||T.numSpotMaps!==U||T.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=_,T.directionalLength=d,T.pointLength=v,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=w,T.numPointShadows=E,T.numSpotShadows=M,T.numSpotMaps=U,T.numLightProbes=_,n.version=g2++)}function l(c,h){let u=0,f=0,d=0,v=0,y=0,g=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let E=c[m];if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(E.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(E.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function ud(i){let t=new y2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ud(i),t.set(s,[a])):r>=o.length?(a=new ud(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xh=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mh=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`;function b2(i,t,e){let n=new Jr,s=new ct,r=new ct,o=new Ee,a=new xh({depthPacking:d0}),l=new Mh,c={},h=e.maxTextureSize,u={[Bi]:rn,[rn]:Bi,[Fe]:Fe},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:x2,fragmentShader:M2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Ne;v.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let m=this.type;this.render=function(C,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Xe),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=m!==yi&&this.type===yi,V=m===yi&&this.type!==yi;for(let j=0,X=C.length;j<X;j++){let D=C[j],k=D.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let nt=k.getFrameExtents();if(s.multiply(nt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y)),k.map===null||O===!0||V===!0){let Mt=this.type!==yi?{minFilter:on,magFilter:on}:{};k.map!==null&&k.map.dispose(),k.map=new Ke(s.x,s.y,Mt),k.map.texture.name=D.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let lt=k.getViewportCount();for(let Mt=0;Mt<lt;Mt++){let Ht=k.getViewport(Mt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),H.viewport(o),k.updateMatrices(D,Mt),n=k.getFrustum(),M(_,T,k.camera,D,this.type)}k.isPointLightShadow!==!0&&this.type===yi&&w(k,T),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(x,S,L)};function w(C,_){let T=t.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ke(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(_,null,T,f,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(_,null,T,d,y,null)}function E(C,_,T,x){let S=null,L=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let H=S.uuid,O=_.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let j=V[O];j===void 0&&(j=S.clone(),V[O]=j,_.addEventListener("dispose",U)),S=j}if(S.visible=_.visible,S.wireframe=_.wireframe,x===yi?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:u[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=T}return S}function M(C,_,T,x,S){if(C.visible===!1)return;if(C.layers.test(_.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===yi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let O=t.update(C),V=C.material;if(Array.isArray(V)){let j=O.groups;for(let X=0,D=j.length;X<D;X++){let k=j[X],nt=V[k.materialIndex];if(nt&&nt.visible){let lt=E(C,nt,x,S);C.onBeforeShadow(i,C,_,T,O,lt,k),i.renderBufferDirect(T,null,O,lt,C,k),C.onAfterShadow(i,C,_,T,O,lt,k)}}}else if(V.visible){let j=E(C,V,x,S);C.onBeforeShadow(i,C,_,T,O,j,null),i.renderBufferDirect(T,null,O,j,C,null),C.onAfterShadow(i,C,_,T,O,j,null)}}let H=C.children;for(let O=0,V=H.length;O<V;O++)M(H[O],_,T,x,S)}function U(C){C.target.removeEventListener("dispose",U);for(let T in c){let x=c[T],S=C.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}var S2={[Tc]:Ac,[Rc]:Ic,[Cc]:Dc,[nr]:Pc,[Ac]:Tc,[Ic]:Rc,[Dc]:Cc,[Pc]:nr};function E2(i,t){function e(){let F=!1,St=new Ee,K=null,ot=new Ee(0,0,0,0);return{setMask:function(Dt){K!==Dt&&!F&&(i.colorMask(Dt,Dt,Dt,Dt),K=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Ct,oe,ke,en){en===!0&&(Dt*=ke,Ct*=ke,oe*=ke),St.set(Dt,Ct,oe,ke),ot.equals(St)===!1&&(i.clearColor(Dt,Ct,oe,ke),ot.copy(St))},reset:function(){F=!1,K=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,St=!1,K=null,ot=null,Dt=null;return{setReversed:function(Ct){if(St!==Ct){let oe=t.get("EXT_clip_control");St?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);let ke=Dt;Dt=null,this.setClear(ke)}St=Ct},getReversed:function(){return St},setTest:function(Ct){Ct?mt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Ct){K!==Ct&&!F&&(i.depthMask(Ct),K=Ct)},setFunc:function(Ct){if(St&&(Ct=S2[Ct]),ot!==Ct){switch(Ct){case Tc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Pc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Dt!==Ct&&(St&&(Ct=1-Ct),i.clearDepth(Ct),Dt=Ct)},reset:function(){F=!1,K=null,ot=null,Dt=null,St=!1}}}function s(){let F=!1,St=null,K=null,ot=null,Dt=null,Ct=null,oe=null,ke=null,en=null;return{setTest:function(Se){F||(Se?mt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Se){St!==Se&&!F&&(i.stencilMask(Se),St=Se)},setFunc:function(Se,Vn,ui){(K!==Se||ot!==Vn||Dt!==ui)&&(i.stencilFunc(Se,Vn,ui),K=Se,ot=Vn,Dt=ui)},setOp:function(Se,Vn,ui){(Ct!==Se||oe!==Vn||ke!==ui)&&(i.stencilOp(Se,Vn,ui),Ct=Se,oe=Vn,ke=ui)},setLocked:function(Se){F=Se},setClear:function(Se){en!==Se&&(i.clearStencil(Se),en=Se)},reset:function(){F=!1,St=null,K=null,ot=null,Dt=null,Ct=null,oe=null,ke=null,en=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],v=null,y=!1,g=null,m=null,w=null,E=null,M=null,U=null,C=null,_=new $t(0,0,0),T=0,x=!1,S=null,L=null,H=null,O=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,D=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=D>=2);let nt=null,lt={},Mt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),se=new Ee().fromArray(Mt),et=new Ee().fromArray(Ht);function pt(F,St,K,ot){let Dt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<K;oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(St+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ct}let At={};At[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(nr),ft(!1),It(ff),mt(i.CULL_FACE),N(Xe);function mt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Wt(F,St){return u[F]!==St?(i.bindFramebuffer(F,St),u[F]=St,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Vt(F,St){let K=d,ot=!1;if(F){K=f.get(St),K===void 0&&(K=[],f.set(St,K));let Dt=F.textures;if(K.length!==Dt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,oe=Dt.length;Ct<oe;Ct++)K[Ct]=i.COLOR_ATTACHMENT0+Ct;K.length=Dt.length,ot=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ot=!0);ot&&i.drawBuffers(K)}function ue(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let rt={[Un]:i.FUNC_ADD,[Ym]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};rt[Jm]=i.MIN,rt[jm]=i.MAX;let vt={[mr]:i.ZERO,[Km]:i.ONE,[Qm]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[nl]:i.DST_COLOR,[el]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(F,St,K,ot,Dt,Ct,oe,ke,en,Se){if(F===Xe){y===!0&&(kt(i.BLEND),y=!1);return}if(y===!1&&(mt(i.BLEND),y=!0),F!==Xh){if(F!==g||Se!==x){if((m!==Un||M!==Un)&&(i.blendEquation(i.FUNC_ADD),m=Un,M=Un),Se)switch(F){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFunc(i.ONE,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,E=null,U=null,C=null,_.set(0,0,0),T=0,g=F,x=Se}return}Dt=Dt||St,Ct=Ct||K,oe=oe||ot,(St!==m||Dt!==M)&&(i.blendEquationSeparate(rt[St],rt[Dt]),m=St,M=Dt),(K!==w||ot!==E||Ct!==U||oe!==C)&&(i.blendFuncSeparate(vt[K],vt[ot],vt[Ct],vt[oe]),w=K,E=ot,U=Ct,C=oe),(ke.equals(_)===!1||en!==T)&&(i.blendColor(ke.r,ke.g,ke.b,en),_.copy(ke),T=en),g=F,x=!1}function Ft(F,St){F.side===Fe?kt(i.CULL_FACE):mt(i.CULL_FACE);let K=F.side===rn;St&&(K=!K),ft(K),F.blending===js&&F.transparent===!1?N(Xe):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;a.setTest(ot),ot&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function It(F){F!==$m?(mt(i.CULL_FACE),F!==L&&(F===ff?i.cullFace(i.BACK):F===qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),L=F}function _t(F){F!==H&&(X&&i.lineWidth(F),H=F)}function Xt(F,St,K){F?(mt(i.POLYGON_OFFSET_FILL),(O!==St||V!==K)&&(i.polygonOffset(St,K),O=St,V=K)):kt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?mt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+j-1),nt!==F&&(i.activeTexture(F),nt=F)}function A(F,St,K){K===void 0&&(nt===null?K=i.TEXTURE0+j-1:K=nt);let ot=lt[K];ot===void 0&&(ot={type:void 0,texture:void 0},lt[K]=ot),(ot.type!==F||ot.texture!==St)&&(nt!==K&&(i.activeTexture(K),nt=K),i.bindTexture(F,St||At[F]),ot.type=F,ot.texture=St)}function q(){let F=lt[nt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(F){se.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function Ut(F){et.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function fe(F,St){let K=c.get(St);K===void 0&&(K=new WeakMap,c.set(St,K));let ot=K.get(F);ot===void 0&&(ot=i.getUniformBlockIndex(St,F.name),K.set(F,ot))}function Zt(F,St){let ot=c.get(St).get(F);l.get(St)!==ot&&(i.uniformBlockBinding(St,ot,F.__bindingPointIndex),l.set(St,ot))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,lt={},u={},f=new WeakMap,d=[],v=null,y=!1,g=null,m=null,w=null,E=null,M=null,U=null,C=null,_=new $t(0,0,0),T=0,x=!1,S=null,L=null,H=null,O=null,V=null,se.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:kt,bindFramebuffer:Wt,drawBuffers:Vt,useProgram:ue,setBlending:N,setMaterial:Ft,setFlipSided:ft,setCullFace:It,setLineWidth:_t,setPolygonOffset:Xt,setScissorTest:Rt,activeTexture:P,bindTexture:A,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:at,texImage2D:Lt,texImage3D:qt,updateUBOMapping:fe,uniformBlockBinding:Zt,texStorage2D:re,texStorage3D:gt,texSubImage2D:st,texSubImage3D:Nt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Tt,scissor:Yt,viewport:Ut,reset:ge}}function fd(i,t,e,n){let s=w2(n);switch(e){case Nd:return i*t;case Fd:return i*t;case Od:return i*t*2;case tu:return i*t/s.components*s.byteLength;case eu:return i*t/s.components*s.byteLength;case Bd:return i*t*2/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case kd:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case iu:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zd:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w2(i){switch(i){case Zn:case Dd:return{byteLength:1,components:1};case qr:case Ld:case kn:return{byteLength:2,components:1};case Kh:case Qh:return{byteLength:2,components:4};case hs:case jh:case ri:return{byteLength:4,components:1};case Ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function T2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return d?new OffscreenCanvas(P,A):Ta("canvas")}function y(P,A,q){let it=1,at=Rt(P);if((at.width>q||at.height>q)&&(it=q/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let st=Math.floor(it*at.width),Nt=Math.floor(it*at.height);u===void 0&&(u=v(st,Nt));let bt=A?v(st,Nt):u;return bt.width=st,bt.height=Nt,bt.getContext("2d").drawImage(P,0,0,st,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+st+"x"+Nt+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,A,q,it,at=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=A;if(A===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),A===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),A===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),A===i.RGBA){let Nt=at?sl:pe.getTransfer(it);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=Nt===be?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(P,A){let q;return P?A===null||A===hs||A===zi?q=i.DEPTH24_STENCIL8:A===ri?q=i.DEPTH32F_STENCIL8:A===qr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hs||A===zi?q=i.DEPTH_COMPONENT24:A===ri?q=i.DEPTH_COMPONENT32F:A===qr&&(q=i.DEPTH_COMPONENT16),q}function U(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==si?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=P.target;A.removeEventListener("dispose",C),T(A),A.isVideoTexture&&h.delete(A)}function _(P){let A=P.target;A.removeEventListener("dispose",_),S(A)}function T(P){let A=n.get(P);if(A.__webglInit===void 0)return;let q=P.source,it=f.get(q);if(it){let at=it[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&x(P),Object.keys(it).length===0&&f.delete(q)}n.remove(P)}function x(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let q=P.source,it=f.get(q);delete it[A.__cacheKey],o.memory.textures--}function S(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let at=0;at<A.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[it][at]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=P.textures;for(let it=0,at=q.length;it<at;it++){let st=n.get(q[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(q[it])}n.remove(P)}let L=0;function H(){L=0}function O(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function V(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function j(P,A){let q=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,P,A);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function X(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){et(q,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function D(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){et(q,P,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function k(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){pt(q,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let nt={[pn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Nc]:i.MIRRORED_REPEAT},lt={[on]:i.NEAREST,[u0]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Mt={[m0]:i.NEVER,[M0]:i.ALWAYS,[g0]:i.LESS,[Hd]:i.LEQUAL,[v0]:i.EQUAL,[x0]:i.GEQUAL,[y0]:i.GREATER,[_0]:i.NOTEQUAL};function Ht(P,A){if(A.type===ri&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===si||A.magFilter===Gl||A.magFilter===Vo||A.magFilter===cs||A.minFilter===si||A.minFilter===Gl||A.minFilter===Vo||A.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,nt[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,nt[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,nt[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,lt[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,lt[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==Vo&&A.minFilter!==cs||A.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function se(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",C));let it=A.source,at=f.get(it);at===void 0&&(at={},f.set(it,at));let st=V(A);if(st!==P.__cacheKey){at[st]===void 0&&(at[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[st].usedTimes++;let Nt=at[P.__cacheKey];Nt!==void 0&&(at[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&x(A)),P.__cacheKey=st,P.__webglTexture=at[st].texture}return q}function et(P,A,q){let it=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=i.TEXTURE_3D);let at=se(P,A),st=A.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+q);let Nt=n.get(st);if(st.version!==Nt.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let bt=pe.getPrimaries(pe.workingColorSpace),Tt=A.colorSpace===ki?null:pe.getPrimaries(A.colorSpace),re=A.colorSpace===ki||bt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let gt=y(A.image,!1,s.maxTextureSize);gt=Xt(A,gt);let Lt=r.convert(A.format,A.colorSpace),qt=r.convert(A.type),Yt=E(A.internalFormat,Lt,qt,A.colorSpace,A.isVideoTexture);Ht(it,A);let Ut,fe=A.mipmaps,Zt=A.isVideoTexture!==!0,ge=Nt.__version===void 0||at===!0,F=st.dataReady,St=U(A,gt);if(A.isDepthTexture)Yt=M(A.format===Hi,A.type),ge&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Yt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Yt,gt.width,gt.height,0,Lt,qt,null));else if(A.isDataTexture)if(fe.length>0){Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,St,Yt,fe[0].width,fe[0].height);for(let K=0,ot=fe.length;K<ot;K++)Ut=fe[K],Zt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Lt,qt,Ut.data):e.texImage2D(i.TEXTURE_2D,K,Yt,Ut.width,Ut.height,0,Lt,qt,Ut.data);A.generateMipmaps=!1}else Zt?(ge&&e.texStorage2D(i.TEXTURE_2D,St,Yt,gt.width,gt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Lt,qt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,gt.width,gt.height,0,Lt,qt,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Yt,fe[0].width,fe[0].height,gt.depth);for(let K=0,ot=fe.length;K<ot;K++)if(Ut=fe[K],A.format!==wn)if(Lt!==null)if(Zt){if(F)if(A.layerUpdates.size>0){let Dt=fd(Ut.width,Ut.height,A.format,A.type);for(let Ct of A.layerUpdates){let oe=Ut.data.subarray(Ct*Dt/Ut.data.BYTES_PER_ELEMENT,(Ct+1)*Dt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Ct,Ut.width,Ut.height,1,Lt,oe)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ut.width,Ut.height,gt.depth,Lt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Yt,Ut.width,Ut.height,gt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ut.width,Ut.height,gt.depth,Lt,qt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Yt,Ut.width,Ut.height,gt.depth,0,Lt,qt,Ut.data)}else{Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,St,Yt,fe[0].width,fe[0].height);for(let K=0,ot=fe.length;K<ot;K++)Ut=fe[K],A.format!==wn?Lt!==null?Zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Lt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Yt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ut.width,Ut.height,Lt,qt,Ut.data):e.texImage2D(i.TEXTURE_2D,K,Yt,Ut.width,Ut.height,0,Lt,qt,Ut.data)}else if(A.isDataArrayTexture)if(Zt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Yt,gt.width,gt.height,gt.depth),F)if(A.layerUpdates.size>0){let K=fd(gt.width,gt.height,A.format,A.type);for(let ot of A.layerUpdates){let Dt=gt.data.subarray(ot*K/gt.data.BYTES_PER_ELEMENT,(ot+1)*K/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,gt.width,gt.height,1,Lt,qt,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Lt,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,gt.width,gt.height,gt.depth,0,Lt,qt,gt.data);else if(A.isData3DTexture)Zt?(ge&&e.texStorage3D(i.TEXTURE_3D,St,Yt,gt.width,gt.height,gt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Lt,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,gt.width,gt.height,gt.depth,0,Lt,qt,gt.data);else if(A.isFramebufferTexture){if(ge)if(Zt)e.texStorage2D(i.TEXTURE_2D,St,Yt,gt.width,gt.height);else{let K=gt.width,ot=gt.height;for(let Dt=0;Dt<St;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Yt,K,ot,0,Lt,qt,null),K>>=1,ot>>=1}}else if(fe.length>0){if(Zt&&ge){let K=Rt(fe[0]);e.texStorage2D(i.TEXTURE_2D,St,Yt,K.width,K.height)}for(let K=0,ot=fe.length;K<ot;K++)Ut=fe[K],Zt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Lt,qt,Ut):e.texImage2D(i.TEXTURE_2D,K,Yt,Lt,qt,Ut);A.generateMipmaps=!1}else if(Zt){if(ge){let K=Rt(gt);e.texStorage2D(i.TEXTURE_2D,St,Yt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Lt,qt,gt);g(A)&&m(it),Nt.__version=st.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function pt(P,A,q){if(A.image.length!==6)return;let it=se(P,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let st=n.get(at);if(at.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let Nt=pe.getPrimaries(pe.workingColorSpace),bt=A.colorSpace===ki?null:pe.getPrimaries(A.colorSpace),Tt=A.colorSpace===ki||Nt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let re=A.isCompressedTexture||A.image[0].isCompressedTexture,gt=A.image[0]&&A.image[0].isDataTexture,Lt=[];for(let ot=0;ot<6;ot++)!re&&!gt?Lt[ot]=y(A.image[ot],!0,s.maxCubemapSize):Lt[ot]=gt?A.image[ot].image:A.image[ot],Lt[ot]=Xt(A,Lt[ot]);let qt=Lt[0],Yt=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),fe=E(A.internalFormat,Yt,Ut,A.colorSpace),Zt=A.isVideoTexture!==!0,ge=st.__version===void 0||it===!0,F=at.dataReady,St=U(A,qt);Ht(i.TEXTURE_CUBE_MAP,A);let K;if(re){Zt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,fe,qt.width,qt.height);for(let ot=0;ot<6;ot++){K=Lt[ot].mipmaps;for(let Dt=0;Dt<K.length;Dt++){let Ct=K[Dt];A.format!==wn?Yt!==null?Zt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Ct.width,Ct.height,Yt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,fe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Ct.width,Ct.height,Yt,Ut,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,fe,Ct.width,Ct.height,0,Yt,Ut,Ct.data)}}}else{if(K=A.mipmaps,Zt&&ge){K.length>0&&St++;let ot=Rt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,fe,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(gt){Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Lt[ot].width,Lt[ot].height,Yt,Ut,Lt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,fe,Lt[ot].width,Lt[ot].height,0,Yt,Ut,Lt[ot].data);for(let Dt=0;Dt<K.length;Dt++){let oe=K[Dt].image[ot].image;Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,oe.width,oe.height,Yt,Ut,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,fe,oe.width,oe.height,0,Yt,Ut,oe.data)}}else{Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Yt,Ut,Lt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,fe,Yt,Ut,Lt[ot]);for(let Dt=0;Dt<K.length;Dt++){let Ct=K[Dt];Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,Yt,Ut,Ct.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,fe,Yt,Ut,Ct.image[ot])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),st.__version=at.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function At(P,A,q,it,at,st){let Nt=r.convert(q.format,q.colorSpace),bt=r.convert(q.type),Tt=E(q.internalFormat,Nt,bt,q.colorSpace),re=n.get(A),gt=n.get(q);if(gt.__renderTarget=A,!re.__hasExternalTextures){let Lt=Math.max(1,A.width>>st),qt=Math.max(1,A.height>>st);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,st,Tt,Lt,qt,A.depth,0,Nt,bt,null):e.texImage2D(at,st,Tt,Lt,qt,0,Nt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,at,gt.__webglTexture,0,ft(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,at,gt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let it=A.depthTexture,at=it&&it.isDepthTexture?it.type:null,st=M(A.stencilBuffer,at),Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ft(A);It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,st,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,st,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,P)}else{let it=A.textures;for(let at=0;at<it.length;at++){let st=it[at],Nt=r.convert(st.format,st.colorSpace),bt=r.convert(st.type),Tt=E(st.internalFormat,Nt,bt,st.colorSpace),re=ft(A);q&&It(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Tt,A.width,A.height):It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),j(A.depthTexture,0);let at=it.__webglTexture,st=ft(A);if(A.depthTexture.format===Ks)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(A.depthTexture.format===Hi)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Wt(P){let A=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=it}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");kt(A.__webglFramebuffer,P)}else if(q){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=i.createRenderbuffer(),mt(A.__webglDepthbuffer[it],P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),mt(A.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,A,q){let it=n.get(P);A!==void 0&&At(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Wt(P)}function ue(P){let A=P.texture,q=n.get(P),it=n.get(A);P.addEventListener("dispose",_);let at=P.textures,st=P.isWebGLCubeRenderTarget===!0,Nt=at.length>1;if(Nt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=A.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[bt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)q.__webglFramebuffer[bt][Tt]=i.createFramebuffer()}else q.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let bt=0;bt<A.mipmaps.length;bt++)q.__webglFramebuffer[bt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let bt=0,Tt=at.length;bt<Tt;bt++){let re=n.get(at[bt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&It(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let bt=0;bt<at.length;bt++){let Tt=at[bt];q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[bt]);let re=r.convert(Tt.format,Tt.colorSpace),gt=r.convert(Tt.type),Lt=E(Tt.internalFormat,re,gt,Tt.colorSpace,P.isXRRenderTarget===!0),qt=ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,A);for(let bt=0;bt<6;bt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)At(q.__webglFramebuffer[bt][Tt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Tt);else At(q.__webglFramebuffer[bt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let bt=0,Tt=at.length;bt<Tt;bt++){let re=at[bt],gt=n.get(re);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Ht(i.TEXTURE_2D,re),At(q.__webglFramebuffer,P,re,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(re)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,it.__webglTexture),Ht(bt,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)At(q.__webglFramebuffer[Tt],P,A,i.COLOR_ATTACHMENT0,bt,Tt);else At(q.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,bt,0);g(A)&&m(bt),e.unbindTexture()}P.depthBuffer&&Wt(P)}function rt(P){let A=P.textures;for(let q=0,it=A.length;q<it;q++){let at=A[q];if(g(at)){let st=w(P),Nt=n.get(at).__webglTexture;e.bindTexture(st,Nt),m(st),e.unbindTexture()}}}let vt=[],N=[];function Ft(P){if(P.samples>0){if(It(P)===!1){let A=P.textures,q=P.width,it=P.height,at=i.COLOR_BUFFER_BIT,st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(P),bt=A.length>1;if(bt)for(let Tt=0;Tt<A.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let re=n.get(A[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,q,it,0,0,q,it,at,i.NEAREST),l===!0&&(vt.length=0,N.length=0,vt.push(i.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(st),N.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Tt=0;Tt<A.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let re=n.get(A[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ft(P){return Math.min(s.maxSamples,P.samples)}function It(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Xt(P,A){let q=P.colorSpace,it=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==gr&&q!==ki&&(pe.getTransfer(q)===be?(it!==wn||at!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=D,this.setTextureCube=k,this.rebindTextures=Vt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=It}function A2(i,t){function e(n,s=ki){let r,o=pe.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.BYTE;if(n===Ld)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===jh)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===kd)return i.RGB;if(n===wn)return i.RGBA;if(n===Fd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===Bd)return i.RG;if(n===nu)return i.RG_INTEGER;if(n===iu)return i.RGBA_INTEGER;if(n===_a||n===xa||n===Ma||n===ba)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Hc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Wc||n===Xc||n===$c||n===qc||n===Yc||n===Zc||n===Jc||n===jc||n===Kc||n===Qc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===ih||n===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zd||n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bh=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},R2={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:C2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,y=new Sh,g=e.getContextAttributes(),m=null,w=null,E=[],M=[],U=new ct,C=null,_=new je;_.viewport=new Ee;let T=new je;T.viewport=new Ee;let x=[_,T],S=new bh,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=E[et];return pt===void 0&&(pt=new Gr,E[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=E[et];return pt===void 0&&(pt=new Gr,E[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=E[et];return pt===void 0&&(pt=new Gr,E[et]=pt),pt.getHandSpace()};function O(et){let pt=M.indexOf(et.inputSource);if(pt===-1)return;let At=E[pt];At!==void 0&&(At.update(et.inputSource,et.frame,c||o),At.dispatchEvent({type:et.type,data:et.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let et=0;et<E.length;et++){let pt=M[et];pt!==null&&(M[et]=null,E[et].disconnect(pt))}L=null,H=null,y.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,w=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let pt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ke(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let pt=null,At=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=g.stencil?Hi:Ks,At=g.stencil?zi:hs);let kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Ke(f.textureWidth,f.textureHeight,{format:wn,type:Zn,depthTexture:new ar(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(et){for(let pt=0;pt<et.removed.length;pt++){let At=et.removed[pt],mt=M.indexOf(At);mt>=0&&(M[mt]=null,E[mt].disconnect(At))}for(let pt=0;pt<et.added.length;pt++){let At=et.added[pt],mt=M.indexOf(At);if(mt===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=M.length){M.push(At),mt=Wt;break}else if(M[Wt]===null){M[Wt]=At,mt=Wt;break}if(mt===-1)break}let kt=E[mt];kt&&kt.connect(At)}}let X=new I,D=new I;function k(et,pt,At){X.setFromMatrixPosition(pt.matrixWorld),D.setFromMatrixPosition(At.matrixWorld);let mt=X.distanceTo(D),kt=pt.projectionMatrix.elements,Wt=At.projectionMatrix.elements,Vt=kt[14]/(kt[10]-1),ue=kt[14]/(kt[10]+1),rt=(kt[9]+1)/kt[5],vt=(kt[9]-1)/kt[5],N=(kt[8]-1)/kt[0],Ft=(Wt[8]+1)/Wt[0],ft=Vt*N,It=Vt*Ft,_t=mt/(-N+Ft),Xt=_t*-N;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Xt),et.translateZ(_t),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),kt[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Rt=Vt+_t,P=ue+_t,A=ft-Xt,q=It+(mt-Xt),it=rt*ue/P*Rt,at=vt*ue/P*Rt;et.projectionMatrix.makePerspective(A,q,it,at,Rt,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function nt(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,At=et.far;y.texture!==null&&(y.depthNear>0&&(pt=y.depthNear),y.depthFar>0&&(At=y.depthFar)),S.near=T.near=_.near=pt,S.far=T.far=_.far=At,(L!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),_.layers.mask=et.layers.mask|2,T.layers.mask=et.layers.mask|4,S.layers.mask=_.layers.mask|T.layers.mask;let mt=et.parent,kt=S.cameras;nt(S,mt);for(let Wt=0;Wt<kt.length;Wt++)nt(kt[Wt],mt);kt.length===2?k(S,_,T):S.projectionMatrix.copy(_.projectionMatrix),lt(et,S,mt)};function lt(et,pt,At){At===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(At.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Yr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let Mt=null;function Ht(et,pt){if(h=pt.getViewerPose(c||o),v=pt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let mt=!1;At.length!==S.cameras.length&&(S.cameras.length=0,mt=!0);for(let Wt=0;Wt<At.length;Wt++){let Vt=At[Wt],ue=null;if(d!==null)ue=d.getViewport(Vt);else{let vt=u.getViewSubImage(f,Vt);ue=vt.viewport,Wt===0&&(t.setRenderTargetTextures(w,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(w))}let rt=x[Wt];rt===void 0&&(rt=new je,rt.layers.enable(Wt),rt.viewport=new Ee,x[Wt]=rt),rt.matrix.fromArray(Vt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Vt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ue.x,ue.y,ue.width,ue.height),Wt===0&&(S.matrix.copy(rt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),mt===!0&&S.cameras.push(rt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Wt=u.getDepthInformation(At[0]);Wt&&Wt.isValid&&Wt.texture&&y.init(t,Wt,s.renderState)}}for(let At=0;At<E.length;At++){let mt=M[At],kt=E[At];mt!==null&&kt!==void 0&&kt.update(mt,pt,c||o)}Mt&&Mt(et,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),v=null}let se=new $d;se.setAnimationLoop(Ht),this.setAnimationLoop=function(et){Mt=et},this.dispose=function(){}}},os=new yn,I2=new Kt;function D2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Xd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,E,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=t.get(m),E=w.envMap,M=w.envMapRotation;E&&(g.envMap.value=E,os.copy(M),os.x*=-1,os.y*=-1,os.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(I2.makeRotationFromEuler(os)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let M=E.program;n.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(v(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",g));let U=E.program;n.updateUBOMapping(w,U);let C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){let E=u();w.__bindingPointIndex=E;let M=i.createBuffer(),U=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],M=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,_=M.length;C<_;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,S=T.length;x<S;x++){let L=T[x];if(d(L,C,x,U)===!0){let H=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],V=0;for(let j=0;j<O.length;j++){let X=O[j],D=y(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,H+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,E,M,U){let C=w.value,_=E+"_"+M;if(U[_]===void 0)return typeof C=="number"||typeof C=="boolean"?U[_]=C:U[_]=C.clone(),!0;{let T=U[_];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return U[_]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function v(w){let E=w.uniforms,M=0,U=16;for(let _=0,T=E.length;_<T;_++){let x=Array.isArray(E[_])?E[_]:[E[_]];for(let S=0,L=x.length;S<L;S++){let H=x[S],O=Array.isArray(H.value)?H.value:[H.value];for(let V=0,j=O.length;V<j;V++){let X=O[V],D=y(X),k=M%U,nt=k%D.boundary,lt=k+nt;M+=nt,lt!==0&&U-lt<D.storage&&(M+=U-lt),H.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=D.storage}}}let C=M%U;return C>0&&(M+=U-C),w.__size=M,w.__cache={},this}function y(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function g(w){let E=w.target;E.removeEventListener("dispose",g);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var La=class{constructor(t={}){let{canvas:e=O0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,w=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Oi,this.toneMappingExposure=1;let M=this,U=!1,C=0,_=0,T=null,x=-1,S=null,L=new Ee,H=new Ee,O=null,V=new $t(0),j=0,X=e.width,D=e.height,k=1,nt=null,lt=null,Mt=new Ee(0,0,X,D),Ht=new Ee(0,0,X,D),se=!1,et=new Jr,pt=!1,At=!1,mt=new Kt,kt=new Kt,Wt=new I,Vt=new Ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function vt(){return T===null?k:1}let N=n;function Ft(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),N===null){let B="webgl2";if(N=Ft(B,R),N===null)throw Ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ft,It,_t,Xt,Rt,P,A,q,it,at,st,Nt,bt,Tt,re,gt,Lt,qt,Yt,Ut,fe,Zt,ge,F;function St(){ft=new Zv(N),ft.init(),Zt=new A2(N,ft),It=new Gv(N,ft,t,Zt),_t=new E2(N,ft),It.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Xt=new Kv(N),Rt=new u2,P=new T2(N,ft,_t,Rt,It,Zt,Xt),A=new Xv(M),q=new Yv(M),it=new rg(N),ge=new Hv(N,it),at=new Jv(N,it,Xt,ge),st=new ty(N,at,it,Xt),Yt=new Qv(N,It,P),gt=new Wv(Rt),Nt=new h2(M,A,q,ft,It,ge,gt),bt=new D2(M,Rt),Tt=new d2,re=new _2(ft),qt=new zv(M,A,q,_t,st,d,l),Lt=new b2(M,st,It),F=new L2(N,Xt,It,_t),Ut=new Vv(N,ft,Xt),fe=new jv(N,ft,Xt),Xt.programs=Nt.programs,M.capabilities=It,M.extensions=ft,M.properties=Rt,M.renderLists=Tt,M.shadowMap=Lt,M.state=_t,M.info=Xt}St();let K=new Eh(M,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(X,D,!1))},this.getSize=function(R){return R.set(X,D)},this.setSize=function(R,B,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,D=B,e.width=Math.floor(R*k),e.height=Math.floor(B*k),Z===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(X*k,D*k).floor()},this.setDrawingBufferSize=function(R,B,Z){X=R,D=B,k=Z,e.width=Math.floor(R*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,B,Z,J){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,B,Z,J),_t.viewport(L.copy(Mt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,B,Z,J){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,B,Z,J),_t.scissor(H.copy(Ht).multiplyScalar(k).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){_t.setScissorTest(se=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(R=!0,B=!0,Z=!0){let J=0;if(R){let z=!1;if(T!==null){let yt=T.texture.format;z=yt===iu||yt===nu||yt===eu}if(z){let yt=T.texture.type,Pt=yt===Zn||yt===hs||yt===qr||yt===zi||yt===Kh||yt===Qh,Ot=qt.getClearColor(),Bt=qt.getClearAlpha(),jt=Ot.r,ae=Ot.g,zt=Ot.b;Pt?(v[0]=jt,v[1]=ae,v[2]=zt,v[3]=Bt,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=jt,y[1]=ae,y[2]=zt,y[3]=Bt,N.clearBufferiv(N.COLOR,0,y))}else J|=N.COLOR_BUFFER_BIT}B&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Tt.dispose(),re.dispose(),Rt.dispose(),A.dispose(),q.dispose(),st.dispose(),ge.dispose(),F.dispose(),Nt.dispose(),K.dispose(),K.removeEventListener("sessionstart",sf),K.removeEventListener("sessionend",rf),ts.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let R=Xt.autoReset,B=Lt.enabled,Z=Lt.autoUpdate,J=Lt.needsUpdate,z=Lt.type;St(),Xt.autoReset=R,Lt.enabled=B,Lt.autoUpdate=Z,Lt.needsUpdate=J,Lt.type=z}function Ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let B=R.target;B.removeEventListener("dispose",oe),ke(B)}function ke(R){en(R),Rt.remove(R)}function en(R){let B=Rt.get(R).programs;B!==void 0&&(B.forEach(function(Z){Nt.releaseProgram(Z)}),R.isShaderMaterial&&Nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,J,z,yt){B===null&&(B=ue);let Pt=z.isMesh&&z.matrixWorld.determinant()<0,Ot=Gm(R,B,Z,J,z);_t.setMaterial(J,Pt);let Bt=Z.index,jt=1;if(J.wireframe===!0){if(Bt=at.getWireframeAttribute(Z),Bt===void 0)return;jt=2}let ae=Z.drawRange,zt=Z.attributes.position,ve=ae.start*jt,Ae=(ae.start+ae.count)*jt;yt!==null&&(ve=Math.max(ve,yt.start*jt),Ae=Math.min(Ae,(yt.start+yt.count)*jt)),Bt!==null?(ve=Math.max(ve,0),Ae=Math.min(Ae,Bt.count)):zt!=null&&(ve=Math.max(ve,0),Ae=Math.min(Ae,zt.count));let Re=Ae-ve;if(Re<0||Re===1/0)return;ge.setup(z,J,Ot,Z,Bt);let gn,xe=Ut;if(Bt!==null&&(gn=it.get(Bt),xe=fe,xe.setIndex(gn)),z.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*vt()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(z.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*vt()),z.isLineSegments?xe.setMode(N.LINES):z.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else z.isPoints?xe.setMode(N.POINTS):z.isSprite&&xe.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Gt=z._multiDrawStarts,fi=z._multiDrawCounts,Me=z._multiDrawCount,Gn=Bt?it.get(Bt).bytesPerElement:1,Ds=Rt.get(J).currentProgram.getUniforms();for(let bn=0;bn<Me;bn++)Ds.setValue(N,"_gl_DrawID",bn),xe.render(Gt[bn]/Gn,fi[bn])}else if(z.isInstancedMesh)xe.renderInstances(ve,Re,z.count);else if(Z.isInstancedBufferGeometry){let Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fi=Math.min(Z.instanceCount,Gt);xe.renderInstances(ve,Re,fi)}else xe.render(ve,Re)};function Se(R,B,Z){R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,Ho(R,B,Z),R.side=Bi,R.needsUpdate=!0,Ho(R,B,Z),R.side=Fe):Ho(R,B,Z)}this.compile=function(R,B,Z=null){Z===null&&(Z=R),m=re.get(Z),m.init(B),E.push(m),Z.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),R!==Z&&R.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let J=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let yt=z.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let Ot=yt[Pt];Se(Ot,Z,z),J.add(Ot)}else Se(yt,Z,z),J.add(yt)}),E.pop(),m=null,J},this.compileAsync=function(R,B,Z=null){let J=this.compile(R,B,Z);return new Promise(z=>{function yt(){if(J.forEach(function(Pt){Rt.get(Pt).currentProgram.isReady()&&J.delete(Pt)}),J.size===0){z(R);return}setTimeout(yt,10)}ft.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Vn=null;function ui(R){Vn&&Vn(R)}function sf(){ts.stop()}function rf(){ts.start()}let ts=new $d;ts.setAnimationLoop(ui),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(R){Vn=R,K.setAnimationLoop(R),R===null?ts.stop():ts.start()},K.addEventListener("sessionstart",sf),K.addEventListener("sessionend",rf),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,B,T),m=re.get(R,E.length),m.init(B),E.push(m),kt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),et.setFromProjectionMatrix(kt),At=this.localClippingEnabled,pt=gt.init(this.clippingPlanes,At),g=Tt.get(R,w.length),g.init(),w.push(g),K.enabled===!0&&K.isPresenting===!0){let yt=M.xr.getDepthSensingMesh();yt!==null&&Vl(yt,B,-1/0,M.sortObjects)}Vl(R,B,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(nt,lt),rt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,rt&&qt.addToRenderList(g,R),this.info.render.frame++,pt===!0&&gt.beginShadows();let Z=m.state.shadowsArray;Lt.render(Z,R,B),pt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){let yt=B.cameras;if(z.length>0)for(let Pt=0,Ot=yt.length;Pt<Ot;Pt++){let Bt=yt[Pt];af(J,z,R,Bt)}rt&&qt.render(R);for(let Pt=0,Ot=yt.length;Pt<Ot;Pt++){let Bt=yt[Pt];of(g,R,Bt,Bt.viewport)}}else z.length>0&&af(J,z,R,B),rt&&qt.render(R),of(g,R,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(M,R,B),ge.resetDefaultState(),x=-1,S=null,E.pop(),E.length>0?(m=E[E.length-1],pt===!0&&gt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Vl(R,B,Z,J){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){J&&Vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(kt);let Pt=st.update(R),Ot=R.material;Ot.visible&&g.push(R,Pt,Ot,Z,Vt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){let Pt=st.update(R),Ot=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Vt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Vt.copy(Pt.boundingSphere.center)),Vt.applyMatrix4(R.matrixWorld).applyMatrix4(kt)),Array.isArray(Ot)){let Bt=Pt.groups;for(let jt=0,ae=Bt.length;jt<ae;jt++){let zt=Bt[jt],ve=Ot[zt.materialIndex];ve&&ve.visible&&g.push(R,Pt,ve,Z,Vt.z,zt)}}else Ot.visible&&g.push(R,Pt,Ot,Z,Vt.z,null)}}let yt=R.children;for(let Pt=0,Ot=yt.length;Pt<Ot;Pt++)Vl(yt[Pt],B,Z,J)}function of(R,B,Z,J){let z=R.opaque,yt=R.transmissive,Pt=R.transparent;m.setupLightsView(Z),pt===!0&&gt.setGlobalState(M.clippingPlanes,Z),J&&_t.viewport(L.copy(J)),z.length>0&&zo(z,B,Z),yt.length>0&&zo(yt,B,Z),Pt.length>0&&zo(Pt,B,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function af(R,B,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ke(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?kn:Zn,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let yt=m.state.transmissionRenderTarget[J.id],Pt=J.viewport||L;yt.setSize(Pt.z,Pt.w);let Ot=M.getRenderTarget();M.setRenderTarget(yt),M.getClearColor(V),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),rt&&qt.render(Z);let Bt=M.toneMapping;M.toneMapping=Oi;let jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),pt===!0&&gt.setGlobalState(M.clippingPlanes,J),zo(R,Z,J),P.updateMultisampleRenderTarget(yt),P.updateRenderTargetMipmap(yt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let zt=0,ve=B.length;zt<ve;zt++){let Ae=B[zt],Re=Ae.object,gn=Ae.geometry,xe=Ae.material,Gt=Ae.group;if(xe.side===Fe&&Re.layers.test(J.layers)){let fi=xe.side;xe.side=rn,xe.needsUpdate=!0,lf(Re,Z,J,gn,xe,Gt),xe.side=fi,xe.needsUpdate=!0,ae=!0}}ae===!0&&(P.updateMultisampleRenderTarget(yt),P.updateRenderTargetMipmap(yt))}M.setRenderTarget(Ot),M.setClearColor(V,j),jt!==void 0&&(J.viewport=jt),M.toneMapping=Bt}function zo(R,B,Z){let J=B.isScene===!0?B.overrideMaterial:null;for(let z=0,yt=R.length;z<yt;z++){let Pt=R[z],Ot=Pt.object,Bt=Pt.geometry,jt=J===null?Pt.material:J,ae=Pt.group;Ot.layers.test(Z.layers)&&lf(Ot,B,Z,Bt,jt,ae)}}function lf(R,B,Z,J,z,yt){R.onBeforeRender(M,B,Z,J,z,yt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(M,B,Z,J,R,yt),z.transparent===!0&&z.side===Fe&&z.forceSinglePass===!1?(z.side=rn,z.needsUpdate=!0,M.renderBufferDirect(Z,B,J,z,R,yt),z.side=Bi,z.needsUpdate=!0,M.renderBufferDirect(Z,B,J,z,R,yt),z.side=Fe):M.renderBufferDirect(Z,B,J,z,R,yt),R.onAfterRender(M,B,Z,J,z,yt)}function Ho(R,B,Z){B.isScene!==!0&&(B=ue);let J=Rt.get(R),z=m.state.lights,yt=m.state.shadowsArray,Pt=z.state.version,Ot=Nt.getParameters(R,z.state,yt,B,Z),Bt=Nt.getProgramCacheKey(Ot),jt=J.programs;J.environment=R.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(R.isMeshStandardMaterial?q:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",oe),jt=new Map,J.programs=jt);let ae=jt.get(Bt);if(ae!==void 0){if(J.currentProgram===ae&&J.lightsStateVersion===Pt)return hf(R,Ot),ae}else Ot.uniforms=Nt.getUniforms(R),R.onBeforeCompile(Ot,M),ae=Nt.acquireProgram(Ot,Bt),jt.set(Bt,ae),J.uniforms=Ot.uniforms;let zt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=gt.uniform),hf(R,Ot),J.needsLights=Xm(R),J.lightsStateVersion=Pt,J.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=ae,J.uniformsList=null,ae}function cf(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=er.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function hf(R,B){let Z=Rt.get(R);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Gm(R,B,Z,J,z){B.isScene!==!0&&(B=ue),P.resetTextureUnits();let yt=B.fog,Pt=J.isMeshStandardMaterial?B.environment:null,Ot=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:gr,Bt=(J.isMeshStandardMaterial?q:A).get(J.envMap||Pt),jt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ae=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!Z.morphAttributes.position,ve=!!Z.morphAttributes.normal,Ae=!!Z.morphAttributes.color,Re=Oi;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Re=M.toneMapping);let gn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xe=gn!==void 0?gn.length:0,Gt=Rt.get(J),fi=m.state.lights;if(pt===!0&&(At===!0||R!==S)){let Dn=R===S&&J.id===x;gt.setState(J,R,Dn)}let Me=!1;J.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==fi.state.version||Gt.outputColorSpace!==Ot||z.isBatchedMesh&&Gt.batching===!1||!z.isBatchedMesh&&Gt.batching===!0||z.isBatchedMesh&&Gt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Gt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Gt.instancing===!1||!z.isInstancedMesh&&Gt.instancing===!0||z.isSkinnedMesh&&Gt.skinning===!1||!z.isSkinnedMesh&&Gt.skinning===!0||z.isInstancedMesh&&Gt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Gt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Gt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Gt.instancingMorph===!1&&z.morphTexture!==null||Gt.envMap!==Bt||J.fog===!0&&Gt.fog!==yt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==ae||Gt.morphTargets!==zt||Gt.morphNormals!==ve||Gt.morphColors!==Ae||Gt.toneMapping!==Re||Gt.morphTargetsCount!==xe)&&(Me=!0):(Me=!0,Gt.__version=J.version);let Gn=Gt.currentProgram;Me===!0&&(Gn=Ho(J,B,z));let Ds=!1,bn=!1,Pr=!1,Ce=Gn.getUniforms(),ni=Gt.uniforms;if(_t.useProgram(Gn.program)&&(Ds=!0,bn=!0,Pr=!0),J.id!==x&&(x=J.id,bn=!0),Ds||S!==R){_t.buffers.depth.getReversed()?(mt.copy(R.projectionMatrix),z0(mt),H0(mt),Ce.setValue(N,"projectionMatrix",mt)):Ce.setValue(N,"projectionMatrix",R.projectionMatrix),Ce.setValue(N,"viewMatrix",R.matrixWorldInverse);let Ri=Ce.map.cameraPosition;Ri!==void 0&&Ri.setValue(N,Wt.setFromMatrixPosition(R.matrixWorld)),It.logarithmicDepthBuffer&&Ce.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ce.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,bn=!0,Pr=!0)}if(z.isSkinnedMesh){Ce.setOptional(N,z,"bindMatrix"),Ce.setOptional(N,z,"bindMatrixInverse");let Dn=z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ce.setValue(N,"boneTexture",Dn.boneTexture,P))}z.isBatchedMesh&&(Ce.setOptional(N,z,"batchingTexture"),Ce.setValue(N,"batchingTexture",z._matricesTexture,P),Ce.setOptional(N,z,"batchingIdTexture"),Ce.setValue(N,"batchingIdTexture",z._indirectTexture,P),Ce.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Ce.setValue(N,"batchingColorTexture",z._colorsTexture,P));let Ir=Z.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&Yt.update(z,Z,Gn),(bn||Gt.receiveShadow!==z.receiveShadow)&&(Gt.receiveShadow=z.receiveShadow,Ce.setValue(N,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ni.envMap.value=Bt,ni.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(ni.envMapIntensity.value=B.environmentIntensity),bn&&(Ce.setValue(N,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&Wm(ni,Pr),yt&&J.fog===!0&&bt.refreshFogUniforms(ni,yt),bt.refreshMaterialUniforms(ni,J,k,D,m.state.transmissionRenderTarget[R.id]),er.upload(N,cf(Gt),ni,P)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(er.upload(N,cf(Gt),ni,P),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ce.setValue(N,"center",z.center),Ce.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ce.setValue(N,"normalMatrix",z.normalMatrix),Ce.setValue(N,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Dn=J.uniformsGroups;for(let Ri=0,Ci=Dn.length;Ri<Ci;Ri++){let uf=Dn[Ri];F.update(uf,Gn),F.bind(uf,Gn)}}return Gn}function Wm(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Xm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,B,Z){Rt.get(R.texture).__webglTexture=B,Rt.get(R.depthTexture).__webglTexture=Z;let J=Rt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){let Z=Rt.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Z=0){T=R,C=B,_=Z;let J=!0,z=null,yt=!1,Pt=!1;if(R){let Bt=Rt.get(R);if(Bt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Bt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Bt.__hasExternalTextures)P.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(Bt.__boundDepthTexture!==zt){if(zt!==null&&Rt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Pt=!0);let ae=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ae[B])?z=ae[B][Z]:z=ae[B],yt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?z=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(ae)?z=ae[Z]:z=ae,L.copy(R.viewport),H.copy(R.scissor),O=R.scissorTest}else L.copy(Mt).multiplyScalar(k).floor(),H.copy(Ht).multiplyScalar(k).floor(),O=se;if(_t.bindFramebuffer(N.FRAMEBUFFER,z)&&J&&_t.drawBuffers(R,z),_t.viewport(L),_t.scissor(H),_t.setScissorTest(O),yt){let Bt=Rt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,Z)}else if(Pt){let Bt=Rt.get(R.texture),jt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,Z||0,jt)}x=-1},this.readRenderTargetPixels=function(R,B,Z,J,z,yt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){_t.bindFramebuffer(N.FRAMEBUFFER,Ot);try{let Bt=R.texture,jt=Bt.format,ae=Bt.type;if(!It.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-J&&Z>=0&&Z<=R.height-z&&N.readPixels(B,Z,J,z,Zt.convert(jt),Zt.convert(ae),yt)}finally{let Bt=T!==null?Rt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,B,Z,J,z,yt,Pt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){let Bt=R.texture,jt=Bt.format,ae=Bt.type;if(!It.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-J&&Z>=0&&Z<=R.height-z){_t.bindFramebuffer(N.FRAMEBUFFER,Ot);let zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(B,Z,J,z,Zt.convert(jt),Zt.convert(ae),0);let ve=T!==null?Rt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,ve);let Ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await B0(N,Ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.deleteBuffer(zt),N.deleteSync(Ae),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,Z=0){R.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-Z),z=Math.floor(R.image.width*J),yt=Math.floor(R.image.height*J),Pt=B!==null?B.x:0,Ot=B!==null?B.y:0;P.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Pt,Ot,z,yt),_t.unbindTexture()},this.copyTextureToTexture=function(R,B,Z=null,J=null,z=0){R.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],B=arguments[2],z=arguments[3]||0,Z=null);let yt,Pt,Ot,Bt,jt,ae,zt,ve,Ae,Re=R.isCompressedTexture?R.mipmaps[z]:R.image;Z!==null?(yt=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Ot=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,jt=Z.min.y,ae=Z.isBox3?Z.min.z:0):(yt=Re.width,Pt=Re.height,Ot=Re.depth||1,Bt=0,jt=0,ae=0),J!==null?(zt=J.x,ve=J.y,Ae=J.z):(zt=0,ve=0,Ae=0);let gn=Zt.convert(B.format),xe=Zt.convert(B.type),Gt;B.isData3DTexture?(P.setTexture3D(B,0),Gt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Gt=N.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let fi=N.getParameter(N.UNPACK_ROW_LENGTH),Me=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Gn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ds=N.getParameter(N.UNPACK_SKIP_ROWS),bn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let Pr=R.isDataArrayTexture||R.isData3DTexture,Ce=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let ni=Rt.get(R),Ir=Rt.get(B),Dn=Rt.get(ni.__renderTarget),Ri=Rt.get(Ir.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Dn.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<Ot;Ci++)Pr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,z,ae+Ci),R.isDepthTexture?(Ce&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(B).__webglTexture,z,Ae+Ci),N.blitFramebuffer(Bt,jt,yt,Pt,zt,ve,yt,Pt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ce?N.copyTexSubImage3D(Gt,z,zt,ve,Ae+Ci,Bt,jt,yt,Pt):N.copyTexSubImage2D(Gt,z,zt,ve,Ae+Ci,Bt,jt,yt,Pt);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Gt,z,zt,ve,Ae,yt,Pt,Ot,gn,xe,Re.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,z,zt,ve,Ae,yt,Pt,Ot,gn,Re.data):N.texSubImage3D(Gt,z,zt,ve,Ae,yt,Pt,Ot,gn,xe,Re):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,zt,ve,yt,Pt,gn,xe,Re.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,zt,ve,Re.width,Re.height,gn,Re.data):N.texSubImage2D(N.TEXTURE_2D,z,zt,ve,yt,Pt,gn,xe,Re);N.pixelStorei(N.UNPACK_ROW_LENGTH,fi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Gn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ds),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bn),z===0&&B.generateMipmaps&&N.generateMipmap(Gt),_t.unbindTexture()},this.copyTextureToTexture3D=function(R,B,Z=null,J=null,z=0){return R.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,R=arguments[2],B=arguments[3],z=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,Z,J,z)},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){C=0,_=0,T=null,_t.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Ua=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ds=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Kt,dd=new Kt,ca=[],pd=new Tn,U2=new Kt,kr=new ut,Fr=new Vi,Kr=class extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),pd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Fr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),dd.multiplyMatrices(n,qs),kr.matrixWorld=dd,kr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,tu,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lr=class extends bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Na=new I,ka=new I,md=new Kt,Or=new us,ha=new Vi,vc=new I,gd=new I,wh=class extends ln{constructor(t=new Ne,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Na.fromBufferAttribute(e,s-1),ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Na.distanceTo(ka);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;md.copy(s).invert(),Or.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let y=d,g=v-1;y<g;y+=c){let m=h.getX(y),w=h.getX(y+1),E=ua(this,t,Or,l,m,w);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(v-1),g=h.getX(d),m=ua(this,t,Or,l,y,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let y=d,g=v-1;y<g;y+=c){let m=ua(this,t,Or,l,y,y+1);m&&e.push(m)}if(this.isLineLoop){let y=ua(this,t,Or,l,v-1,d);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ua(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Na.fromBufferAttribute(o,s),ka.fromBufferAttribute(o,r),e.distanceSqToSegment(Na,ka,vc,gd)>n)return;vc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(vc);if(!(l<t.near||l>t.far))return{distance:l,point:gd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new I,yd=new I,Qr=class extends wh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vd.fromBufferAttribute(e,s),yd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(yd);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cr=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new Kt;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(We(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(We(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},to=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Th=class extends to{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fa=new I,yc=new au,_c=new au,xc=new au,hr=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fa.subVectors(s[0],s[1]).add(s[0]),c=fa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),yc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,y,g),_c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,y,g),xc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,y,g)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yc.calc(l),_c.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _d(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function N2(i,t){let e=1-i;return e*e*t}function k2(i,t){return 2*(1-i)*i*t}function F2(i,t){return i*i*t}function Wr(i,t,e,n){return N2(i,t)+k2(i,e)+F2(i,n)}function O2(i,t){let e=1-i;return e*e*e*t}function B2(i,t){let e=1-i;return 3*e*e*i*t}function z2(i,t){return 3*(1-i)*i*i*t}function H2(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return O2(i,t)+B2(i,e)+z2(i,n)+H2(i,s)}var Fa=class extends Nn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ah=class extends Nn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Nn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Nn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Nn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Nn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_d(a,l.x,c.x,h.x,u.x),_d(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:Th,CatmullRomCurve3:hr,CubicBezierCurve:Fa,CubicBezierCurve3:Ah,EllipseCurve:to,LineCurve:Oa,LineCurve3:eo,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:ur,SplineCurve:za}),no=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}},fr=class extends no{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oa(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ba(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Fa(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new to(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Va=class i extends Ne{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=We(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,f=new ct,d=new I,v=new I,y=new I,g=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(v)}for(let w=0;w<=e;w++){let E=n+w*h*s,M=Math.sin(E),U=Math.cos(E);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*U,o.push(u.x,u.y,u.z),f.x=w/e,f.y=C/(t.length-1),a.push(f.x,f.y);let _=l[3*C+0]*M,T=l[3*C+1],x=l[3*C+0]*U;c.push(_,T,x)}}for(let w=0;w<e;w++)for(let E=0;E<t.length-1;E++){let M=E+w*t.length,U=M,C=M+t.length,_=M+t.length+1,T=M+1;r.push(U,C,T),r.push(_,T,C)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var An=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,y=[],g=n/2,m=0;w(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function w(){let M=new I,U=new I,C=0,_=(e-t)/n;for(let T=0;T<=r;T++){let x=[],S=T/r,L=S*(e-t)+t;for(let H=0;H<=s;H++){let O=H/s,V=O*l+a,j=Math.sin(V),X=Math.cos(V);U.x=L*j,U.y=-S*n+g,U.z=L*X,u.push(U.x,U.y,U.z),M.set(j,_,X).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-S),x.push(v++)}y.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){let S=y[x][T],L=y[x+1][T],H=y[x+1][T+1],O=y[x][T+1];(t>0||x!==0)&&(h.push(S,L,O),C+=3),(e>0||x!==r-1)&&(h.push(L,H,O),C+=3)}c.addGroup(m,C,0),m+=C}function E(M){let U=v,C=new ct,_=new I,T=0,x=M===!0?t:e,S=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),v++;let L=v;for(let H=0;H<=s;H++){let V=H/s*l+a,j=Math.cos(V),X=Math.sin(V);_.x=x*X,_.y=g*S,_.z=x*j,u.push(_.x,_.y,_.z),f.push(0,S,0),C.x=j*.5+.5,C.y=X*.5*S+.5,d.push(C.x,C.y),v++}for(let H=0;H<s;H++){let O=U+H,V=L+H;M===!0?h.push(V,V+1,O):h.push(V+1,V,O),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var da=new I,pa=new I,Mc=new I,ma=new Fi,Ga=class extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Qs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:y,b:g,c:m}=ma;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ma.getNormal(Mc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let E=(w+1)%3,M=u[w],U=u[E],C=ma[h[w]],_=ma[h[E]],T=`${M}_${U}`,x=`${U}_${M}`;x in f&&f[x]?(Mc.dot(f[x].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(_.x,_.y,_.z)),f[x]=null):T in f||(f[T]={index0:c[w],index1:c[E],normal:Mc.clone()})}}for(let v in f)if(f[v]){let{index0:y,index1:g}=f[v];da.fromBufferAttribute(a,y),pa.fromBufferAttribute(a,g),d.push(da.x,da.y,da.z),d.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Si=class extends fr{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fr().fromJSON(s))}return this}},V2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=q2(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let v=e;v<s;v+=e)u=i[v],f=i[v+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return io(r,o,e,a,l,d,0),o}};function jd(i,t,e,n,s){let r,o;if(s===s_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=xd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=xd(r,i[r],i[r+1],o);return o&&ol(o,o.next)&&(ro(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ol(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&K2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?W2(i,n,s,r):G2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=X2(ps(i),t,e),io(i,t,e,n,s,r,2)):o===2&&$2(i,t,e,n,s,r):io(ps(i),t,e,n,s,r,1);break}}}function G2(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&Js(s,a,r,l,o,c,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function W2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,y=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=Rh(d,v,t,e,n),w=Rh(y,g,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=w;){if(E.x>=d&&E.x<=y&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&Js(a,h,l,u,c,f,E.x,E.y)&&Ue(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&Js(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=y&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&Js(a,h,l,u,c,f,E.x,E.y)&&Ue(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&Js(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function X2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ol(s,r)&&Kd(s,n,n.next,r)&&so(s,r)&&so(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ro(n),ro(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function $2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e_(o,a)){let l=Qd(o,a);o=ps(o,o.next),l=ps(l,l.next),io(o,t,e,n,s,r,0),io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function q2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(t_(c));for(s.sort(Y2),r=0;r<s.length;r++)e=Z2(s[r],e);return e}function Y2(i,t){return i.x-t.x}function Z2(i,t){let e=J2(i,t);if(!e)return t;let n=Qd(e,i);return ps(n,n.next),ps(e,e.next)}function J2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Js(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),so(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&j2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function j2(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function K2(i,t,e,n){let s=i;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q2(s)}function Q2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Js(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function e_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n_(i,t)&&(so(i,t)&&so(t,i)&&i_(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||ol(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ol(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=va(Ue(i,t,e)),r=va(Ue(i,t,n)),o=va(Ue(e,n,i)),a=va(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&ga(i,e,t)||r===0&&ga(i,n,t)||o===0&&ga(e,i,n)||a===0&&ga(e,t,n))}function ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function va(i){return i>0?1:i<0?-1:0}function n_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function so(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function i_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qd(i,t){let e=new Ch(i.i,i.x,i.y),n=new Ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(i,t,e,n){let s=new Ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Md(t),bd(n,t);let o=t.length;e.forEach(Md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bd(n,e[l]);let a=V2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var dr=class i extends Ne{constructor(t=new Si([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:r_,E,M=!1,U,C,_,T;m&&(E=m.getSpacedPoints(h),M=!0,f=!1,U=m.computeFrenetFrames(h,!1),C=new I,_=new I,T=new I),f||(g=0,d=0,v=0,y=0);let x=a.extractPoints(c),S=x.shape,L=x.holes;if(!$r.isClockWise(S)){S=S.reverse();for(let rt=0,vt=L.length;rt<vt;rt++){let N=L[rt];$r.isClockWise(N)&&(L[rt]=N.reverse())}}let O=$r.triangulateShape(S,L),V=S;for(let rt=0,vt=L.length;rt<vt;rt++){let N=L[rt];S=S.concat(N)}function j(rt,vt,N){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(vt,N)}let X=S.length,D=O.length;function k(rt,vt,N){let Ft,ft,It,_t=rt.x-vt.x,Xt=rt.y-vt.y,Rt=N.x-rt.x,P=N.y-rt.y,A=_t*_t+Xt*Xt,q=_t*P-Xt*Rt;if(Math.abs(q)>Number.EPSILON){let it=Math.sqrt(A),at=Math.sqrt(Rt*Rt+P*P),st=vt.x-Xt/it,Nt=vt.y+_t/it,bt=N.x-P/at,Tt=N.y+Rt/at,re=((bt-st)*P-(Tt-Nt)*Rt)/(_t*P-Xt*Rt);Ft=st+_t*re-rt.x,ft=Nt+Xt*re-rt.y;let gt=Ft*Ft+ft*ft;if(gt<=2)return new ct(Ft,ft);It=Math.sqrt(gt/2)}else{let it=!1;_t>Number.EPSILON?Rt>Number.EPSILON&&(it=!0):_t<-Number.EPSILON?Rt<-Number.EPSILON&&(it=!0):Math.sign(Xt)===Math.sign(P)&&(it=!0),it?(Ft=-Xt,ft=_t,It=Math.sqrt(A)):(Ft=_t,ft=Xt,It=Math.sqrt(A/2))}return new ct(Ft/It,ft/It)}let nt=[];for(let rt=0,vt=V.length,N=vt-1,Ft=rt+1;rt<vt;rt++,N++,Ft++)N===vt&&(N=0),Ft===vt&&(Ft=0),nt[rt]=k(V[rt],V[N],V[Ft]);let lt=[],Mt,Ht=nt.concat();for(let rt=0,vt=L.length;rt<vt;rt++){let N=L[rt];Mt=[];for(let Ft=0,ft=N.length,It=ft-1,_t=Ft+1;Ft<ft;Ft++,It++,_t++)It===ft&&(It=0),_t===ft&&(_t=0),Mt[Ft]=k(N[Ft],N[It],N[_t]);lt.push(Mt),Ht=Ht.concat(Mt)}for(let rt=0;rt<g;rt++){let vt=rt/g,N=d*Math.cos(vt*Math.PI/2),Ft=v*Math.sin(vt*Math.PI/2)+y;for(let ft=0,It=V.length;ft<It;ft++){let _t=j(V[ft],nt[ft],Ft);mt(_t.x,_t.y,-N)}for(let ft=0,It=L.length;ft<It;ft++){let _t=L[ft];Mt=lt[ft];for(let Xt=0,Rt=_t.length;Xt<Rt;Xt++){let P=j(_t[Xt],Mt[Xt],Ft);mt(P.x,P.y,-N)}}}let se=v+y;for(let rt=0;rt<X;rt++){let vt=f?j(S[rt],Ht[rt],se):S[rt];M?(_.copy(U.normals[0]).multiplyScalar(vt.x),C.copy(U.binormals[0]).multiplyScalar(vt.y),T.copy(E[0]).add(_).add(C),mt(T.x,T.y,T.z)):mt(vt.x,vt.y,0)}for(let rt=1;rt<=h;rt++)for(let vt=0;vt<X;vt++){let N=f?j(S[vt],Ht[vt],se):S[vt];M?(_.copy(U.normals[rt]).multiplyScalar(N.x),C.copy(U.binormals[rt]).multiplyScalar(N.y),T.copy(E[rt]).add(_).add(C),mt(T.x,T.y,T.z)):mt(N.x,N.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){let vt=rt/g,N=d*Math.cos(vt*Math.PI/2),Ft=v*Math.sin(vt*Math.PI/2)+y;for(let ft=0,It=V.length;ft<It;ft++){let _t=j(V[ft],nt[ft],Ft);mt(_t.x,_t.y,u+N)}for(let ft=0,It=L.length;ft<It;ft++){let _t=L[ft];Mt=lt[ft];for(let Xt=0,Rt=_t.length;Xt<Rt;Xt++){let P=j(_t[Xt],Mt[Xt],Ft);M?mt(P.x,P.y+E[h-1].y,E[h-1].x+N):mt(P.x,P.y,u+N)}}}et(),pt();function et(){let rt=s.length/3;if(f){let vt=0,N=X*vt;for(let Ft=0;Ft<D;Ft++){let ft=O[Ft];kt(ft[2]+N,ft[1]+N,ft[0]+N)}vt=h+g*2,N=X*vt;for(let Ft=0;Ft<D;Ft++){let ft=O[Ft];kt(ft[0]+N,ft[1]+N,ft[2]+N)}}else{for(let vt=0;vt<D;vt++){let N=O[vt];kt(N[2],N[1],N[0])}for(let vt=0;vt<D;vt++){let N=O[vt];kt(N[0]+X*h,N[1]+X*h,N[2]+X*h)}}n.addGroup(rt,s.length/3-rt,0)}function pt(){let rt=s.length/3,vt=0;At(V,vt),vt+=V.length;for(let N=0,Ft=L.length;N<Ft;N++){let ft=L[N];At(ft,vt),vt+=ft.length}n.addGroup(rt,s.length/3-rt,1)}function At(rt,vt){let N=rt.length;for(;--N>=0;){let Ft=N,ft=N-1;ft<0&&(ft=rt.length-1);for(let It=0,_t=h+g*2;It<_t;It++){let Xt=X*It,Rt=X*(It+1),P=vt+Ft+Xt,A=vt+ft+Xt,q=vt+ft+Rt,it=vt+Ft+Rt;Wt(P,A,q,it)}}}function mt(rt,vt,N){l.push(rt),l.push(vt),l.push(N)}function kt(rt,vt,N){Vt(rt),Vt(vt),Vt(N);let Ft=s.length/3,ft=w.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);ue(ft[0]),ue(ft[1]),ue(ft[2])}function Wt(rt,vt,N,Ft){Vt(rt),Vt(vt),Vt(Ft),Vt(vt),Vt(N),Vt(Ft);let ft=s.length/3,It=w.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ue(It[0]),ue(It[1]),ue(It[3]),ue(It[1]),ue(It[2]),ue(It[3])}function Vt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ue(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,t.options)}},r_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],v=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(f,1-v),new ct(y,1-m)]:[new ct(a,1-l),new ct(h,1-u),new ct(d,1-v),new ct(g,1-m)]}};function o_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],v=[],y=[],g=[];for(let m=0;m<=n;m++){let w=[],E=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){let C=U/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+E*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(C+M,1-E),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let E=h[m][w+1],M=h[m][w],U=h[m+1][w],C=h[m+1][w+1];(m!==0||o>0)&&d.push(E,M,C),(m!==n-1||l<Math.PI)&&d.push(M,U,C)}this.setIndex(d),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let y=v/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let y=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,w=(s+1)*d+v;o.push(y,g,w),o.push(g,m,w)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wi=class i extends Ne{constructor(t=new ur(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ct,h=new I,u=[],f=[],d=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function y(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),w(),m()}function g(E){h=t.getPointAt(E/e,h);let M=o.normals[E],U=o.binormals[E];for(let C=0;C<=s;C++){let _=C/s*Math.PI*2,T=Math.sin(_),x=-Math.cos(_);l.x=x*M.x+T*U.x,l.y=x*M.y+T*U.y,l.z=x*M.z+T*U.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let U=(s+1)*(E-1)+(M-1),C=(s+1)*E+(M-1),_=(s+1)*E+M,T=(s+1)*(E-1)+M;v.push(U,C,T),v.push(C,_,T)}}function w(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wa=class extends Oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},de=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xa=class extends bi{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function ya(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function a_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:r=t,a=2*e-n;break;case yf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vf:o=t,l=2*n-e;break;case yf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),y=v*v,g=y*v,m=-f*g+2*f*y-f*v,w=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*v+1,E=(-1-d)*g+(1.5+d)*y+.5*v,M=d*g-d*y;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+w*o[c+U]+E*o[l+U]+M*o[u+U];return r}},Ih=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Dh=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case lh:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return lh;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let y=e[u+v];if(y!==e[f+v]||y!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=lh;var ms=class extends jn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ea;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends jn{};Lh.prototype.ValueTypeName="color";var Uh=class extends jn{};Uh.prototype.ValueTypeName="number";var Nh=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},$a=class extends jn{InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends jn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ea;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends jn{};kh.prototype.ValueTypeName="vector";var Fh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},l_=new Fh,Oh=class{constructor(t){this.manager=t!==void 0?t:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qa=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bc=new Kt,Sd=new I,Ed=new I,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wd=new Kt,Br=new I,Sc=new I,Bh=class extends Ya{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),n.position.copy(Br),Sc.copy(n.position),Sc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sc),n.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}},Za=class extends oo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zh=class extends Ya{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ja=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Td();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Td(){return performance.now()}var lu="\\[\\]\\.:\\/",c_=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",h_="[^"+lu.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",cu),f_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),m_=new RegExp("^"+u_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],Hh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Hh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var Ad=new Kt,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(t,e=!0,n=[]){return Vh(t,this,n,e),n.sort(Rd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,n,e);return n.sort(Rd),n}};function Rd(i,t){return i.distance-t.distance}function Vh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],t,e,!0)}}var ao=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qa=class extends Qr{constructor(t=10,e=10,n=4473924,s=8947848){n=new $t(n),s=new $t(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,v=-a;f<=e;f++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);let y=f===r?n:s;y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3}let h=new Ne;h.setAttribute("position",new Qt(l,3)),h.setAttribute("color",new Qt(c,3));let u=new lr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var tl=class extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);var tp={type:"change"},uu={type:"start"},np={type:"end"},al=new us,ep=new qn,v_=Math.cos(70*Vd.DEG2RAD),Ye=new I,xn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hu=1e-6,ll=class extends tl{constructor(t,e=null){super(t,e),this.state=we.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new an,this._lastTargetPosition=new I,this._quat=new an().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ao,this._sphericalDelta=new ao,this._scale=1,this._panOffset=new I,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new I,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=__.bind(this),this._onPointerDown=y_.bind(this),this._onPointerUp=x_.bind(this),this._onContextMenu=A_.bind(this),this._onMouseWheel=S_.bind(this),this._onKeyDown=E_.bind(this),this._onTouchStart=w_.bind(this),this._onTouchMove=T_.bind(this),this._onMouseDown=M_.bind(this),this._onMouseMove=b_.bind(this),this._interceptControlDown=R_.bind(this),this._interceptControlUp=C_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tp),this.update(),this.state=we.NONE}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<v_?this.object.lookAt(this.target):(ep.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(ep,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hu||this._lastTargetPosition.distanceToSquared(this.target)>hu?(this.dispatchEvent(tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function y_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function __(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(np),this.state=we.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(uu)}function b_(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function S_(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(np))}function E_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function w_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(uu)}function T_(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function A_(i){this.enabled!==!1&&i.preventDefault()}function R_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function C_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cl=class extends fs{constructor(){super();let t=new ze;t.deleteAttribute("uv");let e=new de({side:rn}),n=new de,s=new Za(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ut(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ut(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ut(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ut(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ut(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ut(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ut(t,_r(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ut(t,_r(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let v=new ut(t,_r(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let y=new ut(t,_r(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let g=new ut(t,_r(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new ut(t,_r(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _r(i){let t=new Jn;return t.color.setScalar(i),t}var xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},P_=new Gi(-1,1,1,-1,0,1),fu=class extends Ne{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},I_=new fu,Xi=class{constructor(t){this._mesh=new ut(I_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,P_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var hl=class extends Rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kn.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Xi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var co=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hl(xr),this.copyPass.material.blending=Xe,this.clock=new ja}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(o instanceof co?n=!0:o instanceof ul&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dl=class extends Rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var ho={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ct},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Kt},cameraProjectionMatrixInverse:{value:new Kt},cameraWorldMatrix:{value:new Kt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},uo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},pl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ip(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=D_(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ds(s,t,t);return r.wrapS=pn,r.wrapT=pn,r.needsUpdate=!0,r}function D_(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var fo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:du(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ct},cameraProjectionMatrixInverse:{value:new Kt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function du(i,t,e){let n=L_(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function L_(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}var ml=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,v=t-f,y=e-d,g,m;v>y?(g=1,m=0):(g=0,m=1);let w=v-g+h,E=y-m+h,M=v-1+2*h,U=y-1+2*h,C=l&255,_=c&255,T=this.perm[C+this.perm[_]]%12,x=this.perm[C+g+this.perm[_+m]]%12,S=this.perm[C+1+this.perm[_+1]]%12,L=.5-v*v-y*y;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[T],v,y));let H=.5-w*w-E*E;H<0?s=0:(H*=H,s=H*H*this.dot(this.grad3[x],w,E));let O=.5-M*M-U*U;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[S],M,U)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,v=(h+u+f)*d,y=h-v,g=u-v,m=f-v,w=t-y,E=e-g,M=n-m,U,C,_,T,x,S;w>=E?E>=M?(U=1,C=0,_=0,T=1,x=1,S=0):w>=M?(U=1,C=0,_=0,T=1,x=0,S=1):(U=0,C=0,_=1,T=1,x=0,S=1):E<M?(U=0,C=0,_=1,T=0,x=1,S=1):w<M?(U=0,C=1,_=0,T=0,x=1,S=1):(U=0,C=1,_=0,T=1,x=1,S=0);let L=w-U+d,H=E-C+d,O=M-_+d,V=w-T+2*d,j=E-x+2*d,X=M-S+2*d,D=w-1+3*d,k=E-1+3*d,nt=M-1+3*d,lt=h&255,Mt=u&255,Ht=f&255,se=this.perm[lt+this.perm[Mt+this.perm[Ht]]]%12,et=this.perm[lt+U+this.perm[Mt+C+this.perm[Ht+_]]]%12,pt=this.perm[lt+T+this.perm[Mt+x+this.perm[Ht+S]]]%12,At=this.perm[lt+1+this.perm[Mt+1+this.perm[Ht+1]]]%12,mt=.6-w*w-E*E-M*M;mt<0?s=0:(mt*=mt,s=mt*mt*this.dot3(this.grad3[se],w,E,M));let kt=.6-L*L-H*H-O*O;kt<0?r=0:(kt*=kt,r=kt*kt*this.dot3(this.grad3[et],L,H,O));let Wt=.6-V*V-j*j-X*X;Wt<0?o=0:(Wt*=Wt,o=Wt*Wt*this.dot3(this.grad3[pt],V,j,X));let Vt=.6-D*D-k*k-nt*nt;return Vt<0?a=0:(Vt*=Vt,a=Vt*Vt*this.dot3(this.grad3[At],D,k,nt)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,v,y=(t+e+n+s)*l,g=Math.floor(t+y),m=Math.floor(e+y),w=Math.floor(n+y),E=Math.floor(s+y),M=(g+m+w+E)*c,U=g-M,C=m-M,_=w-M,T=E-M,x=t-U,S=e-C,L=n-_,H=s-T,O=x>S?32:0,V=x>L?16:0,j=S>L?8:0,X=x>H?4:0,D=S>H?2:0,k=L>H?1:0,nt=O+V+j+X+D+k,lt=o[nt][0]>=3?1:0,Mt=o[nt][1]>=3?1:0,Ht=o[nt][2]>=3?1:0,se=o[nt][3]>=3?1:0,et=o[nt][0]>=2?1:0,pt=o[nt][1]>=2?1:0,At=o[nt][2]>=2?1:0,mt=o[nt][3]>=2?1:0,kt=o[nt][0]>=1?1:0,Wt=o[nt][1]>=1?1:0,Vt=o[nt][2]>=1?1:0,ue=o[nt][3]>=1?1:0,rt=x-lt+c,vt=S-Mt+c,N=L-Ht+c,Ft=H-se+c,ft=x-et+2*c,It=S-pt+2*c,_t=L-At+2*c,Xt=H-mt+2*c,Rt=x-kt+3*c,P=S-Wt+3*c,A=L-Vt+3*c,q=H-ue+3*c,it=x-1+4*c,at=S-1+4*c,st=L-1+4*c,Nt=H-1+4*c,bt=g&255,Tt=m&255,re=w&255,gt=E&255,Lt=a[bt+a[Tt+a[re+a[gt]]]]%32,qt=a[bt+lt+a[Tt+Mt+a[re+Ht+a[gt+se]]]]%32,Yt=a[bt+et+a[Tt+pt+a[re+At+a[gt+mt]]]]%32,Ut=a[bt+kt+a[Tt+Wt+a[re+Vt+a[gt+ue]]]]%32,fe=a[bt+1+a[Tt+1+a[re+1+a[gt+1]]]]%32,Zt=.6-x*x-S*S-L*L-H*H;Zt<0?h=0:(Zt*=Zt,h=Zt*Zt*this.dot4(r[Lt],x,S,L,H));let ge=.6-rt*rt-vt*vt-N*N-Ft*Ft;ge<0?u=0:(ge*=ge,u=ge*ge*this.dot4(r[qt],rt,vt,N,Ft));let F=.6-ft*ft-It*It-_t*_t-Xt*Xt;F<0?f=0:(F*=F,f=F*F*this.dot4(r[Yt],ft,It,_t,Xt));let St=.6-Rt*Rt-P*P-A*A-q*q;St<0?d=0:(St*=St,d=St*St*this.dot4(r[Ut],Rt,P,A,q));let K=.6-it*it-at*at-st*st-Nt*Nt;return K<0?v=0:(K*=K,v=K*K*this.dot4(r[fe],it,at,st,Nt)),27*(h+u+f+d+v)}};var po=class i extends Rn{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ip(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ke(this.width,this.height,{type:kn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Oe({defines:Object.assign({},ho.defines),uniforms:Kn.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Xa,this.normalMaterial.blending=Xe,this.pdMaterial=new Oe({defines:Object.assign({},fo.defines),uniforms:Kn.clone(fo.uniforms),vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Oe({defines:Object.assign({},uo.defines),uniforms:Kn.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:Xe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Oe({uniforms:Kn.clone(xr.uniforms),vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:nl,blendDst:mr,blendEquation:Un,blendSrcAlpha:el,blendDstAlpha:mr,blendEquationAlpha:Un}),this.blendMaterial=new Oe({uniforms:Kn.clone(pl.uniforms),vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xh,blendSrc:nl,blendDst:mr,blendEquation:Un,blendSrcAlpha:el,blendDstAlpha:mr,blendEquationAlpha:Un}),this.fsQuad=new Xi(null),this.originalClearColor=new $t,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ar,this.depthTexture.format=Hi,this.depthTexture.type=zi,this.normalRenderTarget=new Ke(this.width,this.height,{minFilter:on,magFilter:on,type:kn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=du(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new ml,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new ds(s,t,t,wn,Zn);return r.wrapS=pn,r.wrapT=pn,r.needsUpdate=!0,r}};po.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var sp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gl=class extends Rn{constructor(){super();let t=sp;this.uniforms=Kn.clone(t.uniforms),this.material=new Wa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var mo=new I;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let c=.5*o/(o+a),h=1-mo.angleTo(i)/l;return Math.sign(mo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var vl=class extends ze{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,v=new I,y=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:v.set(1,0,0),f[m+0]=Fn(v,l,"z","y",r,n),f[m+1]=1-Fn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[m+0]=1-Fn(v,l,"z","y",r,n),f[m+1]=1-Fn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[m+0]=1-Fn(v,l,"x","z",r,t),f[m+1]=Fn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[m+0]=1-Fn(v,l,"x","z",r,t),f[m+1]=1-Fn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[m+0]=1-Fn(v,l,"x","y",r,t),f[m+1]=1-Fn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[m+0]=Fn(v,l,"x","y",r,t),f[m+1]=1-Fn(v,l,"y","x",r,e);break}}};function Mr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let v=0;v<d.count;++v)u.push(d.getX(v)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=rp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let v=rp(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function rp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let v=0;v<e;v++){let y=h.getComponent(f,v);a.setComponent(f+u,v,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var p={},op=7,ht=()=>(op=op*16807%2147483647)/2147483647;function he(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d");e(r,i,t);let o=new cr(s);return n&&(o.colorSpace=Je),o.anisotropy=8,o.wrapS=o.wrapT=pn,o}function G(i,t=.7,e=0,n={}){return new de(Object.assign({color:i,roughness:t,metalness:e},n))}function lp(){let i=(e,n,s=9e3,r=2)=>he(512,512,(o,a,l)=>{o.fillStyle=e,o.fillRect(0,0,a,l);for(let c=0;c<s;c++){let h=ht()<.5?0:255;o.fillStyle=`rgba(${h},${h},${h},${ht()*n})`,o.fillRect(ht()*a,ht()*l,r,r)}});p.concTex=i("#b8b6b0",.07,14e3,3),p.concrete=G("#ffffff",.92,0,{map:p.concTex}),p.concDark=G("#9c9a95",.92,0,{map:p.concTex}),p.slabEdge=G("#d7d6d0",.85),p.white=G("#f1f0ec",.88),p.wallInt=G("#e7e4dd",.9),p.wallOT=G("#d7e9e2",.6),p.wallCap=G("#3b4452",.8),p.skirting=G("#4a5260",.6),p.accent=G("#2f8fa0",.45),p.accentOT=G("#3d9c7c",.45),p.doorFrame=G("#8e98a3",.4,.6),p.doorLeaf=G("#b98d62",.55),p.steelDoor=G("#8f979f",.45,.6),p.cladding=G("#eceeef",.45,.05),p.claddingDark=G("#5d6670",.5,.2),p.spandrel=G("#3d4a57",.35,.3),p.mullion=G("#8b939b",.35,.8),p.glass=new de({color:"#7fa6c4",roughness:.05,metalness:.55,transparent:!0,opacity:.5,envMapIntensity:1.4,depthWrite:!1}),p.glassClear=new de({color:"#cfe3f3",roughness:.04,metalness:.1,transparent:!0,opacity:.18,depthWrite:!1}),p.steel=G("#cfd3d7",.28,.95),p.brushed=G("#b9bec4",.38,.9),p.galv=G("#a9b0b6",.45,.8),p.paintGrey=G("#dfe2e4",.45,.05),p.paintLight=G("#eef0f1",.4,.05),p.paintMid=G("#9aa2a9",.5,.2),p.paintDark=G("#3a4047",.5,.25),p.blue=G("#2d5fae",.38,.3),p.navy=G("#1c3557",.4,.3),p.red=G("#c3332b",.4,.25),p.green=G("#2f5a45",.45,.25),p.yellow=G("#e2b324",.45,.1),p.orange=G("#e1772a",.45,.1),p.black=G("#16181b",.45,.2),p.rubber=G("#1d1e20",.9),p.copper=G("#c27a40",.3,.9),p.brass=G("#c9a447",.3,.9),p.insul=G("#e4e7ea",.32,.65),p.pipeBlue=G("#3a78c0",.4,.3),p.pipeGreen=G("#2f8f5b",.4,.3),p.pipeRed=G("#c63a30",.4,.3),p.cable=G("#2a2d31",.6,.1),p.tray=G("#9ea6ad",.45,.8),p.water=new de({color:"#2f78aa",roughness:.08,metalness:.1,transparent:!0,opacity:.78}),p.screen=new de({color:"#0a1220",emissive:"#3aa0ff",emissiveIntensity:.9,roughness:.3}),p.screenGreen=new de({color:"#06140c",emissive:"#2ee58a",emissiveIntensity:1.1,roughness:.3}),p.ledGreen=new de({color:"#0a2",emissive:"#22ff77",emissiveIntensity:2.2}),p.ledAmber=new de({color:"#a60",emissive:"#ffaa22",emissiveIntensity:2.2}),p.lightPanel=new de({color:"#ffffff",emissive:"#fff8ec",emissiveIntensity:1.6,roughness:.4}),p.mattress=G("#e9f1f6",.85),p.sheetBlue=G("#9cc3df",.9),p.curtain=G("#7fb3c8",.95,0,{side:Fe}),p.bedFrame=G("#e6e8ea",.4,.3),p.wood=G("#9a6b43",.55),p.woodLight=G("#c9a27a",.55),p.desk=G("#d9d4cb",.5),p.seat=G("#2c5f8a",.7),p.seatGrey=G("#5b6168",.8),p.plant=G("#3f7a3a",.85),p.carGlass=G("#1f2a35",.1,.6),p.tyre=G("#141414",.85),p.solar=G("#1b2f55",.12,.6),p.solarFrame=G("#c3c7cb",.35,.9),p.roofMembrane=G("#b9bcbd",.9),p.gravel=i("#a8a6a0",.25,3e4,2),p.roofGravel=G("#ffffff",.95,0,{map:p.gravel}),p.trunk=G("#6a5139",.9),p.leaf=G("#4f8a43",.85,0,{flatShading:!0}),p.leaf2=G("#3e7438",.85,0,{flatShading:!0}),p.hedge=G("#4c7f3d",.9,0,{flatShading:!0}),p.coilTex=he(256,256,e=>{e.fillStyle="#9aa5ad",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=2)e.fillStyle=n%4?"#c3cbd1":"#7c868e",e.fillRect(n,0,1,256);for(let n=16;n<256;n+=32)e.fillStyle="#b87a45",e.fillRect(0,n,256,3)}),p.coil=G("#ffffff",.4,.6,{map:p.coilTex}),p.louverTex=he(128,256,e=>{e.fillStyle="#c7ccd0",e.fillRect(0,0,128,256);for(let n=0;n<256;n+=16){let s=e.createLinearGradient(0,n,0,n+16);s.addColorStop(0,"#eef1f3"),s.addColorStop(.6,"#9aa1a8"),s.addColorStop(1,"#4b535b"),e.fillStyle=s,e.fillRect(0,n,128,14)}}),p.louver=G("#ffffff",.4,.5,{map:p.louverTex}),p.guardTex=he(256,256,e=>{e.clearRect(0,0,256,256),e.strokeStyle="#2b2f33",e.lineWidth=3;for(let n=18;n<126;n+=13)e.beginPath(),e.arc(128,128,n,0,7),e.stroke();for(let n=0;n<12;n++){let s=n/12*Math.PI*2;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(s)*126,128+Math.sin(s)*126),e.stroke()}e.beginPath(),e.arc(128,128,125,0,7),e.lineWidth=5,e.stroke()}),p.guard=new de({map:p.guardTex,transparent:!0,alphaTest:.4,side:Fe,roughness:.5,metalness:.6}),p.panelTex=he(256,512,e=>{e.fillStyle="#d7dbde",e.fillRect(0,0,256,512),e.strokeStyle="#9aa2a8",e.lineWidth=3,e.strokeRect(8,8,240,496),e.fillStyle="#2e3338",e.fillRect(214,230,10,60),e.fillStyle="#f3c623",e.fillRect(90,40,76,30),e.fillStyle="#111",e.font="bold 22px sans-serif",e.fillText("\u26A1",116,64)}),p.panelDoor=G("#ffffff",.45,.25,{map:p.panelTex}),p.ahuTex=he(512,256,e=>{e.fillStyle="#e3e6e8",e.fillRect(0,0,512,256),e.strokeStyle="#a5adb3",e.lineWidth=3;for(let n=0;n<=512;n+=128)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke();e.strokeRect(2,2,508,252),e.fillStyle="#5b636b";for(let n=0;n<4;n++)e.fillRect(n*128+104,110,8,36)}),p.ahuSkin=G("#ffffff",.4,.2,{map:p.ahuTex}),p.batteryTex=he(256,256,e=>{e.fillStyle="#25282c",e.fillRect(0,0,256,256);for(let n=0;n<4;n++)for(let s=0;s<4;s++)e.fillStyle="#3a3f45",e.fillRect(s*64+4,n*64+6,56,52),e.fillStyle="#c33",e.fillRect(s*64+10,n*64+10,8,6),e.fillStyle="#222",e.fillRect(s*64+42,n*64+10,8,6)}),p.battery=G("#ffffff",.6,.2,{map:p.batteryTex}),p.radTex=he(256,256,e=>{e.fillStyle="#2f3438",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=3)e.fillStyle="#4a5157",e.fillRect(n,0,1,256);for(let n=0;n<256;n+=6)e.fillStyle="#25292d",e.fillRect(0,n,256,1)}),p.radiator=G("#ffffff",.55,.5,{map:p.radTex}),p.shelfItems=he(256,256,e=>{e.fillStyle="#f2f2f0",e.fillRect(0,0,256,256);let n=["#e9f0f7","#f7e7d2","#d8ecdf","#f3d9de","#ffffff","#dfe5f3"];for(let s=0;s<5;s++){for(let r=0;r<18;r++){e.fillStyle=n[(r+s)%6];let o=8+ht()*8;e.fillRect(r*14+2,s*51+10,o,36+ht()*8)}e.fillStyle="#c9cdd1",e.fillRect(0,s*51+47,256,4)}}),p.shelves=G("#ffffff",.7,0,{map:p.shelfItems}),p.fridgeTex=he(256,512,e=>{e.fillStyle="#dfe9f2",e.fillRect(0,0,256,512);for(let n=0;n<6;n++){e.fillStyle="#c4ccd3",e.fillRect(0,70+n*72,256,4);for(let s=0;s<10;s++)e.fillStyle=["#ffffff","#f6d9d9","#d9e8f6","#e9f6d9"][(s+n)%4],e.fillRect(12+s*24,40+n*72,16,30)}e.fillStyle="#0b1a2a",e.fillRect(70,8,116,24),e.fillStyle="#5ce1ff",e.font="bold 18px monospace",e.fillText("+4.2\xB0C",92,27)}),p.fridgeFront=new de({map:p.fridgeTex,roughness:.15,metalness:.2}),p.gaugeFace=G("#ffffff",.4,0,{map:he(64,64,e=>{e.fillStyle="#f6f6f2",e.fillRect(0,0,64,64),e.strokeStyle="#222",e.lineWidth=2,e.beginPath(),e.arc(32,32,26,2.4,7),e.stroke();for(let n=0;n<=10;n++){let s=2.4+n/10*4.6;e.beginPath(),e.moveTo(32+Math.cos(s)*20,32+Math.sin(s)*20),e.lineTo(32+Math.cos(s)*26,32+Math.sin(s)*26),e.stroke()}e.strokeStyle="#c33",e.lineWidth=3,e.beginPath(),e.moveTo(32,32),e.lineTo(32+Math.cos(4.3)*22,32+Math.sin(4.3)*22),e.stroke()})}),p.status={};let t={ok:"#34d399",warn:"#f5a524",fault:"#f25560",off:"#7a879f"};for(let e in t)p.status[e]=G(t[e],.5,0,{emissive:t[e],emissiveIntensity:e==="off"?.05:.4});p.ghost=new de({color:"#2a3c5e",transparent:!0,opacity:.16,depthWrite:!1,roughness:.9}),p.ghostSolid=G("#24324f",.95),p.xray=new de({color:"#6fa2ff",transparent:!0,opacity:.07,depthWrite:!1,side:Fe,emissive:"#1d3f8a",emissiveIntensity:.25})}function b(i,t,e,n,s=0,r=0,o=0,a,l=0,c=0,h=0){let u=new ut(new ze(i,t,e),n);return u.position.set(s,r,o),u.rotation.set(l,c,h),a&&a.add(u),u}function Ge(i,t,e,n,s,r=0,o=0,a=0,l){let c=new ut(new vl(i,t,e,2,n),s);return c.position.set(r,o,a),l&&l.add(c),c}function $(i,t,e,n,s=0,r=0,o=0,a,l="y",c=24){let h=new ut(new mn(i,t,e,c),n);return h.position.set(s,r,o),l==="x"?h.rotation.z=Math.PI/2:l==="z"&&(h.rotation.x=Math.PI/2),a&&a.add(h),h}function pu(i,t,e,n,s,r,o,a=0,l=0){let c=new ut(new Qe(i,t,12,40),e);return c.position.set(n,s,r),c.rotation.set(a,l,0),o&&o.add(c),c}function br(i,t,e,n){for(let s=0;s<i.length-1;s++){let r=new I(...i[s]),o=new I(...i[s+1]),a=r.distanceTo(o);if(a<.01)continue;let l=new ut(new mn(t,t,a,14),e);if(l.position.copy(r).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new I(0,1,0),o.clone().sub(r).normalize()),n.add(l),s>0){let c=new ut(new _n(t*1.02,12,8),e);c.position.copy(r),n.add(c)}}}function ap(i,t,e,n,s,r,o="y"){return $(i*1.6,i*1.6,i*.35,t,e,n,s,r,o,16)}function cn(i){i.updateMatrixWorld(!0);let t=new Kt().copy(i.matrixWorld).invert(),e=new Map,n=[];i.traverse(o=>{if(!o.isMesh||o===i||o.isInstancedMesh)return;let a=o,l=!1;for(;a&&a!==i;)a.userData.dyn&&(l=!0),a=a.parent;if(l)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let u of Object.keys(c.attributes))["position","normal","uv"].includes(u)||c.deleteAttribute(u);c.attributes.uv||c.setAttribute("uv",new Qt(new Float32Array(c.attributes.position.count*2),2)),c.applyMatrix4(new Kt().multiplyMatrices(t,o.matrixWorld));let h=o.material.uuid;e.has(h)||e.set(h,{mat:o.material,list:[],role:o.userData.role||"part"}),e.get(h).list.push(c),n.push(o)});for(let o of n)o.parent.remove(o);let s=[];for(let{mat:o,list:a,role:l}of e.values()){let c=Mr(a,!1);if(!c)continue;let h=new ut(c,o);h.castShadow=h.receiveShadow=!0,h.userData.role=l,i.add(h),s.push(h)}let r=[];return i.traverse(o=>{o!==i&&!o.isMesh&&o.children.length===0&&r.push(o)}),r.forEach(o=>o.parent&&o.parent.remove(o)),i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),i}function cp(i,t,e){let n=new xt;n.userData.dyn=!0,$(i*.18,i*.18,.12,e,0,0,0,n);for(let s=0;s<t;s++){let r=b(i*.85,.015,i*.32,e,0,0,0);r.position.set(Math.cos(s/t*6.283)*i*.5,0,Math.sin(s/t*6.283)*i*.5),r.rotation.y=-s/t*6.283,r.rotation.x=.3,n.add(r)}return n}function hp(i=11,t=2.3,e=2.45,n=5){let s=new xt,r=[];b(i,.2,t,p.paintMid,0,.1,0,s),b(i-.1,.9,t-.5,p.paintGrey,0,.65,0,s);for(let l=0;l<3;l++)Ge(1.2,.7,.7,.08,p.paintDark,-i/2+2+l*1.6,.55,0,s);for(let l of[-1,1]){let c=b(i-.4,1.55,.06,p.coil,0,1.75,l*(t/2-.32),s);c.rotation.x=l*.32}b(.12,2.3,t,p.paintGrey,-i/2+.06,1.25,0,s),b(.12,2.3,t,p.paintGrey,i/2-.06,1.25,0,s);for(let l=0;l<n-1;l++)b(.08,1.4,t-.2,p.paintGrey,-i/2+(l+1)*i/n,1.8,0,s);b(i,.06,t,p.paintGrey,0,e-.03,0,s,0,0,0).material=p.paintGrey;let o=i/n;for(let l=0;l<n;l++){let c=-i/2+o*(l+.5),h=new ut(new mn(.98,.98,.35,32,1,!0),G("#3a4047",.5,.25,{side:Fe}));h.position.set(c,e+.12,0),s.add(h),$(.97,.97,.02,p.black,c,e-.04,0,s,"y",32),$(.25,.3,.14,p.paintDark,c,e+.08,0,s,"y",16);let u=new ut(new An(.96,40),p.guard);u.rotation.x=-Math.PI/2,u.position.set(c,e+.3,0),s.add(u);let f=cp(.9,6,G("#c9ced3",.35,.7));f.position.set(c,e+.2,0),s.add(f),r.push(f)}let a=new xt;a.position.set(-i/2-.35,1.1,.2),s.add(a),b(.5,1.6,1,p.paintGrey,0,0,0,a),b(.02,.22,.32,p.screen,-.26,.35,0,a),b(.02,.06,.06,p.ledGreen,-.26,.1,.3,a),$(.42,.42,3.4,p.insul,i/2-2,.62,.2,s,"x",24);for(let l of[.55,-.15])$(.17,.17,.2,p.insul,i/2+0,.9,l,s,"x",16);return s.userData.rotors=r,s}function yl(i=p.blue,t=1,e=!1){let n=new xt,s=t;if(b(1.5*s,.12*s,.62*s,p.paintDark,0,.06*s,0,n),e)$(.18*s,.18*s,.5*s,i,0,.4*s,0,n),$(.22*s,.22*s,.5*s,i,0,.9*s,0,n,"y",24),$(.12*s,.12*s,.2*s,p.paintDark,0,1.25*s,0,n),$(.08*s,.08*s,.9*s,i,0,.3*s,0,n,"x");else{let r=$(.24*s,.24*s,.62*s,i,.32*s,.42*s,0,n,"x",28);for(let o=0;o<10;o++){let a=b(.58*s,.02*s,.06*s,i,.32*s,.42*s,0,n);a.rotation.x=o/10*Math.PI,a.position.y=.42*s,a.translateY(.24*s)}$(.17*s,.2*s,.12*s,p.paintDark,.7*s,.42*s,0,n,"x",20),b(.32*s,.3*s,.3*s,p.yellow,-.08*s,.4*s,0,n),$(.3*s,.3*s,.24*s,i,-.42*s,.46*s,0,n,"x",32),$(.2*s,.2*s,.1*s,i,-.6*s,.46*s,0,n,"x",24),$(.1*s,.1*s,.45*s,i,-.42*s,.82*s,0,n),ap(.1*s,p.steel,-.42*s,1.03*s,0,n),$(.12*s,.12*s,.3*s,i,-.78*s,.46*s,0,n,"x"),ap(.12*s,p.steel,-.92*s,.46*s,0,n,"x"),b(.07*s,.07*s,.05*s,p.paintDark,.32*s,.7*s,.12*s,n)}return n}function up(i=9,t=2.4,e=2.3){let n=new xt,s=[];b(i,.18,t,p.paintMid,0,.09,0,n);let r=b(i,e,t,p.ahuSkin,0,.18+e/2,0,n);r.geometry=new ze(i,e,t);let o=r.geometry.attributes.uv;for(let l=0;l<o.count;l++)o.setX(l,o.getX(l)*i/4);b(.06,e*.7,t*.8,p.louver,-i/2-.03,.18+e/2,0,n);for(let l=0;l<4;l++)b(.06,.5,.05,p.paintDark,-i/2+1.2+l*2.1,.18+e/2,t/2+.03,n);b(1.6,.9,1.4,p.galv,i/2-1.2,.18+e+.45,0,n),b(1.2,.9,1,p.galv,-i/2+1.6,.18+e+.45,0,n);let a=b(.5,.7,.2,p.paintGrey,i/2-2.5,1.1,t/2+.12,n);return b(.18,.1,.01,p.screen,i/2-2.5,1.25,t/2+.225,n),br([[-i/2+3.2,.5,t/2],[-i/2+3.2,.5,t/2+.7]],.07,p.insul,n),br([[-i/2+3.5,.5,t/2],[-i/2+3.5,.5,t/2+.7]],.07,p.insul,n),n}function mu(i=6,t=2.2,e=.8,n=.8){let s=new xt;b(i*n,.1,e,p.paintDark,0,.05,0,s);for(let r=0;r<i;r++){let o=-i*n/2+n*(r+.5);b(n-.02,t,e,p.paintGrey,o,.1+t/2,0,s),b(n-.06,t-.1,.02,p.panelDoor,o,.1+t/2,e/2+.01,s),r%2===0&&b(.16,.12,.02,p.screen,o-.15,1.55,e/2+.025,s),b(.05,.05,.02,r%3?p.ledGreen:p.ledAmber,o+.2,1.75,e/2+.025,s)}b(i*n,.08,.35,p.tray,0,t+.6,0,s);for(let r=0;r<i;r+=2)$(.04,.04,.6,p.cable,-i*n/2+n*(r+.5),t+.35,0,s);return s}function fp(i,t,e){let n=new xt,s=.3;b(i,e,s,p.concrete,0,e/2,t/2-s/2,n),b(i,e,s,p.concrete,0,e/2,-t/2+s/2,n),b(s,e,t,p.concrete,i/2-s/2,e/2,0,n),b(s,e,t,p.concrete,-i/2+s/2,e/2,0,n),b(i,.2,t,p.concrete,0,.1,0,n);let r=new ut(new ze(i-2*s,1,t-2*s),p.water);r.userData.dyn=!0,r.position.y=.2,n.add(r),n.userData.water=r,n.userData.h=e-.4,b(.6,.05,.6,p.galv,i/2-1,e+.03,0,n);for(let o=0;o<6;o++)b(.04,.04,.45,p.galv,-i/2+.5,.4+o*.45,t/2+.05,n);return n}function dp(){let i=new xt;$(.32,.32,2.2,p.galv,0,0,0,i,"x",24),$(.34,.34,.12,p.paintDark,1.1,0,0,i,"x",24),$(.34,.34,.12,p.paintDark,-1.1,0,0,i,"x",24),b(.1,.35,.5,p.paintDark,0,.4,0,i);let t=new ut(new An(.31,32),p.guard);return t.rotation.y=Math.PI/2,t.position.x=1.17,i.add(t),i}function pp(){let i=new xt;b(1.4,.25,1.4,p.paintMid,0,.12,0,i),$(.55,.7,.7,p.galv,0,.6,0,i,"y",28),$(.75,.75,.12,p.galv,0,1,0,i,"y",28);let t=new ut(new An(.72,40),p.guard);t.rotation.x=-Math.PI/2,t.position.y=1.07,i.add(t);let e=cp(.6,5,p.black);return e.position.y=1,i.add(e),i.userData.rotors=[e],i}function mp(){let i=new xt;return b(1.4,1.9,1.7,p.brushed,0,.95,0,i),$(.48,.48,.1,p.steel,0,1,.88,i,"z",40),pu(.5,.04,p.steel,0,1,.9,i),b(.3,.4,.04,p.paintDark,.55,1.4,.86,i),b(.2,.14,.01,p.screen,.55,1.48,.885,i),b(.03,.2,.03,p.paintDark,.35,1,.95,i),i}function gp(i,t,e=2.6,n=!1){let s=new xt,r=G("#f3f4f5",.35,.1);b(i,e,.12,r,0,e/2,t/2,s),b(i,e,.12,r,0,e/2,-t/2,s),b(.12,e,t,r,i/2,e/2,0,s),b(.12,e,t,r,-i/2,e/2,0,s),b(i,.12,t,r,0,e,0,s),b(1,2,.06,p.steel,-i/2+.9,1,t/2+.05,s),b(.08,.3,.05,p.paintDark,-i/2+1.3,1.1,t/2+.09,s),b(.3,.12,.02,n?p.screen:p.screenGreen,i/2-.6,1.6,t/2+.07,s),b(1.4,.45,.5,p.paintGrey,0,e+.3,0,s),$(.18,.18,.05,p.paintDark,-.35,e+.3,.26,s,"z"),$(.18,.18,.05,p.paintDark,.35,e+.3,.26,s,"z");for(let o=0;o<4;o++)b(i-.5,.03,.45,p.galv,0,.5+o*.45,-t/2+.35,s);return s}function vp(){let i=new xt,t=new ut(new Qe(.85,.32,20,48),G("#f3f4f5",.3));return t.position.set(0,1.15,0),i.add(t),b(2.1,.5,.7,G("#f3f4f5",.3),0,.3,0,i),b(.55,.1,2.2,p.paintLight,0,.8,1.5,i),b(.4,.65,1.4,p.paintGrey,0,.42,1.6,i),pu(.86,.04,G("#3a7bd5",.3),0,1.15,.33,i),i}function yp(){let i=new xt;b(.55,.85,1.9,G("#ccd3d9",.3,.6),0,.45,0,i),b(.6,.1,2,G("#264a6b",.6),0,.92,0,i);for(let t of[-1,1]){let e=new xt;e.position.set(t*.9,3,t*.3),i.add(e),$(.03,.03,.6,p.paintLight,0,.2,0,e),b(.05,.05,1,p.paintLight,0,-.1,-.5*t,e);let n=$(.38,.32,.14,p.paintLight,0,-.45,-1*t,e,"y",32),s=new ut(new An(.3,32),p.lightPanel);s.rotation.x=Math.PI/2,s.position.set(0,-.53,-1*t),e.add(s)}return b(.35,.9,.5,p.paintGrey,1.6,2.2,-1.2,i),$(.05,.05,1,p.paintGrey,1.6,2.95,-1.2,i),b(.5,.3,.04,p.screen,1.6,2.1,-.94,i),b(.7,1.3,.6,p.paintLight,-1.5,.65,-1.1,i),b(.4,.3,.04,p.screen,-1.5,1.45,-.8,i),$(.12,.12,.5,G("#3a7bd5",.3),-1.75,1.5,-1.25,i),b(.6,.85,.5,p.brushed,1.3,.43,1.2,i),i}function xs(i=!1){let t=new xt;b(.95,.35,2.1,p.bedFrame,0,.45,0,t),b(.9,.16,2,p.mattress,0,.7,0,t),b(.85,.05,1.4,p.sheetBlue,0,.79,.25,t),Ge(.6,.12,.35,.05,p.mattress,0,.82,-.75,t),b(.95,.65,.06,p.bedFrame,0,.75,-1.05,t),b(.95,.45,.06,p.bedFrame,0,.65,1.05,t);for(let e of[-1,1])b(.03,.2,.9,p.steel,e*.48,.85,-.2,t);for(let e of[-1,1])for(let n of[-1,1])$(.06,.06,.04,p.rubber,e*.4,.06,n*.9,t,"x",12);return i&&(b(.5,.35,.06,p.paintDark,.9,1.55,-1,t),b(.44,.28,.01,p.screen,.9,1.55,-.965,t),$(.03,.03,1.6,p.steel,.9,.8,-1,t),b(.35,.5,.35,p.paintLight,-.85,.9,-.9,t)),t}function _p(){let i=new xt;return b(.7,.8,.5,p.paintLight,0,.4,0,i),Ge(.85,.45,.55,.12,new de({color:"#d8ecff",transparent:!0,opacity:.35,roughness:.05,depthWrite:!1}),0,1.05,0,i),b(.7,.05,.5,p.mattress,0,.85,0,i),b(.3,.2,.04,p.screen,.45,1.2,0,i),i}function xp(){let i=new xt;return b(1.3,1.7,1.3,p.brushed,0,.85,0,i),$(.4,.4,.06,p.glassClear,0,.95,.66,i,"z",32),pu(.42,.04,p.steel,0,.95,.67,i),b(.6,.2,.02,p.screen,0,1.5,.66,i),i}function gu(){let i=new xt;return b(1.3,2.3,.08,p.brushed,0,1.15,0,i),b(.02,2.25,.09,p.paintDark,0,1.15,0,i),b(1.5,.2,.1,p.steel,0,2.4,0,i),b(.12,.06,.02,p.screen,0,2.4,.06,i),i}function _l(i,t="#0f3d8c",e="#ffffff",n=1024,s=160,r="bold 92px Inter, Arial"){return he(n,s,o=>{o.fillStyle=t,o.fillRect(0,0,n,s),o.fillStyle=e,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+4)})}var On={x0:-45,x1:45,z0:-30,z1:30},Bn={x0:-35,x1:35,z0:-24,z1:0},tn=[{id:"RF",name:"Roof",y:34.8,h:3.2,fp:"tower",use:"Chillers and chilled water pumps"},{id:"L7",name:"Level 7",y:30.6,h:4.2,fp:"tower",use:"Inpatient ward 7 \xB7 28 rooms"},{id:"L6",name:"Level 6",y:26.4,h:4.2,fp:"tower",use:"Inpatient ward 6 \xB7 28 rooms"},{id:"L5",name:"Level 5",y:22.2,h:4.2,fp:"tower",use:"Inpatient ward 5 \xB7 28 rooms"},{id:"L4",name:"Level 4",y:18,h:4.2,fp:"tower",use:"Inpatient ward 4 \xB7 28 rooms"},{id:"L3",name:"Level 3",y:13.8,h:4.2,fp:"tower",use:"ICU, isolation, NICU \xB7 podium roof plant"},{id:"L2",name:"Level 2",y:9.4,h:4.4,fp:"pod",use:"Operating theatres, CSSD, recovery"},{id:"L1",name:"Level 1",y:5,h:4.4,fp:"pod",use:"OPD clinics, laboratory, blood bank"},{id:"G",name:"Ground",y:0,h:5,fp:"pod",use:"Lobby, emergency, pharmacy, radiology"},{id:"B1",name:"Basement 1",y:-4,h:4,fp:"pod",use:"LV room, generators, UPS, kitchen, laundry"},{id:"B2",name:"Basement 2",y:-8,h:4,fp:"pod",use:"Parking, medical gas plant"},{id:"B3",name:"Basement 3",y:-12,h:4,fp:"pod",use:"Parking, water tanks, pump room"}],Ie=Object.fromEntries(tn.map(i=>[i.id,i])),Pe=[],dt={};function te(i){return i.st={on:!0,kw:0,kwh:0,health:i.h0||95,hist:[],fault:null,manual:null},i.feeds=i.feeds||[],i.fedBy=i.fedBy||[],dt[i.id]=i,Pe.push(i),i}["CH-1","CH-2","CH-3"].forEach((i,t)=>te({id:i,name:"Chiller "+(t+1),type:"chiller",level:"RF",p:[-18,-18+t*6],sys:"Chilled water",make:"Air-cooled screw chiller",model:"500 TR \xB7 R-134a",rating:"500 TR \xB7 545 kW",inst:"2021",svc:"Sep 2026",fedBy:["MDB-01","CHWP-"+(t+1)],feeds:["AHU-OT1","AHU-OT2","AHU-ICU","AHU-G","AHU-L1","FCU zones L4\u2013L7"],h0:93}));["CHWP-1","CHWP-2","CHWP-3","CHWP-4"].forEach((i,t)=>te({id:i,name:"Chilled water pump "+(t+1)+(t===3?" (standby)":""),type:"pump",level:"RF",p:[3+t*3,-17],sys:"Chilled water",make:"End-suction pump",model:"110 L/s \xB7 30 m head",rating:"37 kW",inst:"2021",svc:"Jun 2026",fedBy:["MDB-01"],feeds:t<3?["CH-"+(t+1)]:["Standby for CH-1 to CH-3"],h0:92}));[["AHU-OT1","OT air handler 1",["OT-1","OT-2","OT-3"]],["AHU-OT2","OT air handler 2",["OT-4","OT-5","OT-6"]],["AHU-ICU","ICU air handler",["ICU-1","NICU-1","ISO-1","ISO-2","ISO-3","ISO-4"]],["AHU-G","Ground floor air handler",["Lobby, ER, pharmacy, radiology"]],["AHU-L1","Level 1 air handler",["OPD, laboratory, blood bank"]]].forEach(([i,t,e],n)=>te({id:i,name:t,type:"ahu",level:"L3",p:[-31,4.5+n*5.2],sys:"Air",make:"Double-skin AHU, HEPA final filter",model:i.includes("OT")?"6.5 m\xB3/s \xB7 100% fresh air":"8 m\xB3/s",rating:i.includes("OT")?"22 kW fan":"18 kW fan",inst:"2021",svc:"Oct 2026",fedBy:["CH-1","CH-2","CH-3","SMDB-L3"],feeds:e,h0:94}));[["EF-1","Toilet exhaust fan",["Toilets L4\u2013L7"]],["EF-2","Isolation exhaust fan",["ISO-1","ISO-2","ISO-3","ISO-4"]],["EF-3","Kitchen exhaust fan",["Kitchen B1"]]].forEach(([i,t,e],n)=>te({id:i,name:t,type:"ef",level:"L3",p:[-12+n*3.6,3.5],sys:"Air",make:"Roof upblast fan",model:"2.8 m\xB3/s",rating:"4 kW",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-L3"],feeds:e,h0:93}));te({id:"PV-1",name:"Rooftop solar array",type:"solar",level:"L3",p:[24,16],sys:"Power",make:"420 W mono PERC panels \xD7 18",model:"one string of 18 \xB7 1 string inverter",rating:"7.6 kWp",inst:"2024",svc:"Nov 2026",fedBy:[],feeds:["MDB-01"],h0:97});te({id:"ICU-1",name:"ICU (12 beds)",type:"room",room:"icu",level:"L3",p:[0,-20.5],box:[-35,-24,35,-17],sys:"Clinical",make:"Critical care unit",model:"12 beds \xB7 positive 5 Pa",rating:"12 air changes/h",inst:"2021",svc:"\u2014",fedBy:["AHU-ICU","UPS-1","O2M-1","VP-1","MGA-1"],feeds:["12 ICU beds"],h0:96});for(let i=0;i<4;i++)te({id:"ISO-"+(i+1),name:"Isolation room "+(i+1),type:"room",room:"iso",level:"L3",p:[-32.75+i*4.5,-3.5],box:[-35+i*4.5,-7,-30.5+i*4.5,0],sys:"Clinical",make:"Airborne infection isolation room",model:"negative \u22122.5 Pa minimum",rating:"12 air changes/h",inst:"2021",svc:"\u2014",fedBy:["EF-2","AHU-ICU"],feeds:["1 patient bed"],h0:96});te({id:"NICU-1",name:"NICU (6 cots)",type:"room",room:"nicu",level:"L3",p:[17.5,-3.5],box:[0,-7,35,0],sys:"Clinical",make:"Neonatal intensive care",model:"6 incubators",rating:"24\u201326 \xB0C",inst:"2021",svc:"\u2014",fedBy:["AHU-ICU","UPS-1"],feeds:["6 incubators"],h0:97});for(let i of["L7","L6","L5","L4","L3","L2","L1","G","B1","B2","B3"])te({id:"SMDB-"+i,name:"Sub-main board "+i,type:"smdb",level:i,p:[8.6,-14.1],sys:"Power",make:"400 A TPN SMDB",model:"with AZNO smart meter + 4G",rating:"400 A",inst:"2021",svc:"Jan 2026",fedBy:["MDB-01"],feeds:["Lighting, sockets, FCUs on "+i],h0:94});var Ei=["L4","L5","L6","L7"],U_=i=>-31.5+4.5*(i+.5);for(let i of Ei)for(let t=0;t<28;t++){let e=t<14?"n":"s",n=t%14,s=i.slice(1)+String(t+1).padStart(2,"0");te({id:`FCU-${i}-R${String(t+1).padStart(2,"0")}`,name:`Fan coil, room ${s}`,type:"fcu",level:i,p:[U_(n),e==="n"?-20.5:-3.5],room:s,sys:"Chilled water",make:"4-way ceiling cassette",model:"3.5 kW cooling",rating:"110 W fan",inst:"2021",svc:"Jul 2026",fedBy:["CH-1","CH-2","CH-3","SMDB-"+i],feeds:["Patient room "+s],h0:95})}for(let i=0;i<6;i++)te({id:"OT-"+(i+1),name:"Operating theatre "+(i+1),type:"room",room:"ot",level:"L2",p:[-40.6+8*i,-25.6],box:[-44.6+8*i,-29.6,-37+8*i,-21.6],sys:"Clinical",make:"Laminar-flow theatre",model:"+10 to +25 Pa \xB7 20 ACH min",rating:"20\u201322 \xB0C \xB7 40\u201360 % RH",inst:"2021",svc:"\u2014",fedBy:[i<3?"AHU-OT1":"AHU-OT2","UPS-1","O2M-1","VP-1","MGA-1"],feeds:["Surgery"],h0:96});te({id:"AC-1",name:"Steam autoclave 1",type:"autoclave",level:"L2",p:[21,-27.5],sys:"Clinical",make:"Steam steriliser",model:"600 L chamber",rating:"36 kW",inst:"2021",svc:"Nov 2026",fedBy:["SMDB-L2"],feeds:["Sterile instruments for OTs"],h0:93});te({id:"AC-2",name:"Steam autoclave 2",type:"autoclave",level:"L2",p:[24,-27.5],sys:"Clinical",make:"Steam steriliser",model:"600 L chamber",rating:"36 kW",inst:"2021",svc:"Nov 2026",fedBy:["SMDB-L2"],feeds:["Sterile instruments for OTs"],h0:93});for(let i=0;i<4;i++)te({id:"BBF-"+(i+1),name:"Blood bank refrigerator "+(i+1),type:"fridge",level:"L1",p:[18.2+i*1.05,-1.3],sys:"Cold chain",make:"Blood bank refrigerator",model:"2\u20136 \xB0C \xB7 480 bags",rating:"0.6 kW",inst:i?"2026":"2022",svc:"Oct 2026",fedBy:["SMDB-L1","UPS-1"],feeds:[i?"About "+[0,280,240,190][i]+" blood units":"About 320 blood units"],h0:96,lo:2,hi:6,set:4+[0,.2,-.1,.3][i]});te({id:"LF-1",name:"Lab reagent fridge 1",type:"fridge",level:"L1",p:[18.2,-28.6],sys:"Cold chain",make:"Laboratory refrigerator",model:"2\u20138 \xB0C",rating:"0.4 kW",inst:"2022",svc:"Oct 2026",fedBy:["SMDB-L1"],feeds:["Reagents and samples"],h0:95,lo:2,hi:8,set:4.5});te({id:"LF-2",name:"Lab reagent fridge 2",type:"fridge",level:"L1",p:[19.2,-28.6],sys:"Cold chain",make:"Laboratory refrigerator",model:"2\u20138 \xB0C",rating:"0.4 kW",inst:"2022",svc:"Oct 2026",fedBy:["SMDB-L1"],feeds:["Reagents and samples"],h0:95,lo:2,hi:8,set:4.6});te({id:"MRI-1",name:"MRI scanner",type:"mri",level:"G",p:[-38,-24.6],sys:"Medical",make:"1.5 T MRI \xB7 70 cm bore",model:"with helium cold head",rating:"18 kW idle \xB7 55 kW scanning",inst:"2021",svc:"Sep 2026",fedBy:["SMDB-G","MRC-1","UPS-2"],feeds:["Imaging"],h0:95});te({id:"MRC-1",name:"MRI cooling chiller",type:"mrc",level:"G",p:[-41,-12.5],sys:"Medical",make:"Process water chiller",model:"cold head and gradient cooling",rating:"28 kW",inst:"2021",svc:"Sep 2026",fedBy:["SMDB-G"],feeds:["MRI-1 helium cold head"],h0:94});te({id:"CT-1",name:"CT scanner",type:"ct",level:"G",p:[-25.7,-24.5],sys:"Medical",make:"128-slice CT",model:"",rating:"8 kW idle \xB7 80 kW peak",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-G","UPS-2"],feeds:["Imaging"],h0:95});te({id:"XR-1",name:"X-ray room",type:"xray",level:"G",p:[-16.2,-24.5],sys:"Medical",make:"Digital radiography",model:"ceiling tube, table and wall stand",rating:"3 kW idle \xB7 50 kW pulse",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-G","UPS-2"],feeds:["Imaging"],h0:95});for(let i=0;i<8;i++)te({id:"PF-"+(i+1),name:"Pharmacy fridge "+(i+1),type:"fridge",level:"G",p:[-29.2+i*.95,14.6],sys:"Cold chain",make:"Pharmacy refrigerator",model:"2\u20138 \xB0C \xB7 vaccines, insulin",rating:"0.4 kW",inst:"2022",svc:"Oct 2026",fedBy:["SMDB-G"],feeds:["Vaccines and insulin stock"],h0:96,lo:2,hi:8,set:4.4+i%4*.2});for(let i=0;i<4;i++)te({id:"LIFT-"+(i+1),name:"Lift "+(i+1)+(i===3?" (bed lift)":""),type:"lift",level:"G",p:[-4.5+i*3,-9.6],sys:"Vertical transport",make:"Traction lift, MRL",model:i===3?"2,500 kg bed lift":"1,600 kg",rating:"15 kW",inst:"2021",svc:"Nov 2026",fedBy:["MDB-01"],feeds:["B3 to L7"],h0:94});te({id:"TX-1",name:"Transformer 1",type:"tx",level:"B1",p:[-40.5,-26.4],sys:"Power",make:"Cast resin, 11 kV / 415 V",model:"Dyn11",rating:"2,500 kVA",inst:"2021",svc:"Mar 2026",fedBy:["Utility 11 kV"],feeds:["MDB-01"],h0:94});te({id:"TX-2",name:"Transformer 2",type:"tx",level:"B1",p:[-35.2,-26.4],sys:"Power",make:"Cast resin, 11 kV / 415 V",model:"Dyn11",rating:"2,500 kVA",inst:"2021",svc:"Mar 2026",fedBy:["Utility 11 kV"],feeds:["MDB-01"],h0:94});te({id:"MDB-01",name:"Main distribution board",type:"mdb",level:"B1",p:[-32.8,-19.6],sys:"Power",make:"4,000 A main LV switchboard \xB7 16 sections",model:"5 ACB incomers and couplers, ATS to generators",rating:"4,000 A",inst:"2021",svc:"Mar 2026",fedBy:["TX-1","TX-2","GEN-1","GEN-2","GEN-3","GEN-4","PV-1"],feeds:["All SMDBs","Chillers","Pumps","Lifts","UPS-1","UPS-2","UPS-3"],h0:94});[[-15.5,-26.3],[-6,-26.3],[-15.5,-20.4],[-6,-20.4]].forEach((i,t)=>te({id:"GEN-"+(t+1),name:"Standby generator "+(t+1),type:"gen",level:"B1",p:i,sys:"Power",make:"Diesel generator set",model:"1,500 kVA \xB7 prime",rating:"1,500 kVA",inst:t<2?"2021":"2026",svc:"Dec 2026",fedBy:["Day tank 1,000 L"],feeds:["MDB-01 essential bus"],h0:94}));[["UPS-1","UPS for critical care",["OT-1 to OT-6","ICU-1","NICU-1","BBF-1 to BBF-4"]],["UPS-2","UPS for imaging",["MRI-1","CT-1","XR-1"]],["UPS-3","UPS for IT and BMS",["Data room","BMS and AZNO IoT gateways","Nurse call","NVR-1"]]].forEach(([i,t,e],n)=>te({id:i,name:t,type:"ups",level:"B1",p:[6.55,-28.8+n*2.8],sys:"Power",make:"Online double-conversion UPS",model:"N+1 modules with Li-ion batteries",rating:"250 kVA",inst:n?"2026":"2021",svc:"Jul 2026",fedBy:["MDB-01"],feeds:e,h0:95}));te({id:"CR-1",name:"Kitchen cold room",type:"coldroom",level:"B1",p:[20,-25.5],sys:"Cold chain",make:"Walk-in chiller",model:"0\u20134 \xB0C",rating:"6 kW",inst:"2021",svc:"Sep 2026",fedBy:["SMDB-B1"],feeds:["Patient meals"],h0:94,lo:0,hi:5,set:2.5});te({id:"FZ-1",name:"Kitchen freezer room",type:"coldroom",level:"B1",p:[25,-25.5],sys:"Cold chain",make:"Walk-in freezer",model:"\u221218 to \u221222 \xB0C",rating:"5 kW",inst:"2021",svc:"Sep 2026",fedBy:["SMDB-B1"],feeds:["Frozen stock"],h0:94,lo:-24,hi:-15,set:-20});te({id:"MGA-1",name:"Medical air compressor 1",type:"comp",level:"B2",p:[-41,-27],sys:"Medical gas",make:"Oil-free scroll compressor",model:"4 bar medical air",rating:"15 kW",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-B2"],feeds:["OTs, ICU, wards"],h0:94});te({id:"MGA-2",name:"Medical air compressor 2",type:"comp",level:"B2",p:[-37,-27],sys:"Medical gas",make:"Oil-free scroll compressor",model:"4 bar medical air",rating:"15 kW",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-B2"],feeds:["OTs, ICU, wards"],h0:94});te({id:"VP-1",name:"Medical vacuum pump 1",type:"comp",level:"B2",p:[-32,-27],sys:"Medical gas",make:"Rotary vane vacuum",model:"\u221260 kPa",rating:"11 kW",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-B2"],feeds:["OTs, ICU, wards"],h0:93});te({id:"VP-2",name:"Medical vacuum pump 2",type:"comp",level:"B2",p:[-28,-27],sys:"Medical gas",make:"Rotary vane vacuum",model:"\u221260 kPa",rating:"11 kW",inst:"2021",svc:"Aug 2026",fedBy:["SMDB-B2"],feeds:["OTs, ICU, wards"],h0:93});te({id:"O2M-1",name:"Oxygen manifold",type:"o2",level:"B2",p:[-35,-20.5],sys:"Medical gas",make:"Automatic changeover manifold",model:"2 \xD7 5 cylinders + bulk tank feed",rating:"4.1 bar",inst:"2021",svc:"Nov 2026",fedBy:["Bulk liquid O\u2082 tank"],feeds:["OTs, ICU, wards"],h0:96});te({id:"DT-1",name:"Domestic water tank",type:"tank",level:"B3",p:[-38.3,-25.3],dims:[12.6,8.6,3.4],sys:"Water",make:"Concrete tank, 2 cells",model:"360 m\xB3",rating:"360 m\xB3",inst:"2021",svc:"Jun 2026",fedBy:["Municipal supply"],feeds:["DBP-1","DBP-2","DBP-3"],h0:95});te({id:"FT-1",name:"Fire water tank",type:"tank",level:"B3",p:[-25.3,-25.3],dims:[12.6,8.6,3.4],sys:"Fire",make:"Concrete tank",model:"360 m\xB3 reserve",rating:"360 m\xB3",inst:"2021",svc:"Jun 2026",fedBy:["Municipal supply"],feeds:["FP-E","FP-D","FP-J"],h0:96});for(let i=0;i<3;i++)te({id:"DBP-"+(i+1),name:"Domestic booster pump "+(i+1),type:"pump",pcol:"blue",level:"B3",p:[-16+i*2.6,-27],sys:"Water",make:"Vertical multistage, VFD",model:"12 L/s \xB7 65 m",rating:"15 kW",inst:"2021",svc:"Jul 2026",fedBy:["DT-1","SMDB-B3"],feeds:["Domestic water, all floors"],h0:93});te({id:"FP-E",name:"Electric fire pump",type:"pump",pcol:"red",scale:1.35,level:"B3",p:[-6.5,-27],sys:"Fire",make:"Split-case fire pump",model:"1,000 GPM",rating:"75 kW",inst:"2021",svc:"Dec 2026",fedBy:["FT-1","MDB-01"],feeds:["Sprinklers and hydrants"],h0:95});te({id:"FP-D",name:"Diesel fire pump",type:"pump",pcol:"red",scale:1.35,level:"B3",p:[-1.5,-27],sys:"Fire",make:"Diesel-driven fire pump",model:"1,000 GPM",rating:"90 kW engine",inst:"2021",svc:"Dec 2026",fedBy:["FT-1"],feeds:["Sprinklers and hydrants"],h0:95});te({id:"FP-J",name:"Jockey pump",type:"pump",pcol:"red",vertical:!0,scale:.9,level:"B3",p:[2.4,-27],sys:"Fire",make:"Vertical jockey pump",model:"keeps system at 8 bar",rating:"3 kW",inst:"2021",svc:"Dec 2026",fedBy:["FT-1"],feeds:["Sprinkler pressure"],h0:95});te({id:"SP-1",name:"Sump pumps",type:"sump",level:"B3",p:[40.5,26],sys:"Water",make:"2 \xD7 submersible drainage pumps",model:"duty / standby",rating:"2 \xD7 4 kW",inst:"2021",svc:"Oct 2026",fedBy:["SMDB-B3"],feeds:["Basement drainage"],h0:94});for(let i of["B2","B3"])[[-24,2],[2,2],[-24,20],[24,20]].forEach((t,e)=>te({id:`JF-${i}-${e+1}`,name:`Jet fan ${i}-${e+1}`,type:"jetfan",level:i,p:t,sys:"Car park ventilation",make:"Reversible jet fan",model:"CO controlled",rating:"5.5 kW",inst:"2021",svc:"Jul 2026",fedBy:["SMDB-"+i],feeds:["Car park "+i],h0:95}));te({id:"NVR-1",name:"CCTV recorder (NVR)",type:"nvr",level:"G",p:[5.3,-28.7],sys:"Security",make:"Network video recorder",model:"64 channels \xB7 192 TB RAID 6",rating:"0.9 kW",inst:"2024",svc:"Nov 2026",fedBy:["SMDB-G","UPS-3"],feeds:["58 cameras","Security room video wall"],h0:96});var vo=[],_e=(i,t,e,n,s,r,o,a=!1)=>vo.push(te({id:"CCTV-"+i,name:"Camera "+i+" \xB7 "+o,label:o,type:"cctv",level:t,p:e,h:n,t:s,mount:r,out:a,sys:"Security",make:r==="ceil"?"4 MP dome camera":"4 MP bullet camera",model:"IR night vision \xB7 PoE",rating:"7 W",inst:"2024",svc:"Nov 2026",fedBy:["NVR-1","PoE switch "+t],feeds:["Security room video wall"],h0:97}));for(let i of["L3","L4","L5","L6","L7"])_e(i+"-1",i,[-34.6,-15.8],2.7,[0,-15.8],"wall","West corridor"),_e(i+"-2",i,[34.6,-15.8],2.7,[0,-15.8],"wall","East corridor"),_e(i+"-3",i,[-6.12,-12],2.7,[-30,-12],"wall","Nurse station"),_e(i+"-4",i,[10.32,-12],2.7,[30,-12],"wall","Lift lobby east");_e("L2-1","L2",[-44.4,-18],2.7,[0,-18],"wall","Theatre corridor west");_e("L2-2","L2",[13.9,-18],2.7,[-20,-18],"wall","Theatre corridor east");_e("L2-3","L2",[-6.12,-12],2.7,[-30,-6],"wall","Lift lobby");_e("L2-4","L2",[0,1.85],2.7,[0,-8],"wall","Recovery entrance");_e("L1-1","L1",[-44.4,8],2.7,[0,8],"wall","Waiting area west");_e("L1-2","L1",[15.84,6],2.7,[-10,12],"wall","Waiting area east");_e("L1-3","L1",[-6.12,-12],2.7,[-30,-12],"wall","Lift lobby");_e("L1-4","L1",[0,20.85],2.7,[0,6],"wall","OPD corridor");_e("G-1","G",[-13,29.6],3.2,[0,17],"wall","Main lobby");_e("G-2","G",[16.16,27],2.7,[30,8],"wall","Emergency");_e("G-3","G",[-15.16,28.8],2.7,[-25,18],"wall","Pharmacy");_e("G-4","G",[-6.12,-12],2.7,[-24,-4],"wall","Lift lobby");_e("B1-1","B1",[-40,14],3.25,[10,14],"ceil","Car park west");_e("B1-2","B1",[10,26],3.25,[-30,14],"ceil","Car park east");_e("B1-3","B1",[-6.12,-12],2.7,[-25,-12],"wall","Lift lobby");_e("B1-4","B1",[-30,-15.25],2.7,[-5,-12.5],"wall","Plant room doors");for(let i of["B2","B3"])_e(i+"-1",i,[-43,6],3.25,[0,8],"ceil","Car park west"),_e(i+"-2",i,[34,6],3.25,[0,8],"ceil","Car park east"),_e(i+"-3",i,[0,28],3.25,[0,5],"ceil","Ramp");_e("B2-4","B2",[-23.45,-19],2.7,[-8,-17],"wall","Medical gas plant door");_e("B3-4","B3",[-7.25,-20.17],2.7,[-7.25,-6],"wall","Pump room door");_e("RF-1","RF",[-29.4,-2],3.4,[-18,-12],"mast","Chillers north",!0);_e("RF-2","RF",[-29.4,-22.4],3.4,[-15,-15],"mast","Chillers south",!0);_e("RF-3","RF",[13.4,-22.4],3.4,[5,-18],"mast","Pump skid",!0);_e("RF-4","RF",[13.4,-1.8],3.4,[0,-10],"mast","Roof access",!0);[["01",[7.5,30.25],[0,50],"Main entrance"],["02",[-7.5,30.25],[-25,52],"Drop-off"],["03",[45.25,5],[52,16],"Ambulance bay"],["04",[45.25,29.75],[62,50],"South-east corner"],["05",[-45.25,29.75],[-62,50],"South-west corner"],["06",[-45.25,-29.75],[-62,-50],"North-west corner"],["07",[45.25,-29.75],[62,-50],"North-east corner"]].forEach(([i,t,e,n])=>_e("EXT-"+i,"G",t,4.3,e,"wall",n,!0));[["08",-70,[-140,-58]],["09",-18,[-90,-6]],["10",34,[-140,46]]].forEach(([i,t,e])=>{let s=Math.hypot(e[0]- -115.5,e[1]-t);_e("EXT-"+i,"G",[-115.5+(e[0]- -115.5)/s*.3,t+(e[1]-t)/s*.3],6.4,e,"wall","Car park",!0)});var yo=Pe.filter(i=>i.sys==="Cold chain"),Ms={ch2Foul:{asset:"CH-2",sev:"warn",title:"Chiller 2 condenser coil fouled",text:i=>`Uses ${W(i.st.kwtr,2)} kW per ton of cooling. Chillers 1 and 3 use about ${W(dt["CH-1"].st.kwtr||1.05,2)}. Dust on the coil makes the compressor work harder.`,cause:"Dirty condenser coil and high outdoor temperature.",act:"Wash the condenser coil. About 3 hours, chiller can stay on standby.",aff:["Chilled water supply to all AHUs and FCUs"],kwhDay:640},chwp2Vib:{asset:"CHWP-2",sev:"warn",title:"Pump 2 bearing vibration high",text:i=>`Vibration ${W(i.st.vib,1)} mm/s (alarm at 4.5). Motor bearing is wearing out.`,cause:"Worn motor bearing or loose coupling.",act:"Switch to standby pump CHWP-4 and replace the bearing within 7 days.",aff:["CH-2 water flow"],note:"Vibration from a AZNO vibration sensor (simulated).",kwhDay:20},ef2Fail:{asset:"EF-2",sev:"fault",title:"Isolation exhaust fan tripped",text:()=>`Fan stopped. Isolation rooms lost negative pressure: ISO-2 now at ${W(dt["ISO-2"].st.pa,1)} Pa (must stay below \u22122.5 Pa).`,cause:"Motor overload trip.",act:"Reset the overload and check the belt now. Keep isolation room doors closed until fixed.",aff:["ISO-1","ISO-2","ISO-3","ISO-4"],kwhDay:0},bbDoor:{asset:"BBF-1",sev:"fault",title:"Blood bank fridge warming",text:i=>`Temperature ${W(i.st.t,1)} \xB0C and rising (safe range 2\u20136 \xB0C). Door contact shows open for ${Math.round(i.st.doorMin||0)} min.`,cause:"Door not fully closed.",act:"Close the door now. Quarantine blood units above 6 \xB0C for more than 30 min.",aff:["About 320 blood units"],kwhDay:1},dbp2Cav:{asset:"DBP-2",sev:"warn",title:"Booster pump 2 cavitating",text:i=>`Suction pressure ${W(i.st.suct,2)} bar and vibration ${W(i.st.vib,1)} mm/s. Bubbles in the pump are wearing the impeller.`,cause:"Suction strainer partly blocked.",act:"Clean the suction strainer. Run DBP-1 and DBP-3 meanwhile.",aff:["Water pressure on upper wards"],note:"Cavitation found by PumpHealthIQ from vibration and pressure.",kwhDay:30},gen2Batt:{asset:"GEN-2",sev:"warn",title:"Generator 2 starter battery low",text:i=>`Battery ${W(i.st.batt,1)} V (should be above 24.5 V). It may fail to start in a power cut.`,cause:"Battery charger fault or old battery.",act:"Check the charger and replace the battery this week.",aff:["Backup power for a quarter of the hospital"],kwhDay:0},ot3Press:{asset:"OT-3",sev:"warn",title:"OT-3 pressure too low",text:i=>`Room pressure +${W(i.st.pa,1)} Pa (needs +10 Pa or more) and ${W(i.st.ach,0)} air changes per hour.`,cause:"Door held open or supply filter loading up.",act:"Check the door closer and AHU-OT1 filter pressure drop.",aff:["Infection risk during surgery"],kwhDay:0},fcuStuck:{asset:"FCU-L6-R07",sev:"warn",title:"Room 607 too warm",text:i=>`Room at ${W(i.st.t,1)} \xB0C, set to 23 \xB0C. The fan runs but the chilled water valve does not open.`,cause:"Valve actuator stuck.",act:"Replace the valve actuator.",aff:["Patient comfort in room 607"],kwhDay:2},tx1Hot:{asset:"TX-1",sev:"warn",title:"Transformer 1 running hot",text:i=>`Winding temperature ${W(i.st.temp,0)} \xB0C (alarm at 130 \xB0C) at ${W(i.st.load,0)} % load.`,cause:"Room ventilation fan failed.",act:"Restore LV room ventilation and share load with TX-2.",aff:["MDB-01 and every floor"],kwhDay:0},cam7Off:{asset:"CCTV-EXT-07",sev:"warn",title:"Camera EXT-07 offline",text:()=>"No video from the north-east corner for 14 minutes. The switch port shows no power.",cause:"PoE switch port or cable fault.",act:"Check PoE port 7 on switch SW-G-02, then the cable to the camera.",aff:["North-east corner of the site not covered"],kwhDay:0},lift3:{asset:"LIFT-3",sev:"fault",title:"Lift 3 out of service",text:()=>"Door safety circuit open. Lift parked at Level 2.",cause:"Door lock contact fault.",act:"Lift contractor call-out within 2 hours.",aff:["Patient and visitor transport"],kwhDay:0},vp1Hot:{asset:"VP-1",sev:"warn",title:"Vacuum pump 1 overheating",text:i=>`Pump temperature ${W(i.st.temp,0)} \xB0C (normal under 80 \xB0C). Vacuum still \u2212${W(-dt["VP-1"].st.vac||60,0)} kPa.`,cause:"Exhaust filter blocked.",act:"Change the exhaust filter. VP-2 takes over meanwhile.",aff:["Suction in OTs and ICU"],kwhDay:15},jockey:{asset:"FP-J",sev:"warn",title:"Jockey pump short cycling",text:i=>`${i.st.starts||18} starts in the last hour (normal under 4). The sprinkler system is losing pressure.`,cause:"Small leak or passing valve on the sprinkler line.",act:"Walk the sprinkler risers to find the leak.",aff:["Sprinkler readiness"],kwhDay:5}},Mp=["ch2Foul","ef2Fail","bbDoor","dbp2Cav","chwp2Vib","gen2Batt","ot3Press","fcuStuck","tx1Hot","lift3","vp1Hot","jockey","cam7Off"];function W(i,t=1){return Number(i).toLocaleString("en-IN",{minimumFractionDigits:t,maximumFractionDigits:t})}var bp={UAE:{cur:"AED",sym:"AED ",tariff:.44,co2:.4,loc:"Demo tariff \xB7 UAE"},IN:{cur:"INR",sym:"\u20B9",tariff:8.5,co2:.71,loc:"Demo tariff \xB7 India (CEA grid factor)"}},Y={t:0,speed:10,paused:!1,Tout:30,scen:{},alarms:[],alN:200,wo:3100,chwSet:6.7,cat:{plant:0,air:0,light:0,med:0,other:0,solar:0},kwhCat:{plant:0,air:0,light:0,med:0,other:0},kwhGrid:0,kwhSolar:0,prof:[],acc:null,accT:0,histT:0,total:0,lvKw:{},chLoadTR:0,plantKw:0,ahw:0,yday:null,coolKw:0},ee=()=>{let i=0;for(let t=0;t<6;t++)i+=Math.random();return i-3},go=(i,t,e)=>i+(t-i)*e,me=i=>{let t=i.st.fault&&Ms[i.st.fault];return t?t.sev:i.st.derived?i.st.derived:i.st.on===!1?"off":"ok"};function Sp(i){let t=Ms[i];Y.alarms.some(e=>e.key===i&&e.state!=="closed")||Y.alarms.unshift({id:"AL-"+ ++Y.alN,key:i,asset:t.asset,sev:t.sev,title:t.title,t:Y.t,state:"open",wo:null})}function N_(i,t){Y.alarms.forEach(e=>{e.key===i&&e.state!=="closed"&&(e.state="closed",e.closedAt=Y.t,e.how=t)})}function _o(i,t){Y.scen[i]=t;let e=dt[Ms[i].asset];t?(e.st.fault=i,Sp(i)):(e.st.fault===i&&(e.st.fault=null),N_(i,"Fixed"),i==="bbDoor"&&(e.st.doorMin=0))}function vu(i,t){let e=Y.alarms.find(n=>n.id===i);e&&(t==="wo"?(e.state="wo",e.wo=++Y.wo):t==="fix"&&_o(e.key,!1))}function Ep(i){Y.t+=i,Y.t>=86400&&(Y.t-=86400,k_());let t=Y.t/3600,e=Math.max(0,Math.sin((t-6.2)/12.2*Math.PI)),n=t>=8&&t<18?1:t>=7&&t<20?.5:0,s=t<6||t>=22;Y.Tout=25.5+9*Math.max(0,Math.sin((t-7.5)/14*Math.PI))+ee()*.05,Y.sun=e,Y.day=n;let r={},o=(_,T)=>r[_]=(r[_]||0)+T,a={plant:0,air:0,light:0,med:0,other:0},l=2050+1750*e+650*n+Math.max(0,Y.Tout-28)*95;Y.coolKw=l;let c=l/3.517;Y.chLoadTR=c;let h=["CH-1","CH-2","CH-3"].map(_=>dt[_]),u=h.filter(_=>!(_.st.manual&&_.st.manual.on===!1)),f=Math.min(u.length,Math.max(1,Math.ceil(c/(500*.45)))),d=1-(Y.chwSet-6.7)*.03;h.forEach(_=>{let T=u.indexOf(_)>-1&&u.indexOf(_)<f;_.st.on=T;let x=T?c/f:0,S=(1+.016*Math.max(0,Y.Tout-27)+(x<250?.12:0))*d;_.st.fault==="ch2Foul"&&(S*=1.24),_.st.kwtr=T?S:0,_.st.tr=x,_.st.kw=T?x*S:1.2,_.st.load=x/5,_.st.sup=T?Y.chwSet+ee()*.05:0,_.st.ret=T?Y.chwSet+5.4+ee()*.08:0,_.st.cond=T?(_.st.fault==="ch2Foul"?17.8:14.6)+(Y.Tout-30)*.12:0,_.st.amps=_.st.kw*1e3/(1.732*415*.9),a.plant+=_.st.kw});let v=h.filter(_=>_.st.on).map(_=>+_.id.slice(-1));["CHWP-1","CHWP-2","CHWP-3","CHWP-4"].forEach((_,T)=>{let x=dt[_],S=x.st.manual?x.st.manual.on:T<3?v.includes(T+1):!1;x.st.on=S,x.st.kw=S?29+ee()*.3:0,x.st.flow=S?98+ee():0,x.st.head=S?29.5+ee()*.2:0,x.st.vib=S?(x.st.fault==="chwp2Vib"?7.1:1.6)+ee()*.08:0,x.st.temp=S?x.st.fault==="chwp2Vib"?78:54:Y.Tout,a.plant+=x.st.kw});let y={"AHU-OT1":22,"AHU-OT2":22,"AHU-ICU":18,"AHU-G":n?18:6,"AHU-L1":n?16:3};for(let _ in y){let T=dt[_],x=T.st.manual&&T.st.manual.on===!1;T.st.on=!x,T.st.kw=x?0:y[_]*(1+ee()*.01),T.st.sat=x?Y.Tout:13+ee()*.1,T.st.flt=_==="AHU-OT1"&&Y.scen.ot3Press?410:220+_.length*7%40,T.st.flow=x?0:(_.includes("OT")?6.5:8)*(T.st.kw/y[_]),a.air+=T.st.kw,o("L3",0)}["EF-1","EF-2","EF-3"].forEach(_=>{let T=dt[_],x=T.st.fault==="ef2Fail"&&_==="EF-2"||T.st.manual&&T.st.manual.on===!1||_==="EF-3"&&!(t>=6&&t<21);T.st.on=!x,T.st.kw=x?0:4+ee()*.05,T.st.rpm=x?0:1440,a.air+=T.st.kw});for(let _ of["L4","L5","L6","L7"])for(let T=1;T<=28;T++){let x=dt[`FCU-${_}-R${String(T).padStart(2,"0")}`],S=x.st.manual&&x.st.manual.on===!1;x.st.on=!S,x.st.kw=S?0:.11;let L=x.st.fault==="fcuStuck"?27.6:S?28:23+T*7%5*.15;x.st.t=go(x.st.t||23,L,Math.min(1,i/1200)),x.st.valve=x.st.fault==="fcuStuck"||S?0:35+30*e,a.air+=x.st.kw,o(_,x.st.kw)}for(let _=1;_<=6;_++){let T=dt["OT-"+_],x=_===1||t>=8&&t<18&&(_+Math.floor(t))%5!==0;T.st.inUse=x,T.st.on=!0;let S=T.st.fault==="ot3Press";T.st.pa=go(T.st.pa||15,S?3.2:15+_*.7,Math.min(1,i/300))+ee()*.15,T.st.ach=S?14:22+ee()*.3,T.st.t=20.6+ee()*.08+_%3*.2,T.st.rh=51+ee()*.5+_,T.st.kw=x?6.5:1.2,a.med+=T.st.kw,o("L2",T.st.kw)}let g=dt["EF-2"].st.on;for(let _=1;_<=4;_++){let T=dt["ISO-"+_],x=g?-8.5-_*.4:_===2?2.4:.8+_*.3;T.st.pa=go(T.st.pa??-9,x,Math.min(1,i/240))+ee()*.1,T.st.ach=g?12.4:3.1,T.st.t=22.4+ee()*.06,T.st.derived=T.st.pa>-2.5?"fault":null,T.st.occ=_!==4,T.st.kw=.8,o("L3",.8)}{let _=dt["ICU-1"];_.st.t=22.1+ee()*.05,_.st.rh=52+ee()*.4,_.st.pa=5.2+ee()*.1,_.st.beds=10,_.st.kw=28,a.med+=28,o("L3",28)}{let _=dt["NICU-1"];_.st.t=25.1+ee()*.05,_.st.rh=55+ee()*.4,_.st.pa=4.8+ee()*.1,_.st.beds=4,_.st.kw=9,a.med+=9,o("L3",9)}for(let _ of yo){let T=_.id;_.st.fault==="bbDoor"?(_.st.doorMin=(_.st.doorMin||0)+i/60,_.st.t=Math.min(11,(_.st.t??_.set)+i*.0016)):_.st.t=go(_.st.t??_.set,_.set+Math.sin(Y.t/900+T.length)*(_.type==="coldroom"?.6:.35),Math.min(1,i/400)),_.st.derived=(_.st.t>_.hi||_.st.t<_.lo)&&!_.st.fault?"warn":null,_.st.kw=(_.type==="coldroom"?T==="FZ-1"?5:6:.45)*(.55+.2*Math.sin(Y.t/300+T.length)),_.st.on=!0,a.other+=_.st.kw,o(_.level,_.st.kw)}let m=(_,T)=>t>=7&&t<21&&(Math.floor(Y.t/_)+T)%3!==0;{let _=dt["MRI-1"];_.st.scan=m(1500,0),_.st.kw=_.st.scan?55:18,_.st.he=96.4-Y.t/86400*.002,_.st.on=!0,a.med+=_.st.kw,o("G",_.st.kw)}{let _=dt["MRC-1"];_.st.kw=14+(dt["MRI-1"].st.scan?9:0),_.st.sup=14.5+ee()*.05,_.st.on=!0,a.med+=_.st.kw,o("G",_.st.kw)}{let _=dt["CT-1"];_.st.scan=m(700,1),_.st.kw=_.st.scan?38:8,_.st.on=!0,a.med+=_.st.kw,o("G",_.st.kw)}{let _=dt["XR-1"];_.st.scan=m(400,2),_.st.kw=_.st.scan?9:3,_.st.on=!0,a.med+=_.st.kw,o("G",_.st.kw)}["AC-1","AC-2"].forEach((_,T)=>{let x=dt[_],S=(Y.t/60+T*23)%75;x.st.cycle=t>=7&&t<22?S<50?"Sterilising":S<65?"Drying":"Unloading":"Standby",x.st.kw=x.st.cycle==="Sterilising"?34:x.st.cycle==="Drying"?12:1,x.st.temp=x.st.cycle==="Sterilising"?134:x.st.cycle==="Drying"?95:40,x.st.press=x.st.cycle==="Sterilising"?2.1:.1,x.st.on=!0,a.med+=x.st.kw,o("L2",x.st.kw)}),["MGA-1","MGA-2","VP-1","VP-2"].forEach((_,T)=>{let x=dt[_],S=T%2===0||_==="VP-2"&&Y.scen.vp1Hot;x.st.on=S,x.st.kw=S?_.startsWith("MGA")?12:9:0,x.st.temp=S?x.st.fault==="vp1Hot"?96:64:31,x.st.hours=18240+T*900+Math.floor(Y.t/3600),a.other+=x.st.kw,o("B2",x.st.kw)}),dt["VP-1"].st.vac=-61.5+ee()*.2,dt["MGA-1"].st.press=4.05+ee()*.01;{let _=dt["O2M-1"];_.st.press=4.12+ee()*.01,_.st.bank=78-Y.t/86400*9,_.st.flow=120+60*n,_.st.on=!0}{let _=dt["DT-1"],T=6e-4+9e-4*n;_.st.lvl=Math.max(35,Math.min(95,(_.st.lvl??74)-T*i/60*10+(_.st.lvl<60?.012*i/60*10:0))),_.st.on=!0,dt["FT-1"].st.lvl=99.5,dt["FT-1"].st.on=!0}["DBP-1","DBP-2","DBP-3"].forEach((_,T)=>{let x=dt[_],S=T<(n?2:1)||T===2&&Y.scen.dbp2Cav;x.st.on=S,x.st.kw=S?9+3*n:0,x.st.dis=S?5.2+ee()*(x.st.fault==="dbp2Cav"?.25:.03):0,x.st.suct=S?(x.st.fault==="dbp2Cav"?-.38:.32)+ee()*.02:0,x.st.vib=S?(x.st.fault==="dbp2Cav"?6.8:1.4)+ee()*.1:0,x.st.hz=S?38+8*n:0,a.other+=x.st.kw,o("B3",x.st.kw)});{let _=dt["FP-J"];_.st.starts=Y.scen.jockey?18+Math.floor(ee()):2,_.st.on=Y.scen.jockey?Y.t%200<70:Y.t%1800<60,_.st.kw=_.st.on?3:0,_.st.press=8.1+ee()*.03-(Y.scen.jockey?.3:0),["FP-E","FP-D"].forEach(T=>{dt[T].st.on=!1,dt[T].st.kw=0,dt[T].st.ready=!0,dt[T].st.press=_.st.press}),a.other+=_.st.kw}{let _=dt["SP-1"];_.st.lvl=Y.t/40%100,_.st.on=_.st.lvl>80,_.st.kw=_.st.on?4:0,_.st.derived=null}let w=Math.exp(-((t-9)**2)/1.5)+Math.exp(-((t-17.5)**2)/1.5)*.9+.15*n;for(let _ of["B2","B3"]){let T=6+42*w*(_==="B3"?.8:1)+ee()*.5;for(let x=1;x<=4;x++){let S=dt[`JF-${_}-${x}`];S.st.co=T,S.st.stage=T<25?1:T<45?2:3,S.st.kw=[0,1.2,3.1,5.5][S.st.stage],S.st.on=!0,a.air+=S.st.kw,o(_,S.st.kw)}}{let _=0,T=0,x=t<6.5||t>18.5;for(let L of vo){let H=L.st.fault==="cam7Off";L.st.on=!H,L.st.kw=H?0:.007,L.st.ir=x,L.st.br=H?0:(x?3.2:4.4)+ee()*.2,L.st.mot=5+Math.floor((Y.t/7+L.id.length*13)%240),_+=L.st.br,H||T++,a.other+=L.st.kw}let S=dt["NVR-1"];S.st.on=!0,S.st.kw=.9,S.st.camOn=T,S.st.br=_,S.st.store=71+Y.t/86400*1.2,a.other+=.9,o("G",.9+vo.filter(L=>L.level==="G").length*.007)}for(let _=1;_<=4;_++){let T=dt["LIFT-"+_];if(T.st.fault==="lift3"){T.st.floor="L2",T.st.dir="Stopped",T.st.kw=0,T.st.on=!1;continue}T.st.on=!0;let x=Y.t/(40+_*7),S=Math.round((Math.sin(x)+1)/2*11);T.st.floor=tn[11-Math.min(11,S)].id,T.st.dir=Math.cos(x)>0?"Up":"Down",T.st.kw=3+5*(n+.2),T.st.trips=Math.floor(Y.t/(95-_*6)),a.other+=T.st.kw}for(let _ of tn){if(_.id==="RF")continue;let T=0,x=0;_.id[0]==="B"?(T=11,x=_.id==="B1"?40*(t>=6&&t<21?1:.25)+30*(t>=8&&t<17?1:.2):4):["L4","L5","L6","L7"].includes(_.id)?(T=s?4.5:9,x=14):_.id==="L3"?(T=9,x=10):(T=n?26:9,x=n?38:12),r[_.id]=(r[_.id]||0)+T+x,a.light+=T,_.id==="B1"?a.other+=x:a.med+=x}let E=7.56*e*.82*(1+ee()*.01);dt["PV-1"].st.kw=-E,dt["PV-1"].st.on=E>1,dt["PV-1"].st.gen=E,[[108,12],[62,30],[44,4]].forEach(([_,T],x)=>{let S=dt["UPS-"+(x+1)];S.st.load=_+T*n+ee(),S.st.pct=S.st.load/225*100,S.st.batt=100,S.st.auto=22-S.st.pct*.08,S.st.kw=S.st.load*.05,S.st.on=!0,a.other+=S.st.kw});let M=a.plant+a.air+a.light+a.med+a.other,U=Math.max(0,M-E);Y.cat={...a,solar:E},Y.total=M,Y.grid=U,Y.plantKw=a.plant,Y.lvKw=r;for(let _ of Object.keys(r)){let T=dt["SMDB-"+_];T&&(T.st.kw=r[_],T.st.on=!0,T.st.amps=r[_]*1e3/(415*1.732*.93),T.st.pf=.93+ee()*.005,T.st.thd=6+(_==="G"?4:0)+ee()*.2)}let C=U/.93;["TX-1","TX-2"].forEach((_,T)=>{let x=dt[_];x.st.on=!0,x.st.kva=C/2*(T?.97:1.03),x.st.load=x.st.kva/2500*100,x.st.temp=go(x.st.temp||70,45+70*Math.pow(x.st.load/100,1.6)+(x.st.fault==="tx1Hot"?42:0),Math.min(1,i/900)),x.st.kw=x.st.kva*.012});{let _=dt["MDB-01"];_.st.on=!0,_.st.kw=U,_.st.amps=U*1e3/(415*1.732*.93),_.st.pf=.93+ee()*.003,_.st.v=415+ee()*.8,_.st.hz=50+ee()*.01}["GEN-1","GEN-2","GEN-3","GEN-4"].forEach((_,T)=>{let x=dt[_];x.st.on=!1,x.st.kw=0,x.st.batt=x.st.fault==="gen2Batt"?22.9+ee()*.03:26.8+ee()*.03,x.st.fuel=[92,88,95,90][T],x.st.cool=42+ee()*.2,x.st.lastRun="6 Dec 2026, 45 min on load",x.st.mode="Auto, ready"}),Y.kwhCat.plant+=a.plant*i/3600,Y.kwhCat.air+=a.air*i/3600,Y.kwhCat.light+=a.light*i/3600,Y.kwhCat.med+=a.med*i/3600,Y.kwhCat.other+=a.other*i/3600,Y.kwhGrid+=U*i/3600,Y.kwhSolar+=E*i/3600;for(let _ of Pe){_.st.kw>0&&(_.st.kwh+=_.st.kw*i/3600);let T=_.st.fault?Ms[_.st.fault].sev==="fault"?32:61:_.st.derived?40:_.h0;_.st.health+=(T-_.st.health)*Math.min(1,i/900)}Y.acc||(Y.acc={plant:0,air:0,light:0,med:0,other:0,solar:0,n:0});for(let _ in Y.cat)Y.acc[_]+=Y.cat[_]*i;if(Y.acc.n+=i,Y.accT+=i,Y.histT+=i,Y.accT>=300){let _={t:Y.t};for(let T in Y.cat)_[T]=Y.acc[T]/Y.acc.n;Y.prof.push(_),Y.acc=null,Y.accT=0}if(Y.histT>=60){Y.histT=0;for(let _ of Pe){let T=_.type==="fridge"||_.type==="coldroom"||_.type==="fcu"?_.st.t:_.type==="room"?_.st.pa:_.type==="tank"?_.st.lvl:_.st.kw;_.st.hist.push(T),_.st.hist.length>90&&_.st.hist.shift()}}Y.scen.bbDoor&&dt["BBF-1"].st.t>6&&!Y.alarms.some(_=>_.key==="bbDoor"&&_.state!=="closed")&&Sp("bbDoor")}function k_(){Y.yday=Y.kwhGrid,Y.kwhGrid=0,Y.kwhSolar=0;for(let i in Y.kwhCat)Y.kwhCat[i]=0;Y.prof=[];for(let i of Pe)i.st.kwh=0}function xo(i){let t=i;for(;t>0;){let e=Math.min(5,t);Ep(e),t-=e}}function wp(){let i=[[7.6,"dbp2Cav"],[8.4,"ch2Foul"],[9.3,"ef2Fail"],[10.1,"bbDoor"]],t=0;for(;Y.t<10.5*3600;)for(Ep(20);t<i.length&&Y.t/3600>=i[t][0];)_o(i[t][1],!0),t++}var bl=new I(0,1,0),Qn=i=>i.isVector3?i.clone():new I(...i);function F_(i,t,e,n,s,r=16){e=Qn(e),n=Qn(n);let o=e.distanceTo(n);if(o<.001)return null;let a=new ut(new mn(s,s,o,r,1,!0),t);return a.position.copy(e).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(bl,n.clone().sub(e).normalize()),i.add(a),a}function ne(i,t,e,n,s={}){let r=e.map(Qn),o=s.bend??Math.max(n*1.8,.06);for(let a=0;a<r.length-1;a++){let l=r[a].clone(),c=r[a+1].clone(),h=c.clone().sub(l),u=h.length();if(u<.001)continue;h.normalize();let f=a>0?Math.min(o,u*.45):0,d=a<r.length-2?Math.min(o,u*.45):0;l.addScaledVector(h,f),c.addScaledVector(h,-d),F_(i,t,l,c,n)}for(let a=1;a<r.length-1;a++){let l=r[a].clone().sub(r[a-1]),c=l.length(),h=r[a+1].clone().sub(r[a]),u=h.length();if(c<.001||u<.001)continue;l.normalize(),h.normalize();let f=Math.min(o,c*.45),d=Math.min(o,u*.45),v=new ur(r[a].clone().addScaledVector(l,-f),r[a].clone(),r[a].clone().addScaledVector(h,d));i.add(new ut(new Wi(v,8,n,16,!1),t))}if(s.fl){let a=r.length;qi(i,r[0],r[1].clone().sub(r[0]),n,s.flMat||p.steel),qi(i,r[a-1],r[a-1].clone().sub(r[a-2]),n,s.flMat||p.steel)}if(s.cap0&&Tp(i,r[0],r[0].clone().sub(r[1]),n,t),s.cap1){let a=r.length;Tp(i,r[a-1],r[a-1].clone().sub(r[a-2]),n,t)}}function Tp(i,t,e,n,s){let r=new ut(new _n(n,16,8,0,Math.PI*2,0,Math.PI/2),s);r.position.copy(t),r.quaternion.setFromUnitVectors(bl,e.clone().normalize()),i.add(r)}function qi(i,t,e,n,s=p.steel){let r=new xt;r.position.copy(Qn(t)),r.quaternion.setFromUnitVectors(bl,Qn(e).normalize()),i.add(r);let o=n*1.6+.012,a=Math.max(.012,n*.22);if($(o,o,a,s,0,-a*.55,0,r,"y",20),$(o,o,a,s,0,a*.55,0,r,"y",20),n>=.06)for(let l=0;l<8;l++){let c=l/8*Math.PI*2;$(.011+n*.05,.011+n*.05,a*3.2,p.paintDark,Math.cos(c)*(o-n*.25),0,Math.sin(c)*(o-n*.25),r,"y",6)}return r}function Yi(i,t,e,n=[0,1,0]){let s=Qn(e).normalize(),r=Qn(n).normalize();Math.abs(s.dot(r))>.95&&(r=Math.abs(s.y)>.9?new I(0,0,1):new I(0,1,0));let o=new I().crossVectors(s,r).normalize();r.crossVectors(o,s).normalize();let a=new xt;return a.position.copy(Qn(t)),a.quaternion.setFromRotationMatrix(new Kt().makeBasis(s,r,o)),i.add(a),a}function Cn(i,t,e,n,s=p.blue,r){let o=Yi(i,t,e,r),a=n*1.75;$(a,a,n*.9,s,0,0,0,o,"x",24),$(a*.55,a*.55,n*.95,p.paintDark,0,a*.9,0,o,"y",12),b(n*1.5,n*1.1,n*1.2,s,0,a+n*.7,0,o);let l=new ut(new Qe(n*1.05+.03,.012+n*.05,8,24),p.red);return l.position.set(0,a+n*.7,n*.6+.05),o.add(l),$(.01,.01,n*.6,p.steel,0,a+n*.7,n*.3+.02,o,"z",6),o}function Mu(i,t,e,n,s=p.red,r){let o=Yi(i,t,e,r),a=n*1.6;$(a,a,n*2.6,s,0,0,0,o,"x",24),$(n*1.1,n*1.3,a*1.6,s,0,a*.7,0,o,"y",20),b(n*2.2,n*.25,n*1.1,s,0,a*1.55,0,o);for(let c of[-1,1])b(n*.22,n*2.6,n*.22,s,c*n*.8,a*1.55+n*1.3,0,o);b(n*1.9,n*.25,n*.7,s,0,a*1.55+n*2.6,0,o),$(n*.12,n*.12,n*4.2,p.steel,0,a*1.55+n*2.3,0,o,"y",8);let l=new ut(new Qe(n*1.5,.012+n*.07,8,28),p.red);l.rotation.x=Math.PI/2,l.position.set(0,a*1.55+n*2.9,0),o.add(l);for(let c=0;c<3;c++){let h=b(n*2.9,.01+n*.05,.01+n*.05,p.red,0,a*1.55+n*2.9,0,o);h.rotation.y=c*Math.PI/3}return o}function Sl(i,t,e,n,s=p.paintDark,r){let o=Yi(i,t,e,r);$(n*1.45,n*1.45,n*3.4,s,0,0,0,o,"x",24),$(n*1.65,n*1.65,n*.3,s,n*1.6,0,0,o,"x",24),$(n*1.65,n*1.65,n*.3,s,-n*1.6,0,0,o,"x",24),$(n*.9,n*1.05,n*.7,s,0,n*1.5,0,o,"y",16),$(n*1.15,n*1.15,n*.14,s,0,n*1.85,0,o,"y",16);let a=b(n*1.2,.006,n*.3,p.white,0,n*1.46,n*1.2,o);return a.rotation.x=Math.PI/2,o}function Pp(i,t,e,n,s=p.paintDark,r){let o=Yi(i,t,e,r);$(n*1.3,n*1.3,n*3,s,0,0,0,o,"x",20);let a=$(n*1,n*1,n*2.6,s,n*.5,-n*1.2,0,o,"y",16);a.rotation.z=.75;let l=$(n*1.15,n*1.15,n*.35,p.steel,n*1.35,-n*2.15,0,o,"y",16);return l.rotation.z=.75,o}function Zi(i,t,e,n,s){let r=Yi(i,t,e,s);$(n*1.2,n*1.2,n*2.3,p.rubber,0,0,0,r,"x",20);for(let o of[-.55,0,.55]){let a=new ut(new Qe(n*1.22,n*.22,8,20),p.rubber);a.rotation.y=Math.PI/2,a.position.x=o*n*1.6,r.add(a)}return $(n*1.6,n*1.6,n*.25,p.steel,n*1.3,0,0,r,"x",20),$(n*1.6,n*1.6,n*.25,p.steel,-n*1.3,0,0,r,"x",20),r}function Mn(i,t,e=[0,0,1],n=.14){let s=new xt;s.position.copy(Qn(t)),i.add(s),$(.009,.009,n,p.brushed,0,n/2,0,s,"y",6),b(.03,.03,.03,p.brushed,0,n*.35,0,s);let r=Yi(s,[0,n+.055,0],e,[0,1,0]);$(.055,.055,.03,p.steel,0,0,0,r,"x",20);let o=new ut(new An(.047,20),p.gaugeFace);return o.rotation.y=Math.PI/2,o.position.x=.0155,r.add(o),s}function Sr(i,t,e,n,s,r,o="x",a=p.galv){$(.008,.008,r-(e+s),a,t,(e+s+r)/2,n,i,"y",6);let l=new ut(new Qe(s+.012,.01,6,18),a);l.position.set(t,e,n),o==="x"&&(l.rotation.y=Math.PI/2),i.add(l),b(.12,.02,.12,a,t,r-.01,n,i)}function El(i,t,e,n,s,r,o=.3,a=p.galv){b(.06,e-s-r,.06,a,t,(r+e-s)/2,n,i),b(o,.012,o,a,t,r+.006,n,i),b(s*2.4,.03,.08,a,t,e-s-.015,n,i)}function wl(i,t,e,n,s,r=.06){let o=Yi(i,t,e);return $(n+.004,n+.004,r,s,0,0,0,o,"x",16),o}function Er(i,t,e,n){let s=Yi(i,t,e);return $(n*1.9,n*1.9,.05,p.paintDark,0,0,0,s,"x",20),s}var O_={sedan:{L:4.62,W:1.8,wb:2.75,fo:.95,wr:.32,belt:.98,hood:.9,deck:.97,roof:1.44,ws:.55,rw:.62,cabF:.85,cabR:-1.2,bump:.3},hatch:{L:3.95,W:1.72,wb:2.5,fo:.78,wr:.31,belt:.96,hood:.86,deck:.96,roof:1.48,ws:.62,rw:.2,cabF:.62,cabR:-1.72,bump:.3},suv:{L:4.72,W:1.9,wb:2.8,fo:.92,wr:.38,belt:1.17,hood:1.08,deck:1.15,roof:1.76,ws:.58,rw:.22,cabF:.78,cabR:-2.16,bump:.38}},xl=null;function B_(){if(xl)return xl;let i=he(128,128,e=>{e.fillStyle="#2a2d30",e.fillRect(0,0,128,128),e.translate(64,64);let n=e.createRadialGradient(0,0,4,0,0,60);n.addColorStop(0,"#e9ecef"),n.addColorStop(1,"#9aa1a8"),e.fillStyle=n,e.beginPath(),e.arc(0,0,60,0,7),e.fill(),e.fillStyle="#26292c";for(let s=0;s<5;s++)e.save(),e.rotate(s/5*Math.PI*2+.63),e.beginPath(),e.moveTo(12,-9),e.lineTo(52,-17),e.lineTo(52,17),e.lineTo(12,9),e.fill(),e.restore();e.fillStyle="#c9ced3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.fillStyle="#1b1d20",e.beginPath(),e.arc(0,0,61,0,7),e.lineWidth=5,e.strokeStyle="#1b1d20",e.stroke()}),t=he(128,32,e=>{e.fillStyle="#f2f2ee",e.fillRect(0,0,128,32),e.strokeStyle="#333",e.lineWidth=2,e.strokeRect(2,2,124,28),e.fillStyle="#222",e.font="bold 20px Arial",e.textAlign="center",e.fillText("K 2647",64,24)});return xl={glass:G("#121a22",.06,.7,{envMapIntensity:1.6}),trim:G("#17191b",.55,.2),tyre:G("#161616",.88),rim:G("#ffffff",.35,.7,{map:i}),head:G("#e9eef2",.08,.4,{emissive:"#ffffff",emissiveIntensity:.12}),tail:G("#8e1015",.2,.2,{emissive:"#ff2020",emissiveIntensity:.25}),plate:G("#ffffff",.5,0,{map:t}),chrome:G("#d9dde1",.18,1)},xl}function yu(i,t,e=.05){let n=new dr(i,{depth:Math.max(.01,t-e*2),bevelEnabled:!0,bevelThickness:e,bevelSize:e*.9,bevelSegments:3,curveSegments:14});n.rotateY(-Math.PI/2),n.computeBoundingBox();let s=n.boundingBox;return n.translate(-(s.min.x+s.max.x)/2,0,0),n}function Ip(i,t){let e=O_[i],n=B_(),s=new xt;s.userData.paint=t;let r=e.L/2,o=r-e.fo,a=o-e.wb,l=e.wr+.07,c=e.bump-.05,h=new Si;h.moveTo(-r+.18,c),h.lineTo(a-l,c),h.absarc(a,c,l,Math.PI,0,!0),h.lineTo(o-l,c),h.absarc(o,c,l,Math.PI,0,!0),h.lineTo(r-.2,c),h.quadraticCurveTo(r+.02,c,r,c+.25),h.lineTo(r-.03,e.hood-.16),h.quadraticCurveTo(r-.08,e.hood,r-.45,e.hood),h.lineTo(e.cabF,e.belt),h.lineTo(e.cabR,e.belt),i==="sedan"?(h.lineTo(-r+.35,e.deck),h.quadraticCurveTo(-r+.02,e.deck,-r,e.deck-.22)):(h.lineTo(-r+.12,e.deck),h.quadraticCurveTo(-r,e.deck,-r,e.deck-.15)),h.lineTo(-r,c+.22),h.quadraticCurveTo(-r,c,-r+.18,c);let u=new ut(yu(h,e.W,.07),t);s.add(u);let f=new Si,d=e.cabF-e.ws*1.25,v=e.cabR+e.rw;f.moveTo(e.cabF+.02,e.belt-.02),f.quadraticCurveTo(e.cabF-e.ws*.7,e.roof-.1,d,e.roof-.02),f.lineTo(v+.1,e.roof-.02),f.quadraticCurveTo(v-.05,e.roof-.04,e.cabR-.02,e.belt-.02),f.lineTo(e.cabF+.02,e.belt-.02);let y=(w,E)=>{let M=w.attributes.position;for(let U=0;U<M.count;U++){let C=Math.max(0,Math.min(1,(M.getY(U)-e.belt)/(e.roof-e.belt)));M.setX(U,M.getX(U)*(1-.16*C))}return w.computeVertexNormals(),w};s.add(new ut(y(yu(f,e.W-.14,.06)),n.glass));let g=new Si;g.moveTo(d+.05,e.roof-.045),g.lineTo(v+.06,e.roof-.045),g.lineTo(v+.08,e.roof+.02),g.quadraticCurveTo((d+v)/2,e.roof+.05,d+.02,e.roof+.02),g.lineTo(d+.05,e.roof-.045),s.add(new ut(y(yu(g,e.W-.12,.05)),t));let m=(e.cabF+e.cabR)/2+.1;for(let w of[-1,1]){let E=b(.03,e.roof-e.belt-.02,.1,n.trim,w*((e.W-.14)/2*.92+.006),(e.roof+e.belt)/2,m,s);if(E.rotation.z=w*Math.atan((e.W-.14)/2*.16/(e.roof-e.belt)),i!=="sedan"){let M=b(.03,e.roof-e.belt-.05,.16,t,w*((e.W-.14)/2*.92+.006),(e.roof+e.belt)/2-.02,v+.02,s);M.rotation.z=w*Math.atan((e.W-.14)/2*.16/(e.roof-e.belt))}}b(e.W-.1,.2,.12,n.trim,0,c+.12,r-.02,s),b(e.W-.1,.2,.12,n.trim,0,c+.12,-r+.03,s),b(e.W*.5,.14,.03,n.trim,0,e.hood-.32,r-.015,s),b(e.W*.5,.015,.035,n.chrome,0,e.hood-.24,r-.01,s);for(let w of[-1,1])b(.36,.1,.05,n.head,w*(e.W/2-.3),e.hood-.2,r-.04,s),b(.32,.12,.05,n.tail,w*(e.W/2-.25),e.deck-.22,-r+.015,s);b(.42,.11,.01,n.plate,0,c+.32,-r-.015,s),b(.42,.11,.01,n.plate,0,c+.15,r+.045,s);for(let w of[-1,1]){b(.12,.08,.16,t,w*(e.W/2+.03),e.belt+.07,e.cabF-.12,s);for(let E of[m+.55,m-.45])b(.012,.025,.12,n.trim,w*(e.W/2+.005),e.belt-.12,E,s)}if(i==="suv"){for(let w of[-1,1])b(.04,.04,e.roof-.2-(e.cabR+.2)+1.2,n.trim,w*(e.W/2-.28),e.roof+.06,(d+v)/2,s);b(e.W-.06,.16,e.L-1.6,n.trim,0,c+.08,(o+a)/2,s)}for(let w of[-1,1])for(let E of[o,a]){$(e.wr,e.wr,.22,n.tyre,w*(e.W/2-.13),e.wr,E,s,"x",22);let M=new ut(new An(e.wr*.7,22),n.rim);M.rotation.y=w*Math.PI/2,M.position.set(w*(e.W/2-.015),e.wr,E),s.add(M)}return b(e.W-.3,.06,e.L-.9,n.trim,0,c+.02,0,s),s}var Ap=["#f2f2f0","#f2f2f0","#e9e9e6","#b9bdc1","#8d9297","#5b6066","#2b2e33","#141618","#1d2d4a","#7a1a1f","#9b2c22","#c9b79a","#3d4f5e","#e8e3d8"];function Dp(){let i=new $t(Ap[Math.floor(ht()*Ap.length)]);return i.offsetHSL(0,0,(ht()-.5)*.04),i}var Ml=null;function Rp(i,t){return he(256,256,(e,n,s)=>{e.clearRect(0,0,n,s);let r=t==="fine"?900:520;for(let o=0;o<r;o++){let a=ht()*Math.PI*2,l=Math.sqrt(ht())*118,c=128+Math.cos(a)*l,h=128+Math.sin(a)*l*.92;e.save(),e.translate(c,h),e.rotate(ht()*Math.PI*2),e.fillStyle=i[Math.floor(ht()*i.length)];let u=t==="fine"?7+ht()*6:10+ht()*9;e.beginPath(),e.ellipse(0,0,u,u*.42,0,0,7),e.fill(),e.strokeStyle="rgba(30,50,20,.35)",e.lineWidth=1,e.beginPath(),e.moveTo(-u,0),e.lineTo(u,0),e.stroke(),e.restore()}})}function z_(){return he(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.strokeStyle="#6b6a2f",i.lineWidth=5,i.beginPath(),i.moveTo(0,64),i.lineTo(t,64),i.stroke();for(let n=8;n<t-6;n+=6){let s=n/t,r=58*Math.sin(Math.min(1,s*1.15)*Math.PI)*(.75+ht()*.3)+6;for(let o of[-1,1])i.strokeStyle=["#3f6a2a","#4d7a31","#5b8636","#456f2c"][Math.floor(ht()*4)],i.lineWidth=3.2,i.beginPath(),i.moveTo(n,64),i.quadraticCurveTo(n+r*.25,64+o*r*.55,n+r*.55,64+o*r),i.stroke()}})}function Cp(i,t){return he(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s);for(let r=0;r<260;r++)e.fillStyle=ht()<.6?t:"rgba(255,255,255,.08)",e.fillRect(ht()*n,ht()*s,1+ht()*3,8+ht()*30)})}function bu(){if(Ml)return Ml;let i=t=>new de(Object.assign({alphaTest:.45,side:Fe,roughness:.78,metalness:0},t));return Ml={leafA:i({map:Rp(["#3e6b2b","#4b7a33","#5a8a3a","#355e26","#6a9a44"],"broad")}),leafB:i({map:Rp(["#4f6f2f","#5f7f34","#6e8e3f","#43622a","#7a9947"],"fine")}),frond:i({map:z_()}),bark:G("#ffffff",.95,0,{map:Cp("#6a5642","rgba(40,28,18,.55)")}),palmBark:G("#ffffff",.95,0,{map:Cp("#8a7658","rgba(60,45,30,.5)")}),soil:G("#5a4636",.98),grate:G("#3a3d40",.6,.6)},Ml}function xu(i,t,e,n,s,r,o,a,l,c){for(let h=0;h<l;h++){let u=ht()*Math.PI*2,f=Math.acos(2*ht()-1),d=.55+.45*Math.cbrt(ht()),v=new ut(new Le(c*(.8+ht()*.5),c*(.8+ht()*.5)),t);v.position.set(e+Math.sin(f)*Math.cos(u)*r*d,n+Math.cos(f)*o*d,s+Math.sin(f)*Math.sin(u)*a*d),v.rotation.set(ht()*Math.PI,ht()*Math.PI,ht()*Math.PI),i.add(v)}}function _u(i,t,e,n,s,r){e=Qn(e),n=Qn(n);let o=e.distanceTo(n),a=new ut(new mn(r,s,o,7,1,!0),t);a.position.copy(e).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(bl,n.clone().sub(e).normalize()),i.add(a)}function Su(i=8,t="A"){let e=bu(),n=new xt,s=t==="A"?e.leafA:e.leafB,r=i*.42;_u(n,e.bark,[0,0,0],[0,r,0],i*.05,i*.034);let o=5,a=[];for(let l=0;l<o;l++){let c=l/o*Math.PI*2+ht()*.5,h=i*(.22+ht()*.1),u=i*(.62+ht()*.18),f=[Math.cos(c)*h,u,Math.sin(c)*h];_u(n,e.bark,[0,r*(.82+ht()*.15),0],f,i*.026,i*.01),a.push(f)}_u(n,e.bark,[0,r*.9,0],[0,i*.82,0],i*.03,i*.012);for(let l of a)xu(n,s,l[0],l[1]+i*.04,l[2],i*.2,i*.15,i*.2,22,i*.2);return xu(n,s,0,i*.8,0,i*.24,i*.16,i*.24,30,i*.22),n}function Lp(i=9){let t=bu(),e=new xt,n=(ht()-.5)*.5,s=[];for(let c=0;c<=10;c++){let h=c/10;s.push(new I(Math.sin(h*1.4)*n*i*.12,h*i,0))}let r=new hr(s),o=new ut(new Wi(r,24,i*.022,10,!1),t.palmBark);e.add(o);for(let c=1;c<18;c++){let h=r.getPoint(c/18),u=new ut(new Qe(i*.023,i*.004,5,12),t.palmBark);u.position.copy(h),u.rotation.x=Math.PI/2,e.add(u)}let a=r.getPoint(1);$(i*.03,i*.024,i*.08,t.palmBark,a.x,a.y-i*.02,a.z,e,"y",10);let l=15;for(let c=0;c<l;c++){let h=i*(.42+ht()*.12),u=h*.26,f=new Le(h,u,12,2),d=f.attributes.position,v=c%4===0,y=v?.75:.3+ht()*.15,g=v?.6:.85+ht()*.35;for(let w=0;w<d.count;w++){let E=d.getX(w)+h/2,M=E/h,U=d.getY(w);d.setXYZ(w,E,(y*M-g*M*M)*h*.6+Math.abs(U)*.32,U)}f.computeVertexNormals();let m=new ut(f,t.frond);m.position.copy(a),m.rotation.y=c/l*Math.PI*2+ht()*.3,e.add(m)}return e}function Eu(i=1){let t=bu(),e=new xt;return xu(e,t.leafB,0,i*.45,0,i*.6,i*.4,i*.6,16,i*.55),e}var $i=null;function Up(){if($i)return $i;let i=(r,o,a,l={})=>{let c=he(512,512,r);return c.wrapS=c.wrapT=pn,G("#ffffff",a,0,Object.assign({map:c},l))},t=i((r,o,a)=>{r.fillStyle="#5d7d3c",r.fillRect(0,0,o,a);for(let l=0;l<34e3;l++){let c=["#4e6d31","#6a8a45","#577838","#78964f","#46642c","#83a05a"][Math.floor(ht()*6)];r.strokeStyle=c,r.globalAlpha=.55,r.lineWidth=1.3;let h=ht()*o,u=ht()*a;r.beginPath(),r.moveTo(h,u),r.lineTo(h+(ht()-.5)*4,u-3-ht()*5),r.stroke()}r.globalAlpha=1;for(let l=0;l<40;l++)r.fillStyle=`rgba(${ht()<.5?"120,110,60":"40,70,25"},.08)`,r.beginPath(),r.arc(ht()*o,ht()*a,20+ht()*50,0,7),r.fill()},6,.95),e=i((r,o,a)=>{r.fillStyle="#4b4f54",r.fillRect(0,0,o,a);for(let l=0;l<26e3;l++){let c=40+ht()*90;r.fillStyle=`rgba(${c},${c},${c+4},${.25+ht()*.4})`,r.fillRect(ht()*o,ht()*a,1+ht()*2,1+ht()*2)}for(let l=0;l<12;l++)r.fillStyle="rgba(30,32,35,.12)",r.beginPath(),r.arc(ht()*o,ht()*a,30+ht()*60,0,7),r.fill()},4,.9),n=i((r,o,a)=>{r.fillStyle="#b8b0a2",r.fillRect(0,0,o,a);let l=32;for(let c=0;c<a/l;c++)for(let h=0;h<o/(l*2);h++){let u=c%2?l:0,f=196+ht()*26;r.fillStyle=`rgb(${f},${f-6},${f-16})`,r.fillRect(h*l*2+u+2,c*l+2,l*2-4,l-4)}for(let c=0;c<6e3;c++)r.fillStyle=`rgba(0,0,0,${ht()*.07})`,r.fillRect(ht()*o,ht()*a,2,2)},4,.85),s=i((r,o,a)=>{r.fillStyle="#cfc6b6",r.fillRect(0,0,o,a);let l=64;for(let c=0;c<8;c++)for(let h=0;h<8;h++){let u=214+ht()*18;r.fillStyle=`rgb(${u},${u-6},${u-18})`,r.fillRect(h*l+1.5,c*l+1.5,l-3,l-3)}for(let c=0;c<9e3;c++)r.fillStyle=`rgba(0,0,0,${ht()*.05})`,r.fillRect(ht()*o,ht()*a,2,2)},6,.8);return $i={grass:t,asphalt:e,pavers:n,plaza:s,kerb:G("#cfcac0",.85),line:G("#ecebe4",.7),yellow:G("#e2b324",.6),red:G("#c0392b",.6),soil:G("#5a4636",.98)},$i.grass.userData.ts=6,$i.asphalt.userData.ts=5,$i.pavers.userData.ts=3,$i.plaza.userData.ts=6,$i}function wu(i,t,e,n,s,r){let o=new Ne,a=[i,s,t,i,s,n,e,s,n,e,s,t];return o.setAttribute("position",new Qt(a,3)),o.setAttribute("normal",new Qt([0,1,0,0,1,0,0,1,0,0,1,0],3)),o.setAttribute("uv",new Qt([i/r,t/r,i/r,n/r,e/r,n/r,e/r,t/r],2)),o.setIndex([0,1,2,0,2,3]),o}var ie=null;function oi(){if(ie)return ie;ie={};let i=n=>G("#ffffff",.42,.25,{map:he(256,512,n)}),t=n=>{n.fillStyle="#d5d9dc",n.fillRect(0,0,256,512),n.strokeStyle="#9ba3a9",n.lineWidth=3,n.strokeRect(6,6,244,500),n.fillStyle="#30353a",n.fillRect(226,236,9,46)},e=(n,s)=>{[["#2ee58a",60],["#f25560",96],["#f5a524",132]].forEach(([r,o])=>{n.fillStyle="#222",n.beginPath(),n.arc(o,s,11,0,7),n.fill(),n.fillStyle=r,n.beginPath(),n.arc(o,s,8,0,7),n.fill()})};return ie.acb=i(n=>{t(n),n.fillStyle="#0b1220",n.fillRect(60,40,136,60),n.fillStyle="#5ce1ff",n.font="bold 22px monospace",n.fillText("1 248 A",76,78),e(n,126),n.fillStyle="#1c1f23",n.fillRect(40,170,176,200),n.fillStyle="#3a3f45",n.fillRect(52,182,152,176),n.fillStyle="#e8e8e8",n.fillRect(70,200,50,22),n.fillStyle="#c33",n.fillRect(140,200,44,22),n.fillStyle="#2b9a4a",n.fillRect(140,232,44,22),n.fillStyle="#f3c623",n.fillRect(80,300,96,34),n.fillStyle="#111",n.font="bold 18px sans-serif",n.fillText("ACB 4000A",84,324),n.fillStyle="#f3c623",n.fillRect(96,420,64,26)}),ie.mccb=i(n=>{t(n),e(n,34);for(let s=0;s<5;s++){let r=70+s*84;n.fillStyle="#c4c9cd",n.fillRect(30,r,196,70);for(let o=0;o<2;o++)n.fillStyle="#1e2226",n.fillRect(44+o*96,r+8,70,54),n.fillStyle="#eaeaea",n.fillRect(70+o*96,r+22,18,26),n.fillStyle="#fff",n.fillRect(44+o*96,r+64,70,4)}}),ie.smdbIn=i(n=>{t(n),n.fillStyle="#0b1220",n.fillRect(64,50,128,56),n.fillStyle="#5ce1ff",n.font="bold 20px monospace",n.fillText("236 kW",82,86),e(n,132),n.fillStyle="#1e2226",n.fillRect(64,180,128,150),n.fillStyle="#eaeaea",n.fillRect(112,220,32,60),n.fillStyle="#f3c623",n.fillRect(80,400,96,30),n.fillStyle="#111",n.font="bold 16px sans-serif",n.fillText("MAIN 400A",86,421)}),ie.smdbOut=i(n=>{t(n);for(let s=0;s<7;s++){let r=40+s*64;n.fillStyle="#bfc4c8",n.fillRect(24,r,208,48);for(let o=0;o<9;o++)n.fillStyle="#f4f4f2",n.fillRect(32+o*22,r+6,18,36),n.fillStyle=o%3?"#2a5fb0":"#c33",n.fillRect(37+o*22,r+14,8,10)}}),ie.upsFront=G("#ffffff",.35,.4,{map:he(256,512,n=>{n.fillStyle="#2b3036",n.fillRect(0,0,256,512),n.fillStyle="#0b1220",n.fillRect(60,40,136,90),n.fillStyle="#2ee58a",n.fillRect(70,52,116,8),n.fillStyle="#5ce1ff",n.font="bold 18px monospace",n.fillText("LOAD 46%",80,92),n.fillText("ON LINE",84,118);for(let s=0;s<6;s++){n.fillStyle="#1d2126",n.fillRect(24,160+s*54,208,46);for(let r=0;r<26;r++)n.fillStyle="#3c434b",n.fillRect(30+r*8,166+s*54,4,34);n.fillStyle="#2ee58a",n.fillRect(214,168+s*54,8,8)}})}),ie.byp=G("#ffffff",.35,.4,{map:he(256,512,n=>{n.fillStyle="#2b3036",n.fillRect(0,0,256,512);for(let s=0;s<3;s++)n.fillStyle="#1b1f23",n.fillRect(50,70+s*130,156,96),n.fillStyle="#d9d9d9",n.beginPath(),n.arc(128,118+s*130,30,0,7),n.fill(),n.fillStyle="#c33",n.fillRect(122,92+s*130,12,40)})}),ie.liion=G("#ffffff",.4,.3,{map:he(256,512,n=>{n.fillStyle="#23272c",n.fillRect(0,0,256,512);for(let s=0;s<12;s++)n.fillStyle="#3a4048",n.fillRect(16,16+s*40,224,34),n.fillStyle="#0f1114",n.fillRect(24,22+s*40,40,22),n.fillStyle=s%4?"#2ee58a":"#5ce1ff",n.fillRect(208,26+s*40,10,6),n.fillStyle="#c33",n.fillRect(180,26+s*40,8,8)})}),ie.resin=G("#62788f",.32,.15),ie.core=G("#3b4046",.5,.5),ie.mesh=new de({map:he(128,128,n=>{n.fillStyle="#7d868e",n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let s=0;s<16;s++)for(let r=0;r<16;r++)n.beginPath(),n.ellipse(r*8+s%2*4,s*8+4,2.6,2.2,0,0,7),n.fill()}),transparent:!1,alphaTest:.4,side:Fe,roughness:.5,metalness:.6}),ie.mesh.map.repeat.set(3,3),ie.gen=G("#2f6b4a",.42,.3),ie.genDark=G("#24503a",.5,.3),ie.rad=p.radiator,ie.medWhite=G("#f4f6f7",.28,.05),ie.medGrey=G("#d8dde1",.35,.1),ie.cushion=G("#2c4f78",.65),ie.bore=G("#e9edf0",.3,.05,{side:Fe}),ie.ringLed=new de({color:"#cfe6ff",emissive:"#4aa3ff",emissiveIntensity:1.6,roughness:.3}),ie.detector=G("#ffffff",.4,.1,{map:he(256,256,n=>{n.fillStyle="#e8ecef",n.fillRect(0,0,256,256),n.strokeStyle="#7b8a96",n.lineWidth=3,n.strokeRect(30,30,196,196),n.beginPath(),n.moveTo(128,30),n.lineTo(128,226),n.moveTo(30,128),n.lineTo(226,128),n.stroke(),n.strokeStyle="#d33",n.strokeRect(70,70,116,116)})}),ie.leadGlass=new de({color:"#cfe2d6",roughness:.05,metalness:.1,transparent:!0,opacity:.35,depthWrite:!1}),ie.cylBody=G("#2b2e32",.4,.3),ie.cylShoulder=G("#f3f4f5",.35,.2),ie.brass=G("#c9a447",.3,.9),ie.bags=he(256,512,n=>{n.fillStyle="#e4ecf2",n.fillRect(0,0,256,512);for(let s=0;s<6;s++){n.fillStyle="#b9c3cb",n.fillRect(0,74+s*74,256,5);for(let r=0;r<9;r++)n.fillStyle=["#8e1a22","#a5222a","#7b141b"][(r+s)%3],n.beginPath(),n.roundRect(10+r*27,22+s*74,22,48,6),n.fill(),n.fillStyle="#f4f4f4",n.fillRect(13+r*27,30+s*74,16,9)}}),ie.meds=he(256,512,n=>{n.fillStyle="#e6eef4",n.fillRect(0,0,256,512);for(let s=0;s<6;s++){n.fillStyle="#b9c3cb",n.fillRect(0,74+s*74,256,5);for(let r=0;r<12;r++)n.fillStyle=["#ffffff","#f4d6d6","#d6e6f4","#e2f4d6","#f7ecd0"][Math.floor(ht()*5)],n.fillRect(8+r*20,34+s*74+ht()*10,16,36),n.fillStyle="rgba(40,80,160,.5)",n.fillRect(8+r*20,44+s*74,16,3)}}),ie.fridgeGlass=new de({color:"#dff0ff",roughness:.03,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),ie.disp=n=>new de({map:he(128,40,s=>{s.fillStyle="#071018",s.fillRect(0,0,128,40),s.fillStyle="#5ce1ff",s.font="bold 26px monospace",s.fillText(n,10,30)}),emissive:"#ffffff",emissiveIntensity:.5,emissiveMap:null,roughness:.3}),ie.dispBlood=ie.disp("+4.1\xB0C"),ie.dispPharm=ie.disp("+5.0\xB0C"),ie.bloodFront=G("#ffffff",.2,.1,{map:ie.bags}),ie.pharmFront=G("#ffffff",.2,.1,{map:ie.meds}),ie.medBoxes=G("#ffffff",.75,0,{map:he(512,512,n=>{n.fillStyle="#f0f0ec",n.fillRect(0,0,512,512);let s=["#e94b3c","#2f7bd8","#ffffff","#36a06b","#f2b134","#7b5bc7","#f2f2f2","#d8e8f4","#f4d8d8","#1fa3a3"];for(let r=0;r<5;r++){let o=4;for(;o<508;){let a=14+ht()*26,l=50+ht()*36;n.fillStyle=s[Math.floor(ht()*s.length)],n.fillRect(o,r*102+96-l,a-3,l),n.fillStyle="rgba(255,255,255,.55)",n.fillRect(o+2,r*102+96-l+8,a-7,6),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(o+a-5,r*102+96-l,2,l),o+=a}n.fillStyle="#9aa2a9",n.fillRect(0,r*102+96,512,6)}})}),ie.drawers=G("#ffffff",.5,.1,{map:he(256,256,n=>{n.fillStyle="#e9ecee",n.fillRect(0,0,256,256);for(let s=0;s<8;s++)for(let r=0;r<4;r++)n.fillStyle="#d4d9dd",n.fillRect(r*64+3,s*32+3,58,26),n.fillStyle=["#2f7bd8","#36a06b","#e94b3c","#f2b134"][(s+r)%4],n.fillRect(r*64+8,s*32+7,14,6),n.fillStyle="#7d868e",n.fillRect(r*64+22,s*32+20,20,3)})}),ie.leafCard=null,ie}function Tu(i=p.blue){let t=new xt;b(.64,.06,.64,p.paintDark,0,.03,0,t),Ge(.36,.28,.36,.05,p.brushed,0,.2,0,t);for(let e of[-1,1])$(.075,.075,.2,p.brushed,0,.32,e*.26,t,"z",16),qi(t,[0,.32,e*.37],[0,0,e],.075,p.steel);$(.14,.14,.72,p.brushed,0,.7,0,t,"y",28);for(let e=0;e<4;e++){let n=e*Math.PI/2+.78;$(.011,.011,.78,p.steel,Math.cos(n)*.175,.72,Math.sin(n)*.175,t,"y",6)}$(.19,.19,.08,p.brushed,0,1.08,0,t,"y",24),$(.19,.19,.08,p.brushed,0,.36,0,t,"y",24),$(.13,.16,.2,p.paintDark,0,1.22,0,t,"y",20);for(let e of[-1,1])b(.12,.16,.01,p.yellow,e*.1,1.22,.145,t,0,e*.45);$(.19,.19,.44,i,0,1.54,0,t,"y",28);for(let e=0;e<16;e++){let n=e/16*Math.PI*2;b(.022,.38,.04,i,Math.cos(n)*.2,1.53,Math.sin(n)*.2,t,0,-n)}return $(.2,.2,.13,p.paintDark,0,1.82,0,t,"y",28),$(.21,.21,.015,p.guard,0,1.89,0,t,"y",28),b(.2,.28,.1,p.paintGrey,0,1.55,.26,t),b(.1,.07,.006,p.screenGreen,0,1.6,.312,t),b(.13,.12,.12,i,.23,1.42,0,t),t}function Np(){let i=oi(),t=new xt,e=6.2,n=2;b(e,.2,n,p.paintDark,0,.1,0,t),b(e-.3,.5,n-.16,p.paintDark,0,.45,0,t);for(let o of[-2.2,-.6,1,2.2])for(let a of[-1,1])b(.18,.12,.18,p.rubber,o,.76,a*.62,t);b(e-.4,.1,.18,p.paintDark,0,.87,-.62,t),b(e-.4,.1,.18,p.paintDark,0,.87,.62,t),Ge(2.9,1,1,.06,i.gen,-.85,1.42,0,t);for(let o of[-1,1]){let a=b(2.7,.2,.34,i.gen,-.85,2,o*.3,t);a.rotation.x=o*.38;for(let l=0;l<6;l++)b(.08,.05,.36,i.genDark,-2+l*.46,2.11,o*.34,t,o*.38)}b(2.6,.14,.22,p.brushed,-.85,2.18,0,t);for(let o of[-1,1])$(.2,.2,.26,p.brushed,.25,2.05,o*.52,t,"z",20),$(.14,.17,.2,p.brushed,.25,2.05,o*.72,t,"z",16);$(.22,.22,.7,p.paintDark,-1.6,2.35,.62,t,"x",20),$(.22,.22,.7,p.paintDark,-1.6,2.35,-.62,t,"x",20);for(let o=0;o<3;o++)$(.07,.07,.22,p.paintDark,-1.4+o*.3,1,.58,t,"y",12);ne(t,p.rubber,[[-2.3,1.8,.3],[-2.55,1.8,.3]],.06),ne(t,p.rubber,[[-2.3,1.1,-.3],[-2.55,1.1,-.3]],.06),b(.42,2.1,n-.1,p.paintDark,-2.85,1.85,0,t),b(.03,1.8,1.7,i.rad,-3.07,1.85,0,t);let s=new ut(new An(.78,40),p.guard);s.rotation.y=Math.PI/2,s.position.set(-2.62,1.75,0),t.add(s),$(.06,.06,.4,p.brushed,-2.85,3,.6,t,"y",10),$(.72,.72,.3,i.genDark,.78,1.42,0,t,"x",32),$(.8,.8,1.6,i.gen,1.75,1.42,0,t,"x",40);for(let o=0;o<10;o++)b(1.4,.02,.05,i.genDark,1.75,1.42+Math.cos(o/10*Math.PI)*.81,Math.sin(o/10*Math.PI)*.81*(o%2?1:-1),t);$(.66,.66,.16,i.genDark,2.63,1.42,0,t,"x",32);let r=new ut(new An(.55,32),p.guard);r.rotation.y=Math.PI/2,r.position.set(2.72,1.42,0),t.add(r),b(.7,.6,.38,i.gen,1.75,1.35,.98,t),b(.1,.5,.1,p.paintDark,1.75,2.45,0,t),b(.9,.75,.32,p.paintGrey,1.75,2.95,0,t),b(.36,.24,.01,p.screenGreen,1.75,3.05,.165,t);for(let o=0;o<4;o++)b(.06,.06,.02,o?p.ledGreen:p.ledAmber,1.5+o*.16,2.75,.17,t);b(.75,.32,.45,p.black,-.4,.87+.16,.72,t),ne(t,p.brushed,[[.25,2.18,.52],[.25,2.55,.52],[-.1,2.55,.52],[-.1,2.55,0]],.1),Zi(t,[-.1,2.75,0],[0,1,0],.1),ne(t,p.brushed,[[-.1,2.88,0],[-.1,3.05,0]],.1),$(.38,.38,2.2,p.brushed,-.8,3.12,0,t,"x",28),$(.4,.4,.06,p.steel,-1.9,3.12,0,t,"x",28),$(.4,.4,.06,p.steel,.3,3.12,0,t,"x",28),ne(t,p.brushed,[[-1.9,3.12,0],[-2.2,3.12,0],[-2.2,3.7,0]],.12);for(let o of[-1.5,-.1])$(.008,.008,.25,p.galv,o,3.57,0,t,"y",6);return t}function kp(){let i=oi(),t=new xt,e=2.9,n=3,s=1.9;b(e,.14,s,p.paintDark,0,.2,0,t);for(let a of[-1,1])for(let l of[-1,1])$(.09,.09,.07,p.black,a*1.2,.09,l*.7,t,"z",14);b(2.6,.26,.42,i.core,0,.45,0,t),b(2.6,.26,.42,i.core,0,2.55,0,t);for(let a=-1;a<=1;a++){$(.46,.46,1.75,i.resin,a*.88,1.5,0,t,"y",36);for(let l=0;l<7;l++)$(.475,.475,.03,p.paintDark,a*.88,.7+l*.27,0,t,"y",36);$(.32,.32,1.78,i.core,a*.88,1.5,0,t,"y",24),$(.04,.04,.32,G("#d9c79c",.4),a*.88,2.86,.3,t),$(.06,.06,.05,p.steel,a*.88,3,.3,t)}b(2,.04,.08,p.copper,0,2.3,.5,t);for(let a=-1;a<=1;a++)b(.05,.35,.05,p.copper,a*.88,2.15,.48,t);for(let a=0;a<4;a++)b(.12,.55,.02,p.copper,-.9+a*.6,2.95,-.42,t);for(let a of[-1,1])for(let l of[-1,1])b(.06,n,.06,p.paintMid,a*e/2,.27+n/2,l*s/2,t);for(let a of[.3,.27+n])b(e,.06,.06,p.paintMid,0,a,s/2,t),b(e,.06,.06,p.paintMid,0,a,-s/2,t),b(.06,.06,s,p.paintMid,e/2,a,0,t),b(.06,.06,s,p.paintMid,-e/2,a,0,t);let r=(a,l,c,h,u,f)=>{let d=new ut(new Le(a,l),i.mesh);d.position.set(c,h,u),d.rotation.y=f,d.userData.role="casing",t.add(d)};r(e,n-.1,0,.27+n/2,s/2,0),r(e,n-.1,0,.27+n/2,-s/2,0),r(s,n-.1,e/2,.27+n/2,0,Math.PI/2),r(s,n-.1,-e/2,.27+n/2,0,Math.PI/2),b(e,.04,s,p.paintMid,0,.3+n,0,t),b(.34,.28,.1,p.paintGrey,.9,1.6,s/2+.06,t),b(.2,.08,.01,p.screen,.9,1.65,s/2+.115,t);let o=b(.28,.22,.01,p.yellow,-.9,2,s/2+.02,t);return b(.7,.3,.5,p.paintMid,0,.3+n+.15,-.3,t),t}function Fp(i=16,t=2.3,e=1,n=.9){let s=oi(),r=new xt,o=new Set([0,1,Math.floor(i/2),i-2,i-1]);b(i*n+.04,.12,e,p.paintDark,0,.06,0,r);for(let a=0;a<i;a++){let l=-i*n/2+n*(a+.5);b(n-.015,t,e,p.paintGrey,l,.12+t/2,0,r),b(n-.07,t-.12,.02,o.has(a)?s.acb:s.mccb,l,.12+t/2,e/2+.01,r),b(n-.1,.05,.03,p.paintDark,l,.12+t-.02,e/2+.01,r)}b(i*n+.04,.14,e,p.paintMid,0,.12+t+.07,0,r),b(i*n*.9,.22,.5,p.paintMid,0,.12+t+.5,-.1,r);for(let a=0;a<i;a+=3)b(.3,.22,.3,p.paintMid,-i*n/2+n*(a+.5),.12+t+.3,-.1,r);b(i*n,.06,.6,p.tray,0,3.4,.05,r);for(let a=0;a<i;a+=2)$(.05,.05,3.4-(.12+t+.14),p.cable,-i*n/2+n*(a+.5),(3.4+.12+t+.14)/2,.3,r,"y",8);return r}function Op(){let i=oi(),t=new xt,e=-.07;b(1.84,.1,.52,p.paintDark,0,.05,e,t),b(.9,2.1,.5,p.paintGrey,-.46,1.15,e,t),b(.9,2.1,.5,p.paintGrey,.46,1.15,e,t),b(.84,2.02,.02,i.smdbIn,-.46,1.15,e+.26,t),b(.84,2.02,.02,i.smdbOut,.46,1.15,e+.26,t),b(1.84,.1,.52,p.paintMid,0,2.25,e,t),b(1,.12,.3,p.tray,0,3.2,e-.05,t),b(.3,.9,.2,p.paintMid,-.4,2.75,e-.1,t);for(let n=0;n<3;n++)$(.035,.035,.9,p.cable,.1+n*.12,2.75,e-.1,t,"y",8);return b(.24,.16,.08,G("#f4f6fa",.4),-.2,1.95,e+.31,t),b(.24,.03,.082,G("#1f5fe0",.4),-.2,2.02,e+.31,t),b(.02,.02,.01,p.ledGreen,-.12,1.92,e+.355,t),$(.012,.012,.2,p.paintDark,-.1,2.12,e+.31,t,"y",6),t}function Bp(){let i=oi(),t=new xt,e=.82,n=[i.upsFront,i.upsFront,i.byp,i.liion,i.liion,i.liion],s=n.length;b(s*e+.04,.1,1.04,p.paintDark,0,.05,0,t),n.forEach((r,o)=>{let a=-s*e/2+e*(o+.5);b(e-.02,2,1,p.paintDark,a,1.1,0,t),b(e-.08,1.9,.02,r,a,1.1,.51,t),b(.03,.3,.04,p.steel,a+e/2-.1,1.1,.53,t)});for(let r=0;r<s;r+=2)b(.12,.25,.12,p.paintMid,-s*e/2+e*(r+.5),2.22,-.3,t);return t}function zp(){let i=oi(),t=new xt,e=2.5,n=2.45,s=2.1,r=.37,o=1.25,a=new Si,l=.42,c=-e/2,h=e/2,u=.12,f=n;a.moveTo(c+.15,u),a.lineTo(h-.15,u),a.quadraticCurveTo(h,u,h,u+.2),a.lineTo(h,f-l),a.quadraticCurveTo(h,f,h-l,f),a.lineTo(c+l,f),a.quadraticCurveTo(c,f,c,f-l),a.lineTo(c,u+.2),a.quadraticCurveTo(c,u,c+.15,u);let d=new fr;d.absarc(0,o,r+.03,0,Math.PI*2,!0),a.holes.push(d);let v=new dr(a,{depth:s-.5,bevelEnabled:!0,bevelThickness:.25,bevelSize:.1,bevelSegments:6,curveSegments:48});v.translate(0,0,-(s-.5)/2),t.add(new ut(v,i.medWhite));let y=new ut(new mn(r,r,s+.5,48,1,!0),i.bore);y.rotation.x=Math.PI/2,y.position.y=o,t.add(y);let g=[];for(let T=0;T<=10;T++){let x=T/10;g.push(new ct(r+.02+Math.pow(x,1.6)*.34,-x*.16))}let m=new ut(new Va(g,48),i.medGrey);m.rotation.x=-Math.PI/2,m.position.set(0,o,s/2+.28),t.add(m);let w=new ut(new Qe(r+.4,.025,10,64),i.ringLed);w.position.set(0,o,s/2+.26),t.add(w);let E=new ut(new Qe(r+.02,.018,8,48),p.steel);E.position.set(0,o,s/2+.29),t.add(E);let M=new ut(new Qe(r+.02,.018,8,48),p.steel);M.position.set(0,o,-s/2-.27),t.add(M);for(let T of[-1,1])b(.28,.14,.03,p.screen,T*.78,o+.55,s/2+.27,t),b(.12,.05,.03,p.paintGrey,T*.78,o+.38,s/2+.27,t);b(1.2,.1,.04,G("#3a7bd5",.4,.2),0,n-.28,s/2+.26,t),b(e-.3,.12,s-.2,p.paintGrey,0,.06,0,t),$(.14,.14,.5,p.paintGrey,.6,n+.15,-.4,t),$(.1,.1,.3,p.steel,.6,n+.5,-.4,t),ne(t,p.insul,[[.6,n+.55,-.4],[.6,3.1,-.4],[.6,3.1,-1.6]],.05);let U=s/2+.35,C=2.6;b(.62,.55,1.7,i.medWhite,0,.3,U+1.2,t),Ge(.7,.16,1.9,.06,i.medWhite,0,.65,U+1.2,t),b(.56,.08,C+1,i.medGrey,0,o-r+.22,U+C/2-.5,t),Ge(.52,.07,C-.2,.03,i.cushion,0,o-r+.3,U+C/2-.1,t);let _=new ut(new mn(.2,.2,.32,24,1,!0,-Math.PI/2,Math.PI),i.medGrey);return _.rotation.x=Math.PI/2,_.rotation.y=Math.PI,_.position.set(0,o-r+.32,U+.25),_.rotation.z=0,t.add(_),_.material=i.medGrey,_.material.side=Fe,b(.06,.25,.05,i.medGrey,0,.82,U+2.15,t),t}function Hp(){let i=oi(),t=new xt;b(.7,.08,.9,p.paintGrey,0,.04,0,t),b(.46,.58,.7,i.medWhite,0,.37,0,t),b(.74,.1,2.25,i.medGrey,0,.71,0,t),Ge(.68,.05,2.2,.02,G("#efe8d8",.45),0,.79,0,t),b(.5,.06,.5,p.paintDark,0,.64,-.2,t),b(.06,.06,2.1,p.steel,.38,.72,0,t);let e=2.95;for(let r of[-1,1])b(.12,.1,4.6,p.paintLight,r*1,e,-.6,t);b(2.2,.12,.3,p.paintLight,0,e-.1,.1,t),b(.36,.2,.36,p.paintLight,0,e-.25,.1,t);for(let r=0;r<4;r++)b(.28-r*.035,.32,.24-r*.03,i.medWhite,0,e-.45-r*.3,.1,t);$(.17,.17,.62,i.medWhite,0,1.68,.1,t,"x",28),$(.19,.19,.06,i.medGrey,.32,1.68,.1,t,"x",28),$(.19,.19,.06,i.medGrey,-.32,1.68,.1,t,"x",28),b(.32,.24,.3,i.medGrey,0,1.43,.1,t),b(.2,.02,.2,G("#fff6c8",.2,0,{emissive:"#fff2b0",emissiveIntensity:.8}),0,1.3,.1,t),b(.36,.2,.06,p.paintDark,0,1.62,.36,t),b(.3,.13,.01,p.screen,0,1.62,.395,t);for(let r of[-1,1])b(.04,.2,.04,p.steel,r*.24,1.5,.34,t);b(.5,.06,.6,p.paintGrey,3.9,.03,-2.4,t),b(.18,2.2,.3,i.medWhite,4.05,1.13,-2.4,t),b(.12,.55,.55,i.medWhite,3.9,1.35,-2.4,t);let n=new ut(new Le(.45,.45),i.detector);n.rotation.y=-Math.PI/2,n.position.set(3.835,1.35,-2.4),t.add(n);for(let r of[-1,1])b(.06,.04,.3,p.steel,3.85,1.35+r*.24,-2.4+.32,t);b(.7,1.9,.6,p.paintGrey,-3.9,.95,-4.5,t),b(.2,.12,.01,p.screenGreen,-3.9,1.55,-4.19,t),b(.02,1.6,.02,p.paintDark,-3.55,.95,-4.19,t),b(.9,.06,.5,p.paintDark,-3.4,.05,3.6,t),b(.9,1.9,.05,p.paintGrey,-3.4,1,3.6,t);let s=new ut(new Le(.6,.45),i.leadGlass);return s.position.set(-3.4,1.55,3.63),t.add(s),b(.5,.8,.4,p.paintLight,-1.6,.4,-4.6,t),b(.44,.5,.02,i.detector,-1.6,1.05,-4.62,t),b(.5,.2,.35,p.paintGrey,1.4,.1,1.4,t),t}function Vp(i="air"){let t=new xt,e=i==="air"?p.blue:p.green;for(let n of[-.65,.65])for(let s of[-.25,.25])b(.06,.3,.06,p.paintDark,n,.15,s,t);$(.42,.42,1.6,G("#cfd5da",.35,.5),0,.72,0,t,"x",32);for(let n of[-1,1]){let s=new ut(new _n(.42,24,12),G("#cfd5da",.35,.5));s.scale.set(.35,1,1),s.position.set(n*.8,.72,0),t.add(s)}if(b(1.4,.05,.8,p.paintDark,0,1.15,0,t),i==="air"){$(.2,.2,.45,e,-.35,1.42,0,t,"x",24);for(let n=0;n<10;n++)b(.4,.02,.05,e,-.35,1.42+Math.cos(n/10*Math.PI)*.2,Math.sin(n/10*Math.PI)*.2*(n%2?1:-1),t);$(.26,.26,.14,G("#bfc6cc",.35,.6),.25,1.45,0,t,"x",28);for(let n=0;n<6;n++)$(.27,.27,.012,p.paintMid,.17+n*.03,1.45,0,t,"x",28);b(.08,.5,.55,p.yellow,.02,1.45,0,t),b(.4,.36,.06,p.coil,.45,1.45,-.33,t)}else{$(.2,.2,.45,e,-.35,1.42,0,t,"x",24),$(.25,.25,.5,G("#8c949b",.4,.5),.2,1.42,0,t,"x",28);for(let n=0;n<8;n++)$(.27,.27,.02,p.paintMid,0+n*.06,1.42,0,t,"x",28);$(.1,.1,.4,p.paintMid,.55,1.4,.25,t,"y",16)}return b(.36,.5,.2,p.paintLight,-.55,1.45,.35,t),b(.22,.12,.01,p.screen,-.55,1.55,.455,t),b(.04,.04,.01,p.ledGreen,-.48,1.33,.455,t),Mn(t,[.6,1.14,.3],[0,0,1],.12),$(.03,.03,.18,p.brass,.7,1.22,-.2,t,"y",8),ne(t,p.copper,[[.55,1.15,-.2],[.55,1.95,-.2]],.03),Cn(t,[.55,1.75,-.2],[0,1,0],.03,p.brass,[0,0,1]),t.userData.out=[.55,1.95,-.2],t}function Gp(){let i=oi(),t=new xt;b(3.8,.08,.6,p.galv,0,.04,0,t);for(let s of[-1.85,-.3,.3,1.85])b(.06,2.3,.06,p.galv,s,1.15,-.28,t);b(3.76,.05,.05,p.galv,0,1.15,.2,t),b(3.76,.05,.05,p.galv,0,.55,.2,t);let e=[-1.15,1.15];for(let s of e){for(let r=0;r<5;r++){let o=s-.6+r*.3;$(.115,.115,1.3,i.cylBody,o,.73,0,t,"y",24),$(.07,.115,.16,i.cylShoulder,o,1.46,0,t,"y",24),$(.04,.04,.1,i.cylShoulder,o,1.58,0,t,"y",12),$(.03,.03,.08,i.brass,o,1.67,0,t,"y",10),b(.06,.03,.03,i.brass,o,1.66,-.04,t),ne(t,p.copper,[[o,1.66,-.06],[o,1.85,-.1],[o,1.95,-.2]],.012,{bend:.06})}ne(t,p.copper,[[s-.7,1.95,-.2],[s+.7,1.95,-.2]],.025),Mn(t,[s+.5,1.97,-.2],[0,0,1],.1),$(.05,.05,.12,i.brass,s+.72,1.95,-.2,t,"x",12)}b(.6,.8,.22,p.paintLight,0,1.7,-.15,t),b(.42,.12,.01,p.screen,0,1.95,-.035,t);for(let s=0;s<3;s++)b(.05,.05,.01,s===2?p.ledAmber:p.ledGreen,-.12+s*.12,1.78,-.035,t);for(let s of[-1,1])Mn(t,[s*.18,1.42,-.06],[0,0,1],.05),ne(t,p.copper,[[s*.45,1.95,-.2],[s*.3,1.95,-.2]],.025);ne(t,p.copper,[[0,2.1,-.15],[0,2.4,-.15]],.03),Cn(t,[0,2.3,-.15],[0,1,0],.03,p.brass,[0,0,1]);let n=b(.5,.1,.01,G("#ffffff",.5),0,2.15,-.035,t);return t.userData.out=[0,2.4,-.15],t}function Wp(i="pharm"){let t=oi(),e=new xt,n=i==="blood",s=n?.82:.72,r=n?2:1.9,o=.78;b(s,r-.08,o,p.paintLight,0,.08+(r-.08)/2,0,e);for(let a of[-1,1])for(let l of[-1,1])$(.03,.03,.05,p.rubber,a*(s/2-.08),.03,l*(o/2-.08),e,"x",10);b(s-.1,r-.45,.01,n?t.bloodFront:t.pharmFront,0,.1+(r-.45)/2+.06,o/2+.008,e),b(s-.06,r-.38,.01,t.fridgeGlass,0,.1+(r-.38)/2+.04,o/2+.03,e);for(let a of[-1,1])b(.03,r-.38,.04,p.paintGrey,a*(s/2-.045),.1+(r-.38)/2+.04,o/2+.03,e);return b(s-.06,.03,.04,p.paintGrey,0,r-.26,o/2+.03,e),b(s-.06,.03,.04,p.paintGrey,0,.14,o/2+.03,e),b(.025,.6,.04,p.steel,s/2-.1,r*.55,o/2+.07,e),b(s,.22,o,p.paintGrey,0,r-.11,0,e),b(.22,.07,.01,n?t.dispBlood:t.dispPharm,-s/2+.2,r-.11,o/2+.006,e),n&&($(.09,.09,.02,p.paintDark,s/2-.16,r-.11,o/2+.01,e,"z",24),$(.08,.08,.005,G("#fafafa",.5),s/2-.16,r-.11,o/2+.022,e,"z",24)),b(.05,.05,.01,p.ledGreen,0,r-.11,o/2+.006,e),e}function Tl(i){return oi()[i]}function Xp(i,t=.3,e=0){let n=new xt,s=G("#eef0f2",.32,.1),r=G("#1b1f24",.25,.4),o=G("#0c0f14",.05,.6);if(i==="ceil"){$(.012,.012,.36,s,0,.2,0,n,"y",8),$(.095,.095,.035,s,0,.02,0,n,"y",24);let h=new ut(new _n(.08,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),o);return n.add(h),$(.03,.03,.03,r,0,-.05,.03,n,"y",12),n}let a=i==="mast"?-.12:-.24;b(.11,.16,.02,s,0,0,a,n),b(.035,.035,Math.abs(a)-.07,s,0,0,a/2-.03,n);let l=new ut(new _n(.035,12,8),s);l.position.z=-.06,n.add(l);let c=new xt;c.rotation.x=t,n.add(c),$(.06,.06,.3,s,0,0,.07,c,"z",22),b(.15,.012,.36,s,0,.07,.09,c),$(.054,.054,.012,o,0,0,.222,c,"z",22),$(.022,.022,.014,r,0,0,.226,c,"z",14);for(let h=0;h<6;h++){let u=h/6*Math.PI*2;$(.006,.006,.01,G("#3a0d0d",.3,0,{emissive:"#ff2a2a",emissiveIntensity:.35}),Math.cos(u)*.04,Math.sin(u)*.04,.228,c,"z",6)}return b(.02,.02,.01,G("#2ee58a",.3,0,{emissive:"#2ee58a",emissiveIntensity:1}),.04,-.045,.2,c),i==="mast"&&($(.045,.05,e,p.galv,0,-e/2,a-.03,n,"y",12),b(.3,.02,.3,p.galv,0,-e+.01,a-.03,n)),n}function $p(){let i=new xt,t=G("#ffffff",.4,.3,{map:he(128,256,e=>{e.fillStyle="#1d2126",e.fillRect(0,0,128,256);for(let n=0;n<14;n++){e.fillStyle=n%3?"#2b3138":"#343c45",e.fillRect(6,6+n*17.6,116,14);for(let s=0;s<4;s++)e.fillStyle=(n+s)%5?"#2ee58a":"#5ce1ff",e.fillRect(92+s*6,10+n*17.6,3,3)}})});return b(.62,2,1,p.paintDark,0,1,0,i),b(.56,1.9,.02,t,0,1,.51,i),b(.03,1.6,.03,p.steel,.25,1,.53,i),i}var bo={},Au=(i,t)=>{let e=document.createElement("canvas");e.width=i,e.height=t;let n=new cr(e);return n.colorSpace=Je,n.anisotropy=4,{c:e,t:n}};function Ru(i){return bo[i]||(bo[i]=Au(320,180),H_(i)),bo[i].t}function H_(i){let{c:t,t:e}=bo[i],n=t.getContext("2d");n.fillStyle="#0b1220",n.fillRect(0,0,320,180),n.fillStyle="#5c6f94",n.font="600 15px Arial",n.textAlign="center",n.fillText(i.replace("CCTV-","CAM "),160,86),n.fillText("Connecting\u2026",160,108),e.needsUpdate=!0}function Cu(i,t,e,n,s,r){i.fillStyle="rgba(0,0,0,.55)",i.fillRect(0,0,t,22),i.fillRect(0,e-20,t,20),i.fillStyle="#ffffff",i.font="600 12px Arial",i.textAlign="left",i.fillText(n.replace("CCTV-","CAM ")+"  "+s,7,15),i.fillStyle="#ff4d4d",i.beginPath(),i.arc(t-44,11,4.5,0,7),i.fill(),i.fillStyle="#fff",i.textAlign="right",i.fillText("REC",t-8,15),i.textAlign="left",i.font="12px monospace",i.fillText(r,7,e-6)}function Yp(i,t,e,n){Ru(i);let{c:s,t:r}=bo[i],o=s.getContext("2d");o.drawImage(t,0,0,320,180),Cu(o,320,180,i,e,n),r.needsUpdate=!0}var wr=null;function Zp(i=58){if(wr)return wr.t;wr=Au(1024,576);let t=wr.c.getContext("2d");return t.fillStyle="#081226",t.fillRect(0,0,1024,576),t.fillStyle="#e8eefb",t.font="700 34px Arial",t.fillText("CCTV overview",40,62),t.fillStyle="#2ee58a",t.font="600 24px Arial",t.fillText("\u25CF "+i+" cameras online \xB7 recording \xB7 kept 30 days",40,104),["Outside","RF","L7","L6","L5","L4","L3","L2","L1","G","B1","B2","B3"].forEach((n,s)=>{let r=s%2,o=Math.floor(s/2),a=40+r*480,l=140+o*62;t.fillStyle="#12224a",t.fillRect(a,l,450,50),t.fillStyle="#cfe0ff",t.font="600 22px Arial",t.fillText(n==="Outside"?"Outside":"Floor "+n,a+16,l+33);let c=n==="Outside"?10:4;for(let h=0;h<c;h++)t.fillStyle="#2ee58a",t.beginPath(),t.arc(a+230+h*20,l+25,6,0,7),t.fill()}),wr.t.needsUpdate=!0,wr.t}var Mo=null;function qp(){let{c:i,t}=Mo,e=i.getContext("2d"),n=i.width,s=i.height,r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#061a4a"),r.addColorStop(.55,"#0b45c4"),r.addColorStop(1,"#1f7ae0"),e.fillStyle=r,e.fillRect(0,0,n,s),e.globalAlpha=.12,e.strokeStyle="#ffffff",e.lineWidth=2;for(let o=-s;o<n;o+=70)e.beginPath(),e.moveTo(o,s),e.lineTo(o+s,0),e.stroke();e.globalAlpha=1,e.fillStyle="#ffffff",e.beginPath(),e.roundRect(110,96,1060,150,30),e.fill(),e.fillStyle="#0b45c4",e.font='900 84px Montserrat, "Arial Black", Arial',e.textAlign="center",e.textBaseline="middle",e.fillText("AZNO TECHNOLOGIES",640,176),e.textAlign="left",e.fillStyle="#ffffff",e.font='800 150px Montserrat, "Arial Black", Arial',e.fillText("Welcome to",110,400),e.fillText("the Hospital",110,560),e.font='600 52px "Plus Jakarta Sans", Arial',e.fillStyle="#d6e4ff",e.fillText("Caring for you, every hour of every day",114,680),e.font='600 34px "Plus Jakarta Sans", Arial',e.fillStyle="#9fc0ff",e.textAlign="right",e.fillText("Building systems monitored live by AZNO Technologies",n-90,s-60),t.needsUpdate=!0}function Jp(){if(Mo)return Mo.t;Mo=Au(2048,800),qp();try{Promise.all([document.fonts.load("900 96px Montserrat"),document.fonts.load("800 150px Montserrat")]).then(qp,()=>{})}catch{}return Mo.t}var zn=class{constructor(){this.m=new Map}add(t,e,n){let s=e.index?e.toNonIndexed():e.clone();for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(s)}box(t,e,n,s,r,o,a,l=0){let c=new Kt().compose(new I(r,o,a),new an().setFromEuler(new yn(0,l,0)),new I(1,1,1));this.add(t,new ze(e,n,s),c)}build(t,e="shell",n=!0){let s=[];for(let[r,o]of this.m){let a=Mr(o,!1),l=new ut(a,r);l.castShadow=n&&!r.transparent,l.receiveShadow=!0,l.userData.role=e,l.userData.orig=r,t.add(l),s.push(l)}return s}};function ai(i,t,e,n="decor",s){cn(i);let r=[];return i.children.forEach(o=>{if(!o.isMesh)return;let a=new Kr(o.geometry,o.material,t.length);t.forEach((l,c)=>{a.setMatrixAt(c,l),s&&a.setColorAt(c,s(c,o.material))}),a.castShadow=!0,a.receiveShadow=!0,a.userData.role=n,a.userData.orig=o.material,e.add(a),r.push(a)}),r}var Be=(i,t,e,n=0,s=1)=>new Kt().compose(new I(i,t,e),new an().setFromEuler(new yn(0,n,0)),new I(s,s,s)),bs={};function Kp(i){for(let t of tn){let e=new xt;e.name="shell-"+t.id,i.add(e),bs[t.id]=e;let n=new zn,s=t.fp==="tower"?Bn:On,r=s.x1-s.x0,o=s.z1-s.z0,a=(s.x0+s.x1)/2,l=(s.z0+s.z1)/2;if(t.id==="RF"){n.box(p.roofMembrane,r,.5,o,a,t.y-.25,l);for(let[y,g,m,w]of[[r,.3,a,s.z0+.15],[r,.3,a,s.z1-.15],[.3,o,s.x0+.15,l],[.3,o,s.x1-.15,l]])n.box(p.cladding,y,1.2,g,m,t.y+.6,w);n.box(p.cladding,14,3.6,6,0,t.y+1.8,-12),n.box(p.claddingDark,14.1,.3,6.1,0,t.y+3.6,-12);for(let[y,g,m,w,E]of[[44,.12,-8,-1.2,0],[44,.12,-8,-22.8,0],[.12,21.6,-30,-12,0],[.12,21.6,14,-12,0]])n.box(p.louver,y,2,g,m,t.y+1.2,w);n.build(e);continue}if(n.box(p.slabEdge,r,.35,o,a,t.y-.175,l),t.id[0]==="B"){for(let[g,m,w,E]of[[r,.4,a,s.z0+.4/2],[r,.4,a,s.z1-.4/2],[.4,o,s.x0+.4/2,l],[.4,o,s.x1-.4/2,l]])n.box(p.concrete,g,t.h-.35,m,w,t.y+(t.h-.35)/2,E);n.build(e),e.userData.under=!0;continue}let c=t.id==="G"?.25:1,h=.45,u=t.h-.35-c-h+.35,f=[[s.x0,s.z1,s.x1,s.z1,1],[s.x1,s.z0,s.x0,s.z0,1],[s.x0,s.z0,s.x0,s.z1,0],[s.x1,s.z1,s.x1,s.z0,0]],d=new zn;for(let[y,g,m,w]of f){let E=Math.hypot(m-y,w-g),M=(y+m)/2,U=(g+w)/2,C=Math.atan2(-(w-g),m-y),_=Math.sin(C)*0,T=(L,H,O,V=.3)=>{let j=Be(M,O,U,C);d.add(L,new ze(E,H,V),j)};T(p.spandrel,c,t.y+c/2),T(p.glass,u,t.y+c+u/2,.06),T(p.cladding,h,t.y+t.h-h/2,.5);let x=t.fp==="tower"?2.25:1.6,S=Math.round(E/x);for(let L=1;L<S;L++){let H=L/S,O=y+(m-y)*H,V=g+(w-g)*H,j=t.fp==="tower",X=Be(O,t.y+t.h/2,V,C);d.add(j?p.cladding:p.mullion,new ze(j?.12:.07,t.h,j?.7:.14),X)}if(t.fp==="tower"&&Math.abs(C)<.01||Math.abs(Math.abs(C)-Math.PI)<.01){let L=Be(M,t.y+t.h-h-.05,U,C);d.add(p.claddingDark,new ze(E,.06,1.1),L)}}if(d.build(e,"facade").forEach(y=>{y.material===p.glass&&(y.userData.glass=!0)}),t.id==="L2"){let y=new zn,g=t.y+t.h,m=[[On.x0,Bn.z1,On.x1,On.z1],[On.x0,On.z0,On.x1,Bn.z0],[On.x0,Bn.z0,Bn.x0,Bn.z1],[Bn.x1,Bn.z0,On.x1,Bn.z1]];for(let[M,U,C,_]of m)y.box(p.roofGravel,C-M,.12,_-U,(M+C)/2,g+.06,(U+_)/2);for(let[M,U,C,_]of[[90,.3,0,29.85],[90,.3,0,-29.85],[.3,60,-44.85,0],[.3,60,44.85,0]])y.box(p.cladding,M,1.1,U,C,g+.55,_);let w=new xt;w.name="podroof",e.add(w),y.build(w),bs.podroof=w;let E=new ut(new Le(13,2.6),new de({map:_l("HOSPITAL","#f4f6f8","#0b45c4",1024,205,"900 150px Montserrat, Arial Black, sans-serif"),roughness:.4}));E.position.set(-16,t.y+2.4,30.2),e.add(E)}if(t.id==="G"){let y=new zn;y.box(p.cladding,26,.45,9,0,4.3,34.5),y.box(p.claddingDark,26.2,.12,9.2,0,4.05,34.5);for(let w of[-12,12])for(let E of[37.8])y.box(p.steel,.35,4.1,.35,w,2.05,E);y.box(p.cladding,9,.4,16,49.5,4,12),y.box(p.steel,.3,3.8,.3,53.5,1.9,5),y.box(p.steel,.3,3.8,.3,53.5,1.9,19),y.build(e);let g=new ut(new Le(9,1.6),new de({map:_l("+  EMERGENCY","#0f7a52","#ffffff",1024,182),emissive:"#ffffff",emissiveIntensity:.15,emissiveMap:null}));g.position.set(54.05,4,12),g.rotation.y=Math.PI/2,e.add(g);let m=new ut(new Le(10,1),new de({map:_l("MAIN ENTRANCE","#1d2b3e","#ffffff",1024,102,"bold 64px Arial"),roughness:.5}));m.position.set(0,4.3,39.05),e.add(m)}}}function Qp(i){let t=new xt;t.name="site",i.add(t);let e=Up(),n=new Map,s=(D,k,nt,lt,Mt,Ht)=>{n.has(D)||n.set(D,[]),n.get(D).push(wu(k,nt,lt,Mt,Ht,D.userData.ts||4))};for(let D of[[-160,-95,160,-30],[-160,30,160,145],[-160,-30,-45,30],[45,-30,160,30]])s(e.grass,...D,0);for(let D of[[-52,-37,52,-30],[-52,-30,-45,30],[45,-30,52,30]])s(e.pavers,...D,.03);s(e.plaza,-52,30,52,66,.03),s(e.pavers,-80,25,-52,29,.03),s(e.pavers,52,22,60,26,.03);let r=[[-160,70,160,84],[-74,-95,-60,70],[60,-95,74,70],[-30,44,30,56],[-30,56,-20,70],[20,56,30,70],[46,-10,60,40],[-150,-80,-80,60],[-80,-22,-74,-8],[-80,40,-74,52]];for(let D of r)s(e.asphalt,...D,.06);for(let[D,k]of n){let nt=Mr(k,!1),lt=new ut(nt,D);lt.receiveShadow=!0,lt.userData.role="ground",lt.userData.orig=D,t.add(lt)}let o=new zn,a=(D,k,nt,lt)=>{let Mt=Math.abs(lt-k)<.01;o.box(e.kerb,Mt?nt-D:.22,.16,Mt?.22:lt-k,(D+nt)/2,.08,(k+lt)/2)},l=(D,k,nt,lt,Mt=[])=>{let Ht=[[nt,lt]];for(let[se,et]of Mt){let pt=[];for(let[At,mt]of Ht)et<=At||se>=mt?pt.push([At,mt]):(se>At&&pt.push([At,se]),et<mt&&pt.push([et,mt]));Ht=pt}for(let[se,et]of Ht)D?a(se,k,et,k):a(k,se,k,et)};l(!0,70,-160,160,[[-74,-60],[-30,-20],[20,30],[60,74]]),l(!0,84,-160,160),l(!1,-74,-95,70,[[-22,-8],[40,52],[25,29]]),l(!1,-60,-95,70,[[25,29]]),l(!1,74,-95,70),l(!1,60,-95,70,[[-10,40],[22,26]]),l(!0,44,-30,30),l(!0,56,-20,20),l(!1,-30,44,70),l(!1,30,44,70),l(!1,-20,56,70),l(!1,20,56,70),l(!1,-150,-80,60),l(!0,-80,-150,-80),l(!0,60,-150,-80),l(!1,-80,-80,60,[[-22,-8],[40,52],[25,29]]),l(!0,-10,46,60),l(!0,40,46,60),l(!0,66,-52,52,[[-30,-20],[20,30]]);let c=(D,k,nt,lt,Mt=e.line)=>o.box(Mt,Math.max(.1,nt-D),.012,Math.max(.1,lt-k),(D+nt)/2,.072,(k+lt)/2);for(let D=-158;D<158;D+=6)!(D>-76&&D<-58)&&!(D>58&&D<76)&&c(D,76.94,D+3,77.06);for(let D=-93;D<68;D+=6)c(-67.06,D,-66.94,D+3),c(66.94,D,67.06,D+3);for(let D=0;D<8;D++)o.box(e.line,.45,.012,3.6,-73+D*1.7+.6,.072,27),o.box(e.line,.45,.012,3.6,61+D*1.6+.6,.072,24);c(-8,48,8,48.12),c(-8,55.88,8,56),c(-8,48,-7.88,56),c(7.88,48,8,56);for(let D=-8;D<38;D+=3)c(46.6,D,46.72,D+1.6,e.yellow);let h=[];for(let D=0;D<5;D++){let k=-76+D*26;for(let nt=0;nt<=26;nt++){let lt=-148+nt*2.6;c(lt-.05,k,lt+.05,k+5.2),c(lt-.05,k+6.8,lt+.05,k+12)}c(-148,k-.05,-80.4,k+.05),c(-148,k+11.95,-80.4,k+12.05),o.box(e.kerb,67.8,.16,.22,-114.2,.08,k+5.3),o.box(e.kerb,67.8,.16,.22,-114.2,.08,k+6.7),n.set("median"+D,[wu(-148,k+5.4,-80.4,k+6.6,.1,6)]);for(let nt=0;nt<26;nt++)h.push([-146.7+nt*2.6,k+2.6,0]),h.push([-146.7+nt*2.6,k+9.4,Math.PI])}let u=[];for(let D=0;D<5;D++)u.push(n.get("median"+D)[0]);let f=new ut(Mr(u,!1),e.grass);f.receiveShadow=!0,f.userData.role="ground",f.userData.orig=e.grass,t.add(f),o.build(t,"ground",!0);let d=new ut(new Le(3,30),new de({map:he(128,1024,(D,k,nt)=>{D.clearRect(0,0,k,nt),D.fillStyle="#e8e4da",D.font="bold 96px Arial",D.save(),D.translate(84,nt/2),D.rotate(-Math.PI/2),D.textAlign="center",D.fillText("AMBULANCE ONLY",0,0),D.restore()}),transparent:!0,depthWrite:!1,roughness:.8}));d.rotation.x=-Math.PI/2,d.position.set(53.5,.075,15),t.add(d);let v=new zn,y=320,g=240,m=-160,w=-95;v.box(G("#6b5a48",.95),y,13.5,.2,0,-6.75,w+g),v.box(G("#6b5a48",.95),y,13.5,.2,0,-6.75,w),v.box(G("#6b5a48",.95),.2,13.5,g,m,-6.75,w+g/2),v.box(G("#6b5a48",.95),.2,13.5,g,m+y,-6.75,w+g/2),v.build(t,"ground",!1);let E=new xt;$(.07,.1,8,p.paintMid,0,4,0,E,"y",10),b(.08,.08,1.6,p.paintMid,0,7.95,.75,E),b(.3,.12,.7,p.paintDark,0,7.9,1.5,E),b(.24,.02,.6,p.lightPanel,0,7.83,1.5,E),$(.2,.2,.5,p.concrete,0,.25,0,E,"y",12);let M=[];for(let D=-150;D<=150;D+=25)M.push(Be(D,0,69.3,Math.PI));for(let D=-85;D<=60;D+=25)M.push(Be(-59.3,0,D,Math.PI/2)),M.push(Be(59.3,0,D,-Math.PI/2));ai(E,M,t,"site");let U=new xt;$(.09,.13,9,p.paintMid,0,4.5,0,U,"y",12),$(.22,.22,.45,p.concrete,0,.22,0,U,"y",14),b(.1,.1,2.6,p.paintMid,0,8.95,0,U);for(let D of[-1,1])b(.36,.13,.72,p.paintDark,0,8.9,D*1.35,U),b(.3,.02,.62,p.lightPanel,0,8.83,D*1.35,U);let C=[];for(let D=0;D<5;D++)for(let k=0;k<7;k++)C.push(Be(-146.7+k*10.4,0,-76+D*26+6));ai(U,C,t,"site");let _=[],T=[],x=[],S=new zn;for(let D=-48;D<=48;D+=6.5)!(D>-31&&D<-19)&&!(D>19&&D<31)&&_.push([D,63.5]);for(let D of[-14,14])for(let k of[33,40])_.push([D,k]);for(let D=-150;D<=150;D+=11)!(D>-76&&D<-58)&&!(D>58&&D<76)&&!(D>-32&&D<32)&&_.push([D,87.5]);for(let D=-28;D<=22;D+=7)T.push([-56,D]);for(let D=-60;D<=60;D+=9)x.push([79.5,D]);for(let D=-148;D<=-84;D+=6.4)T.push([D,64]);for(let D=0;D<26;D++)(D%2?T:x).push([-44+ht()*92,-44-ht()*44]);for(let D=0;D<16;D++)(D%3?x:T).push([86+ht()*66,-20+ht()*80]);for(let D=0;D<12;D++)T.push([-150+ht()*70,-84-ht()*8]);let L=G("#5a4636",.98),H=G("#a9a49a",.8);for(let[D,k]of _)k<70&&(S.add(L,new mn(1.1,1.1,.05,20),Be(D,.06,k)),S.add(H,new Qe(1.1,.08,6,24).rotateX(Math.PI/2),Be(D,.07,k)));S.build(t,"ground",!1);let O=(D,k)=>(nt,lt)=>lt.alphaTest?new $t().setHSL(.24+ht()*.05,.2+ht()*.2,D+ht()*(k-D)).multiplyScalar(1.9):new $t(1,1,1),V=(D,k,nt)=>D.map(lt=>Be(lt[0],0,lt[1],ht()*6.28,k+ht()*(nt-k)));ai(Lp(9),V(_,.85,1.15),t,"site",O(.42,.5)),ai(Su(8,"A"),V(T,.75,1.2),t,"site",O(.4,.5)),ai(Su(7,"B"),V(x,.8,1.25),t,"site",O(.42,.52));let j=[];for(let D=-50;D<=50;D+=1.6)!(D>-31&&D<-19)&&!(D>19&&D<31)&&Math.abs(D)>4&&j.push(Be(D,0,65.4,ht()*6,.9+ht()*.3));for(let D=-26;D<=26;D+=1.5)j.push(Be(-51.2,0,D,ht()*6,.8+ht()*.3)),j.push(Be(51.2,0,D<-10||D>40?D:D+100,ht()*6,.8));ai(Eu(1.1),j.filter(D=>new I().setFromMatrixPosition(D).z<90),t,"site",O(.4,.5)),tm(t,h.filter(()=>ht()<.66).map(([D,k,nt])=>Be(D,0,k,nt+(ht()-.5)*.05)),"site");let X=V_();return X.position.set(53,0,12),X.rotation.y=Math.PI,t.add(X),t}function tm(i,t,e){let n=["sedan","hatch","suv"],s={sedan:[],hatch:[],suv:[]};t.forEach((r,o)=>{let a=ht();s[a<.42?"sedan":a<.7?"hatch":"suv"].push(r)});for(let r of n){if(!s[r].length)continue;let o=G("#ffffff",.22,.55,{envMapIntensity:1.3}),a=Ip(r,o);ai(a,s[r],i,e,(l,c)=>c===o?Dp():new $t(1,1,1))}}function V_(){let i=new xt;Ge(2.1,2.3,5.6,.15,G("#f8f8f6",.35,.1),0,1.45,0,i),b(2.12,.3,5.62,G("#1f6fd1",.4),0,1.3,0,i),b(2,.9,1.6,p.carGlass,0,1.9,-2.2,i),b(1.2,.12,.4,G("#2266ff",.2,0,{emissive:"#3377ff",emissiveIntensity:1.5}),0,2.65,-1.8,i);for(let t of[-.95,.95])for(let e of[-1.8,1.9])$(.38,.38,.28,p.tyre,t,.38,e,i,"x",16);return cn(i),i}var Iu={};function Pu(i){return Ie[i].y}function em(i){let t={};for(let s of tn){let r=new xt;r.name="assets-"+s.id,i.add(r),t[s.id]=r}t.ext=new xt,i.add(t.ext);let e=(s,r,o=0,a=0,l=!1)=>{r.position.set(s.p[0],Pu(s.level)+a,s.p[1]),r.rotation.y=o,(l?t.ext:t[s.level]).add(r),s.obj=r,s.ext=l,r.traverse(c=>{c.isMesh&&(c.userData.asset=s.id,c.userData.orig=c.material)})};for(let s of Pe){let r=null,o=0,a=0,l=!1;switch(s.type){case"chiller":r=hp(),l=!0,s.rotors=r.userData.rotors;break;case"pump":if(s.level==="RF")r=yl(p.blue,1.15),o=-Math.PI/2,l=!0;else if(s.id.startsWith("DBP"))r=Tu(p.blue);else if(s.id==="FP-J")r=Tu(p.red),r.scale.setScalar(.8),o=Math.PI;else if(s.id==="FP-D"){r=yl(p.red,1.3);let c=new xt;Ge(1.6,1,.9,.06,p.red,1.6,.75,0,c),b(.5,.9,.9,p.radiator,2.6,.8,0,c),$(.12,.12,1.4,p.brushed,1.6,1.6,0,c),r.add(c),o=Math.PI/2}else r=yl(s.pcol==="red"?p.red:p.blue,s.scale||1,!!s.vertical),o=Math.PI/2;break;case"ahu":r=up(9,2.4,2.3),l=!0,a=4.4-4.2+.12;break;case"ef":r=pp(),l=!0,a=.2+.12,s.rotors=r.userData.rotors;break;case"solar":r=G_(),l=!0,a=.12;break;case"cctv":{let c=s.t[0]-s.p[0],h=s.t[1]-s.p[1],u=Math.hypot(c,h)||1;o=Math.atan2(c,h),r=Xp(s.mount,Math.atan2(s.h-1.1,u),s.mount==="mast"?s.h:0),a=s.h,l=!!s.out;break}case"nvr":r=$p();break;case"room":r=W_(s);break;case"smdb":r=Op();break;case"fcu":continue;case"autoclave":r=mp();break;case"fridge":r=Wp(s.id.startsWith("BBF")?"blood":"pharm");break;case"mri":r=zp();break;case"mrc":r=new xt,b(2.2,1.8,1.1,p.paintGrey,0,.9,0,r),b(.02,.2,.3,p.screen,1.11,1.3,0,r),$(.35,.35,.1,p.paintDark,-.5,1.81,0,r),$(.35,.35,.1,p.paintDark,.5,1.81,0,r),br([[-1.1,1.2,.3],[-1.8,1.2,.3],[-1.8,3.6,.3]],.05,p.insul,r);break;case"ct":r=vp();break;case"xray":r=Hp();break;case"lift":r=gu(),o=0;break;case"tx":r=kp();break;case"mdb":r=Fp(16);break;case"gen":r=Np();break;case"ups":r=Bp();break;case"coldroom":r=gp(4.2,3.6,2.6,s.id==="FZ-1");break;case"comp":r=Vp(s.id.startsWith("VP")?"vac":"air");break;case"o2":r=Gp();break;case"tank":r=fp(...[s.dims[0],s.dims[1],s.dims[2]].map((c,h)=>c)),s.water=r.userData.water,s.tankH=r.userData.h;break;case"sump":r=new xt,b(3,.1,3,p.concDark,0,-.05,0,r),b(3.2,.5,.2,p.yellow,0,.25,1.5,r),b(3.2,.5,.2,p.yellow,0,.25,-1.5,r);for(let c of[-.6,.6])$(.22,.22,.7,p.blue,c,.35,0,r),b(.3,.3,.3,p.paintGrey,c,.85,0,r),br([[c,1,0],[c,2.6,0]],.06,p.galv,r);b(.4,.5,.2,p.paintGrey,1.6,1.4,0,r);break;case"jetfan":r=dp(),a=3.35,o=0;break}r&&(s.type!=="tank"&&s.type!=="chiller"&&s.type!=="ef"?cn(r):cn(r),e(s,r,o,a,l))}let n=new xt;b(.84,.2,.84,p.paintLight,0,0,0,n),b(.62,.01,.62,G("#d5d9dc",.6),0,-.105,0,n),b(.6,.02,.08,p.paintMid,0,-.11,.36,n),b(.6,.02,.08,p.paintMid,0,-.11,-.36,n),cn(n);for(let s of Ei){let r=Pe.filter(l=>l.type==="fcu"&&l.level===s),o=r.map(l=>Be(l.p[0]+.9,Pu(s)+2.86,l.p[1]+(l.p[1]<-12?-1.2:1.2))),a=n.children.map(l=>{let c=new Kr(l.geometry,l.material,r.length);return o.forEach((h,u)=>{c.setMatrixAt(u,h),c.setColorAt(u,new $t(1,1,1))}),c.instanceColor.needsUpdate=!0,c.castShadow=!0,c.userData.fcu=r.map(h=>h.id),c.userData.orig=l.material,t[s].add(c),c});Iu[s]={ims:a,ids:r},r.forEach((l,c)=>{l.ii={L:s,i:c},l.instPos=new I().setFromMatrixPosition(o[c])})}i.updateMatrixWorld(!0);for(let s of Pe){if(s.ii){let r=s.instPos;s.bbox=new Tn().setFromCenterAndSize(r,new I(.9,.25,.9))}else if(s.box&&s.type==="room"){let r=Pu(s.level);s.bbox=new Tn(new I(s.box[0],r,s.box[1]),new I(s.box[2],r+3,s.box[3]))}else s.obj&&(s.bbox=new Tn().setFromObject(s.obj));s.bbox&&(s.c=s.bbox.getCenter(new I),s.anchor=new I(s.c.x,s.bbox.max.y+.35,s.c.z))}return t}function G_(){let i=new xt,t=new xt,e=G("#ffffff",.12,.5,{map:he(128,256,(s,r,o)=>{s.fillStyle="#16274a",s.fillRect(0,0,r,o);for(let a=0;a<12;a++)for(let l=0;l<6;l++){let c=s.createLinearGradient(0,a*21,0,a*21+20);c.addColorStop(0,"#22396a"),c.addColorStop(1,"#1a2e57"),s.fillStyle=c,s.fillRect(l*21+2,a*21+2,19,19)}s.fillStyle="rgba(200,210,230,.35)";for(let a=1;a<6;a++)s.fillRect(a*21,0,1,o)})});b(1.17,.03,2.32,p.solarFrame,0,.89,0,t,.35),b(1.13,.036,2.28,e,0,.905,0,t,.35),b(.05,.52,.05,p.galv,0,.26,.98,t),b(.05,1.24,.05,p.galv,0,.62,-.98,t),b(1.17,.05,.05,p.galv,0,.5,.98,t),b(1.17,.05,.05,p.galv,0,1.24,-.98,t),b(.05,.05,2.1,p.galv,0,.87,0,t,.35);let n=[];for(let s=0;s<2;s++)for(let r=0;r<9;r++)n.push(Be(-4.6+r*1.15,0,s*3.1-1.55));return ai(t,n,i,"part"),b(.08,1.4,.08,p.galv,6.3,.7,-1.5,i),b(.55,.72,.24,p.paintGrey,6.3,1.25,-1.36,i),b(.2,.1,.01,p.screenGreen,6.3,1.42,-1.235,i),b(.06,.06,.01,p.ledGreen,6.45,1.05,-1.235,i),b(.3,.35,.15,p.paintGrey,5.4,.9,-1.4,i),b(.08,.9,.08,p.galv,5.4,.45,-1.5,i),b(11,.06,.2,p.tray,0,.12,-2.9,i),$(.025,.025,1,p.cable,6.3,.55,-1.55,i),i}function W_(i){let t=new xt,[e,n,s,r]=i.box,o=(e+s)/2,a=(n+r)/2,l=h=>h-i.p[0],c=h=>h-i.p[1];if(i.room==="ot"){let h=yp();h.position.set(0,0,0),t.add(h),b(.9,.55,.05,p.paintDark,0,1.75,c(n)+.12,t),b(.84,.49,.01,p.screen,0,1.75,c(n)+.15,t),b(1.6,.9,.6,p.brushed,l(s)-.5,.45,-1.5,t),b(1.6,.04,.6,p.steel,l(s)-.5,.91,-1.5,t);for(let u=0;u<2;u++)b(.7,.05,.45,p.steel,-2.4+u*4.8,.9,1.9,t),$(.02,.02,.85,p.steel,-2.4+u*4.8,.45,1.9,t)}else if(i.room==="iso"){let h=xs(!0);h.rotation.y=0,h.position.set(0,0,-.6),t.add(h),b(.32,.2,.04,p.screenGreen,-1.5,1.6,c(n)+.15,t)}else if(i.room==="icu")for(let h=0;h<12;h++){let u=xs(!0);u.position.set(l(-35+5.833*(h+.5)),0,c(-21.4)),u.rotation.y=Math.PI,t.add(u)}else if(i.room==="nicu"){for(let h=0;h<6;h++){let u=_p();u.position.set(l(3+h*5.2),0,c(-3.2)),t.add(u)}b(2.4,1.1,.8,p.desk,l(32),.55,c(-6),t)}return t}var Al={cor:"#c9d3dc",ward:"#d6e3ea",bath:"#c3d0d8",ot:"#b6d8cb",cssd:"#c4d6dd",icu:"#c9dbe6",iso:"#d6cde6",lab:"#cfe0e6",office:"#e0d6c4",lobby:"#ddd2bd",er:"#c8dde8",pharm:"#dbe0c6",rad:"#cfd5e6",plant:"#8f969b",park:"#7f858b",kitchen:"#c8cec4",laundry:"#ccd5d9",store:"#cbc2b1",core:"#4d5560",stair:"#6c747d",tank:"#80878c",cafe:"#e0cfb4"};function X_(i){let t=[],e=(s,r,o,a,l,c,h="",u="solid")=>t.push({x0:s,z0:r,x1:o,z1:a,n:l,t:c,door:h,wall:u}),n=s=>{e(-6,-14.6,6,-9.4,"Lifts","core",""),e(s?-34.6:-34,-14.6,s?-30.6:-30,-9.4,"Stair A","stair","s"),e(s?30.6:30,-14.6,s?34.6:34,-9.4,"Stair B","stair","s"),e(7,-14.6,10.2,-9.4,"Elec. riser","plant","s")};if(i==="B3"&&(e(-44.6,-29.6,-18.8,-20.3,"Water tanks","tank","e"),e(-18.5,-29.6,4,-20.3,"Pump room","plant","s"),e(4.3,-29.6,20,-20.3,"Store","store","s"),n(!1)),i==="B2"&&(e(-44.6,-29.6,-23.6,-17.8,"Medical gas plant","plant","e"),e(-23.3,-29.6,-2,-20.3,"Stores","store","s"),n(!1)),i==="B1"&&(e(-44.6,-29.6,-21.7,-15.4,"LV room","plant","s"),e(-21.4,-29.6,-.2,-15.4,"Generator room","plant","s"),e(.1,-29.6,13,-20.3,"UPS room","plant","s"),e(14,-29.6,44.6,-8.2,"Kitchen","kitchen","w"),e(14,-7.8,44.6,6,"Laundry","laundry","w"),n(!1)),i==="G"&&(e(16,-6,44.6,29.6,"Emergency","er","w"),e(-30,14,-15,29.6,"Pharmacy","pharm","e"),e(-44.6,14,-30.3,29.6,"Cafe","cafe","e"),e(-44.6,-29.6,-31,-17,"MRI","rad","s"),e(-44.6,-16.7,-38,-8.5,"MRI tech","plant","e"),e(-30.8,-29.6,-21,-18.5,"CT","rad","s"),e(-20.8,-29.6,-11.5,-18.5,"X-ray","rad","s"),e(16,-29.6,44.6,-8.2,"Administration","office","w"),e(-11.2,-29.6,-6.6,-22,"WC","bath","s"),e(-6.3,-29.6,6.2,-21,"Security","office","s"),n(!1)),i==="L1"){for(let s=0;s<13;s++)e(-44.6+4.5*s,21,-40.3+4.5*s,29.6,"OPD "+(s+1),"office","s");e(16,-29.6,44.6,-4,"Laboratory","lab","w"),e(16,-2,30,8,"Blood bank","lab","w"),e(30.3,-2,44.6,8,"Phlebotomy","er","w");for(let s=0;s<6;s++)e(-44.6+5.4*s,-29.6,-39.4+5.4*s,-17,"Office","office","s");n(!1)}if(i==="L2"){for(let s=0;s<6;s++)e(-44.6+8*s,-29.6,-37+8*s,-21.6,"OT "+(s+1),"ot","s");e(16,-29.6,44.6,-8.2,"CSSD","cssd","w"),e(-44.6,2,13,29.6,"Recovery (PACU)","icu","n"),e(16,2,44.6,29.6,"Pre-op","er","w"),n(!1)}if(i==="L3"){for(let s=0;s<12;s++)e(-35+5.833*s,-24,-35+5.833*(s+1),-17,"ICU "+(s+1),"icu","s","glass");for(let s=0;s<4;s++)e(-35+4.5*s,-7,-30.5+4.5*s,0,"Isolation "+(s+1),"iso","n");e(0,-7,35,0,"NICU","icu","n","glass"),e(-17,-7,-8.6,0,"Staff","office","n"),e(-8.4,-7,-.2,0,"Clean utility","store","n"),n(!0)}if(Ei.includes(i)){for(let s=0;s<2;s++)for(let r=0;r<14;r++){let o=-31.5+4.5*r,a=s?-7:-24,l=s?0:-17,c=i.slice(1)+String(s*14+r+1).padStart(2,"0");e(o,a,o+4.5,l,c,"ward",s?"n":"s"),e(o+.1,s?-7:-19.2,o+2.2,s?-4.8:-17,"","bath","e")}e(-35,-24,-31.6,-17,"Linen","store","s"),e(31.6,-24,35,-17,"Utility","store","s"),e(-35,-7,-31.6,0,"Linen","store","n"),e(31.6,-7,35,0,"Pantry","store","n"),e(-12,-14.6,-7,-9.4,"Nurse station","office","e","none"),n(!0)}return t}function $_(i,t){let e=i.fp==="tower"?Bn:On,n=e.x1-e.x0,s=e.z1-e.z0,r=i.fp==="tower"?34:30;return he(Math.round(n*r),Math.round(s*r),(o,a,l)=>{let c=f=>(f-e.x0)*r,h=f=>(f-e.z0)*r,u=i.id[0]==="B"?Al.park:Al.cor;o.fillStyle=u,o.fillRect(0,0,a,l);for(let f=0;f<a*l/90;f++)o.fillStyle=`rgba(${ht()<.5?0:255},${ht()<.5?0:255},${ht()<.5?0:255},${ht()*.05})`,o.fillRect(ht()*a,ht()*l,2,2);if(i.id[0]==="B"){o.strokeStyle="#eef0e6",o.lineWidth=3,o.fillStyle="rgba(255,255,255,.75)",o.font=`bold ${r*.55}px Arial`;let f=i.id==="B1"?[8,22]:[-2,11.5,22],d=i.id==="B1"?[-44,12]:[-44,37];for(let v of f)for(let y=d[0];y<d[1]-2.4;y+=2.5)y>-7&&y<11&&v<0||o.strokeRect(c(y),h(v),2.5*r,5*r);o.fillStyle="#e3c13b";for(let v=-40;v<36;v+=8){o.beginPath();let y=i.id==="B1"?15.5:5;o.moveTo(c(v),h(y)-10),o.lineTo(c(v+2),h(y)),o.lineTo(c(v),h(y)+10),o.fill()}i.id!=="B1"&&(o.fillStyle="rgba(227,193,59,.35)",o.fillRect(c(39),h(-18),5.6*r,30*r),o.fillStyle="#2b2f33",o.font=`bold ${r*1.1}px Arial`,o.save(),o.translate(c(42),h(-3)),o.rotate(-Math.PI/2),o.fillText("RAMP",-40,12),o.restore())}for(let f of t){if(o.fillStyle=Al[f.t]||"#ddd",o.fillRect(c(f.x0),h(f.z0),(f.x1-f.x0)*r,(f.z1-f.z0)*r),f.t==="plant"||f.t==="tank"){o.strokeStyle="rgba(0,0,0,.05)";for(let d=-l;d<a;d+=18)o.beginPath(),o.moveTo(c(f.x0)+d,h(f.z0)),o.lineTo(c(f.x0)+d+200,h(f.z0)+200)}if(f.t==="ward"||f.t==="icu"){o.fillStyle="rgba(80,120,150,.06)";for(let d=0;d<(f.x1-f.x0)*r;d+=12)o.fillRect(c(f.x0)+d,h(f.z0),1,(f.z1-f.z0)*r)}}if(i.id==="G"){o.fillStyle=Al.lobby,o.fillRect(c(-14),h(8),28*r,21.6*r);for(let f=0;f<28;f+=2)for(let d=0;d<22;d+=2)o.fillStyle=(f+d)%4?"rgba(0,0,0,.025)":"rgba(255,255,255,.08)",o.fillRect(c(-14+f),h(8+d),2*r,2*r)}i.id==="L2"&&(o.fillStyle="#d4e6df",o.fillRect(c(-44.6),h(-21.6),58*r,4.4*r),o.fillStyle="#4a6f63",o.font=`600 ${r*.6}px Arial`,o.fillText("STERILE CORRIDOR",c(-30),h(-19.2))),o.textAlign="center",o.textBaseline="middle";for(let f of t){if(!f.n)continue;let d=c((f.x0+f.x1)/2),v=h((f.z0+f.z1)/2),y=Math.min(f.x1-f.x0,f.z1-f.z0),g=Math.max(.42,Math.min(1.4,y*.16))*r;o.font=`600 ${g}px Arial`,o.fillStyle=f.t==="core"||f.t==="stair"||f.t==="park"?"#e8edf2":"#3d4a58";let m=f.t==="ward"?h(f.z0<-12?f.z0+1.2:f.z1-1.2):v;o.fillText(f.n,d,m)}},!0)}function nm(i){let t=Ie[i],e=new xt;e.name="fit-"+i;let n=t.fp==="tower"?Bn:On;if(i==="RF")return e;let s=X_(i),r=$_(t,s);r.wrapS=r.wrapT=Yn;let o=new ut(new Le(n.x1-n.x0-.2,n.z1-n.z0-.2),G("#ffffff",t.id[0]==="B"?.8:.55,0,{map:r}));o.rotation.x=-Math.PI/2,o.position.set((n.x0+n.x1)/2,t.y+.012,(n.z0+n.z1)/2),o.receiveShadow=!0,o.userData.role="floor",e.add(o);let a=new zn,l=t.id[0]==="B"?3.3:3,c=.14,h=c/2+.02,u=t.id[0]==="B"?null:t.id==="L2"?p.accentOT:p.accent,f=(w,E,M,U,C,_,T,x)=>{E?a.box(w,C,_,x,M,T,U):a.box(w,x,_,C,M,T,U)},d=(w,E,M,U,C,_,T=!0)=>{let x=Math.abs(C-M)<.01,L=[[0,x?U-E:C-M]];for(let[H,O]of _){let V=[];for(let[j,X]of L){let D=H-O/2,k=H+O/2;k<=j||D>=X?V.push([j,X]):(D>j&&V.push([j,D]),k<X&&V.push([k,X]))}L=V}for(let[H,O]of L){let V=(H+O)/2,j=O-H;if(j<.05)continue;let X=x?E+V:E,D=x?M:M+V;f(w,x,X,D,j,l,t.y+l/2,c),f(p.wallCap,x,X,D,j,.03,t.y+l+.015,c+.01),f(p.skirting,x,X,D,j,.1,t.y+.05,c+.025),u&&w!==p.concrete&&f(u,x,X,D,j,.14,t.y+.95,c+.04)}for(let[H,O]of _){let V=x?E+H:E,j=x?M:M+H;if(f(w,x,V,j,O,l-2.25,t.y+2.25+(l-2.25)/2,c),f(p.wallCap,x,V,j,O,.03,t.y+l+.015,c+.01),f(p.doorFrame,x,V,j,O+.1,.08,t.y+2.21,c+.03),T){let X=Math.min(O-.1,1.15),D=1.15,k=x?V-O/2+.05:V,nt=x?j:j-O/2+.05,lt=new Kt().compose(new I(k+(x?Math.cos(D)*X/2:Math.sin(D)*X/2),t.y+1.06,nt+(x?Math.sin(D)*X/2:Math.cos(D)*X/2)),new an().setFromEuler(new yn(0,x?-D:D-Math.PI/2+Math.PI/2,0)),new I(1,1,1));a.add(w===p.concrete?p.steelDoor:p.doorLeaf,new ze(x?X:.05,2.1,x?.05:X),lt)}}};for(let w of s){if(w.wall==="none")continue;let E=w.x0+h,M=w.x1-h,U=w.z0+h,C=w.z1-h,_=["ot","plant","er","tank","kitchen","laundry"].includes(w.t)?2.2:1.25,T=w.t==="ot"?p.wallOT:w.t==="plant"||w.t==="tank"||w.t==="stair"||w.t==="core"?p.concrete:p.wallInt,x=L=>w.door.includes(L)?[[(L==="n"||L==="s"?M-E:C-U)/2+(w.t==="ward"?1:0),_]]:[];if(w.wall==="glass"){d(T,E,U,M,U,w.door.includes("n")?x("n"):[]),d(T,E,U,E,C,[]),d(T,M,U,M,C,[]);let L=w.door.includes("s")?C:U;a.box(p.glassClear,M-E-1.8,2.4,.04,(E+M)/2-.9,t.y+1.2,L),a.box(p.mullion,M-E,.08,.08,(E+M)/2,t.y+2.4,L);continue}d(T,E,C,M,C,x("s")),d(T,E,U,M,U,x("n")),d(T,E,U,E,C,x("w")),d(T,M,U,M,C,x("e"))}let v=new zn,y=t.fp==="tower"?8.75:9,g=t.fp==="tower"?8:8.57;if(t.id[0]==="B")for(let w=n.x0+4.5;w<=n.x1+.1;w+=y)for(let E=n.z0+(t.fp==="tower"?0:4.3);E<=n.z1+.1;E+=g)w>-7&&w<11&&E>-15&&E<-9||v.box(p.concrete,.6,t.id[0]==="B"?t.h-.35:l,.6,Math.max(n.x0+.5,Math.min(n.x1-.5,w)),t.y+(t.id[0]==="B"?t.h-.35:l)/2,Math.max(n.z0+.5,Math.min(n.z1-.5,E)));a.build(e,"wall"),v.build(e,"wall");let m=gu();return ai(m,[0,1,2,3].map(w=>Be(-4.5+w*3,t.y,-9.45)),e,"decor"),q_(i,t,e),e}function q_(i,t,e){let n=t.y,s=[],r=(o,a)=>ai(o,a,e,"decor");if(i[0]==="B"){let o=[],a=i==="B1"?[8,22]:[-2,11.5,22],l=i==="B1"?[-44,12]:[-44,37],c=i==="B1"?.4:i==="B2"?.36:.28;for(let u of a)for(let f=l[0];f<l[1]-2.4;f+=2.5)f>-7&&f<11&&u<0||ht()<c&&o.push(Be(f+1.25,n,u+2.5,(ht()<.5?0:Math.PI)+(ht()-.5)*.06));tm(e,o,"decor");let h=new zn;h.box(p.tray,56,.08,.5,-16,n+3.55,-13),jp(h,p.pipeRed,[[-44,n+3.4,-14],[12,n+3.4,-14]],.08),jp(h,p.pipeGreen,[[-44,n+3.2,-13.5],[12,n+3.2,-13.5]],.06),h.build(e,"decor")}if(i==="B3"){let o=new xt;Y_(o,n),cn(o),e.add(o)}if(i==="B2"){let o=new xt;Z_(o,n),cn(o),e.add(o)}if(i==="B1"){let o=new xt;J_(o,n);for(let a=0;a<4;a++)b(1,.9,.7,p.brushed,18+a*1.3,n+.45,-14,o);for(let a=0;a<3;a++)b(2.6,.9,.9,p.brushed,30+a*3,n+.45,-18,o);b(8,.9,.9,p.brushed,34,n+.45,-12,o),b(3,1,3,p.steel,40,n+.5,-26,o),b(3.2,.2,3.2,p.galv,34,n+3,-18,o);for(let a=0;a<3;a++){let l=xp();l.position.set(18+a*2.2,n,-6),o.add(l)}for(let a=0;a<2;a++)b(1.4,1.5,1,p.brushed,26+a*1.8,n+.75,-6.2,o);b(6,.9,.8,p.paintLight,36,n+.45,0,o),cn(o),e.add(o)}if(i==="G"){let o=new xt;j_(o,n),cn(o),e.add(o)}if(i==="L1"){let o=new xt;for(let a=0;a<13;a++){let l=-42.35+4.5*a;b(1.5,.75,.7,p.desk,l,n+.37,27.5,o),b(.45,.35,.04,p.screen,l,n+.95,27.7,o),b(.8,.6,2,p.mattress,l+1.2,n+.6,24.8,o),b(.5,.5,.5,p.seat,l-.3,n+.25,26.4,o)}for(let a=0;a<8;a++)for(let l=0;l<3;l++)b(4,.45,.6,p.seat,-40+a*6.5,n+.45,12+l*2.6,o),b(4,.5,.1,p.seat,-40+a*6.5,n+.7,12.3+l*2.6,o);for(let a=0;a<4;a++){b(10,.9,.8,p.paintLight,30,n+.45,-24+a*4.8,o);for(let l=0;l<4;l++)b(.8,.7,.6,p.paintGrey,26+l*2.6,n+1.25,-24+a*4.8,o)}b(2.2,2.2,1,p.paintLight,41.5,n+1.1,-28.6,o),b(2.2,2.2,1,p.paintLight,39,n+1.1,-28.6,o);for(let a=0;a<4;a++)b(1.2,.75,.6,p.desk,33+a*2.6,n+.37,3,o),$(.3,.3,.5,p.seatGrey,33+a*2.6,n+.25,4,o);cn(o),e.add(o)}if(i==="L2"){let o=new xt;for(let a=0;a<10;a++){let l=xs(!0);l.position.set(-41+a*5.6,n,26),l.rotation.y=Math.PI,o.add(l)}for(let a=0;a<6;a++){let l=xs(!1);l.position.set(19+a*4.3,n,26),l.rotation.y=Math.PI,o.add(l)}for(let a=0;a<4;a++)b(8,.9,.9,p.brushed,30,n+.45,-20+a*3,o);for(let a=0;a<6;a++)b(1.6,2,.6,p.galv,34+a*1.8,n+1,-28.8,o);b(5,1.1,1.4,p.desk,-2,n+.55,8,o);for(let a=0;a<6;a++)b(1.4,.9,.6,p.brushed,-40.6+8*a,n+.45,-20.6,o),$(.25,.25,.08,p.steel,-40.6+8*a-.3,n+1.15,-20.6,o);cn(o),e.add(o)}if(i==="L3"){let o=new xt;Ge(6,1.1,2,.3,p.woodLight,-14,n+.55,-12,o),b(6.1,.06,2.1,p.desk,-14,n+1.12,-12,o);for(let a=0;a<3;a++)b(.5,.35,.04,p.screen,-16+a*2,n+1.35,-11.2,o);Ge(5,1.1,1.8,.3,p.woodLight,18,n+.55,-12,o);for(let a=0;a<2;a++)b(.5,.35,.04,p.screen,17+a*2,n+1.35,-11.3,o);b(2.4,.75,1.2,p.desk,-12.8,n+.37,-3.5,o);for(let a=0;a<4;a++)b(1.5,1.9,.5,p.galv,-7.5+a*1.8,n+.95,-6.3,o);cn(o),e.add(o)}if(Ei.includes(i)){let o=xs(!1),a=[],l=[],c=[],h=[];for(let y=0;y<2;y++)for(let g=0;g<14;g++){let m=-31.5+4.5*(g+.5)+.6,w=y?-1.6:-22.4;a.push(Be(m,n,w,y?Math.PI:0)),l.push(Be(m+1.3,n,w+(y?-1:1),y?Math.PI:0)),c.push(Be(m-.9,n,w+(y?.4:-.4))),h.push(Be(-31.5+4.5*g+1.15,n,y?-5.9:-18.1))}r(o,a);let u=new xt;Ge(.6,.5,.6,.08,p.seat,0,.45,0,u),Ge(.6,.6,.12,.05,p.seat,0,.85,-.26,u),b(.06,.4,.5,p.steel,-.28,.2,0,u),b(.06,.4,.5,p.steel,.28,.2,0,u),r(u,l);let f=new xt;b(.45,.8,.45,p.woodLight,0,.4,0,f),b(.47,.03,.47,p.desk,0,.81,0,f),r(f,c);let d=new xt;b(.55,.4,.45,G("#f7f7f5",.2),-.5,.8,0,d),$(.22,.2,.4,G("#f7f7f5",.2),.45,.2,.2,d),b(.9,.03,.5,p.steel,0,2,0,d),r(d,h);let v=new xt;Ge(6,1.1,2,.3,p.woodLight,-9.5,n+.55,-12,v),b(6.1,.06,2.1,p.desk,-9.5,n+1.12,-12,v);for(let y=0;y<3;y++)b(.5,.35,.04,p.screen,-11.5+y*2,n+1.35,-11.2,v);for(let y=0;y<4;y++)b(.6,1,.9,p.paintLight,14+y*1.6,n+.5,-12.8,v);cn(v),e.add(v)}}function Y_(i,t){let e=u=>t+u,n=e(3.62),s=p.pipeBlue,r=p.pipeRed,o=-28.35,a=.32;Er(i,[-18.36,e(a),o],[1,0,0],.1),ne(i,s,[[-18.45,e(a),o],[-9.95,e(a),o]],.1,{cap1:!0});for(let u of[-17.5,-14.7,-12.1,-10.3])El(i,u,e(a),o,.1,t);wl(i,[-17.9,e(a),o],[1,0,0],.1,p.white,.12);for(let u of[-16,-13.4,-10.8])ne(i,s,[[u,e(a),o],[u,e(a),-27.37]],.065),Cn(i,[u,e(a),-28.02],[0,0,1],.065,p.blue),Zi(i,[u,e(a),-27.62],[0,0,1],.065),ne(i,s,[[u,e(a),-26.63],[u,e(a),-26.1],[u,e(1.5),-26.1]],.065),Sl(i,[u,e(a),-26.4],[0,0,1],.065),Cn(i,[u,e(1.02),-26.1],[0,1,0],.065,p.blue,[0,0,1]),qi(i,[u,e(.72),-26.1],[0,1,0],.065);ne(i,s,[[-17.45,e(1.5),-26.1],[-10.1,e(1.5),-26.1]],.1,{cap1:!0});for(let u of[-15.2,-11.4])Mn(i,[u,e(1.6),-26.1],[0,0,1],.16);ne(i,s,[[-17.45,e(1.5),-26.1],[-17.45,e(1.25),-26.1]],.06),$(.3,.3,.8,p.blue,-17.45,e(.75),-26.1,i,"y",24);for(let u of[-1,1]){let f=new ut(new _n(.3,20,10),p.blue);f.scale.y=.45,f.position.set(-17.45,e(.75+u*.4),-26.1),i.add(f)}for(let u=0;u<3;u++)b(.04,.3,.04,p.paintDark,-17.45+Math.cos(u*2.1)*.22,e(.15),-26.1+Math.sin(u*2.1)*.22,i);ne(i,s,[[-12.1,e(1.5),-26.1],[-12.1,e(3.25),-26.1],[-12.1,e(3.25),-20.4]],.1),Cn(i,[-12.1,e(2.3),-26.1],[0,1,0],.1,p.blue,[0,0,1]),Er(i,[-12.1,e(3.25),-20.42],[0,0,1],.1);for(let u of[-24.8,-22.6])Sr(i,-12.1,e(3.25),u,.1,n,"z");b(.45,2,1.8,p.paintGrey,-18.1,e(1),-23.2,i);for(let u=0;u<3;u++)b(.01,.12,.2,p.screenGreen,-17.87,e(1.45),-23.75+u*.55,i),b(.01,.06,.06,p.ledGreen,-17.87,e(1.25),-23.75+u*.55,i);b(.01,1.8,.02,p.paintDark,-17.87,e(1),-22.9,i);let l=-21.4,c=.62,h=-24.4;Er(i,[-18.36,e(c),l],[1,0,0],.15),ne(i,r,[[-18.45,e(c),l],[-8.8,e(c),l],[-8.8,e(c),h],[2.4,e(c),h]],.15,{cap1:!0});for(let u of[-16.5,-13,-10.2])El(i,u,e(c),l,.15,t);for(let u of[-7.6,-4,-.6,1.6])El(i,u,e(c),h,.15,t);for(let u of[-6.5,-1.5])ne(i,r,[[u,e(c),h],[u,e(c),-25.76]],.15),Mu(i,[u,e(c),-24.95],[0,0,1],.15,p.red);for(let u of[-6.5,-1.5])$(.15,.2,.25,p.red,u,e(1.52),-26.43,i,"y",20),ne(i,r,[[u,e(1.64),-26.43],[u,e(2.9),-26.43]],.2),Sl(i,[u,e(1.92),-26.43],[0,1,0],.2,p.red,[0,0,1]),Mu(i,[u,e(2.42),-26.43],[0,1,0],.2,p.red,[0,0,1]);ne(i,r,[[-7.4,e(2.9),-26.43],[3.3,e(2.9),-26.43],[3.3,e(3.66),-26.43]],.2,{cap0:!0});for(let u of[-5,-.5])Mn(i,[u,e(3.1),-26.43],[0,0,1],.1);for(let u of[-4,-.2,2.2])Sr(i,u,e(2.9),-26.43,.2,n,"x");ne(i,r,[[2.4,e(c),h],[2.4,e(c),-25.3],[2.4,e(.26),-25.3],[2.4,e(.26),-26.7]],.04),ne(i,r,[[2.4,e(.26),-27.3],[2.4,e(.26),-27.75],[2.4,e(2.9),-27.75],[2.4,e(2.9),-26.43]],.04),Cn(i,[2.4,e(1.6),-27.75],[0,1,0],.04,p.red,[0,0,1]),ne(i,p.brushed,[[-1.5,e(2.3),-28.6],[-1.5,e(3.66),-28.6]],.1),$(.2,.2,.7,p.brushed,-1.5,e(3),-28.6,i,"y",20),b(1.2,.8,.6,p.red,.4,e(.75),-29,i);for(let u of[-.1,.9])for(let f of[-29.2,-28.8])b(.05,.35,.05,p.paintDark,u,e(.18),f,i);b(1.2,1.6,.5,p.red,-9,e(.8),-29.2,i),b(.6,.3,.02,p.screen,-9,e(1.3),-28.94,i),b(1,1.6,.45,p.red,-3.9,e(.8),-29.2,i),b(.5,.26,.02,p.screen,-3.9,e(1.3),-28.96,i)}function Z_(i,t){let e=l=>t+l,n=e(3.62),s=p.copper,r=3.15,o=(l,c,h)=>{for(let u=0;u<l.length-1;u++){let f=new I(...l[u]),d=new I(...l[u+1]),v=f.distanceTo(d),y=d.clone().sub(f).normalize();for(let g=.8;g<v-.4;g+=2.4){let m=f.clone().addScaledVector(y,g);wl(i,m,y,.045,c,.07),h&&wl(i,m.clone().addScaledVector(y,.08),y,.045,h,.07)}}},a=(l,c,h,u)=>{ne(i,s,l,c),o(l,h,u)};a([[-36.45,e(1.95),-27.2],[-36.45,e(2.6),-27.2],[-43.6,e(2.6),-27.2],[-43.6,e(2.6),-25],[-43.6,e(2.42),-25]],.035,p.black,p.white),ne(i,s,[[-40.45,e(1.95),-27.2],[-40.45,e(2.6),-27.2]],.035);for(let l of[-25,-23.6]){$(.42,.42,1.5,G("#e7ebee",.35,.3),-43.6,e(1.35),l,i,"y",28);for(let c of[-1,1]){let h=new ut(new _n(.42,24,10),G("#e7ebee",.35,.3));h.scale.y=.4,h.position.set(-43.6,e(1.35+c*.75),l),i.add(h)}for(let c=0;c<3;c++)b(.05,.45,.05,p.paintDark,-43.6+Math.cos(c*2.1)*.3,e(.22),l+Math.sin(c*2.1)*.3,i);Mn(i,[-43.45,e(2.2),l+.1],[1,0,0],.1),$(.025,.025,.14,p.brass,-43.8,e(2.15),l-.15,i)}ne(i,s,[[-43.6,e(2.6),-25],[-43.6,e(2.6),-22],[-43.6,e(2.05),-22]],.035),ne(i,s,[[-43.6,e(2.42),-23.6],[-43.6,e(2.6),-23.6]],.035);for(let l of[-22.2,-21.75])$(.14,.14,1.4,p.paintLight,-43.85,e(1.15),l,i,"y",20),$(.15,.15,.08,p.paintDark,-43.85,e(1.9),l,i,"y",20),$(.15,.15,.08,p.paintDark,-43.85,e(.42),l,i,"y",20);b(.3,.4,.2,p.paintLight,-43.4,e(1.4),-21.98,i),b(.16,.08,.01,p.screen,-43.25,e(1.5),-21.98,i);for(let l=0;l<3;l++)$(.07,.07,.4,p.brushed,-44.3,e(1.55),-20.9+l*.35,i,"y",16),$(.08,.08,.06,p.paintDark,-44.3,e(1.8),-20.9+l*.35,i,"y",16);ne(i,s,[[-43.85,e(1.95),-21.75],[-44.3,e(1.95),-21.3],[-44.3,e(1.95),-20.1]],.03),Mn(i,[-44.3,e(1.98),-20.45],[1,0,0],.1),a([[-44.3,e(1.95),-20.1],[-44.3,e(r),-20.1],[-44.3,e(r),-18.5],[-23.7,e(r),-18.5]],.04,p.black,p.white),a([[-35,e(2.4),-20.65],[-35,e(r),-20.65],[-35,e(r),-18.2],[-23.7,e(r),-18.2]],.04,p.white),a([[-44.45,e(2.75),-20.95],[-37.1,e(2.75),-20.95],[-37.1,e(1.95),-20.95],[-36.85,e(1.95),-20.7]],.03,p.white),Er(i,[-44.4,e(2.75),-20.95],[1,0,0],.03),a([[-31.45,e(1.95),-27.2],[-31.45,e(2.6),-27.2],[-25,e(2.6),-27.2],[-25,e(2.6),-25.6],[-25,e(2.42),-25.6]],.045,p.yellow),ne(i,s,[[-27.45,e(1.95),-27.2],[-27.45,e(2.6),-27.2]],.045),$(.5,.5,1.5,G("#d9dee2",.35,.3),-25,e(1.3),-25.6,i,"y",28);for(let l of[-1,1]){let c=new ut(new _n(.5,24,10),G("#d9dee2",.35,.3));c.scale.y=.38,c.position.set(-25,e(1.3+l*.75),-25.6),i.add(c)}for(let l=0;l<3;l++)b(.05,.45,.05,p.paintDark,-25+Math.cos(l*2.1)*.36,e(.22),-25.6+Math.sin(l*2.1)*.36,i);Mn(i,[-24.8,e(2.22),-25.45],[1,0,0],.1),a([[-25,e(2.42),-25.2],[-25,e(r),-25.2],[-25,e(r),-18.8],[-23.7,e(r),-18.8]],.045,p.yellow);for(let l of[-31.45,-27.45])ne(i,p.galv,[[l,e(1.62),-26.75],[l,e(3.66),-26.75]],.045);for(let l of[-18.2,-18.5,-18.8])Er(i,[-23.72,e(r),l],[1,0,0],.045);for(let l of[-42,-38,-33,-28.5,-25.5])for(let c of[-18.2,-18.5])Sr(i,l,e(r),c,.045,n,"x");Sr(i,-25,e(r),-18.8,.045,n,"x");for(let l of[-42,-38.5,-33,-28])Sr(i,l,e(2.6),-27.2,.045,n,"x");b(.08,.55,.8,p.paintLight,-23.82,e(1.6),-19.6,i),b(.01,.16,.5,p.screen,-23.86,e(1.72),-19.6,i);for(let l=0;l<6;l++)b(.01,.05,.05,l===4?p.ledAmber:p.ledGreen,-23.86,e(1.48),-19.85+l*.1,i);b(.1,.5,.9,p.paintLight,-23.82,e(1.4),-27.4,i);for(let l=0;l<3;l++)Mn(i,[-23.95,e(1.25),-27.7+l*.3],[-1,0,0],.05);b(2.4,.06,.5,p.galv,-29.8,e(.03),-18.5,i),b(2.4,.05,.05,p.galv,-29.8,e(1.2),-18.3,i);for(let l=0;l<7;l++)$(.115,.115,1.3,G("#2b2e32",.4,.3),-30.8+l*.33,e(.71),-18.5,i,"y",18),$(.07,.115,.16,G("#f3f4f5",.35,.2),-30.8+l*.33,e(1.44),-18.5,i,"y",18)}function J_(i,t){let e=r=>t+r;for(let r of[-40.5,-35.2])b(.6,.22,6.2,p.paintMid,r,e(3.48),-23.2,i),b(.6,.5,.22,p.paintMid,r,e(3.25),-20.2,i),b(.6,.22,.9,p.paintMid,r,e(3.48),-26.6,i);b(38,.08,.6,p.tray,-21,e(3.4),-17.4,i);for(let r=-38;r<-3;r+=3)$(.008,.008,.25,p.galv,r,e(3.52),-17.4,i,"y",6);let n=mu(2,2.2,.8,.9);n.position.set(-23.4,t,-28.6),i.add(n),b(.5,1.2,.3,p.yellow,-44.2,e(1.3),-18.6,i),b(6,.01,1.2,p.rubber,-32.8,e(.005),-18.3,i);let s=mu(5,2.2,.8,.8);s.position.set(-18.5,t,-16),s.rotation.y=Math.PI,i.add(s);for(let r of[-28.7,-17.3]){b(1.4,1,.8,p.paintMid,-1.3,e(1),r,i);for(let o of[-.6,.6])for(let a of[-.3,.3])b(.06,.5,.06,p.paintDark,-1.3+o,e(.25),r+a,i);b(.08,.5,.08,p.yellow,-1.3,e(1.75),r,i)}ne(i,p.paintDark,[[-1.8,e(.6),-28.4],[-1.8,e(.12),-28.4],[-3,e(.12),-28.4],[-3,e(.12),-26.3]],.025),ne(i,p.paintDark,[[-1.8,e(.6),-17.6],[-1.8,e(.12),-17.6],[-3,e(.12),-17.6],[-3,e(.12),-20.4]],.025),b(11,.08,.5,p.tray,6.55,e(3.3),-21.2,i),b(1,.3,.5,p.paintLight,12.2,e(2.7),-25.5,i)}var Du=["CCTV-EXT-01","CCTV-EXT-02","CCTV-EXT-03","CCTV-EXT-04","CCTV-EXT-05","CCTV-EXT-06","CCTV-EXT-07","CCTV-EXT-08","CCTV-G-1","CCTV-G-2","CCTV-G-3","CCTV-G-4"];function j_(i,t){let e=u=>t+u,n=(u,f,d=0,v=0)=>{let y=new xt;return y.position.set(u,t+v,f),y.rotation.y=d,i.add(y),b(.56,.36,.04,p.paintDark,0,1.28,0,y),b(.5,.3,.01,p.screen,0,1.28,.025,y),b(.06,.2,.06,p.paintDark,0,1.05,-.03,y),b(.24,.015,.18,p.paintDark,0,.955,-.02,y),b(.44,.02,.15,p.paintDark,0,.96,.25,y),y},s=(u,f,d=0)=>{let v=new xt;v.position.set(u,t,f),v.rotation.y=d,i.add(v),Ge(.5,.1,.5,.03,p.seatGrey,0,.48,0,v),Ge(.48,.55,.08,.03,p.seatGrey,0,.82,-.24,v),$(.03,.03,.4,p.steel,0,.25,0,v);for(let y=0;y<5;y++)b(.3,.03,.04,p.paintDark,Math.cos(y*1.256)*.15,.05,Math.sin(y*1.256)*.15,v,0,-y*1.256)};Ge(8,1.1,1.4,.3,p.woodLight,0,e(.55),18,i),b(8.1,.06,1.5,p.desk,0,e(1.12),18,i);for(let u of[-2.5,0,2.5])n(u,17.8,Math.PI,.17);for(let u=0;u<6;u++)for(let f=0;f<2;f++)b(4.2,.45,.6,p.seat,-11+f*18,e(.45),12+u*2.4,i),b(4.2,.5,.1,p.seat,-11+f*18,e(.7),12.3+u*2.4,i);for(let u of[[-13,9],[13,9],[-13,28],[13,28]]){$(.5,.4,.7,G("#d9d2c3",.6),u[0],e(.35),u[1],i);let f=Eu(1.2);f.position.set(u[0],e(.6),u[1]),i.add(f)}for(let u=0;u<2;u++)for(let f=0;f<7;f++){let d=18.6+f*3.75,v=u?27.6:-4,y=xs(!0);y.position.set(d,t,v),y.rotation.y=u?Math.PI:0,i.add(y),$(.02,.02,1.9,p.steel,d-.75,e(.95),v+(u?1:-1),i),b(.25,.2,.02,p.paintLight,d-.75,e(1.75),v+(u?1:-1),i),b(.5,.9,.45,p.paintLight,d+1.25,e(.45),v+(u?1.3:-1.3),i),f<6&&(b(.04,2,2.6,p.curtain,d+1.875,e(1.25),v+(u?-.2:.2),i),b(.06,.04,2.7,p.steel,d+1.875,e(2.3),v+(u?-.2:.2),i)),b(3.75,.04,.06,p.steel,d,e(2.3),v+(u?-1.5:1.5),i),f%3===1&&b(1.4,2,.04,p.curtain,d-.9,e(1.25),v+(u?-1.5:1.5),i)}b(8,1.05,.8,p.woodLight,30,e(.53),13.4,i),b(8.1,.05,.95,p.desk,30,e(1.08),13.45,i);for(let u of[-1,1])b(.8,1.05,3.2,p.woodLight,30+u*3.6,e(.53),11.4,i),b(.95,.05,3.3,p.desk,30+u*3.6,e(1.08),11.4,i);b(6.4,.95,.7,p.desk,30,e(.475),12.6,i);for(let u=0;u<6;u++)n(27.5+u*1,12.7,Math.PI,0),s(27.5+u*1,11.6,Math.PI);for(let u of[-1,1])for(let f=0;f<2;f++)n(30+u*3.45,10.6+f*1.3,u>0?Math.PI/2:-Math.PI/2,.13);for(let[u,f]of[[22,9],[38,9],[22,18],[38,18]])b(.5,.05,.5,p.paintLight,u,e(.9),f,i),$(.025,.025,.85,p.steel,u,e(.45),f,i),b(.55,.06,.45,p.paintDark,u,e(.05),f,i),b(.34,.24,.02,p.paintDark,u,e(1.12),f-.15,i,-.3),b(.3,.2,.01,p.screen,u,e(1.12),f-.14,i,-.3);for(let u of[19.5,21.6])b(.7,.1,2,p.mattress,u,e(.85),12.5,i),b(.6,.6,1.6,p.bedFrame,u,e(.45),12.5,i);b(.6,1,.5,p.red,40.5,e(.5),12.5,i),b(1.4,.75,.7,p.desk,41.8,e(.37),16.5,i),n(41.5,16.4,Math.PI,-.2),n(42.2,16.4,Math.PI,-.2),s(41.8,15.6,Math.PI);let r=Tl("medBoxes"),o=Tl("drawers");for(let u of[18.4,21,23.6])for(let f=0;f<7;f++)b(.98,1.9,.9,r,-28.1+f*1,e(.98),u,i),b(1,.05,.95,p.paintGrey,-28.1+f*1,e(1.955),u,i);for(let u=0;u<6;u++)b(.98,2.2,.45,r,-21+u*1,e(1.1),14.45,i),b(1,.04,.47,p.paintGrey,-21+u*1,e(2.22),14.45,i);for(let u=0;u<12;u++){let f=b(.98,2.2,.45,r,-29.55,e(1.1),16.2+u*1,i);f.rotation.y=Math.PI/2,b(.47,.04,1,p.paintGrey,-29.55,e(2.22),16.2+u*1,i)}for(let u of[-20,-18.2])for(let f=0;f<5;f++){let d=b(.98,1.3,.55,o,u,e(.65),18+f*1,i);d.rotation.y=Math.PI/2,b(.6,.04,1,p.desk,u,e(1.32),18+f*1,i)}b(.8,1.05,5.4,p.woodLight,-15.95,e(.53),25.9,i),b(.9,.05,5.5,p.desk,-15.95,e(1.08),25.9,i);for(let u of[24,25.9,27.8])n(-16,u,-Math.PI/2,.13),s(-16.9,u,-Math.PI/2);b(5.6,.75,.7,p.desk,-23,e(.37),28.85,i);for(let u of[-24.5,-21.5])n(u,28.85,Math.PI,-.2),s(u,28.1,Math.PI);for(let u=0;u<6;u++)for(let f=0;f<3;f++)$(.5,.5,.05,p.desk,-42+u*2.2,e(.75),18+f*3,i),$(.04,.04,.75,p.steel,-42+u*2.2,e(.37),18+f*3,i);for(let u=0;u<5;u++)for(let f=0;f<2;f++)b(1.4,.75,.7,p.desk,19+u*5,e(.37),-26+f*8,i),n(19+u*5,-25.85+f*8,Math.PI,-.2),s(19+u*5,-26.7+f*8,Math.PI);let a=new xt;b(.02,3,13,G("#a8b8c8",.3,.9),0,1.5,0,a),a.position.set(-31.1,t,-23.3),i.add(a),b(8.5,3.5,.3,p.paintDark,0,e(2.15),14.95,i),b(8.7,.12,.5,p.paintMid,0,e(.06),14.95,i);for(let u of[-3.6,3.6])b(.4,.4,.4,p.paintMid,u,e(.25),14.95,i);let l=new ut(new Le(8.2,3.2),new Jn({map:Jp(),toneMapped:!1}));l.position.set(0,e(2.15),15.11),i.add(l);let c=-29.38;b(6.5,1.85,.1,p.paintDark,0,e(1.9),c,i),b(6.7,.08,.3,p.paintMid,0,e(2.86),c+.08,i);let h=new ut(new Le(2.6,1.46),new Jn({map:Zp(),toneMapped:!1}));h.position.set(0,e(1.9),c+.056),i.add(h),Du.forEach((u,f)=>{let d=Math.floor(f/3),v=f%3,y=[-2.95,-2,2,2.95][d],g=[2.45,1.9,1.35][v],m=new ut(new Le(.88,.49),new Jn({map:Ru(u),toneMapped:!1}));m.position.set(y,e(g),c+.056),i.add(m)}),b(4.8,.05,1,p.desk,0,e(.76),-27,i),b(4.6,.72,.08,p.woodLight,0,e(.37),-27.45,i);for(let u of[-2.3,2.3])b(.06,.72,.9,p.woodLight,u,e(.37),-27,i);for(let u of[-1.5,0,1.5])n(u,-27.25,0,-.17);s(-.8,-26.1,Math.PI),s(.8,-26.1,Math.PI),b(.9,1.1,.5,p.paintGrey,-5.4,e(.55),-28.9,i),b(.6,.9,.02,Tl("drawers"),-5.4,e(.6),-28.64,i)}function jp(i,t,e,n){for(let s=0;s<e.length-1;s++){let r=new I(...e[s]),o=new I(...e[s+1]),a=r.distanceTo(o),l=new mn(n,n,a,12),c=new an().setFromUnitVectors(new I(0,1,0),o.clone().sub(r).normalize());i.add(t,l,new Kt().compose(r.clone().add(o).multiplyScalar(.5),c,new I(1,1,1)))}}function im(i){let t=new xt;t.name="plantRF",i.add(t);let e=Ie.RF.y,n=h=>e+h,s=p.insul,r=.17,o=.22,a=[0,0,1];for(let h=0;h<3;h++){let u=-18+6*h,f=-19.3-.75*h,d=-10.6+.75*h,v=4.5+3*h,y=u-.15,g=u+.55;ne(t,s,[[-12.45,n(.9),y],[-11.2,n(.9),y],[-11.2,n(2.25),y],[d,n(2.25),y],[d,n(2.25),f],[v,n(2.25),f],[v,n(2.25),-17.48]],r),qi(t,[-12.45,n(.9),y],[1,0,0],r),Cn(t,[-12.2,n(.9),y],[1,0,0],r,p.blue,[0,1,0]),Zi(t,[-11.75,n(.9),y],[1,0,0],r),Cn(t,[v,n(2.25),-18.3],[0,0,1],r,p.blue),Mn(t,[-6,n(2.25+r),f],a,.12),ne(t,s,[[-12.45,n(.9),g],[-11.5,n(.9),g],[-11.5,n(3.05),g],[d,n(3.05),g],[d,n(3.05),f],[13,n(3.05),f]],r),qi(t,[-12.45,n(.9),g],[1,0,0],r),Cn(t,[-12.27,n(.9),g],[1,0,0],r,p.blue,[0,1,0]),Zi(t,[-11.95,n(.9),g],[1,0,0],r),Mn(t,[-6,n(3.05+r),f],a,.12),$(.02,.02,.14,p.brass,-5.4,n(3.05+r+.06),f,t,"y",8);for(let m of[u-1.6,(u+f)/2])m>f+.5&&m<u-.3&&(b(.1,3,.1,p.galv,d+.45,n(1.5),m,t),b(.6,.08,.1,p.galv,d+.2,n(2.25-r-.04),m,t),b(.6,.08,.1,p.galv,d+.2,n(3.05-r-.04),m,t),b(.3,.02,.3,p.galv,d+.45,n(.01),m,t))}ne(t,s,[[2.6,n(2.25),-17.48],[12.4,n(2.25),-17.48]],o,{cap0:!0,cap1:!0});for(let h=0;h<4;h++){let u=3+3*h;ne(t,s,[[u,n(1.18),-17.48],[u,n(2.25),-17.48]],.14),Zi(t,[u,n(1.4),-17.48],[0,1,0],.14,a),Sl(t,[u,n(1.72),-17.48],[0,1,0],.14,p.paintDark,a),Cn(t,[u,n(2),-17.48],[0,1,0],.14,p.blue,a),ne(t,s,[[u,n(.53),-19.6],[u,n(.53),-18.06]],.14),Cn(t,[u,n(.53),-19.25],[0,0,1],.14,p.blue),Pp(t,[u,n(.53),-18.85],[0,0,1],.14,p.paintDark),Zi(t,[u,n(.53),-18.4],[0,0,1],.14),Mn(t,[u+.55,n(2.25+o),-17.48],a,.12)}ne(t,s,[[1.8,n(.53),-19.6],[13.6,n(.53),-19.6],[13.6,n(-1),-19.6]],o,{cap0:!0});for(let h of[2.2,4.5,7.5,10.5])b(.08,.3,.08,p.galv,h,n(.15),-19.6,t),b(.5,.04,.12,p.galv,h,n(.31),-19.6,t);ne(t,s,[[13,n(3.05),-19],[13,n(3.05),-21.5],[13,n(-1),-21.5]],o,{cap0:!0}),ne(t,p.paintMid,[[8,n(.35),-8.62],[8,n(.35),-19.38]],.05);for(let h of[-8,-4,-.5,3.7,6.7,9.8,12.65]){for(let u of[-18.95,-21.15])b(.12,3.2,.12,p.galv,h,n(1.6),u,t),b(.4,.02,.4,p.galv,h,n(.01),u,t);b(.1,.1,2.4,p.galv,h,n(2.25-r-.06),-20.05,t),b(.1,.1,2.4,p.galv,h,n(3.05-r-.06),-20.05,t),b(.1,.1,2.4,p.galv,h,n(3.2),-20.05,t)}$(.6,.6,1.8,p.paintMid,8,n(.9),-8,t),b(1.6,.15,1.6,p.paintDark,8,n(.08),-8,t),b(2.4,2,1,p.paintGrey,2,n(1),-6,t),b(.3,.2,.02,p.screen,2,n(1.5),-5.49,t),cn(t);let l=new xt;l.name="plantPod",i.add(l);let c=Ie.L3.y+.12;for(let h=0;h<5;h++){let u=4.5+h*5.2;b(1.4,1.2,1.2,p.galv,-36.6,c+1.4,u,l),b(1.4,1.6,1.2,p.galv,-37.4,c+.6,u,l)}return br([[-26.4,c+.5,6],[-24,c+.5,6],[-24,c+.5,1],[-14,c+.5,1]],.12,p.insul,l),cn(l),{rf:t,pod:l}}function sm(i,t){let e=new xt;e.name="systems",e.visible=!1,i.add(e);let n=[{n:"Electrical",col:"#f5a524",r:.16,pts:[[-31,-3,-19],[-31,-3,-15.5],[8.6,-3,-15.5],[8.6,-11.5,-15.5]]},{n:"Electrical",col:"#f5a524",r:.16,pts:[[8.6,-3,-15.5],[8.6,33.5,-15.5]]},{n:"Chilled water",col:"#4c9bff",r:.22,pts:[[13.5,Ie.RF.y+.9,-19.5],[13.5,Ie.RF.y-1,-19.5],[11,Ie.RF.y-1,-19.5],[11,14.8,-19.5],[11,14.8,2],[-26,14.8,2],[-26,15.2,6]]},{n:"Chilled water",col:"#4c9bff",r:.2,pts:[[11,14.8,-19.5],[11,3.6,-19.5],[11,3.6,-26],[-20,3.6,-26]]},{n:"Domestic water",col:"#34d399",r:.14,pts:[[-13,-9.2,-27],[-13,-9.2,-15.8],[10.2,-9.2,-15.8],[10.2,33.4,-15.8]]},{n:"Medical gas",col:"#b38cff",r:.12,pts:[[-36,-5,-24],[-36,-5,-16.2],[9.6,-5,-16.2],[9.6,16.8,-16.2],[-20,16.8,-16.2],[-20,12.6,-24]]}];for(let r of tn)r.id!=="RF"&&(n.push({n:"Electrical",col:"#f5a524",r:.09,pts:[[8.6,r.y+2.7,-15.5],[8.6,r.y+2.7,-14.2]]}),["L4","L5","L6","L7"].includes(r.id)&&n.push({n:"Chilled water",col:"#4c9bff",r:.11,pts:[[11,r.y+3.3,-19.5],[11,r.y+3.3,-12],[-31,r.y+3.3,-12],[31,r.y+3.3,-12]]}));let s={n:"Chilled water",col:"#4c9bff",r:.2,pts:[[11,Ie.RF.y-1,-19.5],[11,18,-19.5]]};n.push(s);for(let r of n){let o=new no,a=0;for(let h=0;h<r.pts.length-1;h++){let u=new I(...r.pts[h]),f=new I(...r.pts[h+1]);u.distanceTo(f)<.01||(o.add(new eo(u,f)),a+=u.distanceTo(f))}let l=t.clone();l.needsUpdate=!0,l.repeat.set(a/1.6,1);let c=new ut(new Wi(o,Math.ceil(a*3),r.r,8,!1),new Jn({color:r.col,map:l,transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1}));c.renderOrder=20,c.userData.sys=r.n,e.add(c)}return e}var Q=(i,t=document)=>t.querySelector(i),Qi=(i,t=document)=>[...t.querySelectorAll(i)],wt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Fl=(i,t,e)=>Math.max(t,Math.min(e,i)),ye={ok:"#34d399",warn:"#f5a524",fault:"#f25560",off:"#7a879f"},Oo={ok:"Normal",warn:"Warning",fault:"Fault",off:"Off / standby"},ws=Object.fromEntries(tn.map((i,t)=>[i.id,t])),tt={level:null,sel:null,mode:"real",quality:"balanced",region:"UAE",view:"overview"};try{let i=localStorage.getItem("kh-quality");i&&(tt.quality=i);let t=localStorage.getItem("kh-region");t&&(tt.region=t)}catch{}var wi=()=>bp[tt.region],Cl=i=>wi().sym+W(i,0),_m=i=>{i=(i%86400+86400)%86400;let t=Math.floor(i/3600),e=Math.floor(i/60)%60,n=Math.floor(i)%60;return[t,e,n].map(s=>String(s).padStart(2,"0")).join(":")},Bu=i=>_m(i).slice(0,5),Zu=i=>`<span class="chip st-${i}"><i></i>${Oo[i]}</span>`,zu=i=>`<i class="src ${i}">${i}</i>`,In=Q("#stage"),Jt,Te,hn,Hn,He,Hu,Vu=new I(-.52,.66,.54).normalize(),Co,Do,Ju,xm,To,Ji,Gu,Pl,Ts,Po,Io,Wu,Mm,Ao,Ti,ti,li=new Map,hi={laptop:{pr:1,shadow:2048,samples:16,n:"Laptop"},balanced:{pr:1.5,shadow:2048,samples:40,n:"Balanced"},high:{pr:2,shadow:4096,samples:96,n:"High"}},Ro=()=>Math.min(window.devicePixelRatio||1,hi[tt.quality].pr),So=i=>new Promise(t=>{Q("#load-step").textContent=i,setTimeout(t,16)});async function K_(){Jt=new La({antialias:!0,powerPreference:"high-performance"}),Jt.outputColorSpace=Je,Jt.toneMapping=lo,Jt.toneMappingExposure=1,Jt.shadowMap.enabled=!0,Jt.shadowMap.type=Wh,Jt.shadowMap.autoUpdate=!1,Jt.setPixelRatio(Ro()),In.appendChild(Jt.domElement),Te=new fs,Ao=he(8,512,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#7ea9d6"),a.addColorStop(.55,"#c9dcec"),a.addColorStop(1,"#edf2f5"),s.fillStyle=a,s.fillRect(0,0,r,o)}),Ao.wrapS=Ao.wrapT=Yn,Te.background=Ao,Te.fog=new Ua("#dfe8ef",320,900);let i=new or(Jt);Te.environment=i.fromScene(new cl,.04).texture,Te.environmentIntensity=.5,hn=new je(38,1,.3,2500),hn.position.set(108,74,132),Hn=new ll(hn,Jt.domElement),Hn.enableDamping=!0,Hn.dampingFactor=.09,Hn.target.set(0,8,-2),Hn.maxPolarAngle=Math.PI*.495,Hn.minDistance=2,Hn.maxDistance=600,Hn.screenSpacePanning=!0,Hn.addEventListener("start",()=>{ci=null,Ul()}),Hu=new qa("#e4edff","#8a7b66",.45),Te.add(Hu),He=new Ja("#fff0d8",2.25),He.castShadow=!0,He.shadow.mapSize.set(hi[tt.quality].shadow,hi[tt.quality].shadow),He.shadow.bias=-25e-5,He.shadow.normalBias=.035,Te.add(He),Te.add(He.target),await So("Building materials"),lp(),await So("Laying out the site"),xm=Qp(Te),To=new Qa(400,80,2771589,1518162),To.position.y=.02,To.visible=!1,Te.add(To),await So("Raising 12 levels"),Kp(Te),await So("Installing plant and equipment"),Do=im(Te),Co=em(Te);let t=he(64,16,s=>{s.fillStyle="rgba(255,255,255,.35)",s.fillRect(0,0,64,16),s.fillStyle="#fff",s.fillRect(0,0,24,16)});t.wrapS=pn,Ju=sm(Te,t),Ti=rm("#8fb6ff",.95),ti=rm("#ffffff",.5),await So("Preparing photo renderer"),Ji=new fl(Jt),Ji.renderToScreen=!1,Ji.addPass(new dl(Te,hn)),Gu=new po(Te,hn,512,512,void 0,{radius:.9,distanceExponent:1.2,thickness:1.2,scale:1.15,samples:16,distanceFallOff:1,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:3,rings:2,samples:12}),Ji.addPass(Gu);let e={type:kn,depthBuffer:!1};Ts=new Ke(4,4,e),Po=new Ke(4,4,e),Io=new Oe({uniforms:{tNew:{value:null},tAcc:{value:null},k:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D tNew,tAcc;uniform float k;varying vec2 vUv;void main(){gl_FragColor=mix(texture2D(tAcc,vUv),texture2D(tNew,vUv),k);}",depthTest:!1,depthWrite:!1}),Wu=new fs,Wu.add(new ut(new Le(2,2),Io)),Mm=new Gi(-1,1,1,-1,0,1),Pl=new gl,Pl.renderToScreen=!0,new ResizeObserver(Lo).observe(In),Lo(),Il(new I(0,10,0),95),Em(),Ol(),nx()}function rm(i,t){let e=new Qr(new Ga(new ze(1,1,1)),new lr({color:i,transparent:!0,opacity:t,depthTest:!1}));return e.renderOrder=30,e.visible=!1,Te.add(e),e}function ju(i,t){if(!t){i.visible=!1;return}i.scale.copy(t.getSize(new I).addScalar(.12)),i.position.copy(t.getCenter(new I)),i.visible=!0}function Lo(){let i=In.clientWidth,t=In.clientHeight;if(!i||!t)return;Jt.setPixelRatio(Ro()),Jt.setSize(i,t,!1),hn.aspect=i/t,hn.updateProjectionMatrix();let e=Math.floor(i*Ro()),n=Math.floor(t*Ro());Ji.setPixelRatio(Ro()),Ji.setSize(i,t),Gu.setSize(e,n),Ts.setSize(e,n),Po.setSize(e,n),ji()}function bm(i){let t=!!i;He.intensity=t?1.5:2.25,Hu.intensity=t?.3:.45,Te.environmentIntensity=t?.45:.5,Jt.toneMappingExposure=tt.mode==="real"?t?.86:.92:1.1}function Il(i,t){He.target.position.copy(i),He.position.copy(i).addScaledVector(Vu,220);let e=He.shadow.camera;e.left=-t,e.right=t,e.top=t,e.bottom=-t,e.near=20,e.far=480,e.updateProjectionMatrix(),He.userData.base=He.position.clone(),Jt.shadowMap.needsUpdate=!0}function Sm(i){if(li.has(i)){let e=li.get(i);return li.delete(i),li.set(i,e),e}let t=nm(i);for(Te.add(t),t.traverse(e=>{e.isMesh&&(e.userData.orig=e.userData.orig||e.material)}),li.set(i,t);li.size>3;){let[e,n]=li.entries().next().value;li.delete(e),Te.remove(n),n.traverse(s=>{s.isMesh&&(s.geometry.dispose(),s.material.map&&s.userData.role==="floor"&&s.material.map.dispose())})}return t}function Em(){let i=tt.level?ws[tt.level]:-1;for(let t of tn){let e=ws[t.id],n=bs[t.id];n.visible=!tt.level||e>=i,n.traverse(s=>{s.isMesh&&s.userData.glass&&(s.visible=tt.level!==t.id)}),Co[t.id].visible=tt.level?t.id===tt.level:tt.mode!=="real"}bs.podroof.visible=!tt.level||i<=ws.L3;for(let t of Pe)t.ext&&t.obj&&(t.obj.visible=!tt.level||ws[t.level]>=i);Do.rf.visible=!tt.level||i===0,Do.pod.visible=!tt.level||i<=ws.L3;for(let[t,e]of li)e.visible=t===tt.level;xm.visible=tt.mode==="real",To.visible=tt.mode!=="real",Ju.visible=tt.mode==="systems",Jt.shadowMap.needsUpdate=!0,ji()}function om(i,t){let e=i.userData.role,n=i.userData.orig||i.material;return tt.mode==="real"?n:t==="shell"?tt.mode==="status"?p.ghost:p.xray:t==="fit"?e==="floor"?tt.mode==="status"?p.ghostSolid:n:tt.mode==="status"?p.ghost:e==="wall"?p.xray:n:n}function Ol(){for(let i of tn)bs[i.id].traverse(t=>{t.isMesh&&(t.userData.orig=t.userData.orig||t.material,t.material=om(t,"shell"))});Do.rf.traverse(i=>{i.isMesh&&(i.userData.orig=i.userData.orig||i.material,i.material=tt.mode==="status"?p.ghost:i.userData.orig)}),Do.pod.traverse(i=>{i.isMesh&&(i.userData.orig=i.userData.orig||i.material,i.material=tt.mode==="status"?p.ghost:i.userData.orig)});for(let i of li.values())i.traverse(t=>{t.isMesh&&(t.material=om(t,"fit"))});Ku(),Te.background=tt.mode==="real"?Ao:new $t("#0b1428"),Te.fog.color.set(tt.mode==="real"?"#dfe8ef":"#0b1428"),Jt.toneMappingExposure=tt.mode==="real"?tt.level?.86:.92:1.1,Em(),Um()}function Ku(){for(let i of Pe){if(i.ii||!i.obj)continue;let t=me(i);i.obj.traverse(e=>{if(!e.isMesh)return;let n=e.userData.orig||e.material;tt.mode==="status"?e.material=p.status[t]:e.userData.role==="casing"&&tt.mode!=="real"?e.material=p.xray:e.material=n})}for(let i of Ei){let t=Iu[i];if(!t)continue;let e=new $t;t.ims.forEach(n=>{t.ids.forEach((s,r)=>{n.setColorAt(r,tt.mode==="status"?e.set(ye[me(s)]):e.set("#ffffff"))}),n.instanceColor.needsUpdate=!0,n.material=tt.mode==="status"?n.userData.sm||(n.userData.sm=new de({color:"#ffffff",emissive:"#222",roughness:.5})):n.userData.orig})}ji()}var Uo="",wm=()=>Pe.map(i=>me(i)[0]).join(""),ci=null;function Ps(i,t,e=1.15){ci={p0:hn.position.clone(),t0:Hn.target.clone(),p1:new I(...i),t1:new I(...t),s:performance.now(),d:e*1e3},Ul()}var Dl={overview:{n:"Overview",p:[108,74,132],t:[0,8,-2]},front:{n:"Front",p:[0,16,128],t:[0,15,0]},top:{n:"Top",p:[0,190,.1],t:[0,0,0]},plant:{n:"Roof plant",p:[-44,66,34],t:[-4,35,-12]},park:{n:"Car park",p:[-64,34,66],t:[-114,0,-2]}},Tm={RF:[["Chillers",[-18,-12],[16,11,18]],["Pumps",[7.5,-17.5],[6,4.5,7]]],L3:[["ICU",[0,-20.5],[6,9,14]],["Isolation rooms",[-26,-3.5],[4,6,9]],["NICU",[17.5,-3.5],[6,7,10]],["Podium roof AHUs",[-31,15],[16,10,15]],["Solar array",[24,16],[7,9,12]]],L2:[["OT-3",[-24.6,-25.6],[4.6,6.2,9]],["CSSD",[28,-20],[6,7,12]],["Recovery",[-16,16],[8,9,14]]],L1:[["Laboratory",[30,-18],[6,7,12]],["Blood bank",[22,3],[4,5,8]],["OPD clinics",[-15,25],[6,7,11]]],G:[["Security room",[0,-25.8],[2.5,6.5,8]],["MRI",[-38,-23],[5.5,6,10]],["Emergency",[30,12],[9,11,17]],["Pharmacy",[-22.5,21.5],[-2,9,9]],["X-ray",[-16.2,-24.5],[4.5,5.5,8.5]],["Lobby",[0,18],[8,8,15]]],B1:[["LV room",[-33,-23],[5,11,11]],["Generators",[-10.8,-23.3],[5,11,11]],["UPS",[6.5,-25.8],[3,8,9]],["Kitchen",[29,-19],[7,8,12]]],B2:[["Medical gas",[-34,-23.5],[4,11,10]],["Car park",[0,12],[14,9,16]]],B3:[["Pump room",[-7.5,-25],[3,10,10]],["Water tanks",[-32,-25],[8,10,14]],["Sump pit",[40.5,26],[4,5,7]]],W:[["Patient room",[-31.5+4.5*6.5,-20.5],[3.2,5,7.4]],["Nurse station",[-9.5,-12],[5,6,10]],["Corridor",[0,-12],[14,4,4]]]};function Qu(i,t=!1){let e=Ie[i],n=e.fp==="tower",s=e.y;return i==="RF"?t?{p:[-6,s+70,-11.9],t:[-6,s,-12]}:{p:[-38,s+26,22],t:[-4,s,-12]}:t?n?{p:[0,s+62,-11.9],t:[0,s,-12]}:{p:[0,s+98,.1],t:[0,s,0]}:n?{p:[34,s+46,50],t:[0,s,-12]}:{p:[50,s+74,96],t:[0,s,0]}}function Q_(i){let t=i.bbox,e=t.getCenter(new I),n=t.getSize(new I),s=Math.max(n.x,n.y,n.z,1.6),r=s*1.6+3.2,o=new I(.5,.62,.78).normalize();return e.z>20&&(o.z=-o.z*.3),i.type==="room"?{p:[e.x+n.x*.35+2,e.y+Math.max(5,s*.55),e.z+n.z*.7+4],t:[e.x,e.y-.6,e.z]}:{p:[e.x+o.x*r,e.y+o.y*r,e.z+o.z*r],t:[e.x,e.y,e.z]}}function Is(i,t=!0){if(tt.level=i,tt.sel=null,ju(Ti,null),bm(i),i){Sm(i);let e=Ie[i],n=e.fp==="tower"?{c:[0,e.y,-12],r:48}:{c:[0,e.y,0],r:62};if(Il(new I(...n.c),n.r),t){let s=Qu(i);Ps(s.p,s.t)}}else Il(new I(0,10,0),95),t&&Ps(Dl.overview.p,Dl.overview.t);Ol(),Bl(),tf(),Ai(!0),Bo(),Fm(),i==="G"&&requestAnimationFrame(()=>Pm(e=>!e.out))}function Ki(i,t=!0){let e=i&&dt[i];if(e&&e.level!==tt.level){tt.level=e.level,bm(e.level),Sm(e.level);let n=Ie[e.level];Il(new I(0,n.y,n.fp==="tower"?-12:0),n.fp==="tower"?48:62),Ol(),Bl(),tf()}if(tt.sel=i||null,ju(Ti,e?e.bbox:null),e&&t){let n=Q_(e);Ps(n.p,n.t)}Ai(!0),Bo(),ji(),Fm()}var am=new Ka,lm=new ct;function tx(){let i=[];if(tt.level)Co[tt.level].traverse(t=>{t.isMesh&&i.push(t)});else if(tt.mode!=="real")for(let t of tn)Co[t.id].traverse(e=>{e.isMesh&&i.push(e)});if(Co.ext.traverse(t=>{t.isMesh&&ex(t)&&i.push(t)}),!tt.level)for(let t of tn)bs[t.id].traverse(e=>{e.isMesh&&i.push(e)});return i}function ex(i){for(;i;){if(!i.visible)return!1;i=i.parent}return!0}function cm(i){let t=Jt.domElement.getBoundingClientRect();lm.set((i.clientX-t.left)/t.width*2-1,-(i.clientY-t.top)/t.height*2+1),am.setFromCamera(lm,hn);let e=am.intersectObjects(tx(),!1);for(let n of e){let s=n.object;if(s.userData.fcu&&n.instanceId!=null)return{asset:s.userData.fcu[n.instanceId]};if(s.userData.asset)return{asset:s.userData.asset};let r=s;for(;r&&!(r.name||"").startsWith("shell-");)r=r.parent;if(r)return{level:r.name.slice(6)}}return null}var Eo=null,hm=0;function nx(){let i=Jt.domElement;i.addEventListener("pointerdown",t=>{Eo=[t.clientX,t.clientY],In.focus({preventScroll:!0}),Ul()}),i.addEventListener("pointerup",t=>{if(!Eo)return;let e=Math.hypot(t.clientX-Eo[0],t.clientY-Eo[1]);if(Eo=null,e>(t.pointerType==="touch"?12:5))return;let n=cm(t);n&&(n.asset?Ki(n.asset):n.level&&Is(n.level))}),i.addEventListener("pointermove",t=>{if(t.pointerType!=="mouse"||t.buttons)return;let e=performance.now();if(e-hm<70)return;hm=e;let n=cm(t),s=Q("#tip");if(n&&n.asset){let r=dt[n.asset],o=me(r),a=In.getBoundingClientRect();s.hidden=!1,s.style.left=Math.min(t.clientX-a.left+14,a.width-220)+"px",s.style.top=t.clientY-a.top+14+"px",s.innerHTML=`<b>${wt(r.name)}</b><span>${wt(r.id)} \xB7 </span><span style="color:${ye[o]}">${Oo[o]}</span>`,i.style.cursor="pointer",n.asset!==tt.sel&&(ju(ti,r.bbox),ji())}else if(n&&n.level){let r=Ie[n.level],o=In.getBoundingClientRect();s.hidden=!1,s.style.left=Math.min(t.clientX-o.left+14,o.width-220)+"px",s.style.top=t.clientY-o.top+14+"px",s.innerHTML=`<b>${wt(r.name)}</b><span>${wt(r.use)}</span><span> \xB7 click to open</span>`,i.style.cursor="pointer",ti.visible&&(ti.visible=!1,ji())}else s.hidden=!0,i.style.cursor="",ti.visible&&(ti.visible=!1,ji())}),i.addEventListener("pointerleave",()=>{Q("#tip").hidden=!0,ti.visible&&(ti.visible=!1,ji())}),i.addEventListener("wheel",Ul,{passive:!0}),In.addEventListener("keydown",t=>{t.key==="Escape"&&(tt.sel?Ki(null,!1):tt.level&&Is(null))})}var ei=!0,Ll=performance.now(),Xu=0,Pn=0,Rs=hi[tt.quality].samples,Cs=!1,um=performance.now(),Lu=0,Uu=0,wo=[];function ji(){ei=!0}function Ul(){Ll=performance.now(),ei=!0}var Rl=(i,t)=>{let e=1,n=0;for(;i>0;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n};function ix(){Jt.render(Te,hn),Pn=0,Im()}function sx(){let i=Jt.domElement.width,t=Jt.domElement.height;hn.setViewOffset(i,t,Rl(Pn+1,2)-.5,Rl(Pn+1,3)-.5,i,t);let e=He.userData.base,n=new I(0,1,0),s=new I().crossVectors(Vu,n).normalize(),r=new I().crossVectors(Vu,s).normalize(),o=Rl(Pn+1,5)*Math.PI*2,a=Math.sqrt(Rl(Pn+1,7))*3.2;He.position.copy(e).addScaledVector(s,Math.cos(o)*a).addScaledVector(r,Math.sin(o)*a),Jt.shadowMap.needsUpdate=!0;let l=[Ti.visible,ti.visible];Ti.visible=!1,ti.visible=!1,Ji.render(),Ti.visible=l[0],ti.visible=l[1],Io.uniforms.tNew.value=Ji.readBuffer.texture,Io.uniforms.tAcc.value=Ts.texture,Io.uniforms.k.value=1/(Pn+1),Jt.setRenderTarget(Po),Jt.render(Wu,Mm),Jt.setRenderTarget(null),[Ts,Po]=[Po,Ts],Pl.render(Jt,null,Ts),hn.clearViewOffset(),He.position.copy(e),Pn++;let c=Q("#refine");if(c.hidden=!1,c.classList.toggle("done",Pn>=Rs),Pn>=Rs){c.innerHTML=(Cs?"Photo ready":"Full quality")+(Cs?' <button type="button" id="save-pic">Save picture</button>':""),Jt.shadowMap.needsUpdate=!0,Q("#photo").classList.remove("busy");let h=Q("#save-pic");h&&(h.onclick=rx)}else c.textContent=(Cs?"Rendering photo ":"Refining ")+Math.round(Pn/Rs*100)+"%"}function rx(){Pl.render(Jt,null,Ts);try{let i=Jt.domElement.toDataURL("image/png"),t=document.createElement("a");t.href=i,t.download="azno-hospital-twin.png",document.body.appendChild(t),t.click(),t.remove()}catch{Nl("Could not save the picture in this browser")}}function fm(){return tt.mode==="real"&&hi[tt.quality].samples>0}function Am(i){requestAnimationFrame(Am);let t=Math.min(.1,(i-um)/1e3);if(um=i,Y.paused||xo(t*Y.speed),Lu+=t,Uu+=t,Lu>.5){Lu=0;let s=wm();s!==Uo&&(Uo=s,Ku(),Bl(),zm()),Fo()}if(Uu>5&&(Uu=0,zl(),Hl()),document.hidden)return;if(ci){let s=Fl((i-ci.s)/ci.d,0,1),r=s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;hn.position.lerpVectors(ci.p0,ci.p1,r),Hn.target.lerpVectors(ci.t0,ci.t1,r),s>=1&&(ci=null),ei=!0,Ll=i}Hn.update()&&(ei=!0);let e=i-Ll<1400,n=!Cs&&tt.mode!=="status"&&(tt.level==="RF"||tt.sel&&dt[tt.sel]&&dt[tt.sel].rotors);if(n||(e||!fm())&&tt.mode!=="status"){let s=!tt.level||tt.level==="RF",r=!tt.level||tt.level==="L3"||tt.level==="RF",o=!1;if(s||r){for(let a of Pe)if(a.rotors&&a.obj.visible){for(let l of a.rotors)l.rotation.y+=t*(a.st.on?9:0);a.st.on&&(o=!0)}}o&&(e||n)&&(ei=!0)}if(tt.mode==="systems"){for(let s of Ju.children)s.material.map.offset.x-=t*.8;ei=!0}for(let s of Pe)if(s.water&&s.obj.visible){let r=s.type==="tank"?(s.st.lvl??70)/100:0,o=Math.max(.05,s.tankH*r);Math.abs(s.water.scale.y-o)>.01&&(s.water.scale.y=o,s.water.position.y=.2+o/2,ei=!0)}if(ei){let s=performance.now();ix(),ei=!1,Xu=i,ox(),e&&wo.push(performance.now()-s+t*0)}else fm()&&i-Xu>(Cs?120:700)&&Pn<Rs&&sx();if(wo.length>50){let s=wo.reduce((r,o)=>r+o,0)/wo.length;wo=[],s>30&&tt.quality!=="laptop"&&(Rm("laptop"),Nl("Switched to Laptop quality for smoother movement"))}}function ox(){Cs||(Rs=hi[tt.quality].samples);let i=Q("#refine");Pn===0&&!i.hidden&&(i.hidden=!0)}function ax(){tt.mode!=="real"&&Dm("real"),Cs=!0,Rs=Math.max(128,hi[tt.quality].samples*2),Pn=0,Xu=0,ei=!1,Ll=0,Q("#photo").classList.add("busy")}function Rm(i){tt.quality=i;try{localStorage.setItem("kh-quality",i)}catch{}let t=hi[i].shadow;He.shadow.mapSize.x!==t&&(He.shadow.mapSize.set(t,t),He.shadow.map&&(He.shadow.map.dispose(),He.shadow.map=null)),Rs=hi[i].samples,Lo(),Jt.shadowMap.needsUpdate=!0,Lm()}function Nl(i){let t=Q("#toast");t.textContent=i,t.hidden=!1,clearTimeout(Nl.t),Nl.t=setTimeout(()=>t.hidden=!0,3200)}var Tr=new je(72,16/9,.1,800),Nu=new ct,Ss=null;function lx(i){return Ss||(Ss=new ut(new Le(400,400),new de({color:"#e9ebee",roughness:.9,side:Fe})),Ss.rotation.x=Math.PI/2,Ss.visible=!1,Te.add(Ss)),i.out||i.level==="RF"?null:(Ss.position.y=Ie[i.level].y+(i.level[0]==="B"?3.62:Math.max(3.05,i.h+.35)),Ss)}function Cm(i,t=320,e=180){try{let n=Ie[i.level].y,s=new I(i.t[0]-i.p[0],0,i.t[1]-i.p[1]).normalize();Tr.position.set(i.p[0]+s.x*.4,n+i.h-.12,i.p[1]+s.z*.4),Tr.lookAt(i.t[0],n+1,i.t[1]),Tr.aspect=t/e,Tr.updateProjectionMatrix(),Tr.updateMatrixWorld();let r=Jt.getPixelRatio();Jt.getSize(Nu);let o=t/r,a=e/r;if(Jt.domElement.width<t||Jt.domElement.height<e)return null;let l=Ti.visible;Ti.visible=!1;let c=lx(i);c&&(c.visible=!0),Jt.setScissorTest(!0),Jt.setViewport(0,0,o,a),Jt.setScissor(0,0,o,a),Jt.render(Te,Tr);let h=document.createElement("canvas");h.width=t,h.height=e;let u=h.getContext("2d");return u.drawImage(Jt.domElement,0,Jt.domElement.height-e,t,e,0,0,t,e),Jt.setScissorTest(!1),Jt.setViewport(0,0,Nu.x,Nu.y),Ti.visible=l,c&&(c.visible=!1),ei=!0,i.st.fault&&(u.fillStyle="#0b1220",u.fillRect(0,0,t,e),u.fillStyle="#ff8a92",u.font="700 "+Math.round(e/9)+"px Arial",u.textAlign="center",u.fillText("NO SIGNAL",t/2,e/2)),Cu(u,t,e,i.id,i.label,Q("#clock").textContent.slice(0,8)),h}catch{return null}}var dm=new Set;function Pm(i){for(let t of Du){let e=dt[t];if(!e||dm.has(t)||!i(e))continue;let n=Cm(e);n&&(Yp(t,n,e.label,Q("#clock").textContent.slice(0,8)),dm.add(t))}}var Es=new I;function Bo(){let i=Q("#tags"),t=[];for(let n of Pe){if(!n.anchor)continue;let s=me(n);if(!(tt.level?n.level===tt.level:n.ext)&&!(tt.level==null&&(s==="warn"||s==="fault")))continue;let o=n.type!=="fcu"&&n.type!=="jetfan"&&n.type!=="lift"&&n.type!=="cctv";tt.level&&n.level===tt.level&&(o||n.id===tt.sel||s!=="ok")&&t.push(n)}let e=Pe.filter(n=>n.anchor&&(me(n)==="warn"||me(n)==="fault")&&(!tt.level||n.level===tt.level||n.ext&&ws[n.level]>=ws[tt.level]));i.innerHTML=t.map(n=>`<div class="tag${n.id===tt.sel?" sel":""}" data-id="${wt(n.id)}"><i style="background:${ye[me(n)]}"></i>${wt(tt.level?n.name:n.id)}</div>`).join("")+e.map(n=>`<div class="mk ${me(n)}" data-id="${wt(n.id)}" title="${wt(n.name)}"></div>`).join(""),Im()}function Im(){let i=In.clientWidth,t=In.clientHeight,e=[],n=[...Q("#tags").children].sort((s,r)=>pm(r)-pm(s));for(let s of n){let r=dt[s.dataset.id];if(!r||!r.anchor)continue;let o=s.classList.contains("mk");if(Es.copy(o?r.c:r.anchor),Es.project(hn),Es.z>1||Math.abs(Es.x)>1.05||Math.abs(Es.y)>1.05){s.style.display="none";continue}let l=(Es.x+1)/2*i,c=(1-Es.y)/2*t;if(!o){let h=s.offsetWidth||r.name.length*7+26,u=22,f=[l-h/2,c-u,l+h/2,c];if(e.some(d=>!(f[2]<d[0]||f[0]>d[2]||f[3]<d[1]||f[1]>d[3]))){s.style.display="none";continue}e.push(f)}s.style.display="",s.style.left=l.toFixed(1)+"px",s.style.top=c.toFixed(1)+"px"}}function pm(i){let t=dt[i.dataset.id];if(!t)return 0;if(i.classList.contains("mk"))return 100;if(t.id===tt.sel)return 90;let e=me(t);return e==="fault"?80:e==="warn"?70:["chiller","gen","tx","mdb","mri","ups","tank","ahu"].includes(t.type)?50:10}Q("#tags").addEventListener("click",i=>{let t=i.target.closest("[data-id]");t&&Ki(t.dataset.id)});function tf(){let i=Q("#views"),t=Q("#rooms");if(!tt.level)i.innerHTML='<span class="lab">View</span>'+Object.entries(Dl).map(([e,n])=>`<button type="button" data-v="${e}">${n.n}</button>`).join(""),t.hidden=!0;else{i.innerHTML=`<span class="lab">${wt(Ie[tt.level].name)}</span><button type="button" data-v="back">\u2190 Building</button><button type="button" data-v="l3d">3D</button><button type="button" data-v="plan">Plan</button>`;let e=Tm[Ei.includes(tt.level)?"W":tt.level]||[];t.hidden=!e.length,t.innerHTML='<span class="lab">Go to</span>'+e.map((n,s)=>`<button type="button" data-r="${s}">${wt(n[0])}</button>`).join("")}}Q("#views").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.v;if(e==="back")return Is(null);if(e==="l3d"||e==="plan"){let s=Qu(tt.level,e==="plan");Ps(s.p,s.t);return}let n=Dl[e];Ps(n.p,n.t)});Q("#rooms").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=Tm[Ei.includes(tt.level)?"W":tt.level],[,n,s]=e[+t.dataset.r],r=Ie[tt.level].y+1.1,o=In.clientWidth/In.clientHeight<.9?1.6:1;Ps([n[0]+s[0]*o,r+s[1]*o,n[1]+s[2]*o],[n[0],r,n[1]])});function Dm(i){tt.mode=i,Qi("#modes button").forEach(t=>t.classList.toggle("on",t.dataset.m===i)),Ol(),Bo(),qu()}function cx(){Q("#modes").innerHTML='<span class="lab">Show</span>'+[["real","Realistic"],["status","Status colours"],["xray","X-ray"],["systems","Systems"]].map(([i,t])=>`<button type="button" data-m="${i}"${i===tt.mode?' class="on"':""}>${t}</button>`).join("")}Q("#modes").addEventListener("click",i=>{let t=i.target.closest("button");t&&Dm(t.dataset.m)});function Lm(){Q("#quality").innerHTML='<span class="lab">Quality</span>'+Object.entries(hi).map(([i,t])=>`<button type="button" data-q="${i}"${i===tt.quality?' class="on"':""}>${t.n}</button>`).join("")}Q("#quality").addEventListener("click",i=>{let t=i.target.closest("button");t&&Rm(t.dataset.q)});Q("#photo").addEventListener("click",ax);function Um(){let i=tt.mode;Q("#legend").innerHTML=i==="systems"?[["#f5a524","Electrical risers"],["#4c9bff","Chilled water"],["#34d399","Domestic water"],["#b38cff","Medical gas"]].map(([t,e])=>`<span><i style="background:${t}"></i>${e}</span>`).join("")+"<span>Moving stripes show flow</span>":["ok","warn","fault","off"].map(t=>`<span><i style="background:${ye[t]}"></i>${Oo[t]}</span>`).join("")+(i==="xray"?"<span>Walls are glass, see every device</span>":i==="status"?"<span>Every device coloured by health</span>":"<span>Pulsing dot = needs attention</span>")}function Bl(){let i=t=>{let e="ok";for(let n of Pe)if(n.level===t){let s=me(n);if(s==="fault")return"fault";s==="warn"&&(e="warn")}return e};Q("#rail").innerHTML=`<button type="button" class="bld${tt.level?"":" on"}" data-l="">Building</button>`+tn.map(t=>`<button type="button" data-l="${t.id}"${t.id==="G"?' class="gnd'+(tt.level==="G"?" on":"")+'"':tt.level===t.id?' class="on"':""} title="${wt(t.name+" \xB7 "+t.use)}"><i style="background:${ye[i(t.id)]}"></i>${t.id}</button>`).join(""),typeof qu=="function"&&qu()}Q("#rail").addEventListener("click",i=>{let t=i.target.closest("button");t&&Is(t.dataset.l||null)});var As=Q("#viewer"),Nm=Q("#sheet"),$u=Q("#sh-b"),kl={},hx={levels:["Choose a floor",["rail"]],goto:["Go to",["views","rooms"]],show:["Show and quality",["modes","quality","tools","legend"]]},ux={real:"Realistic",status:"Status colours",xray:"X-ray",systems:"Systems"},No=null;function fx(i){let t=Q("#"+i);return kl[i]||(kl[i]=[t.parentNode,t.nextSibling]),t}function km(){for(let i in kl){let[t,e]=kl[i],n=Q("#"+i);n.parentNode!==t&&t.insertBefore(n,e&&e.parentNode===t?e:null)}}function dx(i){if(No===i)return Cr();km(),No=i;let[t,e]=hx[i];Q("#sh-t").textContent=t,$u.innerHTML="",e.forEach(n=>$u.appendChild(fx(n))),Nm.hidden=!1,Qi("#dock [data-s]").forEach(n=>n.classList.toggle("on",n.dataset.s===i))}function Cr(){No&&(km(),Nm.hidden=!0,No=null,Qi("#dock [data-s]").forEach(i=>i.classList.remove("on")))}function qu(){let i=t=>{let e="ok";for(let n of Pe)if(t(n)){let s=me(n);if(s==="fault")return"fault";s==="warn"&&(e="warn")}return e};Q("#dk-l").textContent=tt.level?tt.level==="RF"?"Roof":"Floor "+tt.level:"Floors",Q("#dk-dot").style.background=ye[tt.level?i(t=>t.level===tt.level):i(()=>!0)],Q("#dk-m").textContent=ux[tt.mode]||"Show"}function Fm(){let i=Q("#selchip"),t=tt.sel&&dt[tt.sel];if(!t){i.hidden=!0,As.classList.remove("has-sel");return}i.innerHTML=`<i style="background:${ye[me(t)]}"></i><b>${wt(t.name)}</b><button type="button" data-k="info">Details \u2193</button><button type="button" class="x" data-k="x" aria-label="Clear selection">\u2715</button>`,i.hidden=!1,As.classList.add("has-sel")}Q("#selchip").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;if(t.dataset.k==="x")return Ki(null,!1);let e=Q(".insp");ko.classList.contains("max")?e.scrollTop=0:e.scrollIntoView({behavior:"smooth",block:"start"})});Q("#dock").addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(t.id==="dk-fs"){Cr(),Q("#fs").click();return}dx(t.dataset.s)}});Q("#sh-x").addEventListener("click",Cr);$u.addEventListener("click",i=>{i.target.closest("button")&&setTimeout(Cr,90)});In.addEventListener("pointerdown",()=>{No&&Cr()},!0);function ef(){let i=innerWidth,t=i<1e3||matchMedia("(pointer: coarse)").matches&&i<1400||As.clientWidth<600||As.clientHeight<420;t!==As.classList.contains("compact")&&(As.classList.toggle("compact",t),t||Cr())}new ResizeObserver(ef).observe(As);addEventListener("resize",ef);ef();matchMedia("(pointer: coarse)").matches&&(Q("#hint").textContent="Drag to turn \xB7 pinch to zoom \xB7 two fingers to move");var ko=Q("#twinbox");Q("#fs").addEventListener("click",()=>{let i=!ko.classList.contains("max");ko.classList.toggle("max",i),document.body.style.overflow=i?"hidden":"",Q("#fs").textContent=i?"\u2921 Exit full screen":"\u2922 Full screen",Q("#dk-fs").textContent=i?"\u2921":"\u2922";try{i?document.documentElement.requestFullscreen?.()?.catch?.(()=>{}):document.fullscreenElement&&document.exitFullscreen()}catch{}setTimeout(Lo,80)});document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&ko.classList.contains("max")&&(ko.classList.remove("max"),document.body.style.overflow="",Q("#fs").textContent="\u2922 Full screen",Q("#dk-fs").textContent="\u2922",setTimeout(Lo,80))});var px={cctv:"\u25C9",nvr:"\u25A4",chiller:"\u2744",pump:"\u27F2",ahu:"\u224B",ef:"\u273A",solar:"\u2600",room:"\u271A",smdb:"\u26A1",fcu:"\u274B",autoclave:"\u2668",fridge:"\u2746",mri:"\u25CE",mrc:"\u2744",ct:"\u25CE",xray:"\u25CE",lift:"\u21C5",tx:"\u26A1",mdb:"\u26A1",gen:"\u26FD",ups:"\u25A4",coldroom:"\u2746",comp:"\u25CD",o2:"O\u2082",tank:"\u25A5",sump:"\u25BC",jetfan:"\u2248"};function mx(i){let t=i.st,e=n=>W(n,n<10?2:1)+" kW";switch(i.type){case"chiller":return[["State",t.on?"Running":"Standby","B"],["Cooling load",t.on?`${W(t.tr,0)} TR \xB7 ${W(t.load,0)} %`:"\u2014","B"],["Power",e(t.kw),"M"],["Efficiency",t.on?W(t.kwtr,2)+" kW/TR":"\u2014","E"],["Chilled water out / back",t.on?`${W(t.sup,1)} / ${W(t.ret,1)} \xB0C`:"\u2014","B"],["Condenser approach",t.on?W(t.cond,1)+" \xB0C":"\u2014","B"],["Current",t.on?W(t.amps,0)+" A":"\u2014","M"],["Energy today",W(t.kwh,0)+" kWh","M"]];case"pump":return i.level==="RF"?[["State",t.on?"Running":"Standby","B"],["Power",e(t.kw),"M"],["Flow",t.on?W(t.flow,0)+" L/s":"\u2014","B"],["Head",t.on?W(t.head,1)+" m":"\u2014","B"],["Vibration",t.on?W(t.vib,1)+" mm/s":"\u2014","S"],["Motor temperature",W(t.temp,0)+" \xB0C","S"],["Energy today",W(t.kwh,0)+" kWh","M"]]:i.id.startsWith("DBP")?[["State",t.on?"Running":"Standby","B"],["Speed",t.on?W(t.hz,0)+" Hz":"\u2014","B"],["Suction pressure",t.on?W(t.suct,2)+" bar":"\u2014","B"],["Discharge pressure",t.on?W(t.dis,2)+" bar":"\u2014","B"],["Vibration",t.on?W(t.vib,1)+" mm/s":"\u2014","S"],["Power",e(t.kw),"M"]]:[["State",t.on?"Running":"Ready (auto)","B"],["System pressure",W(t.press||8.1,2)+" bar","B"],...i.id==="FP-J"?[["Starts last hour",String(t.starts),"B"]]:[],["Last weekly test","Sat 12 Dec 2026 \xB7 pass","D"]];case"ahu":return[["State",t.on?"Running":"Off","B"],["Fan power",e(t.kw),"M"],["Airflow",W(t.flow,1)+" m\xB3/s","B"],["Supply air",W(t.sat,1)+" \xB0C","B"],["Final filter \u0394P",W(t.flt,0)+" Pa (change at 400)","B"],["Energy today",W(t.kwh,0)+" kWh","M"]];case"ef":return[["State",t.on?"Running":t.fault?"Tripped":"Off","B"],["Speed",W(t.rpm,0)+" rpm","B"],["Power",e(t.kw),"M"]];case"solar":return[["Output now",W(t.gen,1)+" kW","M"],["Energy today",W(Y.kwhSolar,0)+" kWh","M"],["CO\u2082 avoided today",W(Y.kwhSolar*wi().co2,0)+" kg","E"],["Performance ratio","0.82","E"]];case"room":return i.room==="ot"?[["In use",t.inUse?"Yes, surgery in progress":"No","B"],["Temperature",W(t.t,1)+" \xB0C (20\u201322)","B"],["Humidity",W(t.rh,0)+" % (40\u201360)","B"],["Pressure","+"+W(t.pa,1)+" Pa (+10 min)","B"],["Air changes",W(t.ach,0)+" /h (20 min)","B"]]:i.room==="iso"?[["Pressure",W(t.pa,1)+" Pa (\u22122.5 max)","B"],["Air changes",W(t.ach,1)+" /h (12 min)","B"],["Temperature",W(t.t,1)+" \xB0C","B"],["Patient",t.occ?"Occupied":"Empty","D"]]:[["Temperature",W(t.t,1)+" \xB0C","B"],["Humidity",W(t.rh,0)+" %","B"],["Pressure","+"+W(t.pa,1)+" Pa","B"],["Beds occupied",`${t.beds} of ${i.room==="icu"?12:6}`,"D"],["Equipment power",e(t.kw),"M"]];case"smdb":return[["Load",e(t.kw),"M"],["Current",W(t.amps,0)+" A of 400","M"],["Power factor",W(t.pf,2),"M"],["Current THD",W(t.thd,1)+" %","M"],["AZNO uplink","4G \xB7 last send "+Math.floor(Y.t%48)+" s ago","D"]];case"fcu":return[["Room temperature",W(t.t,1)+" \xB0C (set 23)","B"],["Valve",W(t.valve,0)+" % open","B"],["Fan",t.on?"Medium":"Off","B"],["Power",W(t.kw*1e3,0)+" W","E"]];case"fridge":case"coldroom":return[["Temperature",W(t.t,1)+" \xB0C","S"],["Safe range",`${i.lo} to ${i.hi} \xB0C`,"D"],["Door",i.st.fault==="bbDoor"?`Open ${Math.round(t.doorMin||0)} min`:"Closed","S"],["Compressor power",W(t.kw*1e3,0)+" W","E"],["Logger","AZNO cold-chain probe \xB7 1 min","D"]];case"mri":return[["State",t.scan?"Scanning":"Idle","B"],["Power",e(t.kw),"M"],["Helium level",W(t.he,1)+" %","B"],["Cold head water",W(dt["MRC-1"].st.sup,1)+" \xB0C","B"]];case"mrc":return[["Supply water",W(t.sup,1)+" \xB0C","B"],["Power",e(t.kw),"M"]];case"ct":case"xray":return[["State",t.scan?"Scanning":"Idle","B"],["Power",e(t.kw),"M"],["Energy today",W(t.kwh,0)+" kWh","M"]];case"lift":return[["State",t.on?"In service":"Out of service","B"],["Floor now",t.floor,"B"],["Direction",t.dir,"B"],["Trips today",W(t.trips||0,0),"B"]];case"tx":return[["Load",W(t.load,0)+" % \xB7 "+W(t.kva,0)+" kVA","M"],["Winding temperature",W(t.temp,0)+" \xB0C (alarm 130)","S"],["Losses",e(t.kw),"E"]];case"mdb":return[["Grid import",e(t.kw),"M"],["Current",W(t.amps,0)+" A","M"],["Voltage",W(t.v,0)+" V","M"],["Power factor",W(t.pf,2),"M"],["Frequency",W(t.hz,2)+" Hz","M"],["Source","Utility (generators on standby)","B"]];case"gen":return[["Mode",t.mode,"B"],["Starter battery",W(t.batt,1)+" V","B"],["Fuel",W(t.fuel,0)+" %","B"],["Coolant (heater on)",W(t.cool,0)+" \xB0C","B"],["Last test",t.lastRun,"D"]];case"ups":return[["Load",W(t.load,0)+" kW \xB7 "+W(t.pct,0)+" %","B"],["Battery",W(t.batt,0)+" %","B"],["Autonomy",W(t.auto,0)+" min","B"],["Losses",e(t.kw),"E"]];case"comp":return[["State",t.on?"Duty":"Standby","B"],["Power",e(t.kw),"M"],[i.id.startsWith("VP")?"Vacuum":"Outlet pressure",i.id.startsWith("VP")?W(dt["VP-1"].st.vac,0)+" kPa":W(dt["MGA-1"].st.press,2)+" bar","B"],["Pump temperature",W(t.temp,0)+" \xB0C","S"],["Run hours",W(t.hours,0),"B"]];case"o2":return[["Line pressure",W(t.press,2)+" bar","B"],["Cylinder bank",W(t.bank,0)+" %","B"],["Flow",W(t.flow,0)+" L/min","B"]];case"tank":return[["Level",W(t.lvl,0)+" %","S"],["Volume",W(3.6*t.lvl,0)+" m\xB3 of 360","E"],[i.id==="FT-1"?"Fire reserve":"Autonomy at today\u2019s use",i.id==="FT-1"?"Full \xB7 2 h firefighting":W(t.lvl*3.6/22,0)+" h","E"]];case"sump":return[["Pit level",W(t.lvl,0)+" %","S"],["Pump",t.on?"Running":"Waiting","B"]];case"cctv":return[["State",t.on?"Online \xB7 recording":"Offline \xB7 no video","B"],["Video","4 MP \xB7 25 frames a second","D"],["Bit rate",W(t.br,1)+" Mbps","B"],["Night vision",t.ir?"Infrared on":"Day mode","B"],["Last motion",t.mot+" s ago","B"],["Recording kept","30 days","D"]];case"nvr":return[["Cameras online",t.camOn+" / "+vo.length,"B"],["Recording",W(t.br,0)+" Mbps","B"],["Storage used",W(t.store,0)+" % of 192 TB","B"],["Recording kept","30 days","D"],["Power",W(t.kw,2)+" kW","M"]];case"jetfan":return[["CO level",W(t.co,0)+" ppm","S"],["Stage",["","Low","Medium","High"][t.stage],"B"],["Power",e(t.kw),"M"]];case"autoclave":return[["Cycle",t.cycle,"B"],["Chamber",W(t.temp,0)+" \xB0C \xB7 "+W(t.press,1)+" bar","B"],["Power",e(t.kw),"M"]]}return[]}function gx(i){let t=(r,o,a)=>`<button type="button" class="btn${a?" on":""}" data-ctl="${o}">${r}</button>`,e=i.st,n=e.manual;if(!["chiller","ahu","ef","fcu"].includes(i.type)&&!(i.type==="pump"&&i.level==="RF"))return'<div class="ctl-note">Monitoring only for this device.</div>';let s=t("On","on",n?n.on:e.on)+t("Off","off",n?!n.on:!e.on)+(n?t("Back to auto","auto"):"");return i.type==="chiller"&&(s+=t("Water \u22120.5 \xB0C","set:-0.5")+t("Water +0.5 \xB0C","set:0.5")),i.st.fault==="ef2Fail"&&(s+=t("Reset overload","reset")),`<div class="ctl">${s}</div><div class="ctl-note">${i.type==="chiller"?"Chilled water set to "+W(Y.chwSet,1)+" \xB0C. ":""}Simulated. Needs BMS write access in a real site.</div>`}function vx(i,t){if(!i||i.length<2)return'<div class="ctl-note">Collecting history\u2026</div>';let e=300,n=60,s=Math.min(...i),r=Math.max(...i),o=r-s||1,l="M"+i.map((c,h)=>[h/(i.length-1)*e,n-5-(c-s)/o*(n-12)]).map(c=>c[0].toFixed(1)+","+c[1].toFixed(1)).join("L");return`<svg viewBox="0 0 ${e} ${n}" preserveAspectRatio="none"><path d="${l}L${e},${n}L0,${n}Z" fill="${t}" fill-opacity=".14"/><path d="${l}" fill="none" stroke="${t}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}var mm=i=>{let t=dt[i];return t?`<button type="button" data-go="${wt(i)}"><i style="background:${ye[me(t)]}"></i>${wt(i)}</button>`:`<span>${wt(i)}</span>`},Ar="",ku="",yx=[["Power","Power"],["Chilled water","Chilled water"],["Air","Air handling"],["Clinical","Clinical rooms"],["Cold chain","Cold chain"],["Medical gas","Medical gas"],["Water","Water"],["Fire","Fire"],["Medical","Imaging"],["Vertical transport","Lifts"],["Car park ventilation","Car park air"],["Security","Security"]];function Ai(i){let t=Q("#insp"),e=tt.sel&&dt[tt.sel];if(!e&&!tt.level){if(!i&&Ar==="bld"){vm();return}Ar="bld",t.innerHTML=`<div class="ih"><div class="ico">\u271A</div><div><h3>Hospital Analytics</h3><p>Demo hospital \xB7 12 levels \xB7 ${Pe.length} monitored assets</p></div></div>
      <div class="sec"><h4>Systems</h4><div class="sysg" id="sysg"></div></div>
      <div class="sec"><h4>Needs attention</h4><div id="issues"></div></div>
      <div class="sec"><h4>Levels</h4><div id="lvls"></div></div>`,vm();return}if(!e){if(!i&&Ar==="lvl"+tt.level){Fu();return}Ar="lvl"+tt.level;let d=Ie[tt.level];t.innerHTML=`<div class="ih"><div class="ico">\u25A6</div><div><h3>${wt(d.name)}</h3><p>${wt(d.use)}</p></div><button type="button" class="x" data-back aria-label="Back to building">\u2715</button></div>
      <div class="sec"><table class="rd"><tbody id="lvl-k"></tbody></table></div><div class="sec"><input class="search" id="lq" type="search" placeholder="Find a device on ${wt(d.id)}" aria-label="Find a device" style="width:100%;background:var(--card2);border:1px solid var(--line2);border-radius:10px;padding:8px 11px;font-size:16px;color:var(--ink)"></div><div id="lvl-list"></div>`,Q("#lq").addEventListener("input",Fu),Fu();return}let n=me(e);(i||Ar!==e.id)&&(Ar=e.id,t.innerHTML=`<div class="ih"><div class="ico">${px[e.type]||"\u2022"}</div><div><h3>${wt(e.name)}</h3><p>${wt(e.id)} \xB7 ${wt(Ie[e.level].name)} \xB7 ${wt(e.make)}</p></div><button type="button" class="x" data-back aria-label="Back">\u2715</button></div>
      <div style="margin-top:10px" id="i-chip"></div><div class="hb">Health <div class="bar"><i id="i-hb"></i></div><b id="i-h"></b></div><div id="i-diag"></div>
      ${e.type==="cctv"?'<div class="sec"><h4>Camera view \xB7 still picture</h4><div class="camv" id="i-cam"><span>Taking picture\u2026</span></div></div>':""}
      <div class="sec"><h4>Live readings</h4><table class="rd"><tbody id="i-rd"></tbody></table></div>
      <div class="sec"><h4 id="i-sp-h">Trend, last 90 minutes</h4><div class="spark" id="i-sp"></div></div>
      <div class="sec"><h4>Control \xB7 Level 3 demo</h4><div id="i-ctl"></div></div>
      <div class="sec"><h4>Fed by</h4><div class="links" id="i-in"></div></div>
      <div class="sec"><h4>Feeds \xB7 what a fault affects</h4><div class="links" id="i-out"></div></div>
      <div class="sec"><h4>Register data</h4><dl class="kv"><dt>Make</dt><dd>${wt(e.make)}</dd><dt>Model</dt><dd>${wt(e.model||"\u2014")}</dd><dt>Rating</dt><dd>${wt(e.rating)}</dd><dt>System</dt><dd>${wt(e.sys)}</dd><dt>Location</dt><dd>${wt(Ie[e.level].name)}${e.room?" \xB7 room "+wt(e.room):""}</dd><dt>Installed</dt><dd>${wt(e.inst)}</dd><dt>Last service</dt><dd>${wt(e.svc)}</dd><dt>IFC class</dt><dd>${wt(_x[e.type]||"IfcBuildingElementProxy")}</dd></dl></div>`,ku="",e.type==="cctv"&&requestAnimationFrame(()=>{let d=Q("#i-cam");if(!d)return;let v=Cm(e,480,270);v&&(d.innerHTML="",d.appendChild(v))})),Q("#i-chip").innerHTML=Zu(n)+(e.st.manual?' <span class="chip st-off">Manual</span>':"");let s=Math.round(e.st.health);Q("#i-h").textContent=s+" / 100";let r=Q("#i-hb");r.style.width=s+"%",r.style.background=s>80?ye.ok:s>50?ye.warn:ye.fault,Q("#i-rd").innerHTML=mx(e).map(d=>`<tr><td>${wt(d[0])}</td><td>${wt(d[1])}</td><td>${zu(d[2])}</td></tr>`).join(""),Q("#i-sp-h").textContent={fridge:"Temperature, last 90 min",coldroom:"Temperature, last 90 min",fcu:"Room temperature, last 90 min",room:"Pressure, last 90 min",tank:"Level, last 90 min"}[e.type]||"Power, last 90 min",Q("#i-sp").innerHTML=vx(e.st.hist,ye[n==="off"?"ok":n]);let o=e.st.fault&&Ms[e.st.fault],a=o&&Y.alarms.find(d=>d.key===e.st.fault&&d.state!=="closed"),l=!o&&e.st.derived?`<div class="diag ${e.st.derived}"><h4>${e.type==="room"?"Room out of safe pressure":"Out of safe range"}</h4><p>${e.type==="room"?`Pressure ${W(e.st.pa,1)} Pa. Caused upstream: `:"Check the unit. "}${e.type==="room"?gm("EF-2"):""}</p></div>`:"",c=o?`<div class="diag ${o.sev}"><h4>${wt(o.title)}</h4><p>${wt(o.text(e))}</p><dl><dt>Likely cause</dt><dd>${wt(o.cause)}</dd><dt>Do this</dt><dd>${wt(o.act)}</dd><dt>Also affects</dt><dd>${o.aff.map(d=>dt[d]?gm(d):wt(d)).join(", ")}</dd>${o.kwhDay?`<dt>Cost of waiting</dt><dd>about ${W(o.kwhDay,0)} kWh, ${Cl(o.kwhDay*wi().tariff)} a day</dd>`:""}</dl>${o.note?`<div class="note">${wt(o.note)}</div>`:""}<div class="acts">${a?Om(a):""}</div></div>`:l,h=Q("#i-diag"),u=c.replace(/[\d.,−-]+/g,"");(h.dataset.s!==u||o&&h.querySelector("p")&&h.querySelector("p").textContent!==o.text(e))&&(h.dataset.s=u,h.innerHTML=c);let f=[e.st.on,!!e.st.manual,Y.chwSet,e.st.fault].join();f!==ku&&(ku=f,Q("#i-ctl").innerHTML=gx(e)),Q("#i-in").innerHTML=e.fedBy.map(mm).join("")||"<span>\u2014</span>",Q("#i-out").innerHTML=e.feeds.map(mm).join("")||"<span>\u2014</span>"}var gm=i=>`<button type="button" class="btn" style="padding:1px 8px;font-size:12.5px" data-go="${wt(i)}">${wt(i)}</button>`,_x={cctv:"IfcAudioVisualAppliance",nvr:"IfcCommunicationsAppliance",chiller:"IfcChiller",pump:"IfcPump",ahu:"IfcUnitaryEquipment",ef:"IfcFan",solar:"IfcSolarDevice",room:"IfcSpace",smdb:"IfcElectricDistributionBoard",fcu:"IfcUnitaryEquipment",autoclave:"IfcMedicalDevice",fridge:"IfcElectricAppliance",mri:"IfcMedicalDevice",mrc:"IfcChiller",ct:"IfcMedicalDevice",xray:"IfcMedicalDevice",lift:"IfcTransportElement",tx:"IfcTransformer",mdb:"IfcElectricDistributionBoard",gen:"IfcElectricGenerator",ups:"IfcElectricFlowStorageDevice",coldroom:"IfcEvaporator",comp:"IfcCompressor",o2:"IfcTank",tank:"IfcTank",sump:"IfcPump",jetfan:"IfcFan"};function vm(){let i=Q("#sysg");if(!i)return;i.innerHTML=yx.map(([e,n])=>{let s=Pe.filter(a=>a.sys===e),r="ok",o=null;for(let a of s){let l=me(a);if(l==="fault"){r="fault",o=a;break}l==="warn"&&r!=="fault"&&(r="warn",o=o||a)}return`<button type="button" data-go="${wt((o||s[0]).id)}"><i style="background:${ye[r]}"></i><span><b>${n}</b><small>${s.length} assets \xB7 ${Oo[r]}</small></span></button>`}).join("");let t=Y.alarms.filter(e=>e.state!=="closed");Q("#issues").innerHTML=t.length?t.map(e=>`<button type="button" class="arow" data-go="${wt(e.asset)}"><i style="background:${ye[e.sev]}"></i><span class="n">${wt(e.title)}</span><span class="w">${wt(Ie[dt[e.asset].level].id)}</span></button>`).join(""):'<div class="ctl-note">Nothing open. All systems normal.</div>',Q("#lvls").innerHTML=tn.map(e=>{let n=Pe.filter(o=>o.level===e.id),s=n.filter(o=>me(o)==="fault").length,r=n.filter(o=>me(o)==="warn").length;return`<button type="button" class="arow" data-lv="${e.id}"><i style="background:${s?ye.fault:r?ye.warn:ye.ok}"></i><span class="n"><b>${e.id}</b> \xB7 ${wt(e.use)}</span><span class="w">${n.length}</span></button>`}).join("")}function Fu(){let i=Q("#lvl-k");if(!i)return;let t=Ie[tt.level],e=dt["SMDB-"+tt.level],n=Pe.filter(l=>l.level===tt.level);i.innerHTML=`<tr><td>Electrical load</td><td>${tt.level==="RF"?W(Y.plantKw,0)+" kW (from MDB)":e?W(e.st.kw,1)+" kW":"\u2014"}</td><td>${zu("M")}</td></tr><tr><td>Assets</td><td>${n.length} \xB7 ${n.filter(l=>me(l)==="fault").length} fault \xB7 ${n.filter(l=>me(l)==="warn").length} warning</td><td>${zu("D")}</td></tr>`;let s=(Q("#lq")?.value||"").toLowerCase(),r={};for(let l of n)s&&!(l.name+" "+l.id).toLowerCase().includes(s)||(r[l.sys]=r[l.sys]||[]).push(l);let o=JSON.stringify(Object.keys(r))+s+n.length,a=Q("#lvl-list");a.dataset.s!==o&&(a.dataset.s=o,a.innerHTML=Object.entries(r).map(([l,c])=>`<div class="grp"><h5>${wt(l)}</h5>${c.map(h=>`<button type="button" class="arow" data-go="${wt(h.id)}"><i data-d></i><span class="n">${wt(h.type==="fcu"?"Room "+h.room+" fan coil":h.name)}</span><span class="w" data-w></span></button>`).join("")}</div>`).join("")||'<div class="ctl-note">No device matches that.</div>'),a.querySelectorAll(".arow").forEach(l=>{let c=dt[l.dataset.go],h=me(c);l.querySelector("[data-d]").style.background=ye[h],l.querySelector("[data-w]").textContent=h==="warn"||h==="fault"?Oo[h]:c.type==="fcu"?W(c.st.t,1)+" \xB0C":c.type==="fridge"||c.type==="coldroom"?W(c.st.t,1)+" \xB0C":c.type==="room"?W(c.st.pa,1)+" Pa":c.type==="tank"?W(c.st.lvl,0)+" %":c.st.kw>.01?W(c.st.kw,1)+" kW":c.st.on===!1?"Standby":"\u2014"})}Q("#insp").addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t){Ki(t.dataset.go);return}let e=i.target.closest("[data-lv]");if(e){Is(e.dataset.lv);return}if(i.target.closest("[data-back]")){if(tt.sel){Ki(null,!1);let r=Qu(tt.level);Ps(r.p,r.t)}else Is(null);return}let n=i.target.closest("[data-ctl]");if(n){let r=dt[tt.sel],[o,a]=n.dataset.ctl.split(":");o==="on"?r.st.manual={on:!0}:o==="off"?r.st.manual={on:!1}:o==="auto"?r.st.manual=null:o==="set"?Y.chwSet=Fl(Y.chwSet+ +a,5.5,9):o==="reset"&&_o("ef2Fail",!1),xo(1),Ai();return}let s=i.target.closest("[data-al]");s&&(vu(s.dataset.al,s.dataset.do),Rr="",nf(),Ai(!0))});function Om(i){return i.state==="open"?`<button type="button" class="btn p" data-al="${i.id}" data-do="wo">Create work order</button><button type="button" class="btn" data-al="${i.id}" data-do="fix">Mark fixed</button>`:i.state==="wo"?`<span class="chip st-off">WO-${i.wo} \xB7 FM technician</span><button type="button" class="btn" data-al="${i.id}" data-do="fix">Mark fixed</button>`:""}function xx(){let i=Y.kwhGrid,t=Y.alarms.filter(l=>l.state!=="closed"),n=["OT-1","OT-2","OT-3","OT-4","OT-5","OT-6","ISO-1","ISO-2","ISO-3","ISO-4","ICU-1","NICU-1"].map(l=>dt[l]).filter(l=>me(l)==="ok").length,s=yo,r=s.filter(l=>me(l)==="ok").length,o=Y.plantKw/Math.max(1,Y.chLoadTR),a=[["Grid load now",W(Y.grid/1e3,2)+" MW",`Solar ${W(Y.cat.solar,0)} kW \xB7 total ${W(Y.total/1e3,2)} MW`],["Energy today",W(i/1e3,2)+" MWh",Y.yday?"Yesterday "+W(Y.yday/1e3,1)+" MWh":"since midnight"],["Cost today",Cl(i*wi().tariff),wi().loc],["CO\u2082 today",W(i*wi().co2/1e3,2)+" t",W(wi().co2,2)+" kg per kWh"],["Chiller plant",W(o,2)+" kW/TR",W(Y.chLoadTR,0)+" TR cooling now"],["Critical rooms OK",n+" / 12","theatres, isolation, ICU, NICU",n<12?"fault":"ok"],["Cold chain OK",r+" / "+s.length,"fridges and cold rooms",r<s.length?"fault":"ok"],["Open alarms",String(t.length),t.filter(l=>l.sev==="fault").length+" fault \xB7 "+t.filter(l=>l.sev==="warn").length+" warning",t.some(l=>l.sev==="fault")?"fault":t.length?"warn":"ok"]];Q("#kpis").innerHTML=a.map(l=>`<div class="card kpi"><div class="l">${l[0]}</div><div class="v"${l[3]&&l[3]!=="ok"?` style="color:${ye[l[3]]}"`:""}>${wt(l[1])}</div><div class="s">${wt(l[2])}</div></div>`).join("")}function Mx(){let i=["OT-1","OT-2","OT-3","OT-4","OT-5","OT-6","ISO-1","ISO-2","ISO-3","ISO-4","ICU-1","NICU-1"].map(n=>dt[n]),t=(n,s)=>`<span class="${s?"bad-v":""}">${n}</span>`,e=0;Q("#crit-t").innerHTML="<thead><tr><th>Room</th><th>Status</th><th>Temperature</th><th>Humidity</th><th>Pressure</th><th>Air changes</th><th>In use</th></tr></thead><tbody>"+i.map(n=>{let s=n.st,r=me(n);r!=="ok"&&e++;let o=n.room==="ot",a=n.room==="iso";return`<tr data-go="${n.id}"><td>${wt(n.name)}</td><td>${Zu(r)}</td><td>${W(s.t,1)} \xB0C</td><td>${s.rh!=null?W(s.rh,0)+" %":"\u2014"}</td><td>${t((s.pa>0?"+":"")+W(s.pa,1)+" Pa",o?s.pa<10:a?s.pa>-2.5:!1)} <span class="lim">${o?"\u2265 +10":a?"\u2264 \u22122.5":"+5"}</span></td><td>${s.ach!=null?t(W(s.ach,0),o?s.ach<20:a?s.ach<12:!1):"\u2014"}</td><td>${o?s.inUse?"Surgery":"Idle":a?s.occ?"Patient":"Empty":s.beds+" beds"}</td></tr>`}).join("")+"</tbody>",Q("#crit-sum").textContent=e?e+" room"+(e>1?"s":"")+" out of limits":"All 12 rooms within limits"}function bx(){let i=yo.map(e=>e.id),t=0;Q("#cold-g").innerHTML=i.map(e=>{let n=dt[e],s=me(n);s!=="ok"&&t++;let r=n.lo-4,o=n.hi+4,a=l=>Fl((l-r)/(o-r)*100,0,100);return`<button type="button" data-go="${e}"><div class="n"><i style="background:${ye[s]}"></i>${wt(n.name)}</div><div class="t"${s!=="ok"?` style="color:${ye[s]}"`:""}>${W(n.st.t,1)} \xB0C</div><div class="r">${wt(Ie[n.level].id)} \xB7 safe ${n.lo} to ${n.hi} \xB0C</div><div class="band"><b style="left:${a(n.lo)}%;right:${100-a(n.hi)}%"></b><u style="left:${a(n.st.t)}%"></u></div></button>`}).join(""),Q("#cold-sum").textContent=t?t+" unit"+(t>1?"s":"")+" out of range":"All "+yo.length+" units in range"}function Sx(){let i=["CH-1","CH-2","CH-3"].map(e=>dt[e]),t=Y.plantKw/Math.max(1,Y.chLoadTR);Q("#plant-g").innerHTML=`<div class="plant-k"><span>Cooling now<b>${W(Y.chLoadTR,0)} TR</b></span><span>Plant power<b>${W(Y.plantKw,0)} kW</b></span><span>Plant efficiency<b>${W(t,2)} kW/TR</b></span><span>Chilled water<b>${W(Y.chwSet,1)} \xB0C out</b></span><span>Outdoor<b>${W(Y.Tout,1)} \xB0C</b></span></div>
  <div class="chs">${i.map(e=>`<button type="button" data-go="${e.id}"><div class="n"><i style="background:${ye[me(e)]}"></i>${e.name}</div><div class="big">${e.st.on?W(e.st.kw,0):"\u2014"} <small>${e.st.on?"kW":"standby"}</small></div><dl><dt>Load</dt><dd>${e.st.on?W(e.st.load,0)+" %":"\u2014"}</dd><dt>kW/TR</dt><dd${e.st.fault?' style="color:var(--warn)"':""}>${e.st.on?W(e.st.kwtr,2):"\u2014"}</dd><dt>Out / back</dt><dd>${e.st.on?W(e.st.sup,1)+" / "+W(e.st.ret,1):"\u2014"}</dd></dl></button>`).join("")}</div>
  <div class="pumps">${["CHWP-1","CHWP-2","CHWP-3","CHWP-4"].map(e=>{let n=dt[e];return`<button type="button" data-go="${e}"><b><i style="background:${ye[me(n)]}"></i>${e}</b><span>${n.st.on?W(n.st.flow,0)+" L/s \xB7 "+W(n.st.kw,0)+" kW":"Standby"}</span><span>vib ${n.st.on?W(n.st.vib,1):"\u2014"} mm/s</span></button>`}).join("")}</div>`,Q("#plant-sum").textContent=i.filter(e=>e.st.on).length+" of 3 chillers running"}function Ex(){let i=(r,o,a,l,c)=>`<div class="meter" data-go="${l}"><span>${r}</span><b>${o}</b><div class="bar"><i style="width:${Fl(a,0,100).toFixed(0)}%;${c?"background:"+c:""}"></i></div></div>`,t=["TX-1","TX-2"].map(r=>dt[r]),e=["GEN-1","GEN-2","GEN-3","GEN-4"].map(r=>dt[r]),n=["UPS-1","UPS-2","UPS-3"].map(r=>dt[r]),s=e.reduce((r,o)=>r.st.fuel<o.st.fuel?r:o);Q("#power-g").innerHTML=`<div class="blk"><h3>Utility and transformers</h3>${t.map(r=>i(r.id+" load",W(r.st.load,0)+" % \xB7 "+W(r.st.temp,0)+" \xB0C",r.st.load,r.id,me(r)!=="ok"?ye.warn:"")).join("")}${i("MDB import",W(Y.grid,0)+" kW",Y.grid/4e3*100,"MDB-01")}${i("Solar now",W(Y.cat.solar,0)+" kW",Y.cat.solar/7.6*100,"PV-1","#f2c94c")}</div>
  <div class="blk"><h3>Backup power</h3>${e.map(r=>i(r.id+" battery",W(r.st.batt,1)+" V",(r.st.batt-20)/8*100,r.id,r.st.batt<24.5?ye.warn:ye.ok)).join("")}${i("Lowest fuel ("+s.id+")",W(s.st.fuel,0)+" %",s.st.fuel,s.id)}${n.map(r=>i(r.id+" load",W(r.st.pct,0)+" % \xB7 "+W(r.st.auto,0)+" min",r.st.pct,r.id)).join("")}</div>
  <div class="blk"><h3>Medical gas</h3>${i("Oxygen line",W(dt["O2M-1"].st.press,2)+" bar",dt["O2M-1"].st.press/5*100,"O2M-1","#7fd3ff")}${i("Oxygen bank",W(dt["O2M-1"].st.bank,0)+" %",dt["O2M-1"].st.bank,"O2M-1","#7fd3ff")}${i("Medical air",W(dt["MGA-1"].st.press,2)+" bar",dt["MGA-1"].st.press/5*100,"MGA-1","#b38cff")}${i("Vacuum",W(dt["VP-1"].st.vac,0)+" kPa",-dt["VP-1"].st.vac/80*100,"VP-1",me(dt["VP-1"])!=="ok"?ye.warn:"#b38cff")}</div>
  <div class="blk"><h3>Water and fire</h3>${i("Domestic tank",W(dt["DT-1"].st.lvl,0)+" %",dt["DT-1"].st.lvl,"DT-1","#34d399")}${i("Fire tank",W(dt["FT-1"].st.lvl,0)+" %",dt["FT-1"].st.lvl,"FT-1","#f25560")}${i("Booster pressure",W(dt["DBP-1"].st.dis,1)+" bar",dt["DBP-1"].st.dis/8*100,"DBP-2",me(dt["DBP-2"])!=="ok"?ye.warn:"#34d399")}${i("Sprinkler pressure",W(dt["FP-J"].st.press,1)+" bar",dt["FP-J"].st.press/10*100,"FP-J",me(dt["FP-J"])!=="ok"?ye.warn:"#f25560")}</div>`}function wx(){let i=tn.map(e=>[e.id,e.id==="RF"?Y.plantKw:dt["SMDB-"+e.id]?.st.kw||0]),t=Math.max(...i.map(e=>e[1]),1);Q("#floors").innerHTML=i.map(([e,n])=>{let s=Pe.filter(r=>r.level===e).reduce((r,o)=>{let a=me(o);return a==="fault"||r==="fault"?"fault":a==="warn"||r==="warn"?"warn":"ok"},"ok");return`<div class="frow" data-lv="${e}"><span class="n"><i style="background:${ye[s]}"></i>${e} <span style="color:var(--mut);font-size:12px">${e==="RF"?"chillers":""}</span></span><div class="bar"><i style="width:${(n/t*100).toFixed(1)}%"></i></div><span class="v">${W(n,0)} kW</span></div>`}).join("")}var Rr="";function nf(){let i=Y.alarms.map(s=>s.id+s.state).join()+tt.region;if(i===Rr)return;Rr=i;let t=Y.alarms.filter(s=>s.state!=="closed"),e=Y.alarms.filter(s=>s.state==="closed").slice(0,4);Q("#al-count").textContent=t.length+" open";let n=s=>{let r=dt[s.asset];return`<div class="alarm${s.state==="closed"?" closed":""}"><i class="dot" style="background:${s.state==="closed"?ye.off:ye[s.sev]}"></i><div><h4>${wt(s.title)}</h4><p>${wt(r.name)} \xB7 ${wt(r.id)} \xB7 ${wt(Ie[r.level].name)} \xB7 raised ${Bu(s.t)}${s.state==="closed"?" \xB7 "+wt(s.how||"Fixed")+" "+Bu(s.closedAt):""}</p></div><div class="acts"><button type="button" class="btn" data-go3="${wt(s.asset)}">View in 3D</button>${Om(s)}</div></div>`};Q("#alarm-l").innerHTML=(t.length?t.map(n).join(""):'<div class="empty">No open alarms. Everything is running normally.</div>')+e.map(n).join("")}Q("#alarm-l").addEventListener("click",i=>{let t=i.target.closest("[data-go3]");if(t){Ki(t.dataset.go3),Q("#twinbox").scrollIntoView({behavior:"smooth",block:"start"});return}let e=i.target.closest("[data-al]");e&&(vu(e.dataset.al,e.dataset.do),Rr="",nf(),Ai(!0))});for(let i of["#crit-t","#cold-g","#plant-g","#power-g","#floors","#reg"])Q(i).addEventListener("click",t=>{let e=t.target.closest("[data-go]");if(e){Ki(e.dataset.go),Q("#twinbox").scrollIntoView({behavior:"smooth",block:"start"});return}let n=t.target.closest("[data-lv]");n&&(Is(n.dataset.lv),Q("#twinbox").scrollIntoView({behavior:"smooth",block:"start"}))});Q("#bell").addEventListener("click",()=>Q("#alarms").scrollIntoView({behavior:"smooth",block:"start"}));var Yu=[["plant","Chiller plant","#4c9bff"],["air","AHUs, FCUs, fans","#38c6d9"],["light","Lighting","#f2c94c"],["med","Medical and small power","#b38cff"],["other","Kitchen, pumps, lifts, other","#ff8f6b"]];function zl(){let i=Q("#prof"),t=i.clientWidth,e=i.clientHeight;if(!t)return;let n={l:46,r:12,t:14,b:28},s=t-n.l-n.r,r=e-n.t-n.b,o=Y.prof,a=o.map(m=>Yu.reduce((w,E)=>w+m[E[0]],0)),l=Math.max(2e3,Math.ceil(Math.max(0,...a)/500)*500+500),c=l<=3e3?500:1e3,h=m=>n.l+m/86400*s,u=m=>n.t+r-m/l*r,f="";for(let m=0;m<=l;m+=c)f+=`<line x1="${n.l}" x2="${t-n.r}" y1="${u(m)}" y2="${u(m)}" stroke="#1d2f53"/><text x="${n.l-7}" y="${u(m)+4}" fill="#8b9cbf" font-size="12" text-anchor="end">${m>=1e3?m/1e3+"k":m}</text>`;for(let m=0;m<=24;m+=t<520?6:3)f+=`<text x="${h(m*3600)}" y="${e-8}" fill="#8b9cbf" font-size="12" text-anchor="middle">${String(m).padStart(2,"0")}:00</text>`;let d="";if(o.length>1){let m=o.map(()=>0);for(let[E,,M]of Yu){let U=o.map((_,T)=>m[T]+_[E]),C="M"+o.map((_,T)=>h(_.t).toFixed(1)+","+u(U[T]).toFixed(1)).join("L");for(let _=o.length-1;_>=0;_--)C+="L"+h(o[_].t).toFixed(1)+","+u(m[_]).toFixed(1);d+=`<path d="${C}Z" fill="${M}" fill-opacity=".8"/>`,m=U}let w="M"+o.map(E=>h(E.t).toFixed(1)+","+u(E.solar).toFixed(1)).join("L");d+=`<path d="${w}" fill="none" stroke="#fff2a8" stroke-width="2" stroke-dasharray="4 3"/>`}let v=h(Y.t),y=0,g=0;a.forEach((m,w)=>{m>y&&(y=m,g=o[w].t)}),i.innerHTML=`<svg viewBox="0 0 ${t} ${e}">${f}<text x="${n.l-7}" y="${n.t-3}" fill="#8b9cbf" font-size="12" text-anchor="end">kW</text>${d}<line x1="${v}" x2="${v}" y1="${n.t}" y2="${n.t+r}" stroke="#cfe0ff" stroke-dasharray="3 4"/><text x="${Math.min(v+6,t-40)}" y="${n.t+12}" fill="#cfe0ff" font-size="12">now</text></svg>`,Q("#peak-note").textContent=y?"Peak so far "+W(y,0)+" kW at "+Bu(g):""}Q("#prof-lg").innerHTML=Yu.map(([,i,t])=>`<span><i style="background:${t}"></i>${i}</span>`).join("")+'<span><i style="background:none;border-top:2px dashed #fff2a8;border-radius:0;height:0;width:14px"></i>Solar</span>';new ResizeObserver(()=>zl()).observe(Q("#prof"));var Tx={UAE:{coil:1500,vfd:38e3,led:52e3,ot:9e3,pv:52e4},IN:{coil:3e4,vfd:8e5,led:11e5,ot:18e4,pv:9e6}};function Bm(){Q("#wi").innerHTML=`<div class="wi-c"><div class="rng"><div><span>Chilled water temperature</span><b id="wi-set-v"></b></div><input type="range" id="wi-set" min="6" max="9" step=".5" value="7.5" aria-label="Chilled water temperature"></div>
   <label><input type="checkbox" id="wi-coil" checked><span>Wash chiller 2 condenser coil<small>One service visit</small></span></label>
   <label><input type="checkbox" id="wi-ot" checked><span>Night setback for idle theatres<small>4 of 6 OT airflows to 50 % from 21:00 to 07:00</small></span></label>
   <label><input type="checkbox" id="wi-vfd"><span>Variable speed drives on chilled water pumps<small>4 \xD7 37 kW drives</small></span></label>
   <label><input type="checkbox" id="wi-led"><span>LED retrofit in basements and back-of-house<small>About 1,400 fittings</small></span></label>
   <label><input type="checkbox" id="wi-pv"><span>Add 200 kWp solar on the car park<small>Shade structures</small></span></label></div>
   <div><div class="wi-tot"><div><span>Saved per month</span><b id="wi-rs"></b></div><div><span>Energy saved</span><b id="wi-kwh"></b></div><div><span>CO\u2082 avoided</span><b id="wi-co2"></b></div></div><div id="wi-rows"></div><div class="wi-note">Estimates from the twin's model of today's loads. Payback = cost \xF7 monthly saving. Prices are rough demo values.</div></div>`,Qi("#wi input").forEach(i=>i.addEventListener("input",Hl))}function Hl(){if(!Q("#wi-set"))return;let i=+Q("#wi-set").value;Q("#wi-set-v").textContent=W(i,1)+" \xB0C";let t=Tx[tt.region],e=wi().tariff,n=24*545*1.05*.62,s=n*.92,r=[["Chilled water at "+W(i,1)+" \xB0C",(i-6.7)*.03*s*30,0],["Wash chiller 2 coil",Q("#wi-coil").checked&&Y.scen.ch2Foul?640*30:0,t.coil,Y.scen.ch2Foul?"":"coil is clean now"],["OT night setback",Q("#wi-ot").checked?455*30:0,t.ot],["VSDs on chilled water pumps",Q("#wi-vfd").checked?730*30:0,t.vfd],["LED retrofit",Q("#wi-led").checked?260*30:0,t.led],["200 kWp car park solar",Q("#wi-pv").checked?1050*30:0,t.pv]],o=r.reduce((l,c)=>l+c[1],0),a=Math.max(1,...r.map(l=>Math.abs(l[1])));Q("#wi-rs").textContent=Cl(o*e),Q("#wi-kwh").textContent=W(o/1e3,1)+" MWh",Q("#wi-co2").textContent=W(o*wi().co2/1e3,1)+" t",Q("#wi-rows").innerHTML=r.map(([l,c,h,u])=>{let f=c*e,d=h&&f>0?h/f:0;return`<div class="wrow"><span>${wt(l)}${u&&!c?`<small style="display:block;color:var(--mut);font-size:12px">${wt(u)}</small>`:""}</span><div class="bar"><i style="width:${(Math.abs(c)/a*100).toFixed(1)}%;${c<0?"background:var(--bad)":""}"></i></div><span class="v">${c<0?"\u2212":""}${Cl(Math.abs(f))}/mo<small>${c?W(c/1e3,1)+" MWh":"\u2014"}${d?" \xB7 payback "+(d<1?"< 1":W(d,0))+" mo":""}</small></span></div>`}).join("")}function Ax(){Q("#reg-l").innerHTML='<option value="">All levels</option>'+tn.map(i=>`<option value="${i.id}">${wt(i.name)}</option>`).join(""),Q("#reg-l").addEventListener("change",Ou),Q("#reg-q").addEventListener("input",Ou),Ou()}function Ou(){let i=Q("#reg-l").value,t=Q("#reg-q").value.toLowerCase(),e=Pe.filter(n=>(!i||n.level===i)&&(!t||(n.id+" "+n.name+" "+n.make+" "+n.sys).toLowerCase().includes(t)));Q("#reg-n").textContent=e.length+" assets",Q("#reg").innerHTML=e.map(n=>`<tr data-go="${wt(n.id)}"><td>${wt(n.id)}</td><td>${wt(n.name)}</td><td>${wt(n.make)}${n.model?" \xB7 "+wt(n.model):""}</td><td>${wt(n.rating)}</td><td>${wt(n.level)}</td><td>${wt(n.sys)}</td><td data-h></td><td data-s></td></tr>`).join(""),zm()}function zm(){Qi("#reg tr").forEach(i=>{let t=dt[i.dataset.go];t&&(i.querySelector("[data-h]").textContent=Math.round(t.st.health),i.querySelector("[data-s]").innerHTML=Zu(me(t)))})}function Fo(){Q("#clock").innerHTML=_m(Y.t)+`<small>${tt.region==="UAE"?"GST":"IST"} \xB7 simulated ${Y.paused?"(paused)":Y.speed+"\xD7"}</small>`;let i=Y.alarms.filter(t=>t.state!=="closed").length;Q("#bell-n").textContent=i,Q("#bell-n").hidden=!i,xx(),Mx(),bx(),Sx(),Ex(),wx(),nf(),Ai(),tt.level||tt.sel,Rx()}var ym="";function Rx(){let i=Uo+tt.level+tt.sel;i!==ym&&(ym=i,Bo())}function Hm(){Q("#p-speed").innerHTML=[["Pause",0],["1\xD7",1],["10\xD7",10],["60\xD7",60],["300\xD7",300]].map(([i,t])=>`<button type="button" class="btn${(t===0?Y.paused:!Y.paused&&Y.speed===t)?" on":""}" data-sp="${t}">${i}</button>`).join(""),Q("#p-jump").innerHTML=[["07:00 morning",7],["10:30 busy",10.5],["14:30 hottest",14.5],["22:00 night",22]].map(([i,t])=>`<button type="button" class="btn" data-j="${t}">${i}</button>`).join(""),Q("#p-faults").innerHTML=Mp.map(i=>`<button type="button" class="btn${Y.scen[i]?" on":""}" data-f="${i}">${wt(Ms[i].title)}</button>`).join("")}Q("#pres").addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(t.dataset.sp!==void 0){let e=+t.dataset.sp;e===0?Y.paused=!0:(Y.paused=!1,Y.speed=e)}else if(t.dataset.j){let e=+t.dataset.j*3600-Y.t;e<0&&(e+=86400),xo(e),zl()}else if(t.dataset.f)_o(t.dataset.f,!Y.scen[t.dataset.f]),Rr="",Uo="";else if(t.id==="p-reset"){location.reload();return}else if(t.id==="pres-x"){Q("#pres").hidden=!0;return}Hm(),Fo(),Ai(!0)}});var Vm=()=>{Q("#pres").hidden=!Q("#pres").hidden,Hm()};Q("#pres-open").addEventListener("click",Vm);document.addEventListener("keydown",i=>{i.key==="?"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&Vm()});Q("#menu").addEventListener("click",()=>Q("#side").classList.toggle("open"));Q("#nav").addEventListener("click",i=>{let t=i.target.closest("a");t&&(Qi("#nav a").forEach(e=>e.classList.toggle("on",e===t)),Q("#side").classList.remove("open"))});Q("#region").addEventListener("click",i=>{let t=i.target.closest("button");if(t){tt.region=t.dataset.r;try{localStorage.setItem("kh-region",tt.region)}catch{}Qi("#region button").forEach(e=>e.classList.toggle("on",e===t)),Rr="",Bm(),Hl(),Fo(),Ai(!0)}});(async()=>{Qi("#region button").forEach(i=>i.classList.toggle("on",i.dataset.r===tt.region)),wp(),cx(),Lm(),tf(),Bl(),Um(),Bm(),Ax();try{await K_(),Uo=wm(),Ku(),Bo(),Jt.render(Te,hn),Pm(i=>i.out),Jt.render(Te,hn),Q("#loader").remove(),requestAnimationFrame(Am)}catch(i){console.error(i),Q("#loader").innerHTML="<div><b>The 3D view could not start in this browser.</b><span>"+wt(i.message||i)+". The live dashboard below still works.</span></div>",setInterval(()=>{Y.paused||xo(.5*Y.speed),Fo()},500)}Fo(),zl(),Hl(),Ai(!0)})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
