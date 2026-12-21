(()=>{var bl="160";var Wf=0,vh=1,Xf=2;var id=1,wl=2,ti=3,Hn=0,We=1,en=2;var Ei=0,Cs=1,_h=2,Mh=3,bh=4,qf=5,Hi=100,Yf=101,$f=102,wh=103,Eh=104,Zf=200,Jf=201,Kf=202,Qf=203,Cc=204,Pc=205,jf=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,cp=0,lp=1,hp=2,La=3,up=4,dp=5,fp=6,pp=7,El=0,mp=1,gp=2,Si=0,yp=1,xp=2,vp=3,Sl=4,_p=5,Mp=6;var sd=300,Is=301,Ds=302,Lc=303,Ic=304,lo=306,ri=1e3,Sn=1001,Dc=1002,on=1003,Sh=1004;var qo=1005;var xn=1006,bp=1007;var _r=1008;var Ti=1009,wp=1010,Ep=1011,Tl=1012,rd=1013,bi=1014,wi=1015,Mr=1016,ad=1017,od=1018,Gi=1020,Sp=1021,Tn=1023,Tp=1024,Ap=1025,Vi=1026,Us=1027,Rp=1028,cd=1029,Cp=1030,ld=1031,hd=1033,Yo=33776,$o=33777,Zo=33778,Jo=33779,Th=35840,Ah=35841,Rh=35842,Ch=35843,ud=36196,Ph=37492,Lh=37496,Ih=37808,Dh=37809,Uh=37810,Nh=37811,Oh=37812,kh=37813,Fh=37814,Hh=37815,Bh=37816,zh=37817,Gh=37818,Vh=37819,Wh=37820,Xh=37821,Ko=36492,qh=36494,Yh=36495,Pp=36283,$h=36284,Zh=36285,Jh=36286;var Ia=2300,Da=2301,Qo=2302,Kh=2400,Qh=2401,jh=2402;var dd=3e3,Wi=3001,Lp=3200,Ip=3201,Al=0,Dp=1,vn="",Ae="srgb",ai="srgb-linear",Rl="display-p3",ho="display-p3-linear",Ua="linear",Me="srgb",Na="rec709",Oa="p3";var rs=7680;var tu=519,Up=512,Np=513,Op=514,fd=515,kp=516,Fp=517,Hp=518,Bp=519,Uc=35044;var eu="300 es",Nc=1035,ii=2e3,ka=2001,Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Fa=180/Math.PI;function si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function zp(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function nu(i){return(i&i-1)===0&&i!==0}function Oc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],y=n[8],g=s[0],m=s[3],f=s[6],v=s[1],x=s[4],w=s[7],R=s[2],A=s[5],E=s[8];return r[0]=a*g+o*v+c*R,r[3]=a*m+o*x+c*A,r[6]=a*f+o*w+c*E,r[1]=l*g+h*v+u*R,r[4]=l*m+h*x+u*A,r[7]=l*f+h*w+u*E,r[2]=d*g+p*v+y*R,r[5]=d*m+p*x+y*A,r[8]=d*f+p*w+y*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,y=e*u+n*d+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new ie;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Ha("canvas");return i.style.display="block",i}var iu={};function mr(i){i in iu||(iu[i]=!0,console.warn(i))}var su=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ru=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[ai]:{transfer:Ua,primaries:Na,toReference:i=>i,fromReference:i=>i},[Ae]:{transfer:Me,primaries:Na,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ho]:{transfer:Ua,primaries:Oa,toReference:i=>i.applyMatrix3(ru),fromReference:i=>i.applyMatrix3(su)},[Rl]:{transfer:Me,primaries:Oa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ru),fromReference:i=>i.applyMatrix3(su).convertLinearToSRGB()}},Vp=new Set([ai,ho]),me={enabled:!0,_workingColorSpace:ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Qr[t].toReference,s=Qr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Qr[i].primaries},getTransfer:function(i){return i===vn?Ua:Qr[i].transfer}};function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ba=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Ha("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ps(e[n]/255)*255):e[n]=Ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=si(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,_n=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=xn,a=_r,o=Tn,c=Ti,l=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=si(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Wi?Ae:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ae?Wi:dd}set encoding(t){mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Wi?Ae:vn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=sd;_n.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],y=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(y+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,w=(p+1)/2,R=(f+1)/2,A=(h+d)/4,E=(u+g)/4,L=(y+m)/4;return x>w&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=E/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-y)*(m-y)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-y)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Wi?Ae:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fc=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],y=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=y,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==y){let m=1-o,f=c*d+l*p+h*y+u*g,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let R=Math.sqrt(x),A=Math.atan2(R,f*v);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let w=o*v;if(c=c*m+d*w,l=l*m+p*w,h=h*m+y*w,u=u*m+g*w,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],y=r[a+3];return t[e]=o*y+h*u+c*p-l*d,t[e+1]=c*y+h*d+l*u-o*p,t[e+2]=l*y+h*p+o*d-c*u,t[e+3]=h*y-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*y,this._y=l*p*u-d*h*y,this._z=l*h*y+d*p*u,this._w=l*h*u-d*p*y;break;case"YXZ":this._x=d*h*u+l*p*y,this._y=l*p*u-d*h*y,this._z=l*h*y-d*p*u,this._w=l*h*u+d*p*y;break;case"ZXY":this._x=d*h*u-l*p*y,this._y=l*p*u+d*h*y,this._z=l*h*y+d*p*u,this._w=l*h*u-d*p*y;break;case"ZYX":this._x=d*h*u-l*p*y,this._y=l*p*u+d*h*y,this._z=l*h*y-d*p*u,this._w=l*h*u+d*p*y;break;case"YZX":this._x=d*h*u+l*p*y,this._y=l*p*u+d*h*y,this._z=l*h*y-d*p*u,this._w=l*h*u-d*p*y;break;case"XZY":this._x=d*h*u-l*p*y,this._y=l*p*u-d*h*y,this._z=l*h*y+d*p*u,this._w=l*h*u+d*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new I,au=new mn,oi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),ta.subVectors(this.max,ar),os.subVectors(t.a,ar),cs.subVectors(t.b,ar),ls.subVectors(t.c,ar),yi.subVectors(cs,os),xi.subVectors(ls,cs),Ui.subVectors(os,ls);let e=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Ui.y,Ui.x,0];return!rc(e,os,cs,ls,ta)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,os,cs,ls,ta))?!1:(ea.crossVectors(yi,xi),e=[ea.x,ea.y,ea.z],rc(e,os,cs,ls,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,jr=new oi,os=new I,cs=new I,ls=new I,yi=new I,xi=new I,Ui=new I,ar=new I,ta=new I,ea=new I,Ni=new I;function rc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qp=new oi,or=new I,ac=new I,ci=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(ac)),this.expandByPoint(or.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new I,oc=new I,na=new I,vi=new I,cc=new I,ia=new I,lc=new I,br=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=vi.dot(this.direction),c=-vi.dot(na),l=vi.lengthSq(),h=Math.abs(1-a*a),u,d,p,y;if(h>0)if(u=a*c-o,d=a*o-c,y=r*h,u>=0)if(d>=-y)if(d<=y){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-y?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=y?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oc).addScaledVector(na,d),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),ia.subVectors(n,t),lc.crossVectors(cc,ia);let a=this.direction.dot(lc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,t);let c=o*this.direction.dot(ia.crossVectors(vi,ia));if(c<0)return null;let l=o*this.direction.dot(cc.cross(vi));if(l<0||c+l>a)return null;let h=-o*vi.dot(lc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,y,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,y,g,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,y,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=y,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,y=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+y*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=y+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,y=l*h,g=l*u;e[0]=d+g*o,e[4]=y*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-y,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,y=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=y+p*o,e[1]=p+y*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,y=o*h,g=o*u;e[0]=c*h,e[4]=y*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-y,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,y=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=y*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+y,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,y=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-y,e[2]=y*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,$p)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),_i.crossVectors(n,fn),_i.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),_i.crossVectors(n,fn)),_i.normalize(),sa.crossVectors(fn,_i),s[0]=_i.x,s[4]=sa.x,s[8]=fn.x,s[1]=_i.y,s[5]=sa.y,s[9]=fn.y,s[2]=_i.z,s[6]=sa.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],y=n[2],g=n[6],m=n[10],f=n[14],v=n[3],x=n[7],w=n[11],R=n[15],A=s[0],E=s[4],L=s[8],M=s[12],S=s[1],D=s[5],G=s[9],st=s[13],U=s[2],k=s[6],Y=s[10],at=s[14],ot=s[3],tt=s[7],dt=s[11],ht=s[15];return r[0]=a*A+o*S+c*U+l*ot,r[4]=a*E+o*D+c*k+l*tt,r[8]=a*L+o*G+c*Y+l*dt,r[12]=a*M+o*st+c*at+l*ht,r[1]=h*A+u*S+d*U+p*ot,r[5]=h*E+u*D+d*k+p*tt,r[9]=h*L+u*G+d*Y+p*dt,r[13]=h*M+u*st+d*at+p*ht,r[2]=y*A+g*S+m*U+f*ot,r[6]=y*E+g*D+m*k+f*tt,r[10]=y*L+g*G+m*Y+f*dt,r[14]=y*M+g*st+m*at+f*ht,r[3]=v*A+x*S+w*U+R*ot,r[7]=v*E+x*D+w*k+R*tt,r[11]=v*L+x*G+w*Y+R*dt,r[15]=v*M+x*st+w*at+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],y=t[3],g=t[7],m=t[11],f=t[15];return y*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],y=t[12],g=t[13],m=t[14],f=t[15],v=u*m*l-g*d*l+g*c*p-o*m*p-u*c*f+o*d*f,x=y*d*l-h*m*l-y*c*p+a*m*p+h*c*f-a*d*f,w=h*g*l-y*u*l+y*o*p-a*g*p-h*o*f+a*u*f,R=y*u*c-h*g*c-y*o*d+a*g*d+h*o*m-a*u*m,A=e*v+n*x+s*w+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=v*E,t[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*E,t[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*f+n*c*f)*E,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*E,t[4]=x*E,t[5]=(h*m*r-y*d*r+y*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(y*c*r-a*m*r-y*s*l+e*m*l+a*s*f-e*c*f)*E,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*E,t[8]=w*E,t[9]=(y*u*r-h*g*r-y*n*p+e*g*p+h*n*f-e*u*f)*E,t[10]=(a*g*r-y*o*r+y*n*l-e*g*l-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*E,t[12]=R*E,t[13]=(h*g*s-y*u*s+y*n*d-e*g*d-h*n*m+e*u*m)*E,t[14]=(y*o*s-a*g*s-y*n*c+e*g*c+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,y=r*u,g=a*h,m=a*u,f=o*u,v=c*l,x=c*h,w=c*u,R=n.x,A=n.y,E=n.z;return s[0]=(1-(g+f))*R,s[1]=(p+w)*R,s[2]=(y-x)*R,s[3]=0,s[4]=(p-w)*A,s[5]=(1-(d+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(y+x)*E,s[9]=(m-v)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let l=1/r,h=1/a,u=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ii){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(o===ii)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ka)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,y,g;if(o===ii)y=(a+r)*u,g=-2*u;else if(o===ka)y=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new I,wn=new zt,Yp=new I(0,0,0),$p=new I(1,1,1),_i=new I,sa=new I,fn=new I,ou=new zt,cu=new mn,Ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,lu=new I,us=new mn,Kn=new zt,ra=new I,cr=new I,Jp=new I,Kp=new mn,hu=new I(1,0,0),uu=new I(0,1,0),du=new I(0,0,1),Qp={type:"added"},jp={type:"removed"},Pe=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ns,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ie}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(cr,ra,this.up):Kn.lookAt(ra,cr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Kn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new I,Qn=new I,hc=new I,jn=new I,ds=new I,fs=new I,fu=new I,uc=new I,dc=new I,fc=new I,aa=!1,zi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Qn.subVectors(n,e),hc.subVectors(t,e);let a=En.dot(En),o=En.dot(Qn),c=En.dot(hc),l=Qn.dot(Qn),h=Qn.dot(hc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,y=(a*h-o*c)*d;return r.set(1-p-y,y,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(t,e,n,s,r,a,o,c){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Qn.subVectors(t,e),En.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),En.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),uc.subVectors(t,n);let c=ds.dot(uc),l=fs.dot(uc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=ds.dot(dc),u=fs.dot(dc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ds,a);fc.subVectors(t,r);let p=ds.dot(fc),y=fs.dot(fc);if(y>=0&&p<=y)return e.copy(r);let g=p*l-c*y;if(g<=0&&l>=0&&y<=0)return o=l/(l-y),e.copy(n).addScaledVector(fs,o);let m=h*y-p*u;if(m<=0&&u-h>=0&&p-y>=0)return fu.subVectors(r,s),o=(u-h)/(u-h+(p-y)),e.copy(s).addScaledVector(fu,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=zp(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pc(a,r,t+1/3),this.g=pc(a,r,t),this.b=pc(a,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=nc(t.r),this.g=nc(t.g),this.b=nc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return me.fromWorkingColorSpace(tn.copy(this),t),Math.round(qe(tn.r*255,0,255))*65536+Math.round(qe(tn.g*255,0,255))*256+Math.round(qe(tn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ae){me.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(oa);let n=tc(Mi.h,oa.h,e),s=tc(Mi.s,oa.s,e),r=tc(Mi.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new It;It.NAMES=md;var t0=0,Rn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Cs,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Pc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==La&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cn=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new I,ca=new Mt,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var Wa=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xa=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}};var e0=0,yn=new zt,mc=new Pe,ps=new I,pn=new oi,lr=new oi,Ge=new I,he=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?Xa:Wa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(pn.min,lr.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,lr.max),pn.expandByPoint(Ge)):(pn.expandByPoint(lr.min),pn.expandByPoint(lr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(ps.fromBufferAttribute(t,l),Ge.add(ps)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<o;S++)l[S]=new I,h[S]=new I;let u=new I,d=new I,p=new I,y=new Mt,g=new Mt,m=new Mt,f=new I,v=new I;function x(S,D,G){u.fromArray(s,S*3),d.fromArray(s,D*3),p.fromArray(s,G*3),y.fromArray(a,S*2),g.fromArray(a,D*2),m.fromArray(a,G*2),d.sub(u),p.sub(u),g.sub(y),m.sub(y);let st=1/(g.x*m.y-m.x*g.y);isFinite(st)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(st),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(st),l[S].add(f),l[D].add(f),l[G].add(f),h[S].add(v),h[D].add(v),h[G].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let S=0,D=w.length;S<D;++S){let G=w[S],st=G.start,U=G.count;for(let k=st,Y=st+U;k<Y;k+=3)x(n[k+0],n[k+1],n[k+2])}let R=new I,A=new I,E=new I,L=new I;function M(S){E.fromArray(r,S*3),L.copy(E);let D=l[S];R.copy(D),R.sub(E.multiplyScalar(E.dot(D))).normalize(),A.crossVectors(L,D);let st=A.dot(h[S])<0?-1:1;c[S*4]=R.x,c[S*4+1]=R.y,c[S*4+2]=R.z,c[S*4+3]=st}for(let S=0,D=w.length;S<D;++S){let G=w[S],st=G.start,U=G.count;for(let k=st,Y=st+U;k<Y;k+=3)M(n[k+0]),M(n[k+1]),M(n[k+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let y=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,y=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let f=0;f<h;f++)d[y++]=l[p++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new zt,Oi=new br,la=new ci,mu=new I,ms=new I,gs=new I,ys=new I,gc=new I,ha=new I,ua=new Mt,da=new Mt,fa=new Mt,gu=new I,yu=new I,xu=new I,pa=new I,ma=new I,mt=class extends Pe{constructor(t=new he,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(gc.fromBufferAttribute(u,t),a?ha.addScaledVector(gc,h):ha.addScaledVector(gc.sub(e),h))}e.add(ha)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(la.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(la,mu)===null||Oi.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,g=d.length;y<g;y++){let m=d[y],f=a[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=x;w<R;w+=3){let A=o.getX(w),E=o.getX(w+1),L=o.getX(w+2);s=ga(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let v=o.getX(m),x=o.getX(m+1),w=o.getX(m+2);s=ga(this,a,t,n,l,h,u,v,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,g=d.length;y<g;y++){let m=d[y],f=a[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=x;w<R;w+=3){let A=w,E=w+1,L=w+2;s=ga(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=y,f=g;m<f;m+=3){let v=m,x=m+1,w=m+2;s=ga(this,a,t,n,l,h,u,v,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function n0(i,t,e,n,s,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Hn,o),c===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ma);return l<e.near||l>e.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ms),i.getVertexPosition(c,gs),i.getVertexPosition(l,ys);let h=n0(i,t,e,n,ms,gs,ys,pa);if(h){s&&(ua.fromBufferAttribute(s,o),da.fromBufferAttribute(s,c),fa.fromBufferAttribute(s,l),h.uv=zi.getInterpolation(pa,ms,gs,ys,ua,da,fa,new Mt)),r&&(ua.fromBufferAttribute(r,o),da.fromBufferAttribute(r,c),fa.fromBufferAttribute(r,l),h.uv1=zi.getInterpolation(pa,ms,gs,ys,ua,da,fa,new Mt),h.uv2=h.uv1),a&&(gu.fromBufferAttribute(a,o),yu.fromBufferAttribute(a,c),xu.fromBufferAttribute(a,l),h.normal=zi.getInterpolation(pa,ms,gs,ys,gu,yu,xu,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};zi.getNormal(ms,gs,ys,u.normal),h.face=u}return h}var Yt=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function y(g,m,f,v,x,w,R,A,E,L,M){let S=w/E,D=R/L,G=w/2,st=R/2,U=A/2,k=E+1,Y=L+1,at=0,ot=0,tt=new I;for(let dt=0;dt<Y;dt++){let ht=dt*D-st;for(let bt=0;bt<k;bt++){let K=bt*S-G;tt[g]=K*v,tt[m]=ht*x,tt[f]=U,l.push(tt.x,tt.y,tt.z),tt[g]=0,tt[m]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(bt/E),u.push(1-dt/L),at+=1}}for(let dt=0;dt<L;dt++)for(let ht=0;ht<E;ht++){let bt=d+ht+k*dt,K=d+ht+k*(dt+1),j=d+(ht+1)+k*(dt+1),gt=d+(ht+1)+k*dt;c.push(bt,K,gt),c.push(K,j,gt),ot+=6}o.addGroup(p,ot,M),p+=ot,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function i0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gd(i){return i.getRenderTarget()===null?i.outputColorSpace:me.workingColorSpace}var s0={clone:Os,merge:an},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qa=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ye=class extends qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,Hc=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(xs,vs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(xs,vs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(xs,vs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(xs,vs,t,e);o.layers=this.layers,this.add(o);let c=new Ye(xs,vs,t,e);c.layers=this.layers,this.add(c);let l=new Ye(xs,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ya=class extends _n{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Wi?Ae:vn),this.texture=new Ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ei});r.uniforms.tEquirect.value=e;let a=new mt(s,r),o=e.minFilter;return e.minFilter===_r&&(e.minFilter=xn),new Hc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yc=new I,o0=new I,c0=new ie,ei=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||c0.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new ci,ya=new I,wr=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],y=s[9],g=s[10],m=s[11],f=s[12],v=s[13],x=s[14],w=s[15];if(n[0].setComponents(c-r,d-l,m-p,w-f).normalize(),n[1].setComponents(c+r,d+l,m+p,w+f).normalize(),n[2].setComponents(c+a,d+h,m+y,w+v).normalize(),n[3].setComponents(c-a,d-h,m-y,w-v).normalize(),n[4].setComponents(c-o,d-u,m-g,w-x).normalize(),e===ii)n[5].setComponents(c+o,d+u,m+g,w+x).normalize();else if(e===ka)n[5].setComponents(o,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,y=i.createBuffer();i.bindBuffer(h,y),i.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:y,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,y=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&y.length===0&&i.bufferSubData(u,0,d),y.length!==0){for(let g=0,m=y.length;g<m;g++){let f=y[g];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var $e=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],y=[],g=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let x=0;x<l;x++){let w=x*u-r;y.push(w,-v,0),g.push(0,0,1),m.push(x/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let x=v+l*f,w=v+l*(f+1),R=v+1+l*(f+1),A=v+1+l*f;p.push(x,w,A),p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,D0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,G0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,hm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,yg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lg=`#define PHONG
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
}`,Ig=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ng=`#define TOON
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
}`,Og=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kg=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Gg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jt={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:y0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:_0,beginnormal_vertex:M0,bsdfs:b0,iridescence_fragment:w0,bumpmap_pars_fragment:E0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:I0,common:D0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:O0,displacementmap_vertex:k0,emissivemap_fragment:F0,emissivemap_pars_fragment:H0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:im,envmap_vertex:q0,fog_vertex:Y0,fog_pars_vertex:$0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_fragment:Q0,lightmap_pars_fragment:j0,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:cm,lights_physical_pars_fragment:lm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:ym,map_pars_fragment:xm,map_particle_fragment:vm,map_particle_pars_fragment:_m,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:bm,morphcolor_vertex:wm,morphnormal_vertex:Em,morphtarget_pars_vertex:Sm,morphtarget_vertex:Tm,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Lm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Om,opaque_fragment:km,packing:Fm,premultiplied_alpha_fragment:Hm,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:cg,background_vert:lg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:yg,distanceRGBA_frag:xg,equirect_vert:vg,equirect_frag:_g,linedashed_vert:Mg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Eg,meshlambert_vert:Sg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Ig,meshphysical_vert:Dg,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Og,points_vert:kg,points_frag:Fg,shadow_vert:Hg,shadow_frag:Bg,sprite_vert:zg,sprite_frag:Gg},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Fn={basic:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:an([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:an([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Fn.physical={uniforms:an([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var xa={r:0,b:0,g:0};function Vg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function y(m,f){let v=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?g(o,c):x&&x.isColor&&(g(x,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===lo)?(h===void 0&&(h=new mt(new Yt(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Os(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new mt(new $e(2,2),new Pn({name:"BackgroundMaterial",uniforms:Os(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,f){m.getRGB(xa,gd(i)),n.buffers.color.setClear(xa.r,xa.g,xa.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),c=f,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:y}}function Wg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(U,k,Y,at,ot){let tt=!1;if(a){let dt=g(at,Y,k);l!==dt&&(l=dt,p(l.object)),tt=f(U,at,Y,ot),tt&&v(U,at,Y,ot)}else{let dt=k.wireframe===!0;(l.geometry!==at.id||l.program!==Y.id||l.wireframe!==dt)&&(l.geometry=at.id,l.program=Y.id,l.wireframe=dt,tt=!0)}ot!==null&&e.update(ot,i.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,L(U,k,Y,at),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,k,Y){let at=Y.wireframe===!0,ot=o[U.id];ot===void 0&&(ot={},o[U.id]=ot);let tt=ot[k.id];tt===void 0&&(tt={},ot[k.id]=tt);let dt=tt[at];return dt===void 0&&(dt=m(d()),tt[at]=dt),dt}function m(U){let k=[],Y=[],at=[];for(let ot=0;ot<s;ot++)k[ot]=0,Y[ot]=0,at[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:at,object:U,attributes:{},index:null}}function f(U,k,Y,at){let ot=l.attributes,tt=k.attributes,dt=0,ht=Y.getAttributes();for(let bt in ht)if(ht[bt].location>=0){let j=ot[bt],gt=tt[bt];if(gt===void 0&&(bt==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),bt==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor)),j===void 0||j.attribute!==gt||gt&&j.data!==gt.data)return!0;dt++}return l.attributesNum!==dt||l.index!==at}function v(U,k,Y,at){let ot={},tt=k.attributes,dt=0,ht=Y.getAttributes();for(let bt in ht)if(ht[bt].location>=0){let j=tt[bt];j===void 0&&(bt==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),bt==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));let gt={};gt.attribute=j,j&&j.data&&(gt.data=j.data),ot[bt]=gt,dt++}l.attributes=ot,l.attributesNum=dt,l.index=at}function x(){let U=l.newAttributes;for(let k=0,Y=U.length;k<Y;k++)U[k]=0}function w(U){R(U,0)}function R(U,k){let Y=l.newAttributes,at=l.enabledAttributes,ot=l.attributeDivisors;Y[U]=1,at[U]===0&&(i.enableVertexAttribArray(U),at[U]=1),ot[U]!==k&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,k),ot[U]=k)}function A(){let U=l.newAttributes,k=l.enabledAttributes;for(let Y=0,at=k.length;Y<at;Y++)k[Y]!==U[Y]&&(i.disableVertexAttribArray(Y),k[Y]=0)}function E(U,k,Y,at,ot,tt,dt){dt===!0?i.vertexAttribIPointer(U,k,Y,ot,tt):i.vertexAttribPointer(U,k,Y,at,ot,tt)}function L(U,k,Y,at){if(n.isWebGL2===!1&&(U.isInstancedMesh||at.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let ot=at.attributes,tt=Y.getAttributes(),dt=k.defaultAttributeValues;for(let ht in tt){let bt=tt[ht];if(bt.location>=0){let K=ot[ht];if(K===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let j=K.normalized,gt=K.itemSize,St=e.get(K);if(St===void 0)continue;let Rt=St.buffer,F=St.type,q=St.bytesPerElement,V=n.isWebGL2===!0&&(F===i.INT||F===i.UNSIGNED_INT||K.gpuType===rd);if(K.isInterleavedBufferAttribute){let W=K.data,T=W.stride,H=K.offset;if(W.isInstancedInterleavedBuffer){for(let B=0;B<bt.locationSize;B++)R(bt.location+B,W.meshPerAttribute);U.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let B=0;B<bt.locationSize;B++)w(bt.location+B);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let B=0;B<bt.locationSize;B++)E(bt.location+B,gt/bt.locationSize,F,j,T*q,(H+gt/bt.locationSize*B)*q,V)}else{if(K.isInstancedBufferAttribute){for(let W=0;W<bt.locationSize;W++)R(bt.location+W,K.meshPerAttribute);U.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<bt.locationSize;W++)w(bt.location+W);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let W=0;W<bt.locationSize;W++)E(bt.location+W,gt/bt.locationSize,F,j,gt*q,gt/bt.locationSize*W*q,V)}}else if(dt!==void 0){let j=dt[ht];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(bt.location,j);break;case 3:i.vertexAttrib3fv(bt.location,j);break;case 4:i.vertexAttrib4fv(bt.location,j);break;default:i.vertexAttrib1fv(bt.location,j)}}}}A()}function M(){G();for(let U in o){let k=o[U];for(let Y in k){let at=k[Y];for(let ot in at)y(at[ot].object),delete at[ot];delete k[Y]}delete o[U]}}function S(U){if(o[U.id]===void 0)return;let k=o[U.id];for(let Y in k){let at=k[Y];for(let ot in at)y(at[ot].object),delete at[ot];delete k[Y]}delete o[U.id]}function D(U){for(let k in o){let Y=o[k];if(Y[U.id]===void 0)continue;let at=Y[U.id];for(let ot in at)y(at[ot].object),delete at[ot];delete Y[U.id]}}function G(){st(),h=!0,l!==c&&(l=c,p(l.object))}function st(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:G,resetDefaultState:st,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:w,disableUnusedAttributes:A}}function Xg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,y;if(s)p=i,y="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[y](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<d;y++)this.render(h[y],u[y]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function qg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,w=a||t.has("OES_texture_float"),R=x&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:R,maxSamples:A}}function Yg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let y=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||y===null||y.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,w=f.clippingState||null;c.value=w,w=h(y,d,x,p);for(let R=0;R!==x;++R)w[R]=e[R];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,y){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,y!==!0||m===null){let f=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,w=p;x!==g;++x,w+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function $g(i){let t=new WeakMap;function e(a,o){return o===Lc?a.mapping=Is:o===Ic&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lc||o===Ic)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Bc(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=class extends qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,vu=[.125,.215,.35,.446,.526,.582],Bi=20,xc=new ks,_u=new It,vc=null,_c=0,Mc=0,Fi=(1+Math.sqrt(5))/2,_s=1/Fi,Mu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Fi,_s),new I(0,Fi,-_s),new I(_s,0,Fi),new I(-_s,0,Fi),new I(Fi,_s,0),new I(-Fi,_s,0)],Fs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,_c,Mc),t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Mr,format:Tn,colorSpace:ai,depthBuffer:!1},s=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,s){let o=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_u),h.toneMapping=Si,h.autoClear=!1;let p=new Cn({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),y=new mt(new Yt,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(_u),g=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let x=this._cubeSize;va(s,v*x,f>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(y,o),h.render(t,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;va(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mu[(s-1)%Mu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),g=r/y,m=isFinite(r)?1+Math.floor(h*g):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let f=[],v=0;for(let E=0;E<Bi;++E){let L=E/g,M=Math.exp(-L*L/2);f.push(M),E===0?v+=M:E<m&&(v+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=y,d.mipInt.value=x-n;let w=this._sizeLods[s],R=3*w*(s>x-Ts?s-x+Ts:0),A=4*(this._cubeSize-w);va(e,R,A,3*w,2*w),c.setRenderTarget(e),c.render(u,xc)}};function Zg(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+vu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ts?c=vu[a-i+Ts-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,y=6,g=3,m=2,f=1,v=new Float32Array(g*y*p),x=new Float32Array(m*y*p),w=new Float32Array(f*y*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,L=A>2?0:-1,M=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(M,g*y*A),x.set(d,m*y*A);let S=[A,A,A,A,A,A];w.set(S,f*y*A)}let R=new he;R.setAttribute("position",new be(v,g)),R.setAttribute("uv",new be(x,m)),R.setAttribute("faceIndex",new be(w,f)),t.push(R),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(i,t,e){let n=new An(i,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jg(i,t,e){let n=new Float32Array(Bi),s=new I(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Eu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function Kg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Lc||c===Ic,h=c===Is||c===Ds;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Fs(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Fs(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let y in d.attributes)t.remove(d.attributes[y]);for(let y in d.morphAttributes){let g=d.morphAttributes[y];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let y in d)t.update(d[y],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let y in p){let g=p[y];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,y=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let x=0,w=v.length;x<w;x+=3){let R=v[x+0],A=v[x+1],E=v[x+2];d.push(R,A,A,E,E,R)}}else if(y!==void 0){let v=y.array;g=y.version;for(let x=0,w=v.length/3-1;x<w;x+=3){let R=x+0,A=x+1,E=x+2;d.push(R,A,A,E,E,R)}}else return;let m=new(pd(d)?Xa:Wa)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ty(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,y){i.drawElements(r,y,o,p*c),e.update(y,r,1)}function u(p,y,g){if(g===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,y,o,p*c,g),e.update(y,r,g)}function d(p,y,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/c,y[f]);else{m.multiDrawElementsWEBGL(r,y,0,o,p,0,g);let f=0;for(let v=0;v<g;v++)f+=y[v];e.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function ey(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ny(i,t){return i[0]-t[0]}function iy(i,t){return Math.abs(t[1])-Math.abs(i[1])}function sy(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ve,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==y){let U=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],L=0;v===!0&&(L=1),x===!0&&(L=2),w===!0&&(L=3);let M=h.attributes.position.count*L,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*S*4*y),G=new Ga(D,M,S,y);G.type=wi,G.needsUpdate=!0;let st=L*4;for(let k=0;k<y;k++){let Y=R[k],at=A[k],ot=E[k],tt=M*S*4*k;for(let dt=0;dt<Y.count;dt++){let ht=dt*st;v===!0&&(a.fromBufferAttribute(Y,dt),D[tt+ht+0]=a.x,D[tt+ht+1]=a.y,D[tt+ht+2]=a.z,D[tt+ht+3]=0),x===!0&&(a.fromBufferAttribute(at,dt),D[tt+ht+4]=a.x,D[tt+ht+5]=a.y,D[tt+ht+6]=a.z,D[tt+ht+7]=0),w===!0&&(a.fromBufferAttribute(ot,dt),D[tt+ht+8]=a.x,D[tt+ht+9]=a.y,D[tt+ht+10]=a.z,D[tt+ht+11]=ot.itemSize===4?a.w:1)}}g={count:y,texture:G,size:new Mt(M,S)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,y=n[h.id];if(y===void 0||y.length!==p){y=[];for(let x=0;x<p;x++)y[x]=[x,0];n[h.id]=y}for(let x=0;x<p;x++){let w=y[x];w[0]=x,w[1]=d[x]}y.sort(iy);for(let x=0;x<8;x++)x<p&&y[x][1]?(o[x][0]=y[x][0],o[x][1]=y[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(ny);let g=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let w=o[x],R=w[0],A=w[1];R!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+x)!==g[R]&&h.setAttribute("morphTarget"+x,g[R]),m&&h.getAttribute("morphNormal"+x)!==m[R]&&h.setAttribute("morphNormal"+x,m[R]),s[x]=A,f+=A):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function ry(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var $a=class extends _n{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Vi,h!==Vi&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=bi),n===void 0&&h===Us&&(n=Gi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new _n,vd=new $a(1,1);vd.compareFunction=fd;var _d=new Ga,Md=new Fc,bd=new Ya,Su=[],Tu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),He(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),He(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),He(e,n)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function yy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?vd:xd;e.setTexture2D(t||r,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function Sy(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return cy;case 35666:return ly;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return yy;case 36294:return xy;case 36295:return vy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(i,t){i.uniform1fv(this.addr,t)}function Ay(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Cy(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dy(i,t){i.uniform1iv(this.addr,t)}function Uy(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function Oy(i,t){i.uniform4iv(this.addr,t)}function ky(i,t){i.uniform1uiv(this.addr,t)}function Fy(i,t){i.uniform2uiv(this.addr,t)}function Hy(i,t){i.uniform3uiv(this.addr,t)}function By(i,t){i.uniform4uiv(this.addr,t)}function zy(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||xd,r[a])}function Gy(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bd,r[a])}function Wy(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_d,r[a])}function Xy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Ly;case 35676:return Iy;case 5124:case 35670:return Dy;case 35667:case 35671:return Uy;case 35668:case 35672:return Ny;case 35669:case 35673:return Oy;case 5125:return ky;case 36294:return Fy;case 36295:return Hy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Pu(i,t){i.seq.push(t),i.map[t.id]=t}function qy(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pu(e,l===void 0?new zc(o,i,t):new Gc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vc(o),Pu(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);qy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yy=37297,$y=0;function Zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Jy(i){let t=me.getPrimaries(me.workingColorSpace),e=me.getPrimaries(i),n;switch(t===e?n="":t===Oa&&e===Na?n="LinearDisplayP3ToLinearSRGB":t===Na&&e===Oa&&(n="LinearSRGBToLinearDisplayP3"),i){case ai:case ho:return[n,"LinearTransferOETF"];case Ae:case Rl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zy(i.getShaderSource(t),a)}else return s}function Ky(i,t){let e=Jy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Qy(i,t){let e;switch(t){case yp:e="Linear";break;case xp:e="Reinhard";break;case vp:e="OptimizedCineon";break;case Sl:e="ACESFilmic";break;case Mp:e="AgX";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(As).join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(As).join(`
`)}function ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function As(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(ix,rx)}var sx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function rx(i,t){let e=jt[t];if(e===void 0){let n=sx.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(ax,ox)}function ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function cx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function lx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ds:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function ux(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case mp:t="ENVMAP_BLENDING_MIX";break;case gp:t="ENVMAP_BLENDING_ADD";break}return t}function dx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=cx(e),l=lx(e),h=hx(e),u=ux(e),d=dx(e),p=e.isWebGL2?"":jy(e),y=tx(e),g=ex(r),m=s.createProgram(),f,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),f.length>0&&(f+=`
`),v=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),v.length>0&&(v+=`
`)):(f=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),v=[p,Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?jt.tonemapping_pars_fragment:"",e.toneMapping!==Si?Qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=Wc(a),a=Du(a,e),a=Uu(a,e),o=Wc(o),o=Du(o,e),o=Uu(o,e),a=Nu(a),o=Nu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=x+f+a,R=x+v+o,A=Lu(s,s.VERTEX_SHADER,w),E=Lu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,A),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(G){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),k=s.getShaderInfoLog(E).trim(),Y=!0,at=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,E);else{let ot=Iu(s,A,"vertex"),tt=Iu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+st+`
`+ot+`
`+tt)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(U===""||k==="")&&(at=!1);at&&(G.diagnostics={runnable:Y,programLog:st,vertexShader:{log:U,prefix:f},fragmentShader:{log:k,prefix:v}})}s.deleteShader(A),s.deleteShader(E),M=new Ls(s,m),S=nx(s,m)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Yy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=E,this}var px=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qc(t),e.set(t,n)),n}},qc=class{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}};function mx(i,t,e,n,s,r,a){let o=new Va,c=new Xc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function m(M,S,D,G,st){let U=G.fog,k=st.geometry,Y=M.isMeshStandardMaterial?G.environment:null,at=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),ot=at&&at.mapping===lo?at.image.height:null,tt=y[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let dt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=dt!==void 0?dt.length:0,bt=0;k.morphAttributes.position!==void 0&&(bt=1),k.morphAttributes.normal!==void 0&&(bt=2),k.morphAttributes.color!==void 0&&(bt=3);let K,j,gt,St;if(tt){let Xe=Fn[tt];K=Xe.vertexShader,j=Xe.fragmentShader}else K=M.vertexShader,j=M.fragmentShader,c.update(M),gt=c.getVertexShaderID(M),St=c.getFragmentShaderID(M);let Rt=i.getRenderTarget(),F=st.isInstancedMesh===!0,q=st.isBatchedMesh===!0,V=!!M.map,W=!!M.matcap,T=!!at,H=!!M.aoMap,B=!!M.lightMap,z=!!M.bumpMap,P=!!M.normalMap,X=!!M.displacementMap,$=!!M.emissiveMap,b=!!M.metalnessMap,_=!!M.roughnessMap,O=M.anisotropy>0,J=M.clearcoat>0,Q=M.iridescence>0,et=M.sheen>0,yt=M.transmission>0,ft=O&&!!M.anisotropyMap,xt=J&&!!M.clearcoatMap,Pt=J&&!!M.clearcoatNormalMap,Ut=J&&!!M.clearcoatRoughnessMap,ut=Q&&!!M.iridescenceMap,$t=Q&&!!M.iridescenceThicknessMap,Ct=et&&!!M.sheenColorMap,pt=et&&!!M.sheenRoughnessMap,vt=!!M.specularMap,At=!!M.specularColorMap,Dt=!!M.specularIntensityMap,Ht=yt&&!!M.transmissionMap,le=yt&&!!M.thicknessMap,Jt=!!M.gradientMap,wt=!!M.alphaMap,N=M.alphaTest>0,_t=!!M.alphaHash,Et=!!M.extensions,Vt=!!k.attributes.uv1,Ft=!!k.attributes.uv2,pe=!!k.attributes.uv3,de=Si;return M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(de=i.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:j,defines:M.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:q,instancing:F,instancingColor:F&&st.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ai,map:V,matcap:W,envMap:T,envMapMode:T&&at.mapping,envMapCubeUVHeight:ot,aoMap:H,lightMap:B,bumpMap:z,normalMap:P,displacementMap:d&&X,emissiveMap:$,normalMapObjectSpace:P&&M.normalMapType===Dp,normalMapTangentSpace:P&&M.normalMapType===Al,metalnessMap:b,roughnessMap:_,anisotropy:O,anisotropyMap:ft,clearcoat:J,clearcoatMap:xt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Ut,iridescence:Q,iridescenceMap:ut,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:vt,specularColorMap:At,specularIntensityMap:Dt,transmission:yt,transmissionMap:Ht,thicknessMap:le,gradientMap:Jt,opaque:M.transparent===!1&&M.blending===Cs,alphaMap:wt,alphaTest:N,alphaHash:_t,combine:M.combine,mapUv:V&&g(M.map.channel),aoMapUv:H&&g(M.aoMap.channel),lightMapUv:B&&g(M.lightMap.channel),bumpMapUv:z&&g(M.bumpMap.channel),normalMapUv:P&&g(M.normalMap.channel),displacementMapUv:X&&g(M.displacementMap.channel),emissiveMapUv:$&&g(M.emissiveMap.channel),metalnessMapUv:b&&g(M.metalnessMap.channel),roughnessMapUv:_&&g(M.roughnessMap.channel),anisotropyMapUv:ft&&g(M.anisotropyMap.channel),clearcoatMapUv:xt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(M.sheenRoughnessMap.channel),specularMapUv:vt&&g(M.specularMap.channel),specularColorMapUv:At&&g(M.specularColorMap.channel),specularIntensityMapUv:Dt&&g(M.specularIntensityMap.channel),transmissionMapUv:Ht&&g(M.transmissionMap.channel),thicknessMapUv:le&&g(M.thicknessMap.channel),alphaMapUv:wt&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(P||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:Ft,vertexUv3s:pe,pointsUvs:st.isPoints===!0&&!!k.attributes.uv&&(V||wt),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:st.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,useLegacyLights:i._useLegacyLights,decodeVideoTexture:V&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Et&&M.extensions.derivatives===!0,extensionFragDepth:Et&&M.extensions.fragDepth===!0,extensionDrawBuffers:Et&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Et&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Et&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function w(M){let S=y[M.type],D;if(S){let G=Fn[S];D=s0.clone(G.uniforms)}else D=M.uniforms;return D}function R(M,S){let D;for(let G=0,st=l.length;G<st;G++){let U=l[G];if(U.cacheKey===S){D=U,++D.usedTimes;break}}return D===void 0&&(D=new fx(i,S,M,r),l.push(D)),D}function A(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function E(M){c.remove(M)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:l,dispose:L}}function gx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,y,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=y,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,y,g,m){let f=a(u,d,p,y,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,y,g,m){let f=a(u,d,p,y,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||yx),n.length>1&&n.sort(d||ku),s.length>1&&s.sort(d||ku)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i,t){let e=new vx,n=_x(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new zt,o=new zt;function c(h,u){let d=0,p=0,y=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,m=0,f=0,v=0,x=0,w=0,R=0,A=0,E=0,L=0,M=0;h.sort(bx);let S=u===!0?Math.PI:1;for(let G=0,st=h.length;G<st;G++){let U=h[G],k=U.color,Y=U.intensity,at=U.distance,ot=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=k.r*Y*S,p+=k.g*Y*S,y+=k.b*Y*S;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(U.sh.coefficients[tt],Y);M++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let dt=U.shadow,ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,s.directionalShadow[g]=ht,s.directionalShadowMap[g]=ot,s.directionalShadowMatrix[g]=U.shadow.matrix,w++}s.directional[g]=tt,g++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(k).multiplyScalar(Y*S),tt.distance=at,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,s.spot[f]=tt;let dt=U.shadow;if(U.map&&(s.spotLightMap[E]=U.map,E++,dt.updateMatrices(U),U.castShadow&&L++),s.spotLightMatrix[f]=dt.matrix,U.castShadow){let ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,s.spotShadow[f]=ht,s.spotShadowMap[f]=ot,A++}f++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(k).multiplyScalar(Y),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=tt,v++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*S),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let dt=U.shadow,ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,ht.shadowCameraNear=dt.camera.near,ht.shadowCameraFar=dt.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=ot,s.pointShadowMatrix[m]=U.shadow.matrix,R++}s.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(Y*S),tt.groundColor.copy(U.groundColor).multiplyScalar(Y*S),s.hemi[x]=tt,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=y;let D=s.hash;(D.directionalLength!==g||D.pointLength!==m||D.spotLength!==f||D.rectAreaLength!==v||D.hemiLength!==x||D.numDirectionalShadows!==w||D.numPointShadows!==R||D.numSpotShadows!==A||D.numSpotMaps!==E||D.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+E-L,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,D.directionalLength=g,D.pointLength=m,D.spotLength=f,D.rectAreaLength=v,D.hemiLength=x,D.numDirectionalShadows=w,D.numPointShadows=R,D.numSpotShadows=A,D.numSpotMaps=E,D.numLightProbes=M,s.version=Mx++)}function l(h,u){let d=0,p=0,y=0,g=0,m=0,f=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let w=h[v];if(w.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(w.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),y++}else if(w.isRectAreaLight){let R=s.rectArea[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(w.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function Hu(i,t){let e=new wx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ex(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Hu(i,t),e.set(r,[c])):a>=o.length?(c=new Hu(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Yc=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$c=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,t,e){let n=new wr,s=new Mt,r=new Mt,a=new Ve,o=new Yc({depthPacking:Ip}),c=new $c,l={},h=e.maxTextureSize,u={[Hn]:We,[We]:Hn,[en]:en},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Sx,fragmentShader:Tx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let y=new he;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let f=this.type;this.render=function(A,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ei),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let st=f!==ti&&this.type===ti,U=f===ti&&this.type!==ti;for(let k=0,Y=A.length;k<Y;k++){let at=A[k],ot=at.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let tt=ot.getFrameExtents();if(s.multiply(tt),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,ot.mapSize.y=r.y)),ot.map===null||st===!0||U===!0){let ht=this.type!==ti?{minFilter:on,magFilter:on}:{};ot.map!==null&&ot.map.dispose(),ot.map=new An(s.x,s.y,ht),ot.map.texture.name=at.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let dt=ot.getViewportCount();for(let ht=0;ht<dt;ht++){let bt=ot.getViewport(ht);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),G.viewport(a),ot.updateMatrices(at,ht),n=ot.getFrustum(),w(E,L,ot.camera,at,this.type)}ot.isPointLightShadow!==!0&&this.type===ti&&v(ot,L),ot.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,D)};function v(A,E){let L=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,L,p,g,null)}function x(A,E,L,M){let S=null,D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=S.uuid,st=E.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let k=U[st];k===void 0&&(k=S.clone(),U[st]=k,E.addEventListener("dispose",R)),S=k}if(S.visible=E.visible,S.wireframe=E.wireframe,M===ti?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=L}return S}function w(A,E,L,M,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ti)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let st=t.update(A),U=A.material;if(Array.isArray(U)){let k=st.groups;for(let Y=0,at=k.length;Y<at;Y++){let ot=k[Y],tt=U[ot.materialIndex];if(tt&&tt.visible){let dt=x(A,tt,M,S);A.onBeforeShadow(i,A,E,L,st,dt,ot),i.renderBufferDirect(L,null,st,dt,A,ot),A.onAfterShadow(i,A,E,L,st,dt,ot)}}}else if(U.visible){let k=x(A,U,M,S);A.onBeforeShadow(i,A,E,L,st,k,null),i.renderBufferDirect(L,null,st,k,A,null),A.onAfterShadow(i,A,E,L,st,k,null)}}let G=A.children;for(let st=0,U=G.length;st<U;st++)w(G[st],E,L,M,S)}function R(A){A.target.removeEventListener("dispose",R);for(let L in l){let M=l[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Rx(i,t,e){let n=e.isWebGL2;function s(){let N=!1,_t=new Ve,Et=null,Vt=new Ve(0,0,0,0);return{setMask:function(Ft){Et!==Ft&&!N&&(i.colorMask(Ft,Ft,Ft,Ft),Et=Ft)},setLocked:function(Ft){N=Ft},setClear:function(Ft,pe,de,Ie,Xe){Xe===!0&&(Ft*=Ie,pe*=Ie,de*=Ie),_t.set(Ft,pe,de,Ie),Vt.equals(_t)===!1&&(i.clearColor(Ft,pe,de,Ie),Vt.copy(_t))},reset:function(){N=!1,Et=null,Vt.set(-1,0,0,0)}}}function r(){let N=!1,_t=null,Et=null,Vt=null;return{setTest:function(Ft){Ft?q(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!N&&(i.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(Et!==Ft){switch(Ft){case cp:i.depthFunc(i.NEVER);break;case lp:i.depthFunc(i.ALWAYS);break;case hp:i.depthFunc(i.LESS);break;case La:i.depthFunc(i.LEQUAL);break;case up:i.depthFunc(i.EQUAL);break;case dp:i.depthFunc(i.GEQUAL);break;case fp:i.depthFunc(i.GREATER);break;case pp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ft}},setLocked:function(Ft){N=Ft},setClear:function(Ft){Vt!==Ft&&(i.clearDepth(Ft),Vt=Ft)},reset:function(){N=!1,_t=null,Et=null,Vt=null}}}function a(){let N=!1,_t=null,Et=null,Vt=null,Ft=null,pe=null,de=null,Ie=null,Xe=null;return{setTest:function(fe){N||(fe?q(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(fe){_t!==fe&&!N&&(i.stencilMask(fe),_t=fe)},setFunc:function(fe,Be,un){(Et!==fe||Vt!==Be||Ft!==un)&&(i.stencilFunc(fe,Be,un),Et=fe,Vt=Be,Ft=un)},setOp:function(fe,Be,un){(pe!==fe||de!==Be||Ie!==un)&&(i.stencilOp(fe,Be,un),pe=fe,de=Be,Ie=un)},setLocked:function(fe){N=fe},setClear:function(fe){Xe!==fe&&(i.clearStencil(fe),Xe=fe)},reset:function(){N=!1,_t=null,Et=null,Vt=null,Ft=null,pe=null,de=null,Ie=null,Xe=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},p={},y=new WeakMap,g=[],m=null,f=!1,v=null,x=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,st=null,U=null,k=null,Y=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,tt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ot=tt>=1):dt.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ot=tt>=2);let ht=null,bt={},K=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),gt=new Ve().fromArray(K),St=new Ve().fromArray(j);function Rt(N,_t,Et,Vt){let Ft=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<Et;de++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(_t+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return pe}let F={};F[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(F[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),q(i.DEPTH_TEST),c.setFunc(La),$(!1),b(vh),q(i.CULL_FACE),P(Ei);function q(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function V(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function W(N,_t){return p[N]!==_t?(i.bindFramebuffer(N,_t),p[N]=_t,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=_t),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function T(N,_t){let Et=g,Vt=!1;if(N)if(Et=y.get(_t),Et===void 0&&(Et=[],y.set(_t,Et)),N.isWebGLMultipleRenderTargets){let Ft=N.texture;if(Et.length!==Ft.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,de=Ft.length;pe<de;pe++)Et[pe]=i.COLOR_ATTACHMENT0+pe;Et.length=Ft.length,Vt=!0}}else Et[0]!==i.COLOR_ATTACHMENT0&&(Et[0]=i.COLOR_ATTACHMENT0,Vt=!0);else Et[0]!==i.BACK&&(Et[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(Et):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Et))}function H(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let B={[Hi]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};if(n)B[wh]=i.MIN,B[Eh]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(B[wh]=N.MIN_EXT,B[Eh]=N.MAX_EXT)}let z={[Zf]:i.ZERO,[Jf]:i.ONE,[Kf]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,_t,Et,Vt,Ft,pe,de,Ie,Xe,fe){if(N===Ei){f===!0&&(V(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),N!==qf){if(N!==v||fe!==D){if((x!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),x=Hi,A=Hi),fe)switch(N){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,R=null,E=null,L=null,M.set(0,0,0),S=0,v=N,D=fe}return}Ft=Ft||_t,pe=pe||Et,de=de||Vt,(_t!==x||Ft!==A)&&(i.blendEquationSeparate(B[_t],B[Ft]),x=_t,A=Ft),(Et!==w||Vt!==R||pe!==E||de!==L)&&(i.blendFuncSeparate(z[Et],z[Vt],z[pe],z[de]),w=Et,R=Vt,E=pe,L=de),(Ie.equals(M)===!1||Xe!==S)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Xe),M.copy(Ie),S=Xe),v=N,D=!1}function X(N,_t){N.side===en?V(i.CULL_FACE):q(i.CULL_FACE);let Et=N.side===We;_t&&(Et=!Et),$(Et),N.blending===Cs&&N.transparent===!1?P(Ei):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let Vt=N.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),O(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function b(N){N!==Wf?(q(i.CULL_FACE),N!==st&&(N===vh?i.cullFace(i.BACK):N===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),st=N}function _(N){N!==U&&(ot&&i.lineWidth(N),U=N)}function O(N,_t,Et){N?(q(i.POLYGON_OFFSET_FILL),(k!==_t||Y!==Et)&&(i.polygonOffset(_t,Et),k=_t,Y=Et)):V(i.POLYGON_OFFSET_FILL)}function J(N){N?q(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function Q(N){N===void 0&&(N=i.TEXTURE0+at-1),ht!==N&&(i.activeTexture(N),ht=N)}function et(N,_t,Et){Et===void 0&&(ht===null?Et=i.TEXTURE0+at-1:Et=ht);let Vt=bt[Et];Vt===void 0&&(Vt={type:void 0,texture:void 0},bt[Et]=Vt),(Vt.type!==N||Vt.texture!==_t)&&(ht!==Et&&(i.activeTexture(Et),ht=Et),i.bindTexture(N,_t||F[N]),Vt.type=N,Vt.texture=_t)}function yt(){let N=bt[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){gt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),gt.copy(N))}function Ht(N){St.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function le(N,_t){let Et=u.get(_t);Et===void 0&&(Et=new WeakMap,u.set(_t,Et));let Vt=Et.get(N);Vt===void 0&&(Vt=i.getUniformBlockIndex(_t,N.name),Et.set(N,Vt))}function Jt(N,_t){let Vt=u.get(_t).get(N);h.get(_t)!==Vt&&(i.uniformBlockBinding(_t,Vt,N.__bindingPointIndex),h.set(_t,Vt))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ht=null,bt={},p={},y=new WeakMap,g=[],m=null,f=!1,v=null,x=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,st=null,U=null,k=null,Y=null,gt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:q,disable:V,bindFramebuffer:W,drawBuffers:T,useProgram:H,setBlending:P,setMaterial:X,setFlipSided:$,setCullFace:b,setLineWidth:_,setPolygonOffset:O,setScissorTest:J,activeTexture:Q,bindTexture:et,unbindTexture:yt,compressedTexImage2D:ft,compressedTexImage3D:xt,texImage2D:vt,texImage3D:At,updateUBOMapping:le,uniformBlockBinding:Jt,texStorage2D:Ct,texStorage3D:pt,texSubImage2D:Pt,texSubImage3D:Ut,compressedTexSubImage2D:ut,compressedTexSubImage3D:$t,scissor:Dt,viewport:Ht,reset:wt}}function Cx(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(b,_){return p?new OffscreenCanvas(b,_):Ha("canvas")}function g(b,_,O,J){let Q=1;if((b.width>J||b.height>J)&&(Q=J/Math.max(b.width,b.height)),Q<1||_===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let et=_?Oc:Math.floor,yt=et(Q*b.width),ft=et(Q*b.height);u===void 0&&(u=y(yt,ft));let xt=O?y(yt,ft):u;return xt.width=yt,xt.height=ft,xt.getContext("2d").drawImage(b,0,0,yt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+yt+"x"+ft+")."),xt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return nu(b.width)&&nu(b.height)}function f(b){return o?!1:b.wrapS!==Sn||b.wrapT!==Sn||b.minFilter!==on&&b.minFilter!==xn}function v(b,_){return b.generateMipmaps&&_&&b.minFilter!==on&&b.minFilter!==xn}function x(b){i.generateMipmap(b)}function w(b,_,O,J,Q=!1){if(o===!1)return _;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let et=_;if(_===i.RED&&(O===i.FLOAT&&(et=i.R32F),O===i.HALF_FLOAT&&(et=i.R16F),O===i.UNSIGNED_BYTE&&(et=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(et=i.R8UI),O===i.UNSIGNED_SHORT&&(et=i.R16UI),O===i.UNSIGNED_INT&&(et=i.R32UI),O===i.BYTE&&(et=i.R8I),O===i.SHORT&&(et=i.R16I),O===i.INT&&(et=i.R32I)),_===i.RG&&(O===i.FLOAT&&(et=i.RG32F),O===i.HALF_FLOAT&&(et=i.RG16F),O===i.UNSIGNED_BYTE&&(et=i.RG8)),_===i.RGBA){let yt=Q?Ua:me.getTransfer(J);O===i.FLOAT&&(et=i.RGBA32F),O===i.HALF_FLOAT&&(et=i.RGBA16F),O===i.UNSIGNED_BYTE&&(et=yt===Me?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function R(b,_,O){return v(b,O)===!0||b.isFramebufferTexture&&b.minFilter!==on&&b.minFilter!==xn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function A(b){return b===on||b===Sh||b===qo?i.NEAREST:i.LINEAR}function E(b){let _=b.target;_.removeEventListener("dispose",E),M(_),_.isVideoTexture&&h.delete(_)}function L(b){let _=b.target;_.removeEventListener("dispose",L),D(_)}function M(b){let _=n.get(b);if(_.__webglInit===void 0)return;let O=b.source,J=d.get(O);if(J){let Q=J[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(J).length===0&&d.delete(O)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let O=b.source,J=d.get(O);delete J[_.__cacheKey],a.memory.textures--}function D(b){let _=b.texture,O=n.get(b),J=n.get(_);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(O.__webglFramebuffer[Q]))for(let et=0;et<O.__webglFramebuffer[Q].length;et++)i.deleteFramebuffer(O.__webglFramebuffer[Q][et]);else i.deleteFramebuffer(O.__webglFramebuffer[Q]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[Q])}else{if(Array.isArray(O.__webglFramebuffer))for(let Q=0;Q<O.__webglFramebuffer.length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[Q]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let Q=0;Q<O.__webglColorRenderbuffer.length;Q++)O.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[Q]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Q=0,et=_.length;Q<et;Q++){let yt=n.get(_[Q]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(_[Q])}n.remove(_),n.remove(b)}let G=0;function st(){G=0}function U(){let b=G;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function k(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Y(b,_){let O=n.get(b);if(b.isVideoTexture&&X(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(O,b,_);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function at(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){gt(O,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function ot(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){gt(O,b,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function tt(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){St(O,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let dt={[ri]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},ht={[on]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[bp]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},bt={[Up]:i.NEVER,[Bp]:i.ALWAYS,[Np]:i.LESS,[fd]:i.LEQUAL,[Op]:i.EQUAL,[Hp]:i.GEQUAL,[kp]:i.GREATER,[Fp]:i.NOTEQUAL};function K(b,_,O){if(O?(i.texParameteri(b,i.TEXTURE_WRAP_S,dt[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,dt[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,dt[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ht[_.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==Sn||_.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,A(_.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,A(_.minFilter)),_.minFilter!==on&&_.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,bt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let J=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===on||_.minFilter!==qo&&_.minFilter!==_r||_.type===wi&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===Mr&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function j(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let et=k(_);if(et!==b.__cacheKey){Q[et]===void 0&&(Q[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[et].usedTimes++;let yt=Q[b.__cacheKey];yt!==void 0&&(Q[b.__cacheKey].usedTimes--,yt.usedTimes===0&&S(_)),b.__cacheKey=et,b.__webglTexture=Q[et].texture}return O}function gt(b,_,O){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let Q=j(b,_),et=_.source;e.bindTexture(J,b.__webglTexture,i.TEXTURE0+O);let yt=n.get(et);if(et.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);let ft=me.getPrimaries(me.workingColorSpace),xt=_.colorSpace===vn?null:me.getPrimaries(_.colorSpace),Pt=_.colorSpace===vn||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ut=f(_)&&m(_.image)===!1,ut=g(_.image,Ut,!1,s.maxTextureSize);ut=$(_,ut);let $t=m(ut)||o,Ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),vt=w(_.internalFormat,Ct,pt,_.colorSpace,_.isVideoTexture);K(J,_,$t);let At,Dt=_.mipmaps,Ht=o&&_.isVideoTexture!==!0&&vt!==ud,le=yt.__version===void 0||Q===!0,Jt=R(_,ut,$t);if(_.isDepthTexture)vt=i.DEPTH_COMPONENT,o?_.type===wi?vt=i.DEPTH_COMPONENT32F:_.type===bi?vt=i.DEPTH_COMPONENT24:_.type===Gi?vt=i.DEPTH24_STENCIL8:vt=i.DEPTH_COMPONENT16:_.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Vi&&vt===i.DEPTH_COMPONENT&&_.type!==Tl&&_.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=bi,pt=r.convert(_.type)),_.format===Us&&vt===i.DEPTH_COMPONENT&&(vt=i.DEPTH_STENCIL,_.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Gi,pt=r.convert(_.type))),le&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,vt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,vt,ut.width,ut.height,0,Ct,pt,null));else if(_.isDataTexture)if(Dt.length>0&&$t){Ht&&le&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,pt,At.data):e.texImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,Ct,pt,At.data);_.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Ct,pt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,vt,ut.width,ut.height,0,Ct,pt,ut.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,Dt[0].width,Dt[0].height,ut.depth);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],_.format!==Tn?Ct!==null?Ht?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,At.width,At.height,ut.depth,Ct,At.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,vt,At.width,At.height,ut.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,At.width,At.height,ut.depth,Ct,pt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,vt,At.width,At.height,ut.depth,0,Ct,pt,At.data)}else{Ht&&le&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],_.format!==Tn?Ct!==null?Ht?e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,pt,At.data):e.texImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,Ct,pt,At.data)}else if(_.isDataArrayTexture)Ht?(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,pt,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,ut.width,ut.height,ut.depth,0,Ct,pt,ut.data);else if(_.isData3DTexture)Ht?(le&&e.texStorage3D(i.TEXTURE_3D,Jt,vt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,pt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,vt,ut.width,ut.height,ut.depth,0,Ct,pt,ut.data);else if(_.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height);else{let wt=ut.width,N=ut.height;for(let _t=0;_t<Jt;_t++)e.texImage2D(i.TEXTURE_2D,_t,vt,wt,N,0,Ct,pt,null),wt>>=1,N>>=1}}else if(Dt.length>0&&$t){Ht&&le&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Ct,pt,At):e.texImage2D(i.TEXTURE_2D,wt,vt,Ct,pt,At);_.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,pt,ut)):e.texImage2D(i.TEXTURE_2D,0,vt,Ct,pt,ut);v(_,$t)&&x(J),yt.__version=et.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function St(b,_,O){if(_.image.length!==6)return;let J=j(b,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let et=n.get(Q);if(Q.version!==et.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let yt=me.getPrimaries(me.workingColorSpace),ft=_.colorSpace===vn?null:me.getPrimaries(_.colorSpace),xt=_.colorSpace===vn||yt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Pt=_.isCompressedTexture||_.image[0].isCompressedTexture,Ut=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let wt=0;wt<6;wt++)!Pt&&!Ut?ut[wt]=g(_.image[wt],!1,!0,s.maxCubemapSize):ut[wt]=Ut?_.image[wt].image:_.image[wt],ut[wt]=$(_,ut[wt]);let $t=ut[0],Ct=m($t)||o,pt=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),At=w(_.internalFormat,pt,vt,_.colorSpace),Dt=o&&_.isVideoTexture!==!0,Ht=et.__version===void 0||J===!0,le=R(_,$t,Ct);K(i.TEXTURE_CUBE_MAP,_,Ct);let Jt;if(Pt){Dt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,At,$t.width,$t.height);for(let wt=0;wt<6;wt++){Jt=ut[wt].mipmaps;for(let N=0;N<Jt.length;N++){let _t=Jt[N];_.format!==Tn?pt!==null?Dt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,_t.width,_t.height,pt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,At,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,_t.width,_t.height,pt,vt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,At,_t.width,_t.height,0,pt,vt,_t.data)}}}else{Jt=_.mipmaps,Dt&&Ht&&(Jt.length>0&&le++,e.texStorage2D(i.TEXTURE_CUBE_MAP,le,At,ut[0].width,ut[0].height));for(let wt=0;wt<6;wt++)if(Ut){Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ut[wt].width,ut[wt].height,pt,vt,ut[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,At,ut[wt].width,ut[wt].height,0,pt,vt,ut[wt].data);for(let N=0;N<Jt.length;N++){let Et=Jt[N].image[wt].image;Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,Et.width,Et.height,pt,vt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,At,Et.width,Et.height,0,pt,vt,Et.data)}}else{Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,pt,vt,ut[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,At,pt,vt,ut[wt]);for(let N=0;N<Jt.length;N++){let _t=Jt[N];Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,pt,vt,_t.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,At,pt,vt,_t.image[wt])}}}v(_,Ct)&&x(i.TEXTURE_CUBE_MAP),et.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Rt(b,_,O,J,Q,et){let yt=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),xt=w(O.internalFormat,yt,ft,O.colorSpace);if(!n.get(_).__hasExternalTextures){let Ut=Math.max(1,_.width>>et),ut=Math.max(1,_.height>>et);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,et,xt,Ut,ut,_.depth,0,yt,ft,null):e.texImage2D(Q,et,xt,Ut,ut,0,yt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,n.get(O).__webglTexture,0,z(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,n.get(O).__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(b,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer&&!_.stencilBuffer){let J=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||P(_)){let Q=_.depthTexture;Q&&Q.isDepthTexture&&(Q.type===wi?J=i.DEPTH_COMPONENT32F:Q.type===bi&&(J=i.DEPTH_COMPONENT24));let et=z(_);P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,J,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,et,J,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(_.depthBuffer&&_.stencilBuffer){let J=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let J=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let Q=0;Q<J.length;Q++){let et=J[Q],yt=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),xt=w(et.internalFormat,yt,ft,et.colorSpace),Pt=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,xt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let J=n.get(_.depthTexture).__webglTexture,Q=z(_);if(_.depthTexture.format===Vi)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Us)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function V(b){let _=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");q(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]=i.createRenderbuffer(),F(_.__webglDepthbuffer[J],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),F(_.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(b,_,O){let J=n.get(b);_!==void 0&&Rt(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&V(b)}function T(b){let _=b.texture,O=n.get(b),J=n.get(_);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++);let Q=b.isWebGLCubeRenderTarget===!0,et=b.isWebGLMultipleRenderTargets===!0,yt=m(b)||o;if(Q){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let xt=0;xt<_.mipmaps.length;xt++)O.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(et)if(s.drawBuffers){let ft=b.texture;for(let xt=0,Pt=ft.length;xt<Pt;xt++){let Ut=n.get(ft[xt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&P(b)===!1){let ft=et?_:[_];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<ft.length;xt++){let Pt=ft[xt];O.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);let Ut=r.convert(Pt.format,Pt.colorSpace),ut=r.convert(Pt.type),$t=w(Pt.internalFormat,Ut,ut,Pt.colorSpace,b.isXRRenderTarget===!0),Ct=z(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,$t,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),F(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),K(i.TEXTURE_CUBE_MAP,_,yt);for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)Rt(O.__webglFramebuffer[ft][xt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else Rt(O.__webglFramebuffer[ft],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);v(_,yt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){let ft=b.texture;for(let xt=0,Pt=ft.length;xt<Pt;xt++){let Ut=ft[xt],ut=n.get(Ut);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),K(i.TEXTURE_2D,Ut,yt),Rt(O.__webglFramebuffer,b,Ut,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),v(Ut,yt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,J.__webglTexture),K(ft,_,yt),o&&_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)Rt(O.__webglFramebuffer[xt],b,_,i.COLOR_ATTACHMENT0,ft,xt);else Rt(O.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ft,0);v(_,yt)&&x(ft),e.unbindTexture()}b.depthBuffer&&V(b)}function H(b){let _=m(b)||o,O=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let J=0,Q=O.length;J<Q;J++){let et=O[J];if(v(et,_)){let yt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ft=n.get(et).__webglTexture;e.bindTexture(yt,ft),x(yt),e.unbindTexture()}}}function B(b){if(o&&b.samples>0&&P(b)===!1){let _=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],O=b.width,J=b.height,Q=i.COLOR_BUFFER_BIT,et=[],yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(b),xt=b.isWebGLMultipleRenderTargets===!0;if(xt)for(let Pt=0;Pt<_.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Pt=0;Pt<_.length;Pt++){et.push(i.COLOR_ATTACHMENT0+Pt),b.depthBuffer&&et.push(yt);let Ut=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Ut===!1&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),xt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]),Ut===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[yt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[yt])),xt){let ut=n.get(_[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<_.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]);let Ut=n.get(_[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function z(b){return Math.min(s.maxSamples,b.samples)}function P(b){let _=n.get(b);return o&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function X(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function $(b,_){let O=b.colorSpace,J=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Nc||O!==ai&&O!==vn&&(me.getTransfer(O)===Me?o===!1?t.has("EXT_sRGB")===!0&&J===Tn?(b.format=Nc,b.minFilter=xn,b.generateMipmaps=!1):_=Ba.sRGBToLinear(_):(J!==Tn||Q!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}this.allocateTextureUnit=U,this.resetTextureUnits=st,this.setTexture2D=Y,this.setTexture2DArray=at,this.setTexture3D=ot,this.setTextureCube=tt,this.rebindTextures=W,this.setupRenderTarget=T,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=P}function Px(i,t,e){let n=e.isWebGL2;function s(r,a=vn){let o,c=me.getTransfer(a);if(r===Ti)return i.UNSIGNED_BYTE;if(r===ad)return i.UNSIGNED_SHORT_4_4_4_4;if(r===od)return i.UNSIGNED_SHORT_5_5_5_1;if(r===wp)return i.BYTE;if(r===Ep)return i.SHORT;if(r===Tl)return i.UNSIGNED_SHORT;if(r===rd)return i.INT;if(r===bi)return i.UNSIGNED_INT;if(r===wi)return i.FLOAT;if(r===Mr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Sp)return i.ALPHA;if(r===Tn)return i.RGBA;if(r===Tp)return i.LUMINANCE;if(r===Ap)return i.LUMINANCE_ALPHA;if(r===Vi)return i.DEPTH_COMPONENT;if(r===Us)return i.DEPTH_STENCIL;if(r===Nc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Rp)return i.RED;if(r===cd)return i.RED_INTEGER;if(r===Cp)return i.RG;if(r===ld)return i.RG_INTEGER;if(r===hd)return i.RGBA_INTEGER;if(r===Yo||r===$o||r===Zo||r===Jo)if(c===Me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Th||r===Ah||r===Rh||r===Ch)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Th)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ah)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Rh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ch)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ud)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ph||r===Lh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ph)return c===Me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Lh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ih||r===Dh||r===Uh||r===Nh||r===Oh||r===kh||r===Fh||r===Hh||r===Bh||r===zh||r===Gh||r===Vh||r===Wh||r===Xh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ih)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xh)return c===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ko||r===qh||r===Yh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ko)return c===Me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pp||r===$h||r===Zh||r===Jh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ko)return o.COMPRESSED_RED_RGTC1_EXT;if(r===$h)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Zc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ot=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,y=.005;l.inputState.pinching&&d>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jc=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,y=null,g=e.getContextAttributes(),m=null,f=null,v=[],x=[],w=new Mt,R=null,A=new Ye;A.layers.enable(1),A.viewport=new Ve;let E=new Ye;E.layers.enable(2),E.viewport=new Ve;let L=[A,E],M=new Zc;M.layers.enable(1),M.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=v[K];return j===void 0&&(j=new gr,v[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=v[K];return j===void 0&&(j=new gr,v[K]=j),j.getGripSpace()},this.getHand=function(K){let j=v[K];return j===void 0&&(j=new gr,v[K]=j),j.getHandSpace()};function G(K){let j=x.indexOf(K.inputSource);if(j===-1)return;let gt=v[j];gt!==void 0&&(gt.update(K.inputSource,K.frame,l||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function st(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",U);for(let K=0;K<v.length;K++){let j=x[K];j!==null&&(x[K]=null,v[K].disconnect(j))}S=null,D=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",st),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new An(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,gt=null,St=null;g.depth&&(St=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Us:Vi,gt=g.stencil?Gi:bi);let Rt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new An(d.textureWidth,d.textureHeight,{format:Tn,type:Ti,depthTexture:new $a(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let F=t.properties.get(f);F.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(K){for(let j=0;j<K.removed.length;j++){let gt=K.removed[j],St=x.indexOf(gt);St>=0&&(x[St]=null,v[St].disconnect(gt))}for(let j=0;j<K.added.length;j++){let gt=K.added[j],St=x.indexOf(gt);if(St===-1){for(let F=0;F<v.length;F++)if(F>=x.length){x.push(gt),St=F;break}else if(x[F]===null){x[F]=gt,St=F;break}if(St===-1)break}let Rt=v[St];Rt&&Rt.connect(gt)}}let k=new I,Y=new I;function at(K,j,gt){k.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);let St=k.distanceTo(Y),Rt=j.projectionMatrix.elements,F=gt.projectionMatrix.elements,q=Rt[14]/(Rt[10]-1),V=Rt[14]/(Rt[10]+1),W=(Rt[9]+1)/Rt[5],T=(Rt[9]-1)/Rt[5],H=(Rt[8]-1)/Rt[0],B=(F[8]+1)/F[0],z=q*H,P=q*B,X=St/(-H+B),$=X*-H;j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($),K.translateZ(X),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let b=q+X,_=V+X,O=z-$,J=P+(St-$),Q=W*V/_*b,et=T*V/_*b;K.projectionMatrix.makePerspective(O,J,Q,et,b,_),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function ot(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;M.near=E.near=A.near=K.near,M.far=E.far=A.far=K.far,(S!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,D=M.far);let j=K.parent,gt=M.cameras;ot(M,j);for(let St=0;St<gt.length;St++)ot(gt[St],j);gt.length===2?at(M,A,E):M.projectionMatrix.copy(A.projectionMatrix),tt(K,M,j)};function tt(K,j,gt){gt===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let dt=null;function ht(K,j){if(h=j.getViewerPose(l||a),y=j,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let St=!1;gt.length!==M.cameras.length&&(M.cameras.length=0,St=!0);for(let Rt=0;Rt<gt.length;Rt++){let F=gt[Rt],q=null;if(p!==null)q=p.getViewport(F);else{let W=u.getViewSubImage(d,F);q=W.viewport,Rt===0&&(t.setRenderTargetTextures(f,W.colorTexture,d.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(f))}let V=L[Rt];V===void 0&&(V=new Ye,V.layers.enable(Rt),V.viewport=new Ve,L[Rt]=V),V.matrix.fromArray(F.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(F.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(q.x,q.y,q.width,q.height),Rt===0&&(M.matrix.copy(V.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),St===!0&&M.cameras.push(V)}}for(let gt=0;gt<v.length;gt++){let St=x[gt],Rt=v[gt];St!==null&&Rt!==void 0&&Rt.update(St,j,l||a)}dt&&dt(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),y=null}let bt=new yd;bt.setAnimationLoop(ht),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}};function Ix(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,gd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,x,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===We&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===We&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===We&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let w=x.program;n.uniformBlockBinding(v,w)}function l(v,x){let w=s[v.id];w===void 0&&(y(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",m));let R=x.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let x=u();v.__bindingPointIndex=x;let w=i.createBuffer(),R=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,w),w}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],w=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,E=w.length;A<E;A++){let L=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,S=L.length;M<S;M++){let D=L[M];if(p(D,A,M,R)===!0){let G=D.__offset,st=Array.isArray(D.value)?D.value:[D.value],U=0;for(let k=0;k<st.length;k++){let Y=st[k],at=g(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+U,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,U),U+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,w,R){let A=v.value,E=x+"_"+w;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let L=R[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function y(v){let x=v.uniforms,w=0,R=16;for(let E=0,L=x.length;E<L;E++){let M=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,D=M.length;S<D;S++){let G=M[S],st=Array.isArray(G.value)?G.value:[G.value];for(let U=0,k=st.length;U<k;U++){let Y=st[U],at=g(Y),ot=w%R;ot!==0&&R-ot<at.boundary&&(w+=R-ot),G.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=at.storage}}}let A=w%R;return A>0&&(w+=R-A),v.__size=w,v.__cache={},this}function g(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Er=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,f=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let x=this,w=!1,R=0,A=0,E=null,L=-1,M=null,S=new Ve,D=new Ve,G=null,st=new It(0),U=0,k=e.width,Y=e.height,at=1,ot=null,tt=null,dt=new Ve(0,0,k,Y),ht=new Ve(0,0,k,Y),bt=!1,K=new wr,j=!1,gt=!1,St=null,Rt=new zt,F=new Mt,q=new I,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function W(){return E===null?at:1}let T=n;function H(C,Z){for(let it=0;it<C.length;it++){let rt=C[it],nt=e.getContext(rt,Z);if(nt!==null)return nt}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",_t,!1),T===null){let Z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Z.shift(),T=H(Z,C),T===null)throw H(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),T.getShaderPrecisionFormat===void 0&&(T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let B,z,P,X,$,b,_,O,J,Q,et,yt,ft,xt,Pt,Ut,ut,$t,Ct,pt,vt,At,Dt,Ht;function le(){B=new Qg(T),z=new qg(T,B,t),B.init(z),At=new Px(T,B,z),P=new Rx(T,B,z),X=new ey(T),$=new gx,b=new Cx(T,B,P,$,z,At,X),_=new $g(x),O=new Kg(x),J=new l0(T,z),Dt=new Wg(T,B,J,z),Q=new jg(T,J,X,Dt),et=new ry(T,Q,J,X),Ct=new sy(T,z,b),Ut=new Yg($),yt=new mx(x,_,O,B,z,Dt,Ut),ft=new Ix(x,$),xt=new xx,Pt=new Ex(B,z),$t=new Vg(x,_,O,P,et,d,c),ut=new Ax(x,et,z),Ht=new Dx(T,X,z,P),pt=new Xg(T,B,X,z),vt=new ty(T,B,X,z),X.programs=yt.programs,x.capabilities=z,x.extensions=B,x.properties=$,x.renderLists=xt,x.shadowMap=ut,x.state=P,x.info=X}le();let Jt=new Jc(x,T);this.xr=Jt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=B.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=B.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(C){C!==void 0&&(at=C,this.setSize(k,Y,!1))},this.getSize=function(C){return C.set(k,Y)},this.setSize=function(C,Z,it=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,Y=Z,e.width=Math.floor(C*at),e.height=Math.floor(Z*at),it===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(k*at,Y*at).floor()},this.setDrawingBufferSize=function(C,Z,it){k=C,Y=Z,at=it,e.width=Math.floor(C*it),e.height=Math.floor(Z*it),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,Z,it,rt){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,Z,it,rt),P.viewport(S.copy(dt).multiplyScalar(at).floor())},this.getScissor=function(C){return C.copy(ht)},this.setScissor=function(C,Z,it,rt){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,Z,it,rt),P.scissor(D.copy(ht).multiplyScalar(at).floor())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){P.setScissorTest(bt=C)},this.setOpaqueSort=function(C){ot=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(C=!0,Z=!0,it=!0){let rt=0;if(C){let nt=!1;if(E!==null){let Lt=E.texture.format;nt=Lt===hd||Lt===ld||Lt===cd}if(nt){let Lt=E.texture.type,kt=Lt===Ti||Lt===bi||Lt===Tl||Lt===Gi||Lt===ad||Lt===od,Xt=$t.getClearColor(),Zt=$t.getClearAlpha(),te=Xt.r,Kt=Xt.g,Qt=Xt.b;kt?(p[0]=te,p[1]=Kt,p[2]=Qt,p[3]=Zt,T.clearBufferuiv(T.COLOR,0,p)):(y[0]=te,y[1]=Kt,y[2]=Qt,y[3]=Zt,T.clearBufferiv(T.COLOR,0,y))}else rt|=T.COLOR_BUFFER_BIT}Z&&(rt|=T.DEPTH_BUFFER_BIT),it&&(rt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),xt.dispose(),Pt.dispose(),$.dispose(),_.dispose(),O.dispose(),et.dispose(),Dt.dispose(),Ht.dispose(),yt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Xe),Jt.removeEventListener("sessionend",fe),St&&(St.dispose(),St=null),Be.stop()};function wt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=X.autoReset,Z=ut.enabled,it=ut.autoUpdate,rt=ut.needsUpdate,nt=ut.type;le(),X.autoReset=C,ut.enabled=Z,ut.autoUpdate=it,ut.needsUpdate=rt,ut.type=nt}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Et(C){let Z=C.target;Z.removeEventListener("dispose",Et),Vt(Z)}function Vt(C){Ft(C),$.remove(C)}function Ft(C){let Z=$.get(C).programs;Z!==void 0&&(Z.forEach(function(it){yt.releaseProgram(it)}),C.isShaderMaterial&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,it,rt,nt,Lt){Z===null&&(Z=V);let kt=nt.isMesh&&nt.matrixWorld.determinant()<0,Xt=Bf(C,Z,it,rt,nt);P.setMaterial(rt,kt);let Zt=it.index,te=1;if(rt.wireframe===!0){if(Zt=Q.getWireframeAttribute(it),Zt===void 0)return;te=2}let Kt=it.drawRange,Qt=it.attributes.position,De=Kt.start*te,dn=(Kt.start+Kt.count)*te;Lt!==null&&(De=Math.max(De,Lt.start*te),dn=Math.min(dn,(Lt.start+Lt.count)*te)),Zt!==null?(De=Math.max(De,0),dn=Math.min(dn,Zt.count)):Qt!=null&&(De=Math.max(De,0),dn=Math.min(dn,Qt.count));let ze=dn-De;if(ze<0||ze===1/0)return;Dt.setup(nt,rt,Xt,it,Zt);let $n,Te=pt;if(Zt!==null&&($n=J.get(Zt),Te=vt,Te.setIndex($n)),nt.isMesh)rt.wireframe===!0?(P.setLineWidth(rt.wireframeLinewidth*W()),Te.setMode(T.LINES)):Te.setMode(T.TRIANGLES);else if(nt.isLine){let ne=rt.linewidth;ne===void 0&&(ne=1),P.setLineWidth(ne*W()),nt.isLineSegments?Te.setMode(T.LINES):nt.isLineLoop?Te.setMode(T.LINE_LOOP):Te.setMode(T.LINE_STRIP)}else nt.isPoints?Te.setMode(T.POINTS):nt.isSprite&&Te.setMode(T.TRIANGLES);if(nt.isBatchedMesh)Te.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else if(nt.isInstancedMesh)Te.renderInstances(De,ze,nt.count);else if(it.isInstancedBufferGeometry){let ne=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Go=Math.min(it.instanceCount,ne);Te.renderInstances(De,ze,Go)}else Te.render(De,ze)};function pe(C,Z,it){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,gi(C,Z,it),C.side=Hn,C.needsUpdate=!0,gi(C,Z,it),C.side=en):gi(C,Z,it)}this.compile=function(C,Z,it=null){it===null&&(it=C),m=Pt.get(it),m.init(),v.push(m),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),C!==it&&C.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),m.setupLights(x._useLegacyLights);let rt=new Set;return C.traverse(function(nt){let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){let Xt=Lt[kt];pe(Xt,it,nt),rt.add(Xt)}else pe(Lt,it,nt),rt.add(Lt)}),v.pop(),m=null,rt},this.compileAsync=function(C,Z,it=null){let rt=this.compile(C,Z,it);return new Promise(nt=>{function Lt(){if(rt.forEach(function(kt){$.get(kt).currentProgram.isReady()&&rt.delete(kt)}),rt.size===0){nt(C);return}setTimeout(Lt,10)}B.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let de=null;function Ie(C){de&&de(C)}function Xe(){Be.stop()}function fe(){Be.start()}let Be=new yd;Be.setAnimationLoop(Ie),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){de=C,Jt.setAnimationLoop(C),C===null?Be.stop():Be.start()},Jt.addEventListener("sessionstart",Xe),Jt.addEventListener("sessionend",fe),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(Z),Z=Jt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Z,E),m=Pt.get(C,v.length),m.init(),v.push(m),Rt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K.setFromProjectionMatrix(Rt),gt=this.localClippingEnabled,j=Ut.init(this.clippingPlanes,gt),g=xt.get(C,f.length),g.init(),f.push(g),un(C,Z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ot,tt),this.info.render.frame++,j===!0&&Ut.beginShadows();let it=m.state.shadowsArray;if(ut.render(it,C,Z),j===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),$t.render(g,C),m.setupLights(x._useLegacyLights),Z.isArrayCamera){let rt=Z.cameras;for(let nt=0,Lt=rt.length;nt<Lt;nt++){let kt=rt[nt];ir(g,C,kt,kt.viewport)}}else ir(g,C,Z);E!==null&&(b.updateMultisampleRenderTarget(E),b.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,Z),Dt.resetDefaultState(),L=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function un(C,Z,it,rt){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){rt&&q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Rt);let kt=et.update(C),Xt=C.material;Xt.visible&&g.push(C,kt,Xt,it,q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let kt=et.update(C),Xt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),q.copy(C.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),q.copy(kt.boundingSphere.center)),q.applyMatrix4(C.matrixWorld).applyMatrix4(Rt)),Array.isArray(Xt)){let Zt=kt.groups;for(let te=0,Kt=Zt.length;te<Kt;te++){let Qt=Zt[te],De=Xt[Qt.materialIndex];De&&De.visible&&g.push(C,kt,De,it,q.z,Qt)}}else Xt.visible&&g.push(C,kt,Xt,it,q.z,null)}}let Lt=C.children;for(let kt=0,Xt=Lt.length;kt<Xt;kt++)un(Lt[kt],Z,it,rt)}function ir(C,Z,it,rt){let nt=C.opaque,Lt=C.transmissive,kt=C.transparent;m.setupLightsView(it),j===!0&&Ut.setGlobalState(x.clippingPlanes,it),Lt.length>0&&Zr(nt,Lt,Z,it),rt&&P.viewport(S.copy(rt)),nt.length>0&&mi(nt,Z,it),Lt.length>0&&mi(Lt,Z,it),kt.length>0&&mi(kt,Z,it),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Zr(C,Z,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Lt=z.isWebGL2;St===null&&(St=new An(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")?Mr:Ti,minFilter:_r,samples:Lt?4:0})),x.getDrawingBufferSize(F),Lt?St.setSize(F.x,F.y):St.setSize(Oc(F.x),Oc(F.y));let kt=x.getRenderTarget();x.setRenderTarget(St),x.getClearColor(st),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Xt=x.toneMapping;x.toneMapping=Si,mi(C,it,rt),b.updateMultisampleRenderTarget(St),b.updateRenderTargetMipmap(St);let Zt=!1;for(let te=0,Kt=Z.length;te<Kt;te++){let Qt=Z[te],De=Qt.object,dn=Qt.geometry,ze=Qt.material,$n=Qt.group;if(ze.side===en&&De.layers.test(rt.layers)){let Te=ze.side;ze.side=We,ze.needsUpdate=!0,sr(De,it,rt,dn,ze,$n),ze.side=Te,ze.needsUpdate=!0,Zt=!0}}Zt===!0&&(b.updateMultisampleRenderTarget(St),b.updateRenderTargetMipmap(St)),x.setRenderTarget(kt),x.setClearColor(st,U),x.toneMapping=Xt}function mi(C,Z,it){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let nt=0,Lt=C.length;nt<Lt;nt++){let kt=C[nt],Xt=kt.object,Zt=kt.geometry,te=rt===null?kt.material:rt,Kt=kt.group;Xt.layers.test(it.layers)&&sr(Xt,Z,it,Zt,te,Kt)}}function sr(C,Z,it,rt,nt,Lt){C.onBeforeRender(x,Z,it,rt,nt,Lt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),nt.onBeforeRender(x,Z,it,rt,C,Lt),nt.transparent===!0&&nt.side===en&&nt.forceSinglePass===!1?(nt.side=We,nt.needsUpdate=!0,x.renderBufferDirect(it,Z,rt,nt,C,Lt),nt.side=Hn,nt.needsUpdate=!0,x.renderBufferDirect(it,Z,rt,nt,C,Lt),nt.side=en):x.renderBufferDirect(it,Z,rt,nt,C,Lt),C.onAfterRender(x,Z,it,rt,nt,Lt)}function gi(C,Z,it){Z.isScene!==!0&&(Z=V);let rt=$.get(C),nt=m.state.lights,Lt=m.state.shadowsArray,kt=nt.state.version,Xt=yt.getParameters(C,nt.state,Lt,Z,it),Zt=yt.getProgramCacheKey(Xt),te=rt.programs;rt.environment=C.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(C.isMeshStandardMaterial?O:_).get(C.envMap||rt.environment),te===void 0&&(C.addEventListener("dispose",Et),te=new Map,rt.programs=te);let Kt=te.get(Zt);if(Kt!==void 0){if(rt.currentProgram===Kt&&rt.lightsStateVersion===kt)return Kr(C,Xt),Kt}else Xt.uniforms=yt.getUniforms(C),C.onBuild(it,Xt,x),C.onBeforeCompile(Xt,x),Kt=yt.acquireProgram(Xt,Zt),te.set(Zt,Kt),rt.uniforms=Xt.uniforms;let Qt=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=Ut.uniform),Kr(C,Xt),rt.needsLights=Gf(C),rt.lightsStateVersion=kt,rt.needsLights&&(Qt.ambientLightColor.value=nt.state.ambient,Qt.lightProbe.value=nt.state.probe,Qt.directionalLights.value=nt.state.directional,Qt.directionalLightShadows.value=nt.state.directionalShadow,Qt.spotLights.value=nt.state.spot,Qt.spotLightShadows.value=nt.state.spotShadow,Qt.rectAreaLights.value=nt.state.rectArea,Qt.ltc_1.value=nt.state.rectAreaLTC1,Qt.ltc_2.value=nt.state.rectAreaLTC2,Qt.pointLights.value=nt.state.point,Qt.pointLightShadows.value=nt.state.pointShadow,Qt.hemisphereLights.value=nt.state.hemi,Qt.directionalShadowMap.value=nt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Qt.spotShadowMap.value=nt.state.spotShadowMap,Qt.spotLightMatrix.value=nt.state.spotLightMatrix,Qt.spotLightMap.value=nt.state.spotLightMap,Qt.pointShadowMap.value=nt.state.pointShadowMap,Qt.pointShadowMatrix.value=nt.state.pointShadowMatrix),rt.currentProgram=Kt,rt.uniformsList=null,Kt}function Jr(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Ls.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Kr(C,Z){let it=$.get(C);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function Bf(C,Z,it,rt,nt){Z.isScene!==!0&&(Z=V),b.resetTextureUnits();let Lt=Z.fog,kt=rt.isMeshStandardMaterial?Z.environment:null,Xt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ai,Zt=(rt.isMeshStandardMaterial?O:_).get(rt.envMap||kt),te=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Qt=!!it.morphAttributes.position,De=!!it.morphAttributes.normal,dn=!!it.morphAttributes.color,ze=Si;rt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=x.toneMapping);let $n=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Te=$n!==void 0?$n.length:0,ne=$.get(rt),Go=m.state.lights;if(j===!0&&(gt===!0||C!==M)){let gn=C===M&&rt.id===L;Ut.setState(rt,C,gn)}let Ce=!1;rt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Go.state.version||ne.outputColorSpace!==Xt||nt.isBatchedMesh&&ne.batching===!1||!nt.isBatchedMesh&&ne.batching===!0||nt.isInstancedMesh&&ne.instancing===!1||!nt.isInstancedMesh&&ne.instancing===!0||nt.isSkinnedMesh&&ne.skinning===!1||!nt.isSkinnedMesh&&ne.skinning===!0||nt.isInstancedMesh&&ne.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ne.instancingColor===!1&&nt.instanceColor!==null||ne.envMap!==Zt||rt.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ut.numPlanes||ne.numIntersection!==Ut.numIntersection)||ne.vertexAlphas!==te||ne.vertexTangents!==Kt||ne.morphTargets!==Qt||ne.morphNormals!==De||ne.morphColors!==dn||ne.toneMapping!==ze||z.isWebGL2===!0&&ne.morphTargetsCount!==Te)&&(Ce=!0):(Ce=!0,ne.__version=rt.version);let Ii=ne.currentProgram;Ce===!0&&(Ii=gi(rt,Z,nt));let yh=!1,rr=!1,Vo=!1,Qe=Ii.getUniforms(),Di=ne.uniforms;if(P.useProgram(Ii.program)&&(yh=!0,rr=!0,Vo=!0),rt.id!==L&&(L=rt.id,rr=!0),yh||M!==C){Qe.setValue(T,"projectionMatrix",C.projectionMatrix),Qe.setValue(T,"viewMatrix",C.matrixWorldInverse);let gn=Qe.map.cameraPosition;gn!==void 0&&gn.setValue(T,q.setFromMatrixPosition(C.matrixWorld)),z.logarithmicDepthBuffer&&Qe.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Qe.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,rr=!0,Vo=!0)}if(nt.isSkinnedMesh){Qe.setOptional(T,nt,"bindMatrix"),Qe.setOptional(T,nt,"bindMatrixInverse");let gn=nt.skeleton;gn&&(z.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Qe.setValue(T,"boneTexture",gn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}nt.isBatchedMesh&&(Qe.setOptional(T,nt,"batchingTexture"),Qe.setValue(T,"batchingTexture",nt._matricesTexture,b));let Wo=it.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0&&z.isWebGL2===!0)&&Ct.update(nt,it,Ii),(rr||ne.receiveShadow!==nt.receiveShadow)&&(ne.receiveShadow=nt.receiveShadow,Qe.setValue(T,"receiveShadow",nt.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Di.envMap.value=Zt,Di.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),rr&&(Qe.setValue(T,"toneMappingExposure",x.toneMappingExposure),ne.needsLights&&zf(Di,Vo),Lt&&rt.fog===!0&&ft.refreshFogUniforms(Di,Lt),ft.refreshMaterialUniforms(Di,rt,at,Y,St),Ls.upload(T,Jr(ne),Di,b)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ls.upload(T,Jr(ne),Di,b),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Qe.setValue(T,"center",nt.center),Qe.setValue(T,"modelViewMatrix",nt.modelViewMatrix),Qe.setValue(T,"normalMatrix",nt.normalMatrix),Qe.setValue(T,"modelMatrix",nt.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let gn=rt.uniformsGroups;for(let Xo=0,Vf=gn.length;Xo<Vf;Xo++)if(z.isWebGL2){let xh=gn[Xo];Ht.update(xh,Ii),Ht.bind(xh,Ii)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ii}function zf(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Gf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,Z,it){$.get(C.texture).__webglTexture=Z,$.get(C.depthTexture).__webglTexture=it;let rt=$.get(C);rt.__hasExternalTextures=!0,rt.__hasExternalTextures&&(rt.__autoAllocateDepthBuffer=it===void 0,rt.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){let it=$.get(C);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,it=0){E=C,R=Z,A=it;let rt=!0,nt=null,Lt=!1,kt=!1;if(C){let Zt=$.get(C);Zt.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(T.FRAMEBUFFER,null),rt=!1):Zt.__webglFramebuffer===void 0?b.setupRenderTarget(C):Zt.__hasExternalTextures&&b.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);let te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(kt=!0);let Kt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?nt=Kt[Z][it]:nt=Kt[Z],Lt=!0):z.isWebGL2&&C.samples>0&&b.useMultisampledRTT(C)===!1?nt=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?nt=Kt[it]:nt=Kt,S.copy(C.viewport),D.copy(C.scissor),G=C.scissorTest}else S.copy(dt).multiplyScalar(at).floor(),D.copy(ht).multiplyScalar(at).floor(),G=bt;if(P.bindFramebuffer(T.FRAMEBUFFER,nt)&&z.drawBuffers&&rt&&P.drawBuffers(C,nt),P.viewport(S),P.scissor(D),P.setScissorTest(G),Lt){let Zt=$.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt.__webglTexture,it)}else if(kt){let Zt=$.get(C.texture),te=Z||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,it||0,te)}L=-1},this.readRenderTargetPixels=function(C,Z,it,rt,nt,Lt,kt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){P.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let Zt=C.texture,te=Zt.format,Kt=Zt.type;if(te!==Tn&&At.convert(te)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=Kt===Mr&&(B.has("EXT_color_buffer_half_float")||z.isWebGL2&&B.has("EXT_color_buffer_float"));if(Kt!==Ti&&At.convert(Kt)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===wi&&(z.isWebGL2||B.has("OES_texture_float")||B.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-rt&&it>=0&&it<=C.height-nt&&T.readPixels(Z,it,rt,nt,At.convert(te),At.convert(Kt),Lt)}finally{let Zt=E!==null?$.get(E).__webglFramebuffer:null;P.bindFramebuffer(T.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(C,Z,it=0){let rt=Math.pow(2,-it),nt=Math.floor(Z.image.width*rt),Lt=Math.floor(Z.image.height*rt);b.setTexture2D(Z,0),T.copyTexSubImage2D(T.TEXTURE_2D,it,0,0,C.x,C.y,nt,Lt),P.unbindTexture()},this.copyTextureToTexture=function(C,Z,it,rt=0){let nt=Z.image.width,Lt=Z.image.height,kt=At.convert(it.format),Xt=At.convert(it.type);b.setTexture2D(it,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,it.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,it.unpackAlignment),Z.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,rt,C.x,C.y,nt,Lt,kt,Xt,Z.image.data):Z.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,rt,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,kt,Z.mipmaps[0].data):T.texSubImage2D(T.TEXTURE_2D,rt,C.x,C.y,kt,Xt,Z.image),rt===0&&it.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,it,rt,nt=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Lt=C.max.x-C.min.x+1,kt=C.max.y-C.min.y+1,Xt=C.max.z-C.min.z+1,Zt=At.convert(rt.format),te=At.convert(rt.type),Kt;if(rt.isData3DTexture)b.setTexture3D(rt,0),Kt=T.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)b.setTexture2DArray(rt,0),Kt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,rt.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,rt.unpackAlignment);let Qt=T.getParameter(T.UNPACK_ROW_LENGTH),De=T.getParameter(T.UNPACK_IMAGE_HEIGHT),dn=T.getParameter(T.UNPACK_SKIP_PIXELS),ze=T.getParameter(T.UNPACK_SKIP_ROWS),$n=T.getParameter(T.UNPACK_SKIP_IMAGES),Te=it.isCompressedTexture?it.mipmaps[nt]:it.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,Te.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Te.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,C.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,C.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,C.min.z),it.isDataTexture||it.isData3DTexture?T.texSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,te,Te.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),T.compressedTexSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,Te.data)):T.texSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,te,Te),T.pixelStorei(T.UNPACK_ROW_LENGTH,Qt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,De),T.pixelStorei(T.UNPACK_SKIP_PIXELS,dn),T.pixelStorei(T.UNPACK_SKIP_ROWS,ze),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$n),nt===0&&rt.generateMipmaps&&T.generateMipmap(Kt),P.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?b.setTextureCube(C,0):C.isData3DTexture?b.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?b.setTexture2DArray(C,0):b.setTexture2D(C,0),P.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,P.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Rl?"display-p3":"srgb",e.unpackColorSpace=me.workingColorSpace===ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ae?Wi:dd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Wi?Ae:ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Kc=class extends Er{};Kc.prototype.isWebGL1Renderer=!0;var Za=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Qc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new I,Ja=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bn=class extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,hr=new I,bs=new I,ws=new I,Es=new Mt,ur=new Mt,wd=new zt,_a=new I,dr=new I,Ma=new I,Bu=new Mt,wc=new Mt,zu=new Mt,li=class extends Pe{constructor(t=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qc(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Ja(n,3,0,!1)),Ms.setAttribute("uv",new Ja(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(_a.set(-.5,-.5,0),ws,a,bs,s,r),ba(dr.set(.5,-.5,0),ws,a,bs,s,r),ba(Ma.set(.5,.5,0),ws,a,bs,s,r),Bu.set(0,0),wc.set(1,0),zu.set(1,1);let o=t.ray.intersectTriangle(_a,dr,Ma,!1,hr);if(o===null&&(ba(dr.set(-.5,.5,0),ws,a,bs,s,r),wc.set(0,1),o=t.ray.intersectTriangle(_a,Ma,dr,!1,hr),o===null))return;let c=t.ray.origin.distanceTo(hr);c<t.near||c>t.far||e.push({distance:c,point:hr.clone(),uv:zi.getInterpolation(hr,_a,dr,Ma,Bu,wc,zu,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ba(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*Es.x-s*Es.y,ur.y=s*Es.x+r*Es.y):ur.copy(Es),i.copy(t),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(wd)}var Ka=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new zt,Gu=new zt,wa=[],Vu=new oi,Ux=new zt,fr=new mt,pr=new ci,Oe=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ux)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Vu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),pr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Gu.multiplyMatrices(n,Ss),fr.matrixWorld=Gu,fr.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let c=wa[a];c.instanceId=r,c.object=this,e.push(c)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xi=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wu=new I,Xu=new I,qu=new zt,Ec=new br,Ea=new ci,jc=class extends Pe{constructor(t=new he,e=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wu.fromBufferAttribute(e,s-1),Xu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wu.distanceTo(Xu);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;qu.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,d=new I,p=this.isLineSegments?2:1,y=n.index,m=n.attributes.position;if(y!==null){let f=Math.max(0,a.start),v=Math.min(y.count,a.start+a.count);for(let x=f,w=v-1;x<w;x+=p){let R=y.getX(x),A=y.getX(x+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,A),Ec.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let x=f,w=v-1;x<w;x+=p){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Ec.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Yu=new I,$u=new I,Bs=class extends jc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yu.fromBufferAttribute(e,s),$u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo($u);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new zt,tl=new br,Sa=new ci,Ta=new I,Qa=class extends Pe{constructor(t=new he,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Zu.copy(s).invert(),tl.copy(t.ray).applyMatrix4(Zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let y=d,g=p;y<g;y++){let m=l.getX(y);Ta.fromBufferAttribute(u,m),Ju(Ta,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=d,g=p;y<g;y++)Ta.fromBufferAttribute(u,y),Ju(Ta,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(i,t,e,n,s,r,a){let o=tl.distanceSqToPoint(i);if(o<e){let c=new I;tl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var zs=class extends _n{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new zt;for(let p=0;p<=t;p++){let y=p/t;s[p]=this.getTangentAt(y,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,y))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],p*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new Mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends Tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Aa=new I,Sc=new Pl,Tc=new Pl,Ac=new Pl,nl=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),l=Aa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),y<1e-4&&(y=g),m<1e-4&&(m=g),Sc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,y,g,m),Tc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,y,g,m),Ac.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,y,g,m)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Tc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Sc.calc(c),Tc.calc(c),Ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Nx(i,t){let e=1-i;return e*e*t}function Ox(i,t){return 2*(1-i)*i*t}function kx(i,t){return i*i*t}function yr(i,t,e,n){return Nx(i,t)+Ox(i,e)+kx(i,n)}function Fx(i,t){let e=1-i;return e*e*e*t}function Hx(i,t){let e=1-i;return 3*e*e*i*t}function Bx(i,t){return 3*(1-i)*i*i*t}function zx(i,t){return i*i*i*t}function xr(i,t,e,n,s){return Fx(i,t)+Hx(i,e)+Bx(i,n)+zx(i,s)}var ja=class extends Mn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Mn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Mn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Mn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Mn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(t,s.x,r.x,a.x),yr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Mn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(t,s.x,r.x,a.x),yr(t,s.y,r.y,a.y),yr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ku(o,c.x,l.x,h.x,u.x),Ku(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},al=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:nl,CubicBezierCurve:ja,CubicBezierCurve3:il,EllipseCurve:Tr,LineCurve:to,LineCurve3:sl,QuadraticBezierCurve:eo,QuadraticBezierCurve3:rl,SplineCurve:no}),ol=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this}},Ar=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ja(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Tr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rr=class i extends he{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new I,d=new Mt,p=new I,y=new I,g=new I,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,y.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(y)}for(let v=0;v<=e;v++){let x=n+v*h*s,w=Math.sin(x),R=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),o.push(d.x,d.y);let E=c[3*A+0]*w,L=c[3*A+1],M=c[3*A+0]*R;l.push(E,L,M)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let w=x+v*t.length,R=w,A=w+t.length,E=w+t.length+1,L=w+1;r.push(R,A,L),r.push(E,L,A)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Gs=class i extends Rr{constructor(t=1,e=1,n=4,s=8){let r=new Ar;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},io=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new Mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],y=0,g=[],m=n/2,f=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function v(){let w=new I,R=new I,A=0,E=(e-t)/n;for(let L=0;L<=r;L++){let M=[],S=L/r,D=S*(e-t)+t;for(let G=0;G<=s;G++){let st=G/s,U=st*c+o,k=Math.sin(U),Y=Math.cos(U);R.x=D*k,R.y=-S*n+m,R.z=D*Y,u.push(R.x,R.y,R.z),w.set(k,E,Y).normalize(),d.push(w.x,w.y,w.z),p.push(st,1-S),M.push(y++)}g.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let S=g[M][L],D=g[M+1][L],G=g[M+1][L+1],st=g[M][L+1];h.push(S,D,st),h.push(D,G,st),A+=6}l.addGroup(f,A,0),f+=A}function x(w){let R=y,A=new Mt,E=new I,L=0,M=w===!0?t:e,S=w===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),y++;let D=y;for(let G=0;G<=s;G++){let U=G/s*c+o,k=Math.cos(U),Y=Math.sin(U);E.x=M*Y,E.y=m*S,E.z=M*k,u.push(E.x,E.y,E.z),d.push(0,S,0),A.x=k*.5+.5,A.y=Y*.5*S+.5,p.push(A.x,A.y),y++}for(let G=0;G<s;G++){let st=R+G,U=D+G;w===!0?h.push(U,U+1,st):h.push(U+1,U,st),L+=3}l.addGroup(f,L,w===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class i extends re{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cr=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new I,w=new I,R=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],x),p(e[A+1],w),p(e[A+2],R),c(x,w,R,v)}function c(v,x,w,R){let A=R+1,E=[];for(let L=0;L<=A;L++){E[L]=[];let M=v.clone().lerp(w,L/A),S=x.clone().lerp(w,L/A),D=A-L;for(let G=0;G<=D;G++)G===0&&L===A?E[L][G]=M:E[L][G]=M.clone().lerp(S,G/D)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){let S=Math.floor(M/2);M%2===0?(d(E[L][S+1]),d(E[L+1][S]),d(E[L][S])):(d(E[L][S+1]),d(E[L+1][S+1]),d(E[L+1][S]))}}function l(v){let x=new I;for(let w=0;w<r.length;w+=3)x.x=r[w+0],x.y=r[w+1],x.z=r[w+2],x.normalize().multiplyScalar(v),r[w+0]=x.x,r[w+1]=x.y,r[w+2]=x.z}function h(){let v=new I;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let w=m(v)/2/Math.PI+.5,R=f(v)/Math.PI+.5;a.push(w,1-R)}y(),u()}function u(){for(let v=0;v<a.length;v+=6){let x=a[v+0],w=a[v+2],R=a[v+4],A=Math.max(x,w,R),E=Math.min(x,w,R);A>.9&&E<.1&&(x<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,x){let w=v*3;x.x=t[w+0],x.y=t[w+1],x.z=t[w+2]}function y(){let v=new I,x=new I,w=new I,R=new I,A=new Mt,E=new Mt,L=new Mt;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),R.copy(v).add(x).add(w).divideScalar(3);let D=m(R);g(A,S+0,v,D),g(E,S+2,x,D),g(L,S+4,w,D)}}function g(v,x,w,R){R<0&&v.x===1&&(a[x]=v.x-1),w.x===0&&w.z===0&&(a[x]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Vs=class i extends Cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ws=class extends Ar{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ar().fromJSON(s))}return this}},Gx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Yx(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let y=e;y<s;y+=e)u=i[y],d=i[y+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Pr(r,a,e,o,c,p,0),a}};function Ed(i,t,e,n,s){let r,a;if(s===sv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Qu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Qu(r,i[r],i[r+1],a);return a&&fo(a,a.next)&&(Ir(a),a=a.next),a}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fo(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qx(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Wx(i,n,s,r):Vx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ir(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Xx(Yi(i),t,e),Pr(i,t,e,n,s,r,2)):a===2&&qx(i,t,e,n,s,r):Pr(Yi(i),t,e,n,s,r,1);break}}}function Vx(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=d&&y.y>=u&&y.y<=p&&Rs(s,o,r,c,a,l,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Wx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,y=h<u?h<d?h:d:u<d?u:d,g=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=cl(p,y,t,e,n),v=cl(g,m,t,e,n),x=i.prevZ,w=i.nextZ;for(;x&&x.z>=f&&w&&w.z<=v;){if(x.x>=p&&x.x<=g&&x.y>=y&&x.y<=m&&x!==s&&x!==a&&Rs(o,h,c,u,l,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=p&&w.x<=g&&w.y>=y&&w.y<=m&&w!==s&&w!==a&&Rs(o,h,c,u,l,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=g&&x.y>=y&&x.y<=m&&x!==s&&x!==a&&Rs(o,h,c,u,l,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=g&&w.y>=y&&w.y<=m&&w!==s&&w!==a&&Rs(o,h,c,u,l,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Xx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!fo(s,r)&&Sd(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ir(n),Ir(n.next),n=i=r),n=n.next}while(n!==i);return Yi(n)}function qx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let c=Td(a,o);a=Yi(a,a.next),c=Yi(c,c.next),Pr(a,t,e,n,s,r,0),Pr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yx(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Ed(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(tv(l));for(s.sort($x),r=0;r<s.length;r++)e=Zx(s[r],e);return e}function $x(i,t){return i.x-t.x}function Zx(i,t){let e=Jx(i,t);if(!e)return t;let n=Td(e,i);return Yi(n,n.next),Yi(e,e.next)}function Jx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Rs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Lr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Kx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Kx(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Qx(i,t,e,n){let s=i;do s.z===0&&(s.z=cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jx(s)}function jx(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ev(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nv(i,t)&&(Lr(i,t)&&Lr(t,i)&&iv(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||fo(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fo(i,t){return i.x===t.x&&i.y===t.y}function Sd(i,t,e,n){let s=Ca(Re(i,t,e)),r=Ca(Re(i,t,n)),a=Ca(Re(e,n,i)),o=Ca(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Ra(i,e,t)||r===0&&Ra(i,n,t)||a===0&&Ra(e,i,n)||o===0&&Ra(e,t,n))}function Ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ca(i){return i>0?1:i<0?-1:0}function nv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function iv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){let e=new ll(i.i,i.x,i.y),n=new ll(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qu(i,t,e,n){let s=new ll(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ju(t),td(n,t);let a=t.length;e.forEach(ju);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,td(n,e[c]);let o=Gx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Dr=class i extends he{constructor(t=new Ws([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:rv,x,w=!1,R,A,E,L;f&&(x=f.getSpacedPoints(h),w=!0,d=!1,R=f.computeFrenetFrames(h,!1),A=new I,E=new I,L=new I),d||(m=0,p=0,y=0,g=0);let M=o.extractPoints(l),S=M.shape,D=M.holes;if(!vr.isClockWise(S)){S=S.reverse();for(let T=0,H=D.length;T<H;T++){let B=D[T];vr.isClockWise(B)&&(D[T]=B.reverse())}}let st=vr.triangulateShape(S,D),U=S;for(let T=0,H=D.length;T<H;T++){let B=D[T];S=S.concat(B)}function k(T,H,B){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(H,B)}let Y=S.length,at=st.length;function ot(T,H,B){let z,P,X,$=T.x-H.x,b=T.y-H.y,_=B.x-T.x,O=B.y-T.y,J=$*$+b*b,Q=$*O-b*_;if(Math.abs(Q)>Number.EPSILON){let et=Math.sqrt(J),yt=Math.sqrt(_*_+O*O),ft=H.x-b/et,xt=H.y+$/et,Pt=B.x-O/yt,Ut=B.y+_/yt,ut=((Pt-ft)*O-(Ut-xt)*_)/($*O-b*_);z=ft+$*ut-T.x,P=xt+b*ut-T.y;let $t=z*z+P*P;if($t<=2)return new Mt(z,P);X=Math.sqrt($t/2)}else{let et=!1;$>Number.EPSILON?_>Number.EPSILON&&(et=!0):$<-Number.EPSILON?_<-Number.EPSILON&&(et=!0):Math.sign(b)===Math.sign(O)&&(et=!0),et?(z=-b,P=$,X=Math.sqrt(J)):(z=$,P=b,X=Math.sqrt(J/2))}return new Mt(z/X,P/X)}let tt=[];for(let T=0,H=U.length,B=H-1,z=T+1;T<H;T++,B++,z++)B===H&&(B=0),z===H&&(z=0),tt[T]=ot(U[T],U[B],U[z]);let dt=[],ht,bt=tt.concat();for(let T=0,H=D.length;T<H;T++){let B=D[T];ht=[];for(let z=0,P=B.length,X=P-1,$=z+1;z<P;z++,X++,$++)X===P&&(X=0),$===P&&($=0),ht[z]=ot(B[z],B[X],B[$]);dt.push(ht),bt=bt.concat(ht)}for(let T=0;T<m;T++){let H=T/m,B=p*Math.cos(H*Math.PI/2),z=y*Math.sin(H*Math.PI/2)+g;for(let P=0,X=U.length;P<X;P++){let $=k(U[P],tt[P],z);Rt($.x,$.y,-B)}for(let P=0,X=D.length;P<X;P++){let $=D[P];ht=dt[P];for(let b=0,_=$.length;b<_;b++){let O=k($[b],ht[b],z);Rt(O.x,O.y,-B)}}}let K=y+g;for(let T=0;T<Y;T++){let H=d?k(S[T],bt[T],K):S[T];w?(E.copy(R.normals[0]).multiplyScalar(H.x),A.copy(R.binormals[0]).multiplyScalar(H.y),L.copy(x[0]).add(E).add(A),Rt(L.x,L.y,L.z)):Rt(H.x,H.y,0)}for(let T=1;T<=h;T++)for(let H=0;H<Y;H++){let B=d?k(S[H],bt[H],K):S[H];w?(E.copy(R.normals[T]).multiplyScalar(B.x),A.copy(R.binormals[T]).multiplyScalar(B.y),L.copy(x[T]).add(E).add(A),Rt(L.x,L.y,L.z)):Rt(B.x,B.y,u/h*T)}for(let T=m-1;T>=0;T--){let H=T/m,B=p*Math.cos(H*Math.PI/2),z=y*Math.sin(H*Math.PI/2)+g;for(let P=0,X=U.length;P<X;P++){let $=k(U[P],tt[P],z);Rt($.x,$.y,u+B)}for(let P=0,X=D.length;P<X;P++){let $=D[P];ht=dt[P];for(let b=0,_=$.length;b<_;b++){let O=k($[b],ht[b],z);w?Rt(O.x,O.y+x[h-1].y,x[h-1].x+B):Rt(O.x,O.y,u+B)}}}j(),gt();function j(){let T=s.length/3;if(d){let H=0,B=Y*H;for(let z=0;z<at;z++){let P=st[z];F(P[2]+B,P[1]+B,P[0]+B)}H=h+m*2,B=Y*H;for(let z=0;z<at;z++){let P=st[z];F(P[0]+B,P[1]+B,P[2]+B)}}else{for(let H=0;H<at;H++){let B=st[H];F(B[2],B[1],B[0])}for(let H=0;H<at;H++){let B=st[H];F(B[0]+Y*h,B[1]+Y*h,B[2]+Y*h)}}n.addGroup(T,s.length/3-T,0)}function gt(){let T=s.length/3,H=0;St(U,H),H+=U.length;for(let B=0,z=D.length;B<z;B++){let P=D[B];St(P,H),H+=P.length}n.addGroup(T,s.length/3-T,1)}function St(T,H){let B=T.length;for(;--B>=0;){let z=B,P=B-1;P<0&&(P=T.length-1);for(let X=0,$=h+m*2;X<$;X++){let b=Y*X,_=Y*(X+1),O=H+z+b,J=H+P+b,Q=H+P+_,et=H+z+_;q(O,J,Q,et)}}}function Rt(T,H,B){c.push(T),c.push(H),c.push(B)}function F(T,H,B){V(T),V(H),V(B);let z=s.length/3,P=v.generateTopUV(n,s,z-3,z-2,z-1);W(P[0]),W(P[1]),W(P[2])}function q(T,H,B,z){V(T),V(H),V(z),V(H),V(B),V(z);let P=s.length/3,X=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);W(X[0]),W(X[1]),W(X[3]),W(X[1]),W(X[2]),W(X[3])}function V(T){s.push(c[T*3+0]),s.push(c[T*3+1]),s.push(c[T*3+2])}function W(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return av(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new al[s.type]().fromJSON(s)),new i(n,t.options)}},rv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],y=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Mt(a,1-c),new Mt(l,1-u),new Mt(d,1-y),new Mt(g,1-f)]:[new Mt(o,1-c),new Mt(h,1-u),new Mt(p,1-y),new Mt(m,1-f)]}};function av(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ri=class i extends Cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},so=class i extends Cr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ue=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,p=[],y=[],g=[],m=[];for(let f=0;f<=n;f++){let v=[],x=f/n,w=0;f===0&&a===0?w=.5/e:f===n&&c===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),y.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+w,1-x),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let x=h[f][v+1],w=h[f][v],R=h[f+1][v],A=h[f+1][v+1];(f!==0||a>0)&&p.push(x,w,A),(f!==n-1||c<Math.PI)&&p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xs=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let y=0;y<=s;y++){let g=y/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(y/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let y=1;y<=s;y++){let g=(s+1)*p+y-1,m=(s+1)*(p-1)+y-1,f=(s+1)*(p-1)+y,v=(s+1)*p+y;a.push(g,m,v),a.push(m,f,v)}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zn=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ee=class extends Rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hl=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,o=2*e-n;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,c=2*n-e;break;case jh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,y=(n-e)/(s-e),g=y*y,m=g*y,f=-d*m+2*d*g-d*y,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*y+1,x=(-1-p)*m+(1.5+p)*g+.5*y,w=p*m-p*g;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+v*a[l+R]+x*a[c+R]+w*a[u+R];return r}},ul=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},dl=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ov(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let y=0;y!==n;++y){let g=e[u+y];if(g!==e[d+y]||g!==e[p+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Da;var $i=class extends Ln{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ia;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Ln{};fl.prototype.ValueTypeName="color";var pl=class extends Ln{};pl.prototype.ValueTypeName="number";var ml=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ur=class extends Ln{InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.DefaultInterpolation=Da;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ia;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Ln{};gl.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],y=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return y}return null}}},cv=new yl,xl=class{constructor(t){this.manager=t!==void 0?t:cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ro=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rc=new zt,ed=new I,nd=new I,ao=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=class extends ao{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},oo=class extends Nr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _l=class extends ao{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new _l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ll="\\[\\]\\.:\\/",lv=new RegExp("["+Ll+"]","g"),Il="[^"+Ll+"]",hv="[^"+Ll.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",Il),dv=/(WCOD+)?/.source.replace("WCOD",hv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),mv=new RegExp("^"+uv+dv+fv+pv+"$"),gv=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(t){let e=mv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ml;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);var In={hatch:{id:"hatch",name:"Hatchback",blurb:"Nippy and narrow. Slips past almost anything, but crumples if it so much as looks at a stone wall.",width:1.74,length:4,height:1.45,wheelbase:2.5,maxSpeed:26,accel:3.7,brake:8.5,reverseMax:4.8,engineBrake:.9,maxSteer:.62,durability:.85,mult:1,model:"hatch",colors:["#c8352b","#2f6fb5","#f2f0ea","#2f8a4c","#e5b83a"],stats:{width:1,speed:4,toughness:1}},estate:{id:"estate",name:"Family Estate",blurb:"Dog in the boot, kids in the back. Long, so reversing into passing places takes a steady hand.",width:1.84,length:4.75,height:1.5,wheelbase:2.8,maxSpeed:27,accel:3.3,brake:8,reverseMax:4.5,engineBrake:.9,maxSteer:.58,durability:.65,mult:1.15,model:"estate",colors:["#5b6770","#1f3b5c","#7a1f2b","#d9d6cf","#3b5b3a"],stats:{width:2,speed:4,toughness:2}},suv:{id:"suv",name:"Chelsea Tractor",blurb:"A big shiny SUV. Tough, but nearly as wide as the lane. Every wing mirror is a liability.",width:2.02,length:4.9,height:1.8,wheelbase:2.95,maxSpeed:28,accel:3.5,brake:8,reverseMax:4.5,engineBrake:1,maxSteer:.56,durability:.5,mult:1.35,model:"suv",colors:["#1c1c1e","#e8e8e6","#2b4a6b","#6b6f73","#7b2d26"],stats:{width:3,speed:5,toughness:3}},tractor:{id:"tractor",name:"Tractor",blurb:"Wider than everything and slower than everyone. Hedges barely bother you, but everyone ends up behind you.",width:2.45,length:4.3,height:2.9,wheelbase:2.6,maxSpeed:12,accel:2.7,brake:6,reverseMax:3.5,engineBrake:1.4,maxSteer:.72,durability:.2,mult:1.5,model:"tractor",colors:["#3d7a3a","#c23b22","#2c5aa0","#e0b42a"],stats:{width:5,speed:1,toughness:5}}},yv={id:"england",name:"England",title:"Devon Lanes",stripe:["#ffffff","#ce1124"],blurb:"Sunken lanes between towering hedgebanks. Blind bends, tractors, ramblers and a herd of Friesians heading for milking.",destination:"The Plough Inn",goal:"Get to The Plough before last orders",targetTime:470,length:2600,seed:1847,road:{halfWidth:[1.55,1.85],minR:24,maxR:110,straightProb:.28,straight:[20,70],maxDev:1.2,hills:14,maxGrade:.1},pp:{spacing:[150,250],len:[20,26],extra:2.6,signed:!1,gateways:!0},zones:[{to:1,weights:{hedge:.93,wall:.07}}],boundary:{hedgeHeight:[2.4,3.7],wallHeight:[1,1.4],verge:{hedge:[.15,.45],wall:[.3,.7],open:[1.2,2],fence:[.9,1.5]}},grassStrip:.6,encounters:{weights:{oncoming:6,tractorAhead:2,tractorOncoming:1.5,walkers:2.5,horseAhead:1.5,horseOncoming:1,cyclistAhead:1,cyclistOncoming:1},mandatory:["cattleCrossing","tractorAhead","walkers"],spacing:[150,220]},features:{fords:1,potholes:18,telegraph:!0},terrain:{amp:26,scale:380,style:"patchwork",waterLevel:null,mountains:null,hedgerowTrees:.04,fieldTrees:520,conifers:0,bales:40,fieldAnimals:{cow:40,sheep:30}},sky:{top:"#4f9be0",bottom:"#cfe5f4",fog:"#c6dbe9",fogNear:70,fogFar:460,sun:"#fff1d0",sunI:2.6,hemiSky:"#d6ecff",hemiGround:"#5f7a3c",hemiI:1.25,sunDir:[-.45,.8,.35]},dusk:{top:"#2e3d6b",bottom:"#f0a868",fog:"#d39a78",fogNear:55,fogFar:400,sun:"#ff9d5c",sunI:2,hemiSky:"#a9a8d0",hemiGround:"#4a3d2a",hemiI:1.25,cloud:"#f4b892",sunDir:[-.6,.14,.35]},weather:"sunny",advisoryMph:40,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"white",cowBreed:"friesian",lang:"en",village:{name:"Little Wendlecombe",pub:"The Plough Inn",walls:"#efe9dc",roof:"#6b4e2e",thatch:!0}},xv={id:"wales",name:"Wales",title:"Welsh Hills",stripe:["#ffffff","#00b140"],blurb:"Over the cattle grid onto open mountain. Sheep everywhere, a farmer moving the whole flock, and drizzle. Araf!",destination:"Tafarn y Llew Coch",goal:"Reach the chapel for choir practice",targetTime:520,length:2800,seed:2026,road:{halfWidth:[1.65,1.95],minR:26,maxR:130,straightProb:.32,straight:[25,90],maxDev:1.15,hills:34,maxGrade:.13},pp:{spacing:[160,260],len:[22,28],extra:2.6,signed:!0,gateways:!1},zones:[{to:.3,weights:{hedge:.55,wall:.45}},{to:.74,weights:{open:.6,wall:.4},grid:!0,sheepy:!0},{to:1,weights:{wall:.55,hedge:.45},grid:!0}],boundary:{hedgeHeight:[1.9,2.8],wallHeight:[1,1.35],verge:{hedge:[.25,.6],wall:[.4,.9],open:[1.4,2.4],fence:[1,1.6]}},grassStrip:.35,encounters:{weights:{sheep:4,oncoming:4.5,landroverOncoming:1.5,walkers:1.5,tractorAhead:1,cyclistOncoming:1,tractorOncoming:.8},mandatory:["flock","sheep","sheep"],spacing:[150,220]},features:{fords:1,potholes:14,telegraph:!0},terrain:{amp:70,scale:520,style:"hills",waterLevel:-30,mountains:{count:14,h:[180,420],color:"#5d6f4c"},hedgerowTrees:.015,fieldTrees:260,conifers:220,bales:0,fieldAnimals:{cow:0,sheep:160}},sky:{top:"#8c9caa",bottom:"#cdd3d6",fog:"#b9c2c6",fogNear:45,fogFar:330,sun:"#e9eef0",sunI:1.6,hemiSky:"#dfe7ea",hemiGround:"#4d6038",hemiI:1.5,sunDir:[.3,.9,.25]},dusk:{top:"#4b5368",bottom:"#b99c8c",fog:"#9f918d",fogNear:40,fogFar:290,sun:"#ffb27c",sunI:1.3,hemiSky:"#b8b6cc",hemiGround:"#3f4a32",hemiI:1.35,cloud:"#c8aaa2",sunDir:[.45,.16,.25]},weather:"drizzle",advisoryMph:40,npcCars:["hatch","estate","landrover","landrover","van","suv"],sheepFace:"white",cowBreed:"welshblack",lang:"cy",village:{name:"Cwm Mawr",pub:"Tafarn y Llew Coch",walls:"#d9d4c7",roof:"#3c4249",thatch:!1}},vv={id:"scotland",name:"Scotland",title:"Highland Single Track",stripe:["#0065bd","#ffffff"],blurb:"Single-track road with passing places, lochs and mountains. Motorhomes, touring cyclists and Highland coos that will not be hurried.",destination:"Ardnacraig Ferry",goal:"Catch the last ferry to the isles",targetTime:510,length:3100,seed:1314,road:{halfWidth:[1.75,1.95],minR:35,maxR:180,straightProb:.4,straight:[30,120],maxDev:1.1,hills:26,maxGrade:.1},pp:{spacing:[120,200],len:[24,30],extra:2.7,signed:!0,gateways:!1},zones:[{to:.16,weights:{fence:.5,wall:.5}},{to:.86,weights:{open:.82,fence:.18},grid:!0,sheepy:!0},{to:1,weights:{wall:.6,fence:.4},grid:!0}],boundary:{hedgeHeight:[1.8,2.4],wallHeight:[.9,1.25],verge:{hedge:[.3,.6],wall:[.5,1],open:[1.5,2.6],fence:[1.2,1.8]}},grassStrip:0,encounters:{weights:{oncoming:5,motorhome:2.5,sheep:2,cyclistOncoming:1.5,cyclistAhead:1.2,walkers:1},mandatory:["highlandCow","highlandCow","motorhome"],spacing:[160,230]},features:{fords:0,potholes:14,telegraph:!0},terrain:{amp:60,scale:600,style:"moor",waterLevel:-14,mountains:{count:16,h:[380,820],color:"#5a5a6b"},hedgerowTrees:0,fieldTrees:160,conifers:260,bales:0,fieldAnimals:{cow:14,sheep:60}},sky:{top:"#6f8fb8",bottom:"#f3d9b4",fog:"#d9d2c6",fogNear:80,fogFar:520,sun:"#ffd9a0",sunI:2.2,hemiSky:"#e8e2f0",hemiGround:"#5a5233",hemiI:1.3,sunDir:[.75,.38,-.3]},dusk:{top:"#363d74",bottom:"#f4a46c",fog:"#cf9d82",fogNear:65,fogFar:460,sun:"#ff914c",sunI:2,hemiSky:"#b0a4cc",hemiGround:"#4a4030",hemiI:1.25,cloud:"#f2ad8c",sunDir:[.8,.11,-.3]},weather:"mist",advisoryMph:45,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"black",cowBreed:"highland",lang:"en",village:{name:"Ardnacraig",pub:"Ferry Inn",walls:"#f2f0ea",roof:"#2f3439",thatch:!1}},Or={hatch:{len:4,wid:1.74,name:"hatchback"},estate:{len:4.75,wid:1.84,name:"estate car"},suv:{len:4.9,wid:2.02,name:"SUV"},landrover:{len:4.6,wid:1.95,name:"farm 4x4"},van:{len:5.2,wid:2,name:"delivery van"},postvan:{len:5.2,wid:2,name:"post van"},motorhome:{len:6.6,wid:2.3,name:"motorhome"},tractor:{len:4.3,wid:2.4,name:"tractor"},tractorTrailer:{len:9.4,wid:2.4,name:"tractor and trailer"},quad:{len:2.1,wid:1.2,name:"quad bike"},bike:{len:1.8,wid:.65,name:"cyclist"},horse:{len:2.5,wid:.9,name:"horse rider"}},Ad=["#c8352b","#2f6fb5","#e8e6df","#3a3a3c","#7d8a90","#2f6b45","#b8902f","#5a2a4a","#9fb3c8"],Gn={england:yv,wales:xv,scotland:vv},Dl=["england","wales","scotland"],Ul=["hatch","estate","suv","tractor"],po="0.9",Ki={url:"https://docs.google.com/forms/d/e/1FAIpQLSfOYL87_qVdiY4cWI9cIi-6SNo2ORyUzIXHuVCVsewzGAaMgA/viewform",detailsEntry:"entry.1854141009"},mo={url:"https://dxvxcvxylpclpalfekyh.supabase.co",key:"sb_publishable_nchgAzPKr9w_p6s0uc8FEA_kl24AESY"};function _v(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ge=class{constructor(t){this.f=_v(t)}next(){return this.f()}range(t,e){return t+(e-t)*this.f()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.f()<t}sign(){return this.f()<.5?-1:1}pick(t){return t[Math.floor(this.f()*t.length)]}weighted(t){let e=0;for(let s in t)e+=t[s];let n=this.f()*e;for(let s in t)if(n-=t[s],n<=0)return s;return Object.keys(t)[0]}shuffle(t){for(let e=t.length-1;e>0;e--){let n=Math.floor(this.f()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}},Nl=i=>i*i*(3-2*i);function Vn(i){let t=new ge(i),e=1024,n=new Float32Array(e);for(let s=0;s<e;s++)n[s]=t.next()*2-1;return s=>{let r=Math.floor(s),a=Nl(s-r),o=n[r&e-1],c=n[r+1&e-1];return o+(c-o)*a}}function Rd(i){let t=new ge(i),e=new Uint16Array(512),n=[];for(let a=0;a<256;a++)n.push(a);t.shuffle(n);for(let a=0;a<512;a++)e[a]=n[a&255];let s=new Float32Array(256);for(let a=0;a<256;a++)s[a]=t.next()*2-1;let r=(a,o)=>s[e[e[a&255]+o&511]&255];return(a,o)=>{let c=Math.floor(a),l=Math.floor(o),h=Nl(a-c),u=Nl(o-l),d=r(c,l),p=r(c+1,l),y=r(c,l+1),g=r(c+1,l+1),m=d+(p-d)*h,f=y+(g-y)*h;return m+(f-m)*u}}function Ol(i,t,e,n=4){let s=0,r=1,a=0,o=1;for(let c=0;c<n;c++)s+=i(t*o,e*o)*r,a+=r,r*=.5,o*=2.03;return s/a}function kl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var Wt=(i,t,e)=>i<t?t:i>e?e:i,ye=(i,t,e)=>i+(t-i)*e,Ue=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Qi=(i,t,e)=>i<t?Math.min(t,i+e):Math.max(t,i-e);var Ze=0,Wn=1,ts=2,ji=3,Ld={[Ze]:{name:"hedge",damage:.45,label:"Scraped the hedge"},[Wn]:{name:"wall",damage:1.3,label:"Scraped a stone wall"},[ts]:{name:"ditch",damage:.6,label:"Dropped a wheel in the ditch"},[ji]:{name:"fence",damage:.8,label:"Clipped the fence"}},Cd={hedge:Ze,wall:Wn,open:ts,fence:ji},we=1;function go(i){let t=!["pp","sheep","cattle","horse","ford","grid"].includes(i),e=t?1.6:i==="pp"?1:.95;return{rect:t,w:e,h:t?e/2:e}}var Fl=.2,yo=class{constructor(t,e=t.seed){this.region=t,this.seed=e,this.rng=new ge(e),this.step=we,this.length=t.length,this.n=Math.floor(this.length/we)+1;let n=this.n,s=()=>new Float32Array(n),r=()=>new Uint8Array(n);Object.assign(this,{x:s(),z:s(),y:s(),th:s(),k:s(),hw:s(),wL:s(),wR:s(),vL:s(),vR:s(),bL:s(),bR:s(),hL:s(),hR:s(),tL:r(),tR:r(),gapL:r(),gapR:r(),grass:r(),zone:r()}),this.passingPlaces=[],this.gates=[],this.fords=[],this.grids=[],this.potholes=[],this.markings=[],this.signs=[],this.encounters=[],this.village={s0:this.length-190,s1:this.length},this.finishS=this.length-32,this._genPlan(),this._genElevation(),this._genWidths(),this._genZones(),this._genPassingPlaces(),this._genBoundaryTypes(),this._genEncounters(),this._genFeatures(),this._genGates(),this._finalizeBoundaries(),this._genSigns(),this._buildIndex()}_genPlan(){let{rng:t,n:e}=this,n=this.region.road,s=new Float32Array(e),r=0,a=0,o=1.3;for(;r<e;){let h,u;if(r<60||r>e-200||t.chance(n.straightProb))h=t.range(n.straight[0],n.straight[1]),u=t.range(-.002,.002);else{let d=t.range(n.minR,n.maxR),p=Wt(a/n.maxDev,-1,1),y=t.next()<.5-.42*p?1:-1,g=t.range(.3,1.35);h=Wt(g*d,14,120),Math.abs(a+y*h/d)>o&&(y=-y),u=y/d}h=Math.max(4,Math.round(h));for(let d=0;d<h&&r<e;d++)s[r++]=u,a+=u*we}let c=this.k;$s(s,c,9),$s(c,s,9),c.set(s);let l=0;for(let h=0;h<e;h++)(l>o&&c[h]>0||l<-o&&c[h]<0)&&(c[h]*=.2),this.th[h]=l,l+=c[h]*we;this.x[0]=0,this.z[0]=0;for(let h=1;h<e;h++){let u=(this.th[h-1]+this.th[h])*.5;this.x[h]=this.x[h-1]+Math.sin(u)*we,this.z[h]=this.z[h-1]+Math.cos(u)*we}}_genElevation(){let{n:t}=this,e=this.region.road,n=Vn(this.seed+11),s=Vn(this.seed+23),r=new Float32Array(t);for(let a=0;a<t;a++){let o=a*we;r[a]=e.hills*(.75*n(o/260)+.25*s(o/85+40))}for(let a=0;a<t;a++){let o=a*we,c=Ue(0,60,o),l=1-Ue(this.length-200,this.length-120,o),h=r[0];r[a]=ye(h,r[a],c),l<1&&(r[a]=ye(r[Math.max(0,a-1)],r[a],l))}for(let a=1;a<t;a++){let o=r[a]-r[a-1];r[a]=r[a-1]+Wt(o,-e.maxGrade*we,e.maxGrade*we)}$s(r,this.y,12),$s(this.y,r,12),this.y.set(r)}_genWidths(){let t=this.region.road,e=Vn(this.seed+37);for(let n=0;n<this.n;n++){let s=n*we,r=.5+.5*e(s/140),a=ye(t.halfWidth[0],t.halfWidth[1],r);a=ye(a,2.7,Ue(this.village.s0-30,this.village.s0+10,s));let o=Ue(this.length-45,this.length-25,s)*2.8;this.hw[n]=a,this.wL[n]=a+o,this.wR[n]=a}}_genZones(){let t=this.region.zones,e=0;for(let n=0;n<this.n;n++){let s=n*we/this.length;for(;e<t.length-1&&s>t[e].to;)e++;this.zone[n]=e}}_genPassingPlaces(){let{rng:t}=this,e=this.region.pp,n=80+t.range(0,60),s=0;for(;n<this.village.s0-40;){let r=t.range(e.len[0],e.len[1]),a=t.sign(),o={id:s++,s0:n,s1:n+r,mid:n+r/2,side:a,extra:e.extra,gate:e.gateways&&t.chance(.6)};this.passingPlaces.push(o),this._widen(o),n+=t.range(e.spacing[0],e.spacing[1])}}_widen(t){let n=Math.max(0,Math.floor(t.s0)),s=Math.min(this.n-1,Math.ceil(t.s1));for(let r=n;r<=s;r++){let a=r*we,o=Ue(t.s0,t.s0+7,a)*(1-Ue(t.s1-7,t.s1,a)),c=t.extra*o;t.side>0?this.wL[r]=Math.max(this.wL[r],this.hw[r]+c):this.wR[r]=Math.max(this.wR[r],this.hw[r]+c)}}_genBoundaryTypes(){let{rng:t}=this,e=this.region,n=Vn(this.seed+51),s=0;for(;s<this.n;){let a=e.zones[this.zone[s]],o=Math.round(t.range(60,220)),c=Cd[t.weighted(a.weights)],l=t.chance(.65)?c:Cd[t.weighted(a.weights)],h=t.range(...e.boundary.verge[Pd(c)]),u=t.range(...e.boundary.verge[Pd(l)]);for(let d=0;d<o&&s<this.n&&!(this.zone[s]!==this.zone[Math.max(0,s-1)]&&d>0);d++,s++)this.tL[s]=c,this.tR[s]=l,this.vL[s]=h,this.vR[s]=u}for(let a=0;a<this.n;a++){let o=a*we;o>this.village.s0&&(this.tL[a]=Wn,this.tR[a]=Wn,this.vL[a]=1.2,this.vR[a]=1.2),o>this.length-38&&(this.gapL[a]=1)}$s(this.vL,this.bL,6),this.vL.set(this.bL),$s(this.vR,this.bR,6),this.vR.set(this.bR);let r=e.boundary;for(let a=0;a<this.n;a++){let o=a*we,c=.5+.5*n(o/35),l=.5+.5*n(o/35+300);this.hL[a]=this.tL[a]===Ze?ye(r.hedgeHeight[0],r.hedgeHeight[1],c):this.tL[a]===Wn?ye(r.wallHeight[0],r.wallHeight[1],c):1.1,this.hR[a]=this.tR[a]===Ze?ye(r.hedgeHeight[0],r.hedgeHeight[1],l):this.tR[a]===Wn?ye(r.wallHeight[0],r.wallHeight[1],l):1.1,o>this.village.s0&&(this.hL[a]=.95,this.hR[a]=.95);let h=e.zones[this.zone[a]];if(this.grass[a]=0,!h.sheepy&&e.grassStrip>0){let u=.5+.5*n(o/60+900);this.grass[a]=u<e.grassStrip?1:0}}}_genEncounters(){let{rng:t}=this,e=this.region.encounters,n=[],s=230+t.range(0,40);for(;s<this.village.s0-110;)n.push(s),s+=t.range(e.spacing[0],e.spacing[1]);let r=[...e.mandatory];for(;r.length<n.length;)r.push(t.weighted(e.weights));r.length=n.length,t.shuffle(r);let a=this.region.zones,o=h=>h==="sheep"||h==="flock"||h==="highlandCow",c=h=>!!a[this.zone[Math.floor(h)]].sheepy;if(a.some(h=>h.sheepy)){for(let h=0;h<r.length;h++)if(!(!o(r[h])||c(n[h]))){for(let u=0;u<r.length;u++)if(!o(r[u])&&c(n[u])){[r[h],r[u]]=[r[u],r[h]];break}}}for(let h=0;h<r.length;h++){let u=n[h];if(r[h]==="cattleCrossing")for(let d of this.passingPlaces)u>d.s0-14&&u<d.s1+14&&(u=d.s1+16);this.encounters.push({type:r[h],s:u,id:h})}}_genFeatures(){let{rng:t}=this,e=this.region.features,n=(a,o)=>this.encounters.every(c=>Math.abs(c.s-a)>o)&&this.passingPlaces.every(c=>a<c.s0-o*.5||a>c.s1+o*.5)&&a>150&&a<this.village.s0-40,s=this.region.zones;for(let a=1;a<s.length;a++){if(!s[a].grid)continue;let o=s[a-1].to*this.length,c=0;for(;!n(o,25)&&c++<40;)o+=6;c<40&&this.grids.push({s:o})}for(let a=0;a<e.fords;a++)for(let o=0;o<80;o++){let c=t.range(400,this.village.s0-150);if(!n(c,45)||this.grids.some(u=>Math.abs(u.s-c)<60))continue;let l={s:c,s0:c-7,s1:c+7},h=.42;for(let u=Math.floor(c-22);u<=Math.ceil(c+22);u++){let d=Math.abs(u*we-c);this.y[u]-=h*(1-Ue(4,22,d))}l.waterY=this.y[Math.round(c)]+.24,this.fords.push(l);break}for(let a=0;a<e.potholes;a++){let o=t.range(120,this.village.s0-20);if(this.fords.some(l=>Math.abs(l.s-o)<25)||this.grids.some(l=>Math.abs(l.s-o)<10))continue;let c=this.hw[Math.floor(o)];this.potholes.push({s:o,d:t.range(-c+.4,c-.4),r:t.range(.22,.42)})}let r=-1e9;for(let a=80;a<this.village.s0;a+=2)if(Math.abs(this.k[a])>1/38&&a-r>160){let o=a-28;if(this.fords.some(c=>Math.abs(c.s-o)<20)||this.grids.some(c=>Math.abs(c.s-o)<12))continue;this.markings.push({s:o,text:this.region.lang==="cy"?"ARAF":"SLOW"}),r=a}}_genGates(){let{rng:t}=this;for(let n of this.encounters)n.type==="cattleCrossing"&&this.gates.push({s:n.s,side:1,open:!0},{s:n.s,side:-1,open:!0});for(let n of this.passingPlaces)n.gate&&this.gates.push({s:n.mid,side:n.side,open:!1,bay:!0});let e=60+t.range(0,80);for(;e<this.village.s0-20;){let n=t.sign(),s=n>0?this.tL[Math.floor(e)]:this.tR[Math.floor(e)],r=this.passingPlaces.every(a=>e<a.s0-6||e>a.s1+6)&&this.gates.every(a=>Math.abs(a.s-e)>15)&&this.fords.every(a=>Math.abs(a.s-e)>25)&&this.grids.every(a=>Math.abs(a.s-e)>12);(s===Ze||s===Wn)&&r&&this.gates.push({s:e,side:n,open:!1}),e+=t.range(90,210)}}_finalizeBoundaries(){for(let t=0;t<this.n;t++)this.bL[t]=this.wL[t]+this.vL[t],this.bR[t]=this.wR[t]+this.vR[t];for(let t of this.gates){let e=Math.max(0,Math.floor(t.s-2)),n=Math.min(this.n-1,Math.ceil(t.s+2));for(let s=e;s<=n;s++)t.side>0?(this.gapL[s]=1,this.bL[s]+=.9):(this.gapR[s]=1,this.bR[s]+=.9)}for(let t of this.grids)for(let e=Math.floor(t.s-4);e<=Math.ceil(t.s+4);e++)this.tL[e]=ji,this.tR[e]=ji}_genSigns(){let t=this.region;if(t.pp.signed&&this.signs.push({s:22,side:1,kind:"singletrack"}),t.pp.signed)for(let e of this.passingPlaces)this.signs.push({s:e.mid,side:e.side,kind:"pp",pp:e});for(let e of this.grids)this.signs.push({s:e.s-45,side:1,kind:"grid"});for(let e of this.fords)this.signs.push({s:e.s-50,side:1,kind:"ford"});for(let e of this.encounters)e.type==="cattleCrossing"&&this.signs.push({s:e.s-70,side:1,kind:"cattle"}),(e.type==="horseAhead"||e.type==="horseOncoming")&&this.signs.push({s:e.s-90,side:1,kind:"horse"});t.zones.forEach((e,n)=>{e.sheepy&&n>0&&this.signs.push({s:t.zones[n-1].to*this.length+25,side:1,kind:"sheep"})}),this.signs.push({s:this.village.s0-20,side:1,kind:"village"}),this.signs=this.signs.filter(e=>e.s>5&&e.s<this.length-5);for(let e of this.signs){let n=Fl+go(e.kind).w+.45,s=go(e.kind).w/2+1.2,r=4,a=Math.max(0,Math.floor(e.s-s-r)),o=Math.min(this.n-1,Math.ceil(e.s+s+r));for(let c=a;c<=o;c++){let l=c*we,h=Ue(e.s-s-r,e.s-s,l)*(1-Ue(e.s+s,e.s+s+r,l)),u=e.side>0?this.wL:this.wR,d=e.side>0?this.bL:this.bR;d[c]+=Math.max(0,u[c]+n-d[c])*h}}}_buildIndex(){this.cell=25,this.buckets=new Map;for(let o=0;o<this.n;o+=2){let c=this._key(Math.floor(this.x[o]/this.cell),Math.floor(this.z[o]/this.cell)),l=this.buckets.get(c);l||this.buckets.set(c,l=[]),l.push(o)}let t=1/0,e=-1/0,n=1/0,s=-1/0,r=1/0,a=-1/0;for(let o=0;o<this.n;o++)t=Math.min(t,this.x[o]),e=Math.max(e,this.x[o]),n=Math.min(n,this.z[o]),s=Math.max(s,this.z[o]),r=Math.min(r,this.y[o]),a=Math.max(a,this.y[o]);this.bounds={minX:t,maxX:e,minZ:n,maxZ:s,minY:r,maxY:a}}_key(t,e){return(t+5e3)*1e4+(e+5e3)}_lerp(t,e){let n=Wt(e/we,0,this.n-1.0001),s=Math.floor(n),r=n-s;return t[s]+(t[s+1]-t[s])*r}_near(t,e){return t[Wt(Math.round(e/we),0,this.n-1)]}theta(t){return this._lerp(this.th,t)}curvature(t){return this._lerp(this.k,t)}height(t){return this._lerp(this.y,t)}leftEdge(t){return this._lerp(this.wL,t)}rightEdge(t){return this._lerp(this.wR,t)}leftBound(t){return this._lerp(this.bL,t)}rightBound(t){return this._lerp(this.bR,t)}baseHalf(t){return this._lerp(this.hw,t)}typeLeft(t){return this._near(this.tL,t)}typeRight(t){return this._near(this.tR,t)}grade(t){return(this.height(t+1.5)-this.height(t-1.5))/3}toWorld(t,e,n={}){let s=Wt(t/we,0,this.n-1.0001),r=Math.floor(s),a=s-r,o=this.th[r]+(this.th[r+1]-this.th[r])*a,c=this.x[r]+(this.x[r+1]-this.x[r])*a,l=this.z[r]+(this.z[r+1]-this.z[r])*a,h=0;t<0?h=t:t>(this.n-1)*we&&(h=t-(this.n-1)*we);let u=Math.sin(o),d=Math.cos(o);return n.x=c+u*h+d*e,n.z=l+d*h-u*e,n.y=this.y[r]+(this.y[r+1]-this.y[r])*a,n.theta=o,n}nearest(t,e,n=3){let s=Math.floor(t/this.cell),r=Math.floor(e/this.cell),a=-1,o=1/0;for(let d=0;d<=n;d++){for(let p=-d;p<=d;p++)for(let y=-d;y<=d;y++){if(Math.max(Math.abs(p),Math.abs(y))!==d)continue;let g=this.buckets.get(this._key(s+p,r+y));if(g)for(let m of g){let f=this.x[m]-t,v=this.z[m]-e,x=f*f+v*v;x<o&&(o=x,a=m)}}if(a>=0&&Math.sqrt(o)<d*this.cell)break}if(a<0)return null;for(let d=0;d<3;d++)for(let p of[a-1,a+1]){if(p<0||p>=this.n)continue;let y=this.x[p]-t,g=this.z[p]-e,m=y*y+g*g;m<o&&(o=m,a=p)}let c=this.th[a],l=t-this.x[a],h=e-this.z[a],u=l*Math.cos(c)-h*Math.sin(c);return{i:a,s:a*we,d:u,dist:Math.sqrt(o)}}maxCurvatureAhead(t,e){let n=0,s=Wt(Math.floor(t/we),0,this.n-1),r=Wt(Math.floor((t+e)/we),0,this.n-1);for(let a=s;a<=r;a+=2)n=Math.max(n,Math.abs(this.k[a]));return n}advisorySpeed(t,e=2.4){let n=this.maxCurvatureAhead(t,40),s=this.region.advisoryMph/2.23694;return Wt(Math.sqrt(e/Math.max(n,1e-4)),6.5,s)}ppAt(t){for(let e of this.passingPlaces)if(t>=e.s0&&t<=e.s1)return e;return null}ppsBetween(t,e){let n=Math.min(t,e),s=Math.max(t,e);return this.passingPlaces.filter(r=>r.s0>=n&&r.s1<=s)}fordAt(t){for(let e of this.fords)if(t>=e.s0&&t<=e.s1)return e;return null}};function Pd(i){return i===Ze?"hedge":i===Wn?"wall":i===ts?"open":"fence"}function $s(i,t,e){let n=i.length,s=0,r=0;for(let a=-e;a<=e;a++){let o=Wt(a,0,n-1);s+=i[o],r++}for(let a=0;a<n;a++){t[a]=s/r;let o=Wt(a-e,0,n-1),c=Wt(a+e+1,0,n-1);s+=i[c]-i[o]}}function Id(i){return{s:i.s,d:i.d,a:i.ang,hl:i.len/2,hw:i.wid/2}}function Mv(i){return i.hl*Math.abs(Math.sin(i.a))+i.hw*Math.abs(Math.cos(i.a))}function ln(i){return i.hl*Math.abs(Math.cos(i.a))+i.hw*Math.abs(Math.sin(i.a))}function Ci(i){let t=Mv(i);return[i.d-t,i.d+t]}function Dd(i,t){let e=[[Math.cos(i.a),Math.sin(i.a)],[-Math.sin(i.a),Math.cos(i.a)],[Math.cos(t.a),Math.sin(t.a)],[-Math.sin(t.a),Math.cos(t.a)]],n=i.s-t.s,s=i.d-t.d,r=null;for(let[a,o]of e){let c=i.hl*Math.abs(Math.cos(i.a)*a+Math.sin(i.a)*o)+i.hw*Math.abs(-Math.sin(i.a)*a+Math.cos(i.a)*o),l=t.hl*Math.abs(Math.cos(t.a)*a+Math.sin(t.a)*o)+t.hw*Math.abs(-Math.sin(t.a)*a+Math.cos(t.a)*o),h=n*a+s*o,u=c+l-Math.abs(h);if(u<=0)return null;if(!r||u<r.depth){let d=h>=0?1:-1;r={ns:a*d,nd:o*d,depth:u}}}return r}function kr(i,t){let[e,n]=Ci(i),[s,r]=Ci(t);return Math.max(s-n,e-r)}function Hl(i,t,e=0){return Math.abs(i.s-t.s)<ln(i)+ln(t)+e}var xo=class{constructor(t,e=12,n=.4){this.def=t,this.kind="player",this.category="player",this.len=t.length,this.wid=t.width,this.s=e,this.d=n,this.ang=0,this.v=0,this.steer=0,this.solid=!0,this.odometer=0,this.reverseDist=0,this.contactL=!1,this.contactR=!1,this.onVerge=!1,this.inWater=!1,this.latAcc=0,this.longAcc=0}get speed(){return Math.abs(this.v)}box(){return{s:this.s,d:this.d,a:this.ang,hl:this.len/2,hw:this.wid/2}}local(t,e){let n=Math.cos(this.ang),s=Math.sin(this.ang);return{s:this.s+t*n-e*s,d:this.d+t*s+e*n}}wheels(){let t=this.def.wheelbase/2,e=this.wid/2-.22;return[this.local(t,e),this.local(t,-e),this.local(-t,e),this.local(-t,-e)]}step(t,e,n){let s=this.def,r=Math.abs(this.v),a=s.maxSteer/(1+r/11),o=Wt(e.steer,-1,1)*a,c=1.4+1.6*(1-Math.min(1,r/15));this.steer+=Wt(o-this.steer,-c*t,c*t);let l=this.wheels(),h=0;for(let M of l)(M.d>n.leftEdge(M.s)+.05||M.d<-n.rightEdge(M.s)-.05)&&h++;this.onVerge=h>0,this.inWater=!!n.fordAt(this.s);let u=0,d=e.throttle||0,p=e.brake||0;d>0&&(this.v<-.25?u+=s.brake*d:u+=s.accel*d*Math.max(0,1-Math.max(0,this.v)/s.maxSpeed)),p>0&&(this.v>.25?u-=s.brake*p:u-=s.accel*.75*p*Math.max(0,1-Math.max(0,-this.v)/s.reverseMax));let y=n.grade(this.s)*Math.cos(this.ang);u-=9.81*y*.55;let g=.3+.0018*this.v*this.v+h*.35;this.inWater&&(g+=.35+.14*this.v*this.v),d===0&&p===0&&(g+=s.engineBrake),e.handbrake&&(g+=9);let m=this.v,f=this.v+u*t,v=g*t;f>0?f=Math.max(0,f-v):f<0&&(f=Math.min(0,f+v)),p>0&&m>.25&&f<0&&(f=0),d>0&&m<-.25&&f>0&&(f=0),this.v=Wt(f,-s.reverseMax,s.maxSpeed),this.longAcc=(this.v-m)/t;let x=n.curvature(this.s),w=Math.max(.2,1-x*this.d),R=this.v*Math.cos(this.ang)/w,A=this.v*Math.sin(this.ang),E=this.v*Math.tan(this.steer)/s.wheelbase;this.latAcc=E*this.v,this.ang+=(E-x*R)*t,this.ang=Math.atan2(Math.sin(this.ang),Math.cos(this.ang));let L=R*t;return this.s+=L,this.d+=A*t,this.odometer+=Math.max(0,L),L<0&&(this.reverseDist+=-L),this._collideBoundaries(n,t)}_collideBoundaries(t,e){let n=this.len/2,s=this.wid/2,r=0,a=0,o=0,c=0;for(let d of[-n,0,n])for(let p of[-s,s]){let y=this.local(d,p),g=t.leftBound(y.s),m=t.rightBound(y.s);y.d-g>r&&(r=y.d-g,o=y.s),-m-y.d>a&&(a=-m-y.d,c=y.s)}let l={left:null,right:null,end:!1},h=this.v*Math.sin(this.ang);if(r>0){this.d-=r;let d=this.contactL?0:Math.max(0,h);l.left={type:t.typeLeft(o),impact:d,slide:Math.abs(this.v)},h>0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}if(a>0){this.d+=a;let d=this.contactR?0:Math.max(0,-h);l.right={type:t.typeRight(c),impact:d,slide:Math.abs(this.v)},h<0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}this.contactL=r>0,this.contactR=a>0;let u=ln(this.box());return this.s-u<1.5&&(this.s=1.5+u,this.v<0&&(l.end=Math.abs(this.v),this.v=0)),this.s+u>t.length-1&&(this.s=t.length-1-u,this.v>0&&(l.end=Math.abs(this.v),this.v=0)),l}};var bv=1,_e=new ge(4242);function Ud(i){_e=new ge(i)}var vo=i=>Math.atan2(Math.sin(i),Math.cos(i)),_o=class{constructor(t){this.id=bv++,this.kind=t.kind,this.category=t.category,this.name=t.name||t.kind,this.s=t.s,this.d=t.d??0,this.dir=t.dir??1,this.ang=t.ang??(this.dir>0?0:Math.PI),this.v=t.v??0,this.len=t.len,this.wid=t.wid,this.solid=!0,this.removed=!1,this.vulnerable=!!t.vulnerable,this.anim=_e.range(0,10),this.seed=_e.next(),this.waveT=0,this.flashT=0,this.shout=0,this.spookT=0,this.vmag=0,this.prevS=this.s,this.prevD=this.d}box(){return Id(this)}tickTimers(t){this.waveT=Math.max(0,this.waveT-t),this.flashT=Math.max(0,this.flashT-t),this.shout=Math.max(0,this.shout-t),this.spookT=Math.max(0,this.spookT-t)}update(){}},Zs=class extends _o{constructor(t){super(t),this.vs=0,this.vd=0,this.accel=t.accel??3,this.turnRate=t.turnRate??4,this.free=!1}move(t,e,n,s){[e,n]=this.avoidPlayer(s.player,e,n),this.vs=Qi(this.vs,e,this.accel*t),this.vd=Qi(this.vd,n,this.accel*t),this.s+=this.vs*t,this.d+=this.vd*t;let r=Math.hypot(this.vs,this.vd);if(this.vmag=r,this.v=r,r>.06){let a=Math.atan2(this.vd,this.vs),o=vo(a-this.ang);this.ang=vo(this.ang+Wt(o,-this.turnRate*t,this.turnRate*t))}this.free||this.clampToLane(s.road)}clampToLane(t){let e=this.wid/2+.05-(this.squeeze?.35:0),n=t.leftBound(this.s)-e,s=-t.rightBound(this.s)+e;this.d>n&&(this.d=n,this.vd=Math.min(0,this.vd)),this.d<s&&(this.d=s,this.vd=Math.max(0,this.vd))}avoidPlayer(t,e,n){let s=Math.cos(t.ang),r=Math.sin(t.ang),a=this.s-t.s,o=this.d-t.d,c=a*s+o*r,l=-a*r+o*s,h=t.len/2+this.len/2,u=t.wid/2+this.wid/2,d=Math.max(0,Math.abs(c)-h),p=Math.max(0,Math.abs(l)-u),y=Math.hypot(d,p),g=1;if(y>g)return[e,n];let m=0,f=0;p>0?f=Math.sign(l):d>0?m=Math.sign(c):h-Math.abs(c)<u-Math.abs(l)?m=Math.sign(c)||1:f=Math.sign(l)||1;let v=m*s-f*r,x=m*r+f*s,w=e*v+n*x;w<0&&(e-=w*v,n-=w*x);let R=(g-y)*1.6,A=m!==0?Math.sign(this.d-t.d||1)*R*.8:0;return[e+v*R*.4,n+x*R+A]}playerInfo(t){let e=this.s-t.s,n=Math.hypot(e,this.d-t.d),s=t.v>.3&&e>-2||t.v<-.3&&e<2,r=Math.abs(t.v)<.5&&Math.abs(e)<12;return{rs:e,dist:n,approaching:s,near:s||r,pSpeed:Math.abs(t.v)}}},Js=class extends Zs{constructor(t){let e=t.lamb?.62:1;super({kind:"sheep",category:"animal",name:"sheep",len:1.15*e,wid:.55*e,vulnerable:!0,accel:4,turnRate:5,...t}),this.lamb=!!t.lamb,this.state=t.state||"graze",this.timer=_e.range(.5,4),this.stubborn=!!t.stubborn,this.stubbornT=0,this.grazing=!0,this.target=null,this.fleeVs=0,this.fleeVd=0,this.startled=!1,this.flockVs=0,this.flockVd=0,this.ang=_e.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=e.road,r=this.playerInfo(n);this.timer-=t;let a=0,o=0;if(this.state!=="flee"&&this.state!=="flock"&&r.approaching&&r.dist<22&&r.pSpeed>9.5){this.state="flee",this.timer=_e.range(2.5,4);let l=Math.sign(this.d-n.d)||_e.sign();this.fleeVd=l*_e.range(1.2,2.6),this.fleeVs=Math.sign(r.rs||1)*_e.range(1.5,3.2),this.startled||(this.startled=!0,e.emit("startle",this))}let c=this.d<s.leftEdge(this.s)+.1&&this.d>-s.rightEdge(this.s)-.1;switch(this.state){case"graze":this.grazing=!0,this.timer<0&&(this.state="wander",this.timer=_e.range(1.2,3),this.target={s:this.s+_e.range(-2,2),d:this.d+_e.range(-1.2,1.2)}),c&&r.near&&r.dist<18&&(!this.stubborn||(this.stubbornT+=r.dist<9&&r.pSpeed<2.5?t:0)>2.5)&&this.startYield(n,s);break;case"wander":{this.grazing=!1;let l=this.target.s-this.s,h=this.target.d-this.d,u=Math.hypot(l,h);u<.2||this.timer<0?(this.state="graze",this.timer=_e.range(2,6)):(a=l/u*.35,o=h/u*.35),c&&r.near&&r.dist<18&&!this.stubborn&&this.startYield(n,s);break}case"yield":{this.grazing=!1;let l=this.target.d-this.d;Math.abs(l)<.15?(this.state="graze",this.timer=_e.range(3,7),this.ang=_e.chance(.5)?0:Math.PI):(o=Math.sign(l)*1,a=.15*Math.sign(r.rs||1));break}case"flee":this.grazing=!1,a=this.fleeVs,o=this.fleeVd,this.timer<0&&(this.state="graze",this.timer=_e.range(2,5));break;case"flock":this.grazing=!1,a=this.flockVs,o=this.flockVd;break}this.move(t,a,o,e),r.dist<25&&_e.chance(t*.12)&&e.emit("baa",this)}startYield(t,e){let n=Math.sign(this.d-t.d)||_e.sign(),s=a=>(a>0?e.leftBound(this.s):e.rightBound(this.s))-(a>0?e.leftEdge(this.s):e.rightEdge(this.s));s(n)<.3&&s(-n)>s(n)+.4&&(n=-n);let r=n>0?e.leftBound(this.s):e.rightBound(this.s);this.target={s:this.s,d:n*(r-this.wid/2-.1)},this.state="yield"}},Fr=class extends Zs{constructor(t){super({kind:"cow",category:"animal",name:"cow",len:2.3,wid:.9,vulnerable:!1,accel:1.5,turnRate:1.8,...t}),this.breed=t.breed,this.path=t.path||null,this.pi=0,this.speed=t.speed??_e.range(.85,1.1),this.state=this.path?"path":t.state||"block",this.grazing=this.state!=="path",this.waitNeeded=_e.range(4,7),this.waitT=0,this.pauseT=0,this.free=!!this.path,this.path?this.ang=Math.atan2(this.path[1].d-this.path[0].d,this.path[1].s-this.path[0].s):this.ang=_e.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=this.playerInfo(n),r=0,a=0;if(this.pauseT=Math.max(0,this.pauseT-t),this.state==="path"){let o=this.path[this.pi],c=o.s-this.s,l=o.d-this.d,h=Math.hypot(c,l);if(h<.4)this.pi++,this.pi>=this.path.length&&(this.state="gone",this.removed=!0);else if(this.pauseT<=0){let d=s.dist<this.len+n.len*.6&&this.headingAt(n)?0:this.speed;r=c/h*d,a=l/h*d}this.grazing=!1}else if(this.state==="block"){if(_e.chance(t*.25)&&(this.grazing=!this.grazing),s.dist<30&&s.pSpeed<2.2&&(this.waitT+=t),this.waitT>this.waitNeeded){this.state="moving";let c=_e.sign(),l=c>0?e.road.leftBound(this.s):e.road.rightBound(this.s);this.target={s:this.s+_e.range(-2,3),d:c*(l-this.wid/2-.15)}}}else if(this.state==="moving"){let o=this.target.s-this.s,c=this.target.d-this.d,l=Math.hypot(o,c);l<.3?(this.state="graze",this.grazing=!0,this.ang=_e.chance(.5)?0:Math.PI):(r=o/l*.6,a=c/l*.6)}this.move(t,r,a,e)}headingAt(t){let e=Math.cos(this.ang),n=Math.sin(this.ang);return(t.s-this.s)*e+(t.d-this.d)*n>0}},Hr=class extends Zs{constructor(t){super({kind:"person",category:"person",name:t.name||"walker",len:.5,wid:.6,vulnerable:!0,accel:2.5,turnRate:6,...t}),this.style=t.style||"rambler",this.targetD=this.d,this.targetSpeed=0,this.armUp=!1,this.lookAt=null,this.ang=this.dir>0?0:Math.PI}update(t,e){this.tickTimers(t);let n=this.dir*this.targetSpeed,s=Wt((this.targetD-this.d)*1.6,-1.1,1.1);if(this.move(t,n,s,e),this.vmag<.05&&this.lookAt){let r=Math.atan2(this.lookAt.d-this.d,this.lookAt.s-this.s);this.ang=vo(this.ang+Wt(vo(r-this.ang),-3*t,3*t))}}},Ks=class extends Zs{constructor(t){super({kind:"dog",category:"animal",name:"dog",len:.75,wid:.3,vulnerable:!0,accel:8,turnRate:8,...t}),this.owner=t.owner||null,this.mode=t.mode||"heel",this.offS=t.offS??.6,this.offD=t.offD??.5,this.phase=_e.range(0,6)}update(t,e){if(this.tickTimers(t),!this.owner||this.owner.removed){this.move(t,0,0,e);return}let n,s;this.mode==="herd"?(this.phase+=t*.9,n=this.owner.s+this.offS,s=Math.sin(this.phase)*(e.road.baseHalf(this.s)+.4)):(n=this.owner.s+this.owner.dir*this.offS,s=this.owner.d+this.offD);let r=n-this.s,a=s-this.d,o=this.mode==="herd"?1.2:2.2;this.move(t,Wt(r*o,-4,4),Wt(a*o,-3,3),e)}},es=class extends _o{constructor(t){super({kind:"npc",category:t.category||"vehicle",...t}),this.type=t.type,this.role=t.role||"free",this.color=t.color,this.cruise=t.cruise??9,this.canReverse=t.canReverse??!0,this.edgeHugger=!!t.edgeHugger,this.patience=t.patience??5,this.touring=!!t.touring,this.state="cruise",this.stateT=0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.targetPP=null,this.holdPoint=null,this.yielded=!1,this.reversed=!1,this.resolved=!1,this.engaged=!1,this.followT=0,this.waitT=0,this.blockT=0,this.ghostT=0,this.planT=0,this.playerStillT=0,this.revTarget=null,this.afterReverse=null,this.blockedBy=null,this.yaw=0,this.history=[],this.v=t.v??this.cruise,this.d=t.d??0}setState(t){this.state!==t&&(this.history.push(t),this.state=t,this.stateT=0)}ownLeftEdge(t,e=this.s){return this.dir>0?t.leftEdge(e):t.rightEdge(e)}laneLimits(t,e,n=.2){let s=this.wid/2;return this.edgeHugger?[-(t.rightBound(e)-.2)+s,t.leftBound(e)-.2-s]:[-(t.rightEdge(e)+n)+s,t.leftEdge(e)+n-s]}defaultD(t){let e=t.baseHalf(this.s);return this.edgeHugger?this.dir*Math.max(0,e-this.wid/2-.35):2*e>2*this.wid+1.6?this.dir*Math.max(0,e-this.wid/2-.5):this.dir*Math.min(.25,Math.max(0,e-this.wid/2-.3))}playerPassed(t){let e=ln(t.box());return this.dir<0?this.s+this.len/2<t.s-e-.5:t.s-e>this.s+this.len/2+1.5}passFit(t,e){let n=t.box(),[s,r]=Ci(n),a=this.wid/2,o=ln(n),c=this.edgeHugger?.15:.3,l=s-c,h=r+c,u=1/0,d=1/0;for(let p of[t.s-o,t.s,t.s+o]){let[y,g]=this.laneLimits(e,p,.25);u=Math.min(u,l-a-y),d=Math.min(d,g-(h+a))}return u<0&&d<0?null:u>=d?{side:-1,room:u,roomy:u>.7}:{side:1,room:d,roomy:d>.7}}update(t,e){this.tickTimers(t),this.stateT+=t,this.ghostT>0&&(this.ghostT-=t);let n=e.player;this.playerStillT=Math.abs(n.v)<.4?this.playerStillT+t:0,this.role==="oncoming"?this.thinkOncoming(t,e):this.role==="ahead"?this.thinkAhead(t,e):(this.role==="oncomingSimple"||this.role==="quad")&&this.thinkSimple(t,e),this.spookT>0?(this.v=Qi(this.v,0,6*t),this.s+=this.dir*this.v*t):this.state==="reverse"?this.reverseDrive(t,e)&&(this.setState(this.afterReverse),this.v=0):this.drive(t,e);let s=["waitPP","holdOpp","standoff"].includes(this.state);this.v<.05&&this.blockedBy&&this.blockedBy!==n&&!s?(this.blockT+=t,this.blockT>6&&(this.ghostT=8,this.blockT=0)):this.blockT=0,this.vmag=Math.abs(this.v)}resolve(){this.resolved=!0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.setState("cruise")}thinkOncoming(t,e){let n=e.player,s=e.road;if(this.resolved)return;let r=n.s-this.s;if(this.engaged&&this.playerPassed(n)){this.resolve();return}if(this.engaged&&["toPP","holdOpp","standoff"].includes(this.state)){let a=this.passFit(n,s);a&&(this.playerStillT>.6||a.roomy)&&this.setState("passing")}switch(this.state){case"cruise":this.holdAt=null,this.prefD=null,this.speedCap=1/0,r<0&&r>-(e.sightDistance??85)&&!this.engaged&&(this.engaged=!0,this.plan(e));break;case"toPP":{let a=this.targetPP;if(n.s-ln(n.box())>a.s1-1){this.plan(e);break}this.holdAt=Math.max(a.s0+this.len/2+1,Math.min(a.mid,this.s)),this.speedCap=7,this.s-this.len/2<a.s1+3&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2)),Math.abs(this.s-this.holdAt)<1.2&&this.v<.15&&Math.abs(this.prefD-this.d)<.2&&(this.setState("waitPP"),this.yielded=!0,this.flashT=1.4,e.emit("npcYield",this));break}case"waitPP":this.holdAt=this.s,this.playerStillT>4&&this.flashT<=0&&this.stateT>4&&(this.flashT=1.4);break;case"holdOpp":{let a=this.targetPP;if(n.s-ln(n.box())>a.s1+1||this.s-this.len/2<a.s1-3){this.plan(e);break}this.holdAt=this.holdPoint,this.prefD=-(s.rightEdge(this.s)-this.wid/2-.15),this.speedCap=6,this.v<.1&&Math.abs(this.s-this.holdPoint)<1.5&&!this.yielded&&(this.yielded=!0,this.flashT=1.4,e.emit("npcHold",this)),this.playerStillT>8&&this.stateT>8&&this.canReverse&&this.v<.1&&(this.revTarget=this.s-this.dir*8,this.holdPoint=this.revTarget,this.afterReverse="holdOpp",this.setState("reverse"));break}case"standoff":{if(this.holdAt=n.s+ln(n.box())+this.len/2+6,this.prefD=null,this.speedCap=4,this.planT-=t,this.planT<=0&&(this.planT=.8,this.plan(e,!0),this.state!=="standoff"))break;this.playerStillT>7&&this.canReverse&&this.v<.1&&this.startReverse(e);break}case"reverse":{let a=this.targetPP;this.afterReverse==="waitPP"&&this.s+this.len/2>a.s0+1&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2));break}case"passing":this.holdAt=null,this.prefD=null,this.speedCap=4.5,this.blockedBy===n&&this.v<.1&&this.stateT>2&&this.plan(e);break}}plan(t,e=!1){let n=t.player,s=t.road,r=ln(n.box()),a=this.passFit(n,s);if(a&&(Math.abs(n.v)<1.2||a.roomy)){this.setState("passing");return}let o=n.s+r,c=this.s-this.len/2,l=s.passingPlaces.filter(u=>u.s0>o-3&&(u.side<0?u.s0<this.s+this.len/2-1:u.s1<c+1));if(!l.length){this.state!=="standoff"&&(this.setState("standoff"),this.planT=.8,e||t.emit("standoff",this));return}l.sort((u,d)=>d.s0-u.s0);let h=l[0];this.targetPP=h,h.side<0?this.setState("toPP"):(this.holdPoint=Math.min(this.s,h.s1+this.len/2+2),this.setState("holdOpp"))}startReverse(t){let n=t.road.passingPlaces.filter(r=>r.s0>this.s-2&&r.s0<this.s+170).sort((r,a)=>r.s0-a.s0);if(!n.length){this.noBayBehind=!0;return}let s=n[0];this.targetPP=s,this.reversed=!0,this.yielded=!0,s.side<0?(this.revTarget=s.mid,this.afterReverse="waitPP"):(this.revTarget=s.s1+this.len/2+2,this.holdPoint=this.revTarget,this.afterReverse="holdOpp"),this.setState("reverse"),t.emit("npcReverse",this)}thinkAhead(t,e){let n=e.player,s=e.road,r=this.s-this.len/2-(n.s+ln(n.box()));if(this.followGap=r,this.resolved){this.state==="waitPP"?(this.holdAt=this.s,n.s-this.s>60&&(this.removed=!0)):(this.prefD=null,this.holdAt=null,n.s-this.s>70&&(this.removed=!0));return}if(this.playerPassed(n)){this.resolved=!0;return}switch(this.state){case"cruise":if(this.holdAt=null,this.prefD=null,this.speedCap=1/0,r>-1&&r<35?this.followT+=t:this.followT=Math.max(0,this.followT-t*.5),this.followT>this.patience){let a=c=>e.obstacles.some(l=>l!==this&&l.targetPP===c&&(l.state==="toPP"||l.state==="waitPP")),o=s.passingPlaces.find(c=>c.side>0&&c.s0>this.s+4&&c.s0<this.s+220&&!a(c));if(this.vulnerable){let c=s.gates.find(l=>l.side>0&&l.s>this.s+6&&l.s<this.s+220&&(!o||l.s<o.mid));c&&(o={s0:c.s-3,s1:c.s+3,mid:c.s,side:1,gateway:!0})}o&&(this.targetPP=o,this.setState("toPP"))}this.s>s.village.s0-25&&(this.removed=!0);break;case"toPP":{let a=this.targetPP;this.holdAt=a.mid,this.s+this.len/2>a.s0+1&&(this.prefD=(a.gateway?s.leftBound(a.mid):s.leftEdge(a.mid))-this.wid/2-.2),Math.abs(this.s-a.mid)<1.2&&this.v<.15&&(this.setState("waitPP"),this.yielded=!0,this.waitT=0,e.emit("npcPullOver",this));break}case"waitPP":{this.holdAt=this.s,this.waitT+=t;let a=this.d-this.wid/2+s.rightEdge(this.s);(this.waitT>20&&r>20||this.waitT>5&&a<n.wid+.3)&&(this.setState("cruise"),this.followT=-15);break}}}thinkSimple(t,e){!this.resolved&&this.playerPassed(e.player)&&this.engaged&&this.resolve();let n=this.dir*(e.player.s-this.s);n>0&&n<80&&(this.engaged=!0)}drive(t,e){let n=e.road,s=this.prefD??this.defaultD(n),r=1/0;this.holdAt!=null&&(r=this.dir*(this.holdAt-this.s));let a=this.dir>0?this.s:this.s-40,o=Math.min(this.cruise,this.speedCap,n.advisorySpeed(a,2.2)),c=14+this.v*this.v/5,l=this.wid/2,h=this.len/2;this.blockedBy=null;let u=[];for(let g of e.obstacles){if(g===this||g.removed||!g.solid||this.ghostT>0&&g!==e.player||g.riderOf===this)continue;let m=g.box(),f=ln(m),v=this.dir*(g.s-this.s),x=v-f-h;x>c||v<-(f+h)+.3||u.push({o:g,ob:m,near:x})}u.sort((g,m)=>g.near-m.near);for(let g of u){let[m,f]=Ci(g.ob),v=g.o.category,x=v==="player"&&this.edgeHugger?.15:v==="vehicle"||v==="player"?.3:v==="animal"?.4:.8,w=m-x,R=f+x,[A,E]=this.laneLimits(n,g.o.s),L=[A,Math.min(E,w-l)],M=[Math.max(A,R+l),E],S=L[1]>=L[0],D=M[1]>=M[0],G=null;if(S&&D){let U=Math.abs(Wt(s,L[0],L[1])-s),k=Math.abs(Wt(s,M[0],M[1])-s);G=Math.abs(U-k)<.05?this.dir>0?M:L:U<k?L:M}else G=S?L:D?M:null;if(!G){r=Math.min(r,g.near-(v==="player"?5:2.5)),this.blockedBy=g.o;break}s=Wt(s,G[0],G[1]),Math.abs(s-this.d)>.12&&(o=Math.min(o,1.2+Math.max(0,g.near)*.35)),g.o.vulnerable&&g.near<12&&(o=Math.min(o,3.5))}r<1/0&&(o=Math.min(o,Math.sqrt(2*2.6*Math.max(0,r-.2))),r<.3&&(o=0)),this.v=Qi(this.v,Math.max(0,o),(o>this.v?2.2:6.5)*t);let d=this.prefD!=null&&this.v<.5?.6:.12,p=.32*Math.abs(this.v)+d,y=Wt(s-this.d,-p*t,p*t);this.d+=y,this.s+=this.dir*this.v*t,this.updateYaw(y/t,t)}reverseDrive(t,e){let n=(this.revTarget-this.s)*-this.dir,s=-Math.min(2.6,Math.sqrt(2*1.2*Math.max(0,n)));n<.3&&(s=0),this.v=Qi(this.v,s,2.5*t);let r=this.prefD??this.defaultD(e.road),a=.4*Math.abs(this.v)+.1,o=Wt(r-this.d,-a*t,a*t);return this.d+=o,this.s+=this.dir*this.v*t,this.updateYaw(o/t,t),n<.3&&Math.abs(this.v)<.05&&Math.abs(r-this.d)<.15}updateYaw(t,e){let n=t*this.dir,s=this.yaw;Math.abs(this.v)>.3?s=Wt(Math.atan(n/this.v),-.5,.5):s=this.yaw*.98,this.yaw=Qi(this.yaw,s,1.5*e),this.ang=(this.dir>0?0:Math.PI)+this.yaw}};var ns=class{constructor(t){this.e=t,this.active=!1,this.minGap=1/0,this.maxSpeed=0,this.done=!1,this.startSide=0,this.result=null}update(t){if(this.done||this.e.removed)return null;let e=t.box(),n=this.e.box(),s=Math.sign(t.s-this.e.s)||1;if(this.startSide||(this.startSide=s),Hl(e,n,1.2))this.active=!0,this.minGap=Math.min(this.minGap,kr(e,n)),this.maxSpeed=Math.max(this.maxSpeed,Math.abs(t.v));else if(this.active){if(this.active=!1,s!==this.startSide)return this.done=!0,this.result={gap:this.minGap,speed:this.maxSpeed},this.result;this.minGap=1/0,this.maxSpeed=0}else if(s!==this.startSide&&Math.abs(t.s-this.e.s)>6)return this.done=!0,this.result={gap:9,speed:Math.abs(t.v)},this.result;return null}};function Nd(i,t){return!i.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.role!=="quad"&&e.s>i.player.s-5&&e.s<t)}var Xn=class{constructor(t,e){this.def=t,this.type=t.type,this.s=t.s,this.game=e,this.rng=new ge(t.id*977+e.road.seed),this.spawned=!1,this.done=!1,this.crashed=!1,this.entities=[]}get spawnAt(){return this.s-200}canSpawn(){return!0}add(t){return t.enc=this,this.entities.push(t),this.game.addEntity(t),t}focusS(){let t=this.entities.filter(e=>!e.removed);return t.length?t[0].s:this.s}distTo(t){return Math.abs(this.focusS()-t.s)}update(){}hint(){return null}onHorn(){return!1}};function Od(i,t,e){if(!i||i.resolved||e||!i.engaged)return null;let n=t.player,s=t.road,r=i.name;switch(i.state){case"toPP":return{text:`Oncoming ${r} is heading for a passing place. Hang back and let them tuck in.`,icon:"\u{1F697}"};case"waitPP":return{text:`The ${r} has pulled in for you. Pass slowly, then wave (T).`,icon:"\u{1F44B}"};case"holdOpp":return{text:`The ${r} is waiting for you. Pull into the passing place on your LEFT.`,icon:"\u2B05\uFE0F"};case"passing":return{text:`Hold still and let the ${r} squeeze by.`,icon:"\u270B"};case"reverse":return{text:`The ${r} is reversing to a passing place for you. Follow slowly.`,icon:"\u21A9\uFE0F"};case"standoff":{let a=s.passingPlaces.filter(l=>l.s1<n.s+2),o=a[a.length-1],c="Stand-off! ";if(o&&n.s-o.mid<170){let l=Math.round(n.s-o.mid);c+=o.side>0?`Passing place ${l} m behind you on your left. Reverse into it.`:`Passing place ${l} m behind on the right. Reverse past it so they can pull in.`}else c+="No passing place close behind you.";return c+=i.canReverse&&!i.noBayBehind?" Or sit tight and they may back up.":` The ${r} can't back up. It's down to you.`,{text:c,icon:"\u26A0\uFE0F",urgent:!0}}}return null}var Bl=class extends Xn{constructor(t,e){super(t,e);let n=this.rng,s=t.type;this.vtype=s==="tractorOncoming"?n.chance(.5)?"tractorTrailer":"tractor":s==="motorhome"?"motorhome":s==="landroverOncoming"?"landrover":n.pick(e.region.npcCars)}spawnS(){return Math.min(Math.max(this.s+40,this.game.player.s+190),this.game.road.village.s0+60)}canSpawn(){return Nd(this.game,this.spawnS()+10)}spawn(){let t=this.rng,e=Or[this.vtype],n=this.vtype.startsWith("tractor"),s=n?t.pick(["#3d7a3a","#c23b22","#2c5aa0"]):this.vtype==="postvan"?"#d4202a":this.vtype==="motorhome"?"#f1efe8":this.vtype==="landrover"?t.pick(["#3f5a3a","#7d8a6a","#2b3a4a"]):this.vtype==="van"?t.pick(["#f2f2f2","#2b4a7a","#d8d8d0"]):t.pick(Ad);this.npc=this.add(new es({type:this.vtype,role:"oncoming",name:e.name,s:this.spawnS(),d:-.2,dir:-1,len:e.len,wid:e.wid,cruise:n?7.5:this.vtype==="motorhome"?9.5:t.range(10.5,13),canReverse:!n&&this.vtype!=="motorhome",color:s})),this.startS=null,this.minPS=1/0,this.maxPassSpeed=0}update(){let t=this.npc,e=this.game.player;!t||this.done||(t.engaged&&!t.resolved&&(this.startS===null&&(this.startS=e.s),this.minPS=Math.min(this.minPS,e.s),Hl(e.box(),t.box(),.5)&&(this.maxPassSpeed=Math.max(this.maxPassSpeed,Math.abs(e.v)))),t.resolved?this.finish():t.removed&&(this.done=!0))}finish(){this.done=!0;let t=this.game,e=this.npc;if(this.crashed)return;let n=e.name,s=(this.startS??0)-this.minPS,r=this.maxPassSpeed;if(r<1){let a=!!t.road.ppAt(t.player.s);t.score.add(a?130:110,a?"Pulled into a passing place":"Waited to let them by"),s>6&&t.score.add(100,"Reversed to a passing place"),t.npcThanks(e,`The ${n} driver waves thanks \u{1F44B}`)}else e.yielded?(r<6.7?t.score.add(60,"Passed with care"):r<9.5?t.score.add(20,"Passed oncoming traffic"):t.score.add(-60,"Barged past too fast"),t.requestWave(e,{points:50,label:"Raised a hand to say thanks",miss:-20,missLabel:"No wave? Tut tut.",prompt:`The ${n} let you through`})):r<9?t.score.add(40,"Passed oncoming traffic safely"):t.score.add(-50,"Too fast past oncoming traffic")}hint(){return Od(this.npc,this.game,this.done)}onHorn(){let t=this.npc;return!t||t.resolved||this.done||!t.engaged||Math.abs(t.s-this.game.player.s)>70?!1:(this.game.score.add(-30,"Impatient toot"),t.flashT=1,!0)}},wv={tractorAhead:{type:"tractor",who:"tractor",thanks:"tractor driver",cruise:6.5,patience:6,tailgate:4.5,patient:7},horseAhead:{type:"horse",who:"horse rider",thanks:"rider",cruise:1.7,patience:4,tailgate:8,patient:10,cat:"horse"},cyclistAhead:{type:"bike",who:"cyclist",thanks:"cyclist",cruise:5.2,patience:3,tailgate:5,patient:7,cat:"cyclist"}},zl=class extends Xn{constructor(t,e){super(t,e),this.cfg=wv[t.type]}get spawnAt(){return this.s-210}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&e.dir<0&&!e.resolved&&e.s>t.player.s&&e.s<this.s+20)}spawn(){let t=this.rng,e=this.cfg,n=e.type;n==="tractor"&&t.chance(.45)&&(n="tractorTrailer");let s=Or[n];this.npc=this.add(new es({type:n,role:"ahead",name:s.name,category:e.cat||"vehicle",vulnerable:!!e.cat,edgeHugger:!!e.cat,touring:this.game.region.id==="scotland",s:Math.max(this.s,this.game.player.s+120),d:.3,dir:1,len:s.len,wid:s.wid,cruise:e.cruise,patience:e.patience,color:t.pick(["#3d7a3a","#c23b22","#2c5aa0","#3d7a3a"])})),this.tracker=new ns(this.npc),this.tailT=0,this.patientT=0,this.spooked=!1}update(t){let e=this.game,n=this.npc,s=e.player;if(!n||this.done)return;let r=n.followGap??99;!n.resolved&&r>-.5&&r<40&&(r<this.cfg.tailgate&&Math.abs(s.v)>1.5?(this.tailT+=t,this.tailT>1.5&&(e.score.add(-15,`Tailgating the ${this.cfg.who}`),this.tailT=0)):r>=this.cfg.patient&&(this.patientT+=t,this.tailT=Math.max(0,this.tailT-t))),this.cfg.cat==="horse"&&!this.spooked&&r>-1&&r<20&&Math.abs(s.v)>7&&this.spook("Rushed up behind the horse");let a=this.tracker.update(s);a&&(this.passResult=a),n.resolved&&!this.done?this.finish():n.removed&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(){this.done=!0;let t=this.game;if(this.crashed)return;let e=this.cfg,n=this.passResult||{gap:2,speed:Math.abs(t.player.v)};this.patientT>3&&t.score.add(Math.min(150,Math.round(this.patientT*4)),`Patient behind the ${e.who}`);let s=!0;e.cat==="horse"?n.speed<4.5&&n.gap>=1.4?t.score.add(150,"Passed the horse dead slow and wide"):n.speed<6.7&&n.gap>=.9?t.score.add(50,"Passed the horse"):(s=!1,this.spooked||this.spook("Too close and fast past a horse!")):e.cat==="cyclist"?n.gap>=1.5?t.score.add(100,"Gave the cyclist 1.5 m"):n.gap>=1&&n.speed<9?t.score.add(40,"Passed the cyclist"):(s=!1,t.score.add(-100,"Close pass on a cyclist!"),this.npc.shout=2):this.npc.yielded?t.score.add(40,`Overtook the ${e.who} safely`):n.speed>9&&(s=!1,t.score.add(-40,"Risky overtake")),s&&this.npc.yielded&&t.requestWave(this.npc,{points:40,label:`Thanked the ${e.thanks}`,miss:-15,missLabel:"They pulled over and got no wave",prompt:`The ${e.who} pulled over for you`})}hint(){let t=this.npc;if(!t||this.done||t.resolved||(t.followGap??99)>70)return null;let n=this.cfg;return t.state==="toPP"?n.cat==="horse"?{text:"The rider is heading for a gateway to let you by. Stay well back until they\u2019re in.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist is making for a wider spot to let you by. Hang back a moment.",icon:"\u{1F6B2}"}:{text:"The tractor is heading for a passing place to let you by. Hang back until it\u2019s in.",icon:"\u{1F69C}"}:t.state==="waitPP"?n.cat==="horse"?{text:"The rider has pulled in. Pass dead slow (under 10 mph) and wide.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist has pulled in. Pass slowly with room to spare.",icon:"\u{1F6B2}"}:{text:"The tractor has pulled over. Pass carefully, then wave (T).",icon:"\u{1F69C}"}:n.cat==="horse"?{text:"Horse rider ahead. Hang well back and keep it quiet. They\u2019ll find a gateway.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"Cyclist ahead. No room to give 1.5 m here, so wait for a wider bit.",icon:"\u{1F6B2}"}:{text:"Slow tractor ahead. Hang back. The driver will pull in when they can.",icon:"\u{1F69C}"}}onHorn(){let t=this.npc;return!t||this.done||t.resolved||Math.abs(t.s-this.game.player.s)>50?!1:(this.cfg.cat==="horse"?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-30,"Impatient toot"),!0)}},Gl=class extends Xn{constructor(t,e){super(t,e),this.horse=t.type==="horseOncoming"}get spawnAt(){return this.s-180}canSpawn(){return Nd(this.game,Math.max(this.s+30,this.game.player.s+160)+10)}spawn(){let t=this.game,e=this.horse?"horse":"bike",n=Or[e],s=Math.max(this.s+30,t.player.s+160);this.npc=this.add(new es({type:e,role:"oncoming",name:n.name,category:this.horse?"horse":"cyclist",vulnerable:!0,edgeHugger:!0,touring:t.region.id==="scotland",s,d:-(t.road.baseHalf(s)-n.wid/2-.35),dir:-1,len:n.len,wid:n.wid,cruise:this.horse?1.6:this.rng.range(4.8,6.2),canReverse:!1})),this.tracker=new ns(this.npc),this.spooked=!1}update(){let e=this.game.player,n=this.npc;if(!n||this.done)return;let s=n.s-e.s;this.horse&&!this.spooked&&s>0&&s<25&&e.v>7&&this.spook("Rushed towards a horse!");let r=this.tracker.update(e);r?this.finish(r):(n.removed||e.s-n.s>60)&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(t){this.done=!0;let e=this.game;this.crashed||(this.horse?t.speed<1?(e.score.add(150,"Stopped for the horse"),e.npcThanks(this.npc,"The rider smiles and nods \u{1F40E}")):t.speed<4.5&&t.gap>=1.2?e.score.add(100,"Passed the horse dead slow"):this.spooked||this.spook("Too close and fast past a horse!"):t.speed<9&&t.gap>=1?(e.score.add(60,"Gave the cyclist room"),e.npcThanks(this.npc,"The cyclist gives a cheery wave \u{1F6B2}")):t.speed>13||t.gap<.5?(e.score.add(-80,"Close pass on a cyclist!"),this.npc.shout=2):e.score.add(15,"Passed the cyclist"))}hint(){return!this.npc||this.done||this.npc.s-this.game.player.s>90?null:["standoff","holdOpp","waitPP","toPP"].includes(this.npc.state)?Od(this.npc,this.game,this.done):this.horse?{text:"Horse rider coming towards you. Slow right down, or stop and let them pass.",icon:"\u{1F40E}"}:{text:"Cyclist coming. Slow down and keep left to give them room.",icon:"\u{1F6B2}"}}onHorn(){return!this.npc||this.done||Math.abs(this.npc.s-this.game.player.s)>50?!1:(this.horse?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-20,"Tooted at a cyclist"),!0)}},Vl=class extends Xn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(2,4);this.dir=e.chance(.6)?-1:1,this.side=this.dir<0?1:e.sign();let r=this.dir<0?Math.max(this.s+25,t.player.s+120):Math.max(this.s,t.player.s+110);this.members=[];for(let a=0;a<s;a++){let o=r-this.dir*1.7*Math.floor(a/2)-this.dir*.4*(a%2),c=n.baseHalf(o),l=this.side*(c-.45-a%2*.7),h=this.add(new Hr({s:o,d:l,dir:this.dir,style:"rambler",name:"walker"}));h.homeD=l,h.targetD=l,h.targetSpeed=1.25,this.members.push(h)}if(e.chance(.55)){let a=this.add(new Ks({s:r+this.dir*.8,d:this.members[0].d,owner:this.members[0],offS:.9,offD:this.side*.25}));this.dog=a}this.trackers=this.entities.map(a=>new ns(a)),this.aware=!1,this.minGap=1/0,this.maxSpeed=0}update(){let t=this.game,e=t.player,n=t.road;if(this.done||!this.members)return;let r=this.members[0].s-e.s,a=Math.abs(r),o=e.v>.3&&r>-6||e.v<-.3&&r<6;!this.aware&&(this.dir<0&&a<50||this.dir>0&&a<14)&&(this.aware=!0);let c=Math.abs(e.v)<.3,l=this.aware&&a<45&&(o||c&&r>-8);this.dog&&(this.dog.offS=l?-1:.9,this.dog.offD=l?0:this.side*.25),this.members.forEach((u,d)=>{if(l){let p=Math.abs(u.s-e.s);u.squeeze=p<10;let y=u.squeeze?-.05:.38;u.targetD=this.side>0?n.leftBound(u.s)-y:-(n.rightBound(u.s)-y);let g=this.members[d-1],m=g?this.dir*(g.s-u.s):99,f=this.dir*(e.s-u.s)>0;u.targetSpeed=(f?p<8&&!c:p<14)?0:m<1.3?.15:.75,u.lookAt=e}else u.targetD=u.homeD,u.targetSpeed=1.25,u.lookAt=null,u.squeeze=!1});for(let u=0;u<this.members.length;u++)for(let d=u+1;d<this.members.length;d++){let p=this.members[u],y=this.members[d],g=p.s-y.s;if(Math.abs(g)<.7&&Math.abs(p.d-y.d)<.5){let m=(.7-Math.abs(g))/2,f=g>=0?1:-1;p.s+=f*m,y.s-=f*m}}let h=!0;for(let u of this.trackers){let d=u.update(e);d&&(this.minGap=Math.min(this.minGap,d.gap),this.maxSpeed=Math.max(this.maxSpeed,d.speed)),u.done||(h=!1)}(h||e.s-Math.max(...this.members.map(u=>u.s))>40)&&this.finish()}finish(){this.done=!0;let t=this.game;if(!(this.crashed||this.minGap===1/0))if(this.maxSpeed<6.7&&this.minGap>=1){t.score.add(80,"Passed the walkers wide and slow");for(let e of this.members)e.waveT=2.5;t.toast("The walkers wave thanks \u{1F97E}","info")}else if(this.maxSpeed<9&&this.minGap>=.6)t.score.add(30,"Passed the walkers");else if(this.maxSpeed<2.6&&this.minGap>=.35)t.score.add(50,"Crept past the walkers");else{t.score.add(-100,"Far too close to the walkers!");for(let e of this.members)e.shout=2.5;t.toast('"Oi! Slow down!"',"bad")}}hint(){if(this.done||!this.members)return null;let t=this.members[0].s-this.game.player.s;return t<-5||t>80?null:{text:"Walkers on the lane. Slow right down and give them plenty of room.",icon:"\u{1F97E}"}}onHorn(){if(this.done||!this.members)return!1;let t=Math.abs(this.members[0].s-this.game.player.s);if(t>50)return!1;if(this.aware=!0,t<12){this.game.score.add(-40,"Made the walkers jump");for(let e of this.members)e.shout=1.5}return!0}},Wl=class extends Xn{get spawnAt(){return this.s-190}spawn(){let t=this.game,e=this.rng;this.farmer=this.add(new Hr({s:this.s-9,d:.2,dir:-1,style:"farmer",name:"farmer"})),this.farmer.armUp=!0,this.farmer.lookAt=t.player,this.dog=this.add(new Ks({s:this.s-8,d:1,owner:this.farmer,offS:-.5,offD:.9})),this.count=e.int(6,9),this.made=0,this.timer=0,this.cows=[],this.waited=!1,this.pushed=!1,this.nudged=!1,this.waved=!1}crossing(){return this.made<this.count||this.cows.some(t=>!t.removed&&Math.abs(t.d)<6)}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.farmer)return;if(this.timer-=t,this.made<this.count&&this.timer<=0){this.timer=this.rng.range(2.2,3.2),this.made++;let o=this.rng.range(-.8,.8),c=s.leftBound(this.s),l=s.rightBound(this.s),h=[{s:this.s+o,d:c+8},{s:this.s+o*.3,d:c+.3},{s:this.s,d:0},{s:this.s-o*.3,d:-(l+.3)},{s:this.s-o*2,d:-(l+12)}];this.cows.push(this.add(new Fr({s:h[0].s,d:h[0].d,path:h,breed:e.region.cowBreed})))}let r=this.crossing(),a=this.farmer.s-n.s;if(r){if(this.farmer.armUp=!0,this.farmer.targetD=.2,a>2&&a<45&&Math.abs(n.v)<.3&&(this.waited=!0),!this.nudged&&Math.abs(n.v)>.8){for(let o of this.cows)if(!o.removed&&Math.abs(o.s-n.s)<6&&Ev(n,o)<1.2){this.nudged=!0,e.score.add(-80,"Nudging into the herd");break}}!this.pushed&&n.s+ln(n.box())>this.s-1.5&&(this.pushed=!0,e.score.add(-150,"Pushed through the herd"))}else this.farmer.armUp=!1,this.farmer.dir=1,this.farmer.targetSpeed=this.farmer.s<this.s-.6?.9:0,this.farmer.targetD=this.farmer.s>this.s-2.5?-(s.rightBound(this.s)-.35):-(s.rightEdge(this.farmer.s)-.2),this.dog.offS=-.8,this.dog.offD=0,!this.waved&&a<30&&a>-2&&(this.waved=!0,this.farmer.waveT=3,e.requestWave(this.farmer,{points:40,label:"Thanked the farmer",miss:-10,missLabel:"Ignored the farmer",prompt:"The farmer waves you on"}));!r&&n.s>this.s+12&&this.finish()}finish(){this.done=!0,!this.crashed&&(this.waited&&!this.pushed?this.game.score.add(250,"Waited for the herd to cross"):this.pushed||this.game.score.add(60,"Got past the herd"))}focusS(){return this.s}hint(){if(this.done||!this.farmer)return null;let t=this.s-this.game.player.s;return t>130||t<-10?null:this.crossing()?{text:"The farmer is holding the traffic. Stop, and wait for the herd to cross.",icon:"\u{1F404}",urgent:t<40}:{text:"The farmer waves you on. Wave back (T) and drive on slowly.",icon:"\u{1F44B}"}}onHorn(){if(this.done||!this.farmer||!this.crossing()||Math.abs(this.s-this.game.player.s)>70)return!1;this.game.score.add(-80,"Tooted at the cows");for(let t of this.cows)t.pauseT=3;return this.farmer.shout=2,this.game.emit("moo",this.cows[0]||this.farmer),!0}};function Ev(i,t){return kr(i.box(),t.box())}var Xl=class extends Xn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(4,8);this.sheep=[];let r=Math.max(this.s,t.player.s+110);for(let a=0;a<s;a++){let o=a===0?r:r+e.range(-28,28),c=a===0||e.chance(.55),l=e.sign(),h=l>0?n.leftEdge(o):n.rightEdge(o),u=l>0?n.leftBound(o):n.rightBound(o),d=a===0?e.range(-.4,.4):c?e.range(-h+.4,h-.4):l*(h+(u-h)*e.range(.3,.8)),p=this.add(new Js({s:o,d,stubborn:a===0&&e.chance(.6)}));this.sheep.push(p),e.chance(.35)&&this.sheep.push(this.add(new Js({s:o+e.range(-1.5,1.5),d:d+e.range(-.8,.8),lamb:!0})))}this.trackers=this.sheep.map(a=>new ns(a)),this.gentle=0,this.fast=0,this.startled=!1}update(){let t=this.game.player;if(this.done||!this.sheep)return;let e=!0;for(let s of this.trackers){let r=s.update(t);r&&(r.speed<6.7?this.gentle++:r.speed>11&&this.fast++),s.done||(e=!1)}let n=Math.max(...this.sheep.map(s=>s.s));(e||t.s>n+30)&&this.finish()}onStartle(){this.startled||(this.startled=!0,this.game.score.add(-40,"Startled the sheep"))}finish(){this.done=!0;let t=this.game;this.gentle>0&&!this.crashed&&t.score.add(15*this.gentle,"Gentle past the sheep",{detail:`\xD7${this.gentle}`}),this.fast>0&&t.score.add(-15*this.fast,"Too fast past sheep")}hint(){if(this.done||!this.sheep)return null;let t=this.game.player,e=this.sheep.filter(r=>!r.removed&&r.s-t.s>-3&&r.s-t.s<70);if(!e.length)return null;let n=this.game.road,s=e.find(r=>r.stubborn&&r.state==="graze"&&Math.abs(r.d)<n.baseHalf(r.s)-.2);return s&&s.s-t.s<20?{text:"This one is stubborn. Wait a moment, or give a gentle toot (H).",icon:"\u{1F411}"}:{text:"Sheep on the road. Take it slowly and they\u2019ll shuffle aside.",icon:"\u{1F411}"}}onHorn(){if(this.done||!this.sheep)return!1;let t=this.game.player,e=!1;for(let n of this.sheep)Math.abs(n.s-t.s)<40&&(e=!0,n.stubborn&&n.state==="graze"&&n.startYield(t,this.game.road));return e}},ql=class extends Xn{get spawnAt(){return this.s-240}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.s>t.player.s&&e.s<this.s+100)}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(22,28),r=Math.max(this.s+40,t.player.s+150);this.sheep=[];for(let o=0;o<s;o++){let c=r+e.range(0,22),l=n.baseHalf(c),h=this.add(new Js({s:c,d:e.range(-l+.3,l-.3),state:"flock",lamb:e.chance(.2)}));h.wd=e.range(-.3,.3),h.pace=e.range(.85,1.2),this.sheep.push(h)}let a=Or.quad;this.quad=this.add(new es({type:"quad",role:"quad",name:a.name,s:r+30,d:0,dir:-1,len:a.len,wid:a.wid,cruise:1.3,canReverse:!1,edgeHugger:!0})),this.dog=this.add(new Ks({s:r+25,d:0,owner:this.quad,mode:"herd",offS:-5})),this.dog.riderOf=this.quad,this.flockV=1.15,this.maxNear=0,this.nearT=0,this.tucked=!1,this.hornPenalty=!1}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.sheep)return;let r=this.rng,a=!1;for(let c of this.sheep){if(c.removed)continue;c.wd=Wt(c.wd+r.range(-.6,.6)*t,-.35,.35);let l=-this.flockV*c.pace,h=c.wd;for(let d of this.sheep){if(c===d||d.removed)continue;let p=c.s-d.s,y=c.d-d.d,g=p*p+y*y;if(g<.8&&g>1e-4){let m=(.8-g)*1.6;l+=p*m,h+=y*m}}let u=s.baseHalf(c.s);Math.abs(c.d)>u+.2&&(h-=Math.sign(c.d)*.4),c.flockVs=l,c.flockVd=h,Math.hypot(c.s-n.s,c.d-n.d)<12&&(a=!0),c.s<n.s-70&&(c.removed=!0)}if(a){this.nearT+=t,this.maxNear=Math.max(this.maxNear,Math.abs(n.v));let c=Math.min(s.leftBound(n.s)-(n.d+n.wid/2),n.d-n.wid/2+s.rightBound(n.s));Math.abs(n.v)<.3&&c<.7&&(this.tucked=!0)}let o=this.sheep.every(c=>c.removed||c.s<n.s-n.len/2-1);o&&this.dog.mode==="herd"&&(this.dog.mode="heel",this.dog.offS=-2.5,this.dog.offD=0),o&&(this.quad.resolved||this.quad.removed)&&this.finish()}finish(){this.done=!0;let t=this.game;this.nearT<1||(this.maxNear<.8?t.score.add(300,"Let the flock flow past"):this.maxNear<3?t.score.add(120,"Crept through the flock"):t.score.add(-60,"Ploughed through the flock"),this.tucked&&t.score.add(50,"Tucked in to the side"),this.quad.waveT=2.5,t.requestWave(this.quad,{points:40,label:"Thanked the shepherd",miss:-10,missLabel:"Ignored the shepherd",prompt:"The shepherd gives you a nod"}))}focusS(){let t=this.sheep?this.sheep.filter(e=>!e.removed):[];return t.length?Math.min(...t.map(e=>e.s)):this.s}hint(){if(this.done||!this.sheep)return null;let t=this.focusS()-this.game.player.s;return t>140?null:t>15?{text:"A whole flock is coming your way! Pull right over to the side and stop.",icon:"\u{1F411}"}:{text:"Stay still and let them flow around you.",icon:"\u{1F411}"}}onHorn(){return this.done||!this.sheep||Math.abs(this.focusS()-this.game.player.s)>50?!1:(this.hornPenalty||(this.hornPenalty=!0,this.game.score.add(-50,"Tooted at the flock")),!0)}},Yl=class extends Xn{get spawnAt(){return this.s-220}spawn(){let t=this.game,e=this.rng,n=e.chance(.4)?2:1,s=Math.max(this.s,t.player.s+140);this.cows=[];for(let r=0;r<n;r++)this.cows.push(this.add(new Fr({s:s+r*5,d:e.range(-.7,.7),breed:"highland",state:"block"})));this.trackers=this.cows.map(r=>new ns(r)),this.good=0,this.speeding=!1}update(){let t=this.game.player;if(this.done||!this.cows)return;let n=this.cows[0].s-t.s;!this.speeding&&n>0&&n<35&&t.v>9&&(this.speeding=!0,this.game.score.add(-40,"Too fast for the coos"));let s=!0;for(let r of this.trackers){let a=r.update(t);a&&a.speed<5.5&&this.good++,r.done||(s=!1)}(s||t.s>Math.max(...this.cows.map(r=>r.s))+30)&&this.finish()}finish(){this.done=!0,this.good>0&&!this.crashed&&this.game.score.add(150*this.good,"Respected the Highland coo",{detail:this.good>1?`\xD7${this.good}`:""})}hint(){if(this.done||!this.cows)return null;let t=this.cows[0],e=t.s-this.game.player.s;return e>90||e<-5?null:t.state==="block"?{text:"A Highland coo is standing in the road. Stop and wait. It\u2019ll move in its own sweet time.",icon:"\u{1F402}"}:{text:"It\u2019s ambling aside. Pass slowly.",icon:"\u{1F402}"}}onHorn(){if(this.done||!this.cows||Math.abs(this.cows[0].s-this.game.player.s)>50)return!1;for(let t of this.cows)t.waitNeeded+=3;return this.game.score.add(-20,"Highland coos ignore horns"),this.game.emit("moo",this.cows[0]),!0}};function kd(i,t){switch(i.type){case"oncoming":case"tractorOncoming":case"landroverOncoming":case"motorhome":return new Bl(i,t);case"tractorAhead":case"horseAhead":case"cyclistAhead":return new zl(i,t);case"horseOncoming":case"cyclistOncoming":return new Gl(i,t);case"walkers":return new Vl(i,t);case"cattleCrossing":return new Wl(i,t);case"sheep":return new Xl(i,t);case"flock":return new ql(i,t);case"highlandCow":return new Yl(i,t);default:return null}}var Mo=class{constructor(t=1){this.mult=t,this.total=0,this.streak=0,this.best=0,this.tally=new Map,this.listeners=[],this.frac=new Map}get streakMult(){return 1+Math.min(this.streak,10)*.05}_tally(t,e,n=1){let s=this.tally.get(t)||{label:t,count:0,points:0};s.count+=n,s.points+=e,this.tally.set(t,s)}add(t,e,n={}){let s=t;s>0&&!n.flat&&(s=s*this.mult*this.streakMult),s=Math.round(s),this.total+=s,this._tally(e,s),n.streak!==!1&&(s>0?this.streak=Math.min(this.streak+1,10):s<0&&(this.streak=0)),this.best=Math.max(this.best,this.streak);for(let r of this.listeners)r(s,e,n);return s}accrue(t,e){let n=(this.frac.get(e)||0)+t*(t>0?this.mult:1),s=Math.trunc(n);if(this.frac.set(e,n-s),s!==0){this.total+=s;let r=this.tally.has(e);this._tally(e,s,r?0:1)}}entries(){return[...this.tally.values()].filter(t=>t.points!==0).sort((t,e)=>e.points-t.points)}},Sv={oncoming:130,tractorOncoming:130,landroverOncoming:130,motorhome:130,tractorAhead:160,horseAhead:230,cyclistAhead:160,horseOncoming:150,cyclistOncoming:60,walkers:80,cattleCrossing:290,sheep:75,flock:340,highlandCow:150};function $l({score:i,road:t,vehicle:e,health:n,time:s,finished:r,failReason:a}){let o=[];if(r){o.push({label:"Arrived at "+t.region.destination,points:300}),o.push({label:`No-claims bonus (${Math.round(n)}% condition)`,points:Math.round(n*5)});let y=t.region.targetTime-s;y>0&&o.push({label:t.region.goal+" \u2713",points:Math.min(300,Math.round(y*2))})}let c=o.reduce((y,g)=>y+g.points,0),l=Math.max(0,i.total+c),h=800+t.length/5+120;for(let y of t.encounters)h+=(Sv[y.type]||100)*e.mult*1.2;let u=l/h,d=r?u>=.85?3:u>=.6?2:u>=.35?1:0:0,p=r?d===3?"Country Lane Legend":d===2?"Considerate Driver":d===1?"Needs a Few More Lessons":"Menace of the Lanes":a?.startsWith("Written off")?"Written Off":"Run Ended";return{final:l,bonuses:o,stars:d,title:p,par:Math.round(h),ratio:u}}var bo=class{constructor({regionId:t="england",vehicleId:e="hatch",seed:n,forceEncounter:s=null}={}){this.region=Gn[t],this.vehicle=In[e],this.road=new yo(this.region,n??this.region.seed),s&&(this.road.encounters.sort((r,a)=>r.s-a.s),this.road.encounters[0]={...this.road.encounters[0],type:s,s:230}),Ud((n??this.region.seed)*7+1),this.player=new xo(this.vehicle,12,Math.min(.35,this.road.baseHalf(12)-this.vehicle.width/2-.1)),this.entities=[],this.listeners=[],this.score=new Mo(this.vehicle.mult),this.score.listeners.push((r,a,o)=>this.emit("points",{pts:r,label:a,detail:o.detail})),this.encounters=this.road.encounters.map(r=>kd(r,this)).filter(Boolean),this.health=100,this.time=0,this.over=!1,this.finished=!1,this.failReason=null,this.waveWindow=null,this.contact={left:!1,right:!1},this.lastScrape={left:-10,right:-10},this.scrapeLevel=0,this.scrapeType=Ze,this.lastHorn=-10,this.lastBendToot=-100,this.lastAnimalWave=-100,this.speedingT=0,this.advisory=10,this.potholeHit=new Map,this.inFord=!1,this.gridsCrossed=new Set,this.lastDamageT=-10,this.stats={collisions:0,scrapes:0,maxSpeed:0},this.sightDistance={england:75,wales:110,scotland:150}[this.region.id]??90}get obstacles(){return[this.player,...this.entities]}on(t){this.listeners.push(t)}emit(t,e={}){t==="startle"&&e.enc?.onStartle&&e.enc.onStartle();for(let n of this.listeners)n(t,e)}addEntity(t){this.entities.push(t),this.emit("spawn",t)}toast(t,e="info"){this.emit("toast",{text:t,kind:e})}requestWave(t,e){this.waveWindow={entity:t,...e,until:this.time+4.5},this.emit("waveRequest",this.waveWindow)}npcThanks(t,e){t.waveT=2.5,this.toast(e,"info"),this.requestWave(t,{points:20,label:"Waved back",miss:0,prompt:"Wave back?"})}damage(t){t<=0||(this.health=Math.max(0,this.health-t),this.lastDamageT=this.time,t>.4&&this.emit("damage",{amount:t}))}step(t,e){if(this.over)return;this.time+=t;let n=this.player;e.horn&&this.horn(),e.wave&&this.wave();let s=n.step(t,e,this.road);this.stats.maxSpeed=Math.max(this.stats.maxSpeed,Math.abs(n.v)),this.handleBoundary(s,t),this.handleSurface(t);for(let r of this.encounters)!r.spawned&&n.s>r.spawnAt&&r.canSpawn()&&(r.spawned=!0,r.spawn());for(let r of this.entities)r.prevS=r.s,r.prevD=r.d,r.update(t,this);this.collide(t);for(let r of this.encounters)r.spawned&&!r.done&&r.update(t);for(let r of this.entities)!r.removed&&(n.s-r.s>160||r.s-n.s>480)&&(r.removed=!0);if(this.entities.some(r=>r.removed)){for(let r of this.entities)r.removed&&this.emit("despawn",r);this.entities=this.entities.filter(r=>!r.removed)}if(this.drivingScore(t),this.waveWindow&&this.time>this.waveWindow.until){let r=this.waveWindow;this.waveWindow=null,r.miss&&this.score.add(r.miss,r.missLabel),this.emit("waveExpired",r)}!this.over&&n.s>=this.road.finishS&&this.finish(),!this.over&&this.health<=0&&this.fail("Written off! Your car has had enough of the countryside.")}handleBoundary(t,e){let n=this.vehicle.durability,s=0;for(let r of["left","right"]){let a=t[r];if(!a){this.contact[r]=!1;continue}let o=Ld[a.type];this.damage(o.damage*(.25+a.slide*.18)*e*n),s=Math.max(s,.3+Math.min(1,a.slide/8)),this.scrapeType=a.type,this.contact[r]||(this.stats.scrapes++,this.time-this.lastScrape[r]>2.5&&(this.score.add(Math.round((a.type===Ze?-15:-30)*Math.max(.4,n)),o.label),this.lastScrape[r]=this.time),this.emit("scrape",{type:a.type,side:r})),a.impact>1.2&&(this.damage(o.damage*a.impact*a.impact*1*n),this.score.add(-40,`Thumped into the ${o.name}`),this.emit("impact",{strength:a.impact})),this.contact[r]=!0}this.scrapeLevel=s,t.end&&t.end>1&&(this.damage(t.end*t.end*1*n),this.score.add(-40,"Hit the gate"),this.emit("impact",{strength:t.end}))}handleSurface(t){let e=this.player,n=this.road,s=Math.abs(e.v),r=this.vehicle.durability,a=e.wheels();for(let c of n.potholes){if(Math.abs(c.s-e.s)>4)continue;let l=this.potholeHit.get(c)??-10;if(!(this.time-l<1)){for(let h of a)if(Math.hypot(h.s-c.s,h.d-c.d)<c.r+.08){this.potholeHit.set(c,this.time),s>6&&this.vehicle.id!=="tractor"&&(this.damage((s-6)*.8*r),this.score.add(-15,"Pothole!",{streak:!1})),this.emit("bump",{strength:Math.min(1,s/12)});break}}}let o=e.inWater;o&&!this.inFord&&(s<4.5?this.score.add(50,"Took the ford gently"):s>8.5&&(this.damage(8*r),this.score.add(-60,"Hit the ford like a speedboat")),this.emit("splash",{speed:s})),this.inFord=o;for(let c of n.grids)Math.abs(e.s-c.s)<1.6&&!this.gridsCrossed.has(c)&&(this.gridsCrossed.add(c),this.emit("rattle",{speed:s}),s>13&&this.damage(2*r)),Math.abs(e.s-c.s)>6&&this.gridsCrossed.delete(c)}collide(t){let e=this.player;for(let n of this.entities){if(n.removed||!n.solid||Math.abs(n.s-e.s)>14)continue;let s=e.box(),r=Dd(s,n.box());if(!r)continue;let a=e.v*Math.cos(e.ang),o=e.v*Math.sin(e.ang),c=(n.s-n.prevS)/t,l=(n.d-n.prevD)/t,h=-((a-c)*r.ns+(o-l)*r.nd),u=-(a*r.ns+o*r.nd),d=n.category==="vehicle"||n.kind==="cow"||n.category==="horse";d?(e.s+=r.ns*r.depth,e.d+=r.nd*r.depth):(e.s+=r.ns*r.depth*.25,e.d+=r.nd*r.depth*.25,n.s-=r.ns*r.depth*.75,n.d-=r.nd*r.depth*.75,n.vs!==void 0&&(n.vs-=r.ns*1.5,n.vd-=r.nd*1.5)),a*r.ns+o*r.nd<0&&(e.v*=d?.1:.6),h>.3&&u>.3&&this.time>(n.hitUntil||0)&&(n.hitUntil=this.time+1.5,this.onHit(n,h,u))}}onHit(t,e,n=e){let s=this.vehicle.durability;if(this.stats.collisions++,this.emit("crash",{entity:t,closing:e}),t.category==="person"||t.category==="horse"||t.category==="cyclist"){if(t.enc&&(t.enc.crashed=!0),n>1.3){let a=t.category==="horse"?"a horse and rider":t.category==="cyclist"?"a cyclist":`a ${t.name}`;this.fail(`You hit ${a}. On a real lane that changes lives. Slow down around people.`);return}t.shout=2.5,this.score.add(-200,`Nudged a ${t.name}. Never OK!`);return}if(t.kind==="cow"){t.enc&&(t.enc.crashed=!0),this.damage((8+e*3)*s),this.score.add(-200,"Hit a cow!"),this.emit("moo",t);return}if(t.category==="animal"){this.damage((2+e*1.5)*s),this.score.add(-120,`Hit a ${t.name}!`),t.kind==="sheep"&&(t.state="flee",t.timer=3,t.fleeVs=Math.sign(t.s-this.player.s||1)*3,t.fleeVd=Math.sign(t.d-this.player.d||1)*2,this.emit("baa",t));return}t.enc&&(t.enc.crashed=!0),e<1.5?(this.damage((2+e*e)*s),this.score.add(-80,`Bumped the ${t.name}`)):(this.damage((5+e*e*.9)*s),this.score.add(-150,`Collided with the ${t.name}!`)),t.flashT=1.5,t.v=0}drivingScore(t){let e=this.player,n=e.v,s=this.road.advisorySpeed(e.s);this.advisory=s;let r=!e.contactL&&!e.contactR&&this.time-this.lastDamageT>3;if(n>1&&n<=s+1.5&&r&&this.score.accrue(n*t/5,"Steady, considerate driving"),n>s*1.12+1.5){if(this.speedingT+=t,this.speedingT>1.5){let a=this.road.maxCurvatureAhead(e.s,40)>.022222222222222223;this.score.add(-25,a?"Too fast for this bend":"Too fast for the lane"),this.speedingT=-2.5}}else this.speedingT=Math.max(0,this.speedingT-t)}horn(){if(this.time-this.lastHorn<.5)return;this.lastHorn=this.time,this.emit("horn");let t=!1;for(let e of this.encounters)e.spawned&&!e.done&&e.onHorn()&&(t=!0);!t&&this.region.id==="england"&&this.road.maxCurvatureAhead(this.player.s,30)>1/40&&this.time-this.lastBendToot>20&&(this.lastBendToot=this.time,this.score.add(10,"Warning toot on a blind bend"))}wave(){if(this.emit("playerWave"),this.waveWindow){let e=this.waveWindow;this.waveWindow=null,this.score.add(e.points,e.label),e.entity&&(e.entity.waveT=Math.max(e.entity.waveT,1.2)),this.emit("waveDone",e);return}let t=this.entities.find(e=>e.category==="animal"&&Math.abs(e.s-this.player.s)<20);t&&this.time-this.lastAnimalWave>8&&(this.lastAnimalWave=this.time,this.toast(t.kind==="sheep"?"You wave at a sheep. It does not wave back.":t.kind==="cow"?"The cow regards your wave with total indifference.":"The dog wags. Close enough.","info"))}currentHint(){let t=null,e=1/0;for(let n of this.encounters){if(!n.spawned||n.done)continue;let s=n.hint();if(!s)continue;let r=n.distTo(this.player);s.urgent&&(r-=1e3),r<e&&(e=r,t=s)}return t}finish(){this.over=!0,this.finished=!0,this.summary=$l({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!0}),this.emit("finish",this.summary)}fail(t){this.over=!0,this.failReason=t,this.summary=$l({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!1,failReason:t}),this.emit("fail",this.summary)}};function Fd(i){let t=i.player,e=i.road,n=t.wid/2,s=Wt(e.baseHalf(t.s)-n-.35,0,.5),r=Math.min(e.advisorySpeed(t.s)*.85,t.def.maxSpeed);(e.fordAt(t.s+18)||e.fordAt(t.s))&&(r=Math.min(r,3.5));for(let g of i.entities)g.kind==="npc"&&g.dir<0&&!g.resolved&&g.s>t.s&&g.s-t.s<90&&(r=Math.min(r,4+Math.max(0,g.s-t.s-25)*.12));let a=i.entities.find(g=>g.kind==="npc"&&g.dir<0&&(g.state==="passing"||g.state==="cruise")&&!g.resolved&&g.blockedBy===t&&g.v<.2&&g.s-t.s<25);if(a&&(!i._ap||i._ap.mode==="drive")){let g=e.leftEdge(t.s+2)+.1-n-.05,m=a.s-t.s-t.len/2-a.len/2,f=Math.abs(g-t.d)>.12;return Zl(i,g,f?m>2.5?.8:-.6:0)}let o=t.s-t.len/2-1,c=t.s+t.len/2+14,l=[];for(let g of i.entities){let m=g.s-t.s,f=m-t.len/2-g.len/2,v=g.vulnerable||g.category==="animal",x=g.dir>0&&g.kind==="npc"&&g.v>.5;if(f>-t.len&&f<45&&(x?r=Math.min(r,g.v+Math.max(-g.v,(f-8)*.3)):v&&(r=Math.min(r,f<14?3:4.4)),g.category==="animal"&&f<10&&Math.abs(g.d-t.d)<2&&(r=Math.min(r,1.5))),g.s+g.len/2<o||g.s-g.len/2>c)continue;let w=g.dir<0&&g.kind==="npc"&&Math.abs(g.v)>.5&&m>t.len,[R,A]=Ci(g.box());l.push({e:g,lo:R,hi:A,gapAhead:f,careful:v,wait:w})}if(l.length){let g=Math.min(c,Math.max(...l.map(R=>R.e.s))),m=-e.rightEdge(g)-.1+n,f=e.leftEdge(g)+.1-n,v=null,x=0;for(let R of[1.3,.9,.6,.4,.25]){let A=S=>S.careful?R<.4&&S.e.category!=="animal"?.4:R:Math.min(R,.4),E=l.map(S=>[S.lo-A(S)-n,S.hi+A(S)+n]),M=[s,m,f,...E.flatMap(([S,D])=>[S,D])].map(S=>Wt(S,m,f)).filter(S=>E.every(([D,G])=>S<=D||S>=G)).sort((S,D)=>Math.abs(S-s)-Math.abs(D-s));if(M.length&&m<=f){v=M[0],x=R;break}}let w=l.filter(R=>R.gapAhead>-.5).sort((R,A)=>R.gapAhead-A.gapAhead)[0];v===null||l.some(R=>R.wait)?w&&(r=Math.min(r,Math.max(0,(w.gapAhead-4)*.45))):(s=v,Math.abs(v-t.d)>.3&&w&&w.gapAhead<10&&(r=Math.min(r,1.5)),x<.9&&l.some(R=>R.careful)&&(r=Math.min(r,2.2)),x<.4&&(r=Math.min(r,1)))}let h=i._ap||={mode:"drive"},u=i.entities.find(g=>g.role==="oncoming"&&g.state==="standoff"&&(!g.canReverse||g.noBayBehind||g.stateT>14)&&g.s-t.s<45);if(h.mode==="drive"&&u){let g=e.passingPlaces.filter(m=>m.s1<t.s-1).pop();g&&(h.mode="reverse",h.npc=u,h.pp=g,h.s=g.side>0?g.mid:g.s0-t.len/2-3,h.lane=s)}let d=i.entities.find(g=>g.role==="oncoming"&&g.state==="holdOpp"&&g.targetPP&&g.targetPP.side>0&&g.targetPP.s1>t.s),p=i.entities.find(g=>g.role==="oncoming"&&g.engaged&&!g.resolved&&g.s>t.s&&g.s-t.s<60),y=d?d.targetPP:p?e.ppAt(t.s+1):null;if(h.mode==="drive"&&y&&y.side>0&&t.s+t.len/2>y.s0+2&&t.s<y.s1){let g=e.leftEdge(y.mid)-n-.3,f=t.s>=y.mid-1&&Math.abs(g-t.d)<.3?0:1.8;return p&&(f=Math.min(f,Math.max(0,(p.s-t.s-t.len/2-p.len/2-3)*.5))),Zl(i,g,f)}if(h.mode==="reverse")if(h.npc.removed||h.npc.resolved)h.mode="drive";else if(Math.abs(t.s-h.s)<.6&&Math.abs(t.v)<.1&&(h.waitT=(h.waitT||0)+1/60)>10)h.mode="drive",h.waitT=0;else{if(h.npc.state==="passing"||h.npc.state==="reverse")return{steer:0,throttle:0,brake:0,handbrake:!0,horn:!1,wave:!1};if(h.npc.state==="standoff")return Tv(i,h);h.mode="drive"}return Zl(i,s,r)}function Zl(i,t,e){let n=i.player,s=i.road,r=6+Math.abs(n.v)*.6,a=s.curvature(n.s+r*.5),o=e<0||n.v<-.2,c=(o?-1:1)*Math.atan2(t-n.d,r),l=Math.atan(a*n.def.wheelbase)+(o?-1.6:1.8)*(c-n.ang),h=n.def.maxSteer/(1+Math.abs(n.v)/11),u=e-n.v;return{steer:Wt(l/h,-1,1),throttle:u>.3?Math.min(1,u*.5):0,brake:u<-.3?Math.min(1,-u*.4):0,handbrake:!1,horn:!1,wave:!!i.waveWindow&&i.time>i.waveWindow.until-3.5}}function Tv(i,t){let e=i.player,n=i.road,s=e.wid/2,r=t.pp.side>0&&e.s-e.len/2<t.pp.s1-2;if(t.d=r?n.leftEdge(t.pp.mid)-s-.25:t.lane,!r)for(let g of i.entities){let m=e.s-g.s;if(m<0||m>14)continue;let[f,v]=Ci(g.box());g.d>e.d?t.d=Math.max(-n.rightEdge(e.s)+s+.05,Math.min(t.d,f-.5-s)):t.d=Math.min(n.leftEdge(e.s)-s-.05,Math.max(t.d,v+.5+s))}let a=e.s-t.s,o=Math.abs(t.d-e.d)<.3,c=a>.4?-Math.min(3,.8+a*.25):0;for(let g of i.entities){let m=e.s-g.s;if(m>0&&m<e.len/2+g.len/2+4){let f=kr(e.box(),g.box());f<.1?c=0:f<.5&&(c=Math.max(c,-.8))}}let l=5,h=n.curvature(e.s),u=-Math.atan2(t.d-e.d,l),d=Math.atan(h*e.def.wheelbase)-(u-e.ang)*1.6,p=e.def.maxSteer/(1+Math.abs(e.v)/11),y=c-e.v;return{steer:Wt(d/p,-1,1),throttle:y>.3?Math.min(1,y*.5):0,brake:y<-.2?Math.min(1,-y*.5):0,handbrake:a<=.4&&o,horn:!1,wave:!1}}var Jl=new Map,Kl='"Overpass", "Helvetica Neue", Arial, sans-serif';function Je(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ke(i,{repeat:t=!0,srgb:e=!0}={}){let n=new zs(i);return e&&(n.colorSpace=Ae),t&&(n.wrapS=n.wrapT=ri),n.anisotropy=8,n.needsUpdate=!0,n}function cn(i,t){return Jl.has(i)||Jl.set(i,t()),Jl.get(i)}function Bd(){return cn("blob",()=>{let[i,t]=Je(64,64),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.7)"),e.addColorStop(.5,"rgba(0,0,0,0.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ke(i,{repeat:!1,srgb:!1})})}var Br=(i,t,e,n=1)=>`hsla(${i}, ${t}%, ${e}%, ${n})`;function wo(i=0){return cn("tarmac"+i,()=>{let[e,n]=Je(512,512),s=new ge(77+i),r=88+i;n.fillStyle=`rgb(${r},${r},${r+2})`,n.fillRect(0,0,512,512);for(let a=0;a<7;a++){let o=r+s.range(-16,10);n.fillStyle=`rgba(${o},${o},${o},0.55)`;let c=s.range(60,200),l=s.range(40,140);n.fillRect(s.range(0,512),s.range(0,512),c,l)}for(let a=0;a<26e3;a++){let o=r+s.range(-40,45);n.fillStyle=`rgba(${o},${o},${o-2},${s.range(.4,.9)})`;let c=s.range(.6,2.2);n.fillRect(s.range(0,512),s.range(0,512),c,c)}n.strokeStyle="rgba(30,30,30,0.55)";for(let a=0;a<9;a++){n.lineWidth=s.range(.8,1.8),n.beginPath();let o=s.range(0,512),c=s.range(0,512);n.moveTo(o,c);for(let l=0;l<12;l++)o+=s.range(-18,18),c+=s.range(-18,18),n.lineTo(o,c);n.stroke()}return Ke(e)})}function zr(i=95,t=38,e=34){return cn(`grass${i}${t}${e}`,()=>{let[s,r]=Je(256,256),a=new ge(i*7+e);r.fillStyle=Br(i,t,e),r.fillRect(0,0,256,256);for(let o=0;o<4500;o++){r.strokeStyle=Br(i+a.range(-14,14),t+a.range(-10,12),e+a.range(-12,16),.8),r.lineWidth=a.range(.6,1.6);let c=a.range(0,256),l=a.range(0,256);r.beginPath(),r.moveTo(c,l),r.lineTo(c+a.range(-3,3),l-a.range(3,9)),r.stroke()}return Ke(s)})}function zd(){return cn("detail",()=>{let[t,e]=Je(256,256),n=new ge(5);e.fillStyle="#d8d8d8",e.fillRect(0,0,256,256);for(let s=0;s<7e3;s++){let r=n.range(170,255);e.fillStyle=`rgba(${r},${r},${r},0.7)`,e.fillRect(n.range(0,256),n.range(0,256),n.range(1,3),n.range(1,4))}return Ke(t)})}function Eo(i="hawthorn"){return cn("hedge"+i,()=>{let[n,s]=Je(256,256),r=new ge(41);s.fillStyle="#28461f",s.fillRect(0,0,256,256);let a=256;for(let c=0;c<2600;c++){let l=r.range(-6,a+6),h=r.range(0,1);s.fillStyle=i==="devon"?Br(r.range(74,109),r.range(26,46),19+h*14,.83):Br(r.range(85,120),r.range(30,55),16+h*24,.9),s.beginPath(),s.ellipse(r.range(0,256),l,r.range(2,6),r.range(1.5,4),r.range(0,Math.PI),0,Math.PI*2),s.fill()}let o={hawthorn:["#fbfaf2","#f6d6e0"],gorse:["#f2cf2a","#e8b51c"],heather:["#b07ab8","#9a62a6"]}[i];if(o)for(let c=0;c<160;c++)s.fillStyle=r.pick(o),s.beginPath(),s.arc(r.range(0,256),r.range(0,256),r.range(1,2.4),0,Math.PI*2),s.fill();return Ke(n)})}function Ql(i="grey"){return cn("stone"+i,()=>{let[n,s]=Je(256,128),r=new ge(i.length*31);s.fillStyle="#2f2c27",s.fillRect(0,0,256,128);let a=i==="slate"?38:52,o=0;for(;o<128;){let c=r.range(10,20),l=-r.range(0,20);for(;l<256;){let h=r.range(16,40),u=a+r.range(-12,14);s.fillStyle=Br(r.range(30,50),r.range(4,12),u),s.beginPath(),Av(s,l+1,o+1,h-2,c-2,5),s.fill(),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(l+3,o+2,h-8,2),r.chance(.18)&&(s.fillStyle="rgba(110,140,60,0.45)",s.beginPath(),s.ellipse(l+h*.4,o+c*.3,h*.3,c*.3,0,0,Math.PI*2),s.fill()),l+=h}o+=c}return Ke(n)})}function Av(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Gd(i=1){return cn("cow"+i,()=>{let[e,n]=Je(128,128),s=new ge(i*13);n.fillStyle="#f4f2ec",n.fillRect(0,0,128,128),n.fillStyle="#151515";for(let r=0;r<9;r++){n.beginPath();let a=s.range(0,128),o=s.range(0,128);for(let c=0;c<Math.PI*2;c+=.5){let l=s.range(10,26);n.lineTo(a+Math.cos(c)*l,o+Math.sin(c)*l)}n.fill()}return Ke(e,{repeat:!1})})}function So(i=0){return cn("cloud"+i,()=>{let[e,n]=Je(256,128),s=new ge(9+i*17),r=i===3;for(let a=0;a<(r?40:26);a++){let o=s.range(50,206),c=s.range(40,256/2-30),l=r?s.range(10,22):s.range(18,42),h=r?256/4+s.range(-8,8):c,u=r?s.range(20,236):o,d=n.createRadialGradient(u,h,0,u,h,l);d.addColorStop(0,r?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.85)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(u-l,h-l,l*2,l*2)}if(!r){n.globalCompositeOperation="source-atop";let a=n.createLinearGradient(0,30,0,256/2);a.addColorStop(0,"rgba(150,160,178,0)"),a.addColorStop(1,"rgba(150,160,178,0.75)"),n.fillStyle=a,n.fillRect(0,0,256,256/2),n.globalCompositeOperation="source-over"}return Ke(e,{repeat:!1})})}function jl(i){return cn("emoji"+i,()=>{let[t,e]=Je(128,128);return e.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70),Ke(t,{repeat:!1})})}function Vd(i){return cn("mark"+i,()=>{let[t,e]=Je(256,512);return e.clearRect(0,0,256,512),e.fillStyle="rgba(245,245,240,0.92)",e.font=`800 140px ${Kl}`,e.textAlign="center",e.textBaseline="middle",e.save(),e.translate(128,256),e.scale(.62,2.6),e.fillText(i,0,0),e.restore(),Ke(t,{repeat:!1})})}function Wd(i,t,e,n,s,r){let a=t.split(" "),o=[],c="";for(let h of a){let u=c?c+" "+h:h;i.measureText(u).width>s&&c?(o.push(c),c=h):c=u}o.push(c);let l=n-(o.length-1)*r/2;o.forEach((h,u)=>i.fillText(h,e,l+u*r))}function Rv(i,t,e){i.clearRect(0,0,t,t);let n=10,s=()=>{i.beginPath(),i.moveTo(t/2,n),i.lineTo(t-n,t-n*2),i.lineTo(n,t-n*2),i.closePath()};i.lineJoin="round",i.fillStyle="#ffffff",s(),i.fill(),i.lineWidth=26,i.strokeStyle="#d0202a",s(),i.stroke(),i.fillStyle="#111",i.strokeStyle="#111",e(i,t)}var Hd={sheep(i,t){let e=t/2,n=t*.64;for(let[s,r,a]of[[-22,0,20],[0,-8,22],[22,0,20],[-8,10,18],[12,10,18]])i.beginPath(),i.arc(e+s,n+r,a,0,Math.PI*2),i.fill();i.beginPath(),i.ellipse(e+46,n-10,13,9,-.4,0,Math.PI*2),i.fill(),i.lineWidth=6;for(let s of[-26,-12,14,28])i.beginPath(),i.moveTo(e+s,n+18),i.lineTo(e+s,n+42),i.stroke()},cattle(i,t){let e=t/2,n=t*.64;i.fillRect(e-44,n-20,76,36),i.fillRect(e+28,n-30,24,22),i.lineWidth=6,i.beginPath(),i.moveTo(e+34,n-30),i.lineTo(e+28,n-42),i.moveTo(e+48,n-30),i.lineTo(e+56,n-42);for(let s of[-38,-26,14,26])i.moveTo(e+s,n+14),i.lineTo(e+s,n+44);i.moveTo(e-44,n-16),i.lineTo(e-54,n+14),i.stroke()},horse(i,t){let e=t/2,n=t*.66;i.fillRect(e-38,n-12,62,26),i.beginPath(),i.moveTo(e+20,n-10),i.lineTo(e+40,n-44),i.lineTo(e+54,n-38),i.lineTo(e+34,n),i.fill(),i.lineWidth=6,i.beginPath();for(let s of[-32,-22,14,22])i.moveTo(e+s,n+10),i.lineTo(e+s,n+42);i.moveTo(e-38,n-8),i.lineTo(e-50,n+20),i.stroke(),i.beginPath(),i.arc(e-4,n-48,8,0,Math.PI*2),i.fill(),i.fillRect(e-10,n-40,12,28)},ford(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=0;s<3;s++){i.beginPath();for(let r=-44;r<=44;r+=2){let a=n-18+s*18+Math.sin(r/7)*5;r===-44?i.moveTo(e+r,a):i.lineTo(e+r,a)}i.stroke()}},grid(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=-3;s<=3;s++)i.beginPath(),i.moveTo(e+s*12,n-30),i.lineTo(e+s*12-8,n+34),i.stroke();i.fillRect(e-50,n+30,100,8)}};function Xd(i,t){return cn("sign"+i+t.id,()=>{if(Hd[i]){let[l,h]=Je(256,256);return Rv(h,256,Hd[i]),Ke(l,{repeat:!1})}if(i==="pp"){let[l,h]=Je(256,256);return h.clearRect(0,0,256,256),h.save(),h.translate(256/2,256/2),h.rotate(Math.PI/4),h.fillStyle="#ffffff",h.fillRect(-82,-82,164,164),h.lineWidth=6,h.strokeStyle="#111",h.strokeRect(-76,-76,152,152),h.restore(),h.fillStyle="#111",h.font=`700 34px ${Kl}`,h.textAlign="center",h.textBaseline="middle",h.fillText("Passing",256/2,256/2-18),h.fillText("Place",256/2,256/2+20),Ke(l,{repeat:!1})}let[n,s]=Je(256*2,256),r=256*2,a="",o="#ffffff",c="#111111";return i==="singletrack"&&(a=t.lang==="cy"?"Ffordd sengl gyda mannau pasio \xB7 Single track road with passing places":"Single track road with passing places"),i==="unsuitable"&&(a="Unsuitable for heavy goods vehicles"),i==="village"&&(a=t.lang==="cy"?`${t.village.name} \xB7 Gyrrwch yn ofalus \xB7 Please drive carefully`:`${t.village.name} \xB7 Please drive carefully`),i==="ferry"&&(o="#1d5aa8",c="#ffffff",a="Ferry \u27F6"),s.fillStyle=o,s.fillRect(0,0,r,256),s.lineWidth=10,s.strokeStyle=c,s.strokeRect(14,14,r-28,228),s.fillStyle=c,s.textAlign="center",s.textBaseline="middle",s.font=`700 ${a.length>40?40:50}px ${Kl}`,Wd(s,a,r/2,256/2,r-70,a.length>40?46:58),Ke(n,{repeat:!1})})}function qd(i,t="plough"){return cn("pub"+i,()=>{let[e,n]=Je(256,320);return n.fillStyle="#2a3d2a",n.fillRect(0,0,256,320),n.lineWidth=10,n.strokeStyle="#c9a646",n.strokeRect(8,8,240,304),n.fillStyle="#e9dcb5",n.textAlign="center",n.font="700 30px Georgia, serif",Wd(n,i,128,60,210,34),n.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',n.textBaseline="middle",n.fillText({plough:"\u{1F37A}",lion:"\u{1F981}",ship:"\u26F4\uFE0F"}[t]||"\u{1F37A}",128,200),Ke(e,{repeat:!1})})}function Yd(i){return cn("board"+i,()=>{let[t,e]=Je(1024,150);return e.fillStyle="#1f3a2a",e.fillRect(0,0,1024,150),e.strokeStyle="#c9a646",e.lineWidth=8,e.strokeRect(10,10,1004,130),e.fillStyle="#e9d9a6",e.font="700 78px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,80,960),Ke(t,{repeat:!1})})}function To(){return cn("puff",()=>{let[i,t]=Je(64,64),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ke(i,{repeat:!1})})}function $d(i,t){return cn("mile"+i+t,()=>{let[e,n]=Je(128,160);n.fillStyle="#ece8de",n.fillRect(0,0,128,160),n.fillStyle="#1c1c1c",n.textAlign="center",n.textBaseline="middle",n.font="700 22px Georgia, serif",n.fillText("TO",64,34);let s=i.toUpperCase().split(" "),r=s.length>1?[s.slice(0,-1).join(" "),s[s.length-1]]:s;return n.font="700 19px Georgia, serif",r.forEach((a,o)=>n.fillText(a,64,64+o*22,116)),n.font="700 40px Georgia, serif",n.fillText(String(t),64,126),Ke(e,{repeat:!1})})}var th=new Map;function lt(i,t={}){let e=i+JSON.stringify(t);return th.has(e)||th.set(e,new ee({color:i,...t})),th.get(e)}var eh=new Map;function rh(i,t=Hn){let e=i+t;return eh.has(e)||eh.set(e,new zn({color:new It(i).multiplyScalar(.78),roughness:.25,metalness:0,side:t})),eh.get(e)}var nh=new zn({color:"#4b6070",roughness:.05,metalness:.15}),Pv=new zn({color:"#9fb6c8",roughness:.05,metalness:0,transparent:!0,opacity:.32}),oh=lt("#1b1b1b"),Qd=lt("#b9bcbf"),nn=lt("#262626"),Lv=lt("#f0a020",{emissive:"#3a2000"}),ih=new Map;function se(i,t){return ih.has(i)||ih.set(i,t()),ih.get(i)}var Iv=(i,t,e)=>se(`b${i},${t},${e}`,()=>new Yt(i,t,e));function Gt(i,t,e=0,n=0,s=0,r){let a=new mt(i,t);return a.position.set(e,n,s),a.castShadow=!0,r&&r.add(a),a}var qt=(i,t,e,n,s,r,a,o)=>Gt(Iv(t,e,n),s,r,a,o,i),qn=(i,t,e,n,s,r,a,o)=>Gt(Dn(t,e,n,Math.min(t,e,n)*.3),s,r,a,o,i),is=(i,t,e=!1)=>se(`cap${i},${t},${e}`,()=>{let n=new Gs(i,t,4,10);return e?n.rotateX(Math.PI/2):n});function Ao(i,t,e,n,s,r){return se(`t${i},${t},${e},${n},${s},${r}`,()=>{let a=new Yt(i,t,e),o=a.attributes.position;for(let c=0;c<o.count;c++)o.getY(c)>0&&(o.setX(c,o.getX(c)*n),o.setZ(c,o.getZ(c)*s+r));return a.computeVertexNormals(),a})}function Dv(i){let{L:t,W:e,bodyH:n,r:s,clear:r}=i,a=i.nose??.25,o=i.cabZ+i.cabL/2;return se(`body${t},${e},${n},${a}`,()=>{let c=new Ws,l=t*.31,h=s+.06,u=s-r,d=Math.asin(Math.min(1,Math.max(-1,-u/h))),p=h*Math.cos(d);c.moveTo(-t/2+.1,0);for(let m of[-l,l])c.lineTo(m-p,0),c.absarc(m,u,h,Math.PI-d,d,!0);c.lineTo(t/2-.1,0),c.lineTo(t/2,.14),c.lineTo(t/2,n*(1-a)*.8),c.quadraticCurveTo(t/2,n*(1-a),t/2-.3,n*(1-a*.75)),c.lineTo(o,n),c.lineTo(-t/2+.18,n),c.quadraticCurveTo(-t/2,n,-t/2,n*.8),c.lineTo(-t/2,.12),c.closePath();let y=.07,g=new Dr(c,{depth:e-2*y,bevelEnabled:!0,bevelThickness:y,bevelSize:y,bevelOffset:-y,bevelSegments:2,curveSegments:10});return g.translate(0,0,-(e-2*y)/2),g.rotateY(-Math.PI/2),g})}function Dn(i,t,e,n=.1){return se(`sb${i},${t},${e},${n}`,()=>{let s=new Ws,r=e/2,a=t/2;s.moveTo(-r+n,-a),s.lineTo(r-n,-a),s.quadraticCurveTo(r,-a,r,-a+n),s.lineTo(r,a-n),s.quadraticCurveTo(r,a,r-n,a),s.lineTo(-r+n,a),s.quadraticCurveTo(-r,a,-r,a-n),s.lineTo(-r,-a+n),s.quadraticCurveTo(-r,-a,-r+n,-a);let o=new Dr(s,{depth:i-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:4});return o.translate(0,0,-(i-2*n)/2),o.rotateY(-Math.PI/2),o})}function Pi(i,t,e,n,s,r,a){let o=new Ot;o.position.set(n,s,r);let c=Gt(se(`w${t},${e}`,()=>{let u=Math.min(e,t)*.22,d=t*.6,p=[[d,-e/2],[t-u,-e/2],[t-u*.3,-e/2+u*.3],[t,-e/2+u],[t,e/2-u],[t-u*.3,e/2-u*.3],[t-u,e/2],[d,e/2]];return new Rr(p.map(([y,g])=>new Mt(y,g)),18).rotateZ(Math.PI/2)}),oh),l=Gt(se(`h${t},${e}`,()=>new re(t*.6,t*.6,e-.04,14).rotateZ(Math.PI/2)),Qd),h=Gt(se(`c${t},${e}`,()=>new re(t*.2,t*.24,e+.02,8).rotateZ(Math.PI/2)),nn);return o.add(c,l,h),i.add(o),a.push(o),o}function ch(i,t,e){let n=i.userData.wheelR||.32;for(let s of i.userData.wheels)s.rotation.x+=t.v*e/n}var Zd={hatch:{L:4,W:1.74,bodyH:.62,clear:.27,cabH:.58,cabL:2.25,cabZ:-.3,topL:.62,topW:.8,shift:-.15,r:.31},estate:{L:4.75,W:1.84,bodyH:.6,clear:.27,cabH:.6,cabL:3.05,cabZ:-.55,topL:.84,topW:.82,shift:-.12,r:.32},suv:{nose:.15,L:4.9,W:2.02,bodyH:.82,clear:.42,cabH:.68,cabL:3,cabZ:-.45,topL:.85,topW:.85,shift:-.1,r:.4,rails:!0},landrover:{nose:.04,L:4.6,W:1.95,bodyH:.88,clear:.45,cabH:.78,cabL:3,cabZ:-.55,topL:.97,topW:.95,shift:-.02,r:.42,spare:!0},van:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},postvan:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},motorhome:{L:6.6,W:2.3,bodyH:1.15,clear:.4,r:.4,motorhome:!0}},Uv=i=>i.r-i.clear+i.r+.1;function Jd(i){if(i.van||i.motorhome)return{head:.42,tail:.5,plate:.24,plateOut:.08};let t=i.bodyH*(1-(i.nose??.25))*.8;return{head:Math.min(.42,t-.08),tail:Math.min(.5,i.bodyH*.8-.08),plate:.14,plateOut:.06}}function Qs(i,t){let e=Zd[i]||Zd.hatch,n=new Ot,s=rh(t),r=[];n.userData.wheels=r,n.userData.wheelR=e.r;let a=null,o=Math.random()*4,c=e.clear;if(e.van||e.motorhome){let g=e.motorhome?2.55:1.95,m=e.motorhome?1.4:1.25;Gt(Dn(e.W,g-.1,e.L-m),s,0,c+(g-.1)/2,-m/2,n);let f=Gt(Ao(e.W,1.25,m,.94,.55,-.25),s,0,c+.62,e.L/2-m/2);if(n.add(f),Gt(Ao(e.W*.9,.62,m*.52,.96,.6,-.12),nh,0,c+1.36,e.L/2-m*.62,n),e.motorhome){Gt(Dn(e.W,.6,1,.08),s,0,c+2.2,e.L/2-m-.1,n),qt(n,e.W+.02,.14,e.L-m-.2,lt("#2e6fa8"),0,c+.9,-m/2),qt(n,e.W+.02,.06,e.L-m-.2,lt("#d8a43a"),0,c+1.05,-m/2);for(let v of[-2.2,-.6])qt(n,e.W+.03,.55,.9,nh,0,c+1.55,v);qt(n,1,.25,.8,lt("#e6e6e6"),.2,c+g,-1.2)}else i==="postvan"&&qt(n,e.W+.02,.12,e.L-m-.4,lt("#f2c230"),0,c+.75,-m/2)}else{Gt(Dv(e),s,0,c,0,n),Gt(Ao(e.W*.96,e.cabH,e.cabL,e.topW,e.topL,e.shift),nh,0,c+e.bodyH+e.cabH/2,e.cabZ,n);let g=e.cabL*e.topL*.98;if(qt(n,e.W*.96*e.topW,.07,g,s,0,c+e.bodyH+e.cabH,e.cabZ+e.shift),e.rails)for(let x of[-1,1])qt(n,.05,.06,g*.9,lt("#999999"),x*e.W*.36,c+e.bodyH+e.cabH+.07,e.cabZ+e.shift);if(e.spare){let x=Gt(se("spare",()=>new re(.38,.38,.24,14).rotateX(Math.PI/2)),oh,0,c+.7,-e.L/2-.12,n);x.castShadow=!0}qt(n,e.W*.97,.16,.14,nn,0,c+.12,e.L/2-.03),qt(n,e.W*.97,.16,.14,nn,0,c+.12,-e.L/2+.03),qt(n,e.W*.36,.1,.03,nn,0,c+Jd(e).head,e.L/2+.005);let m=e.cabZ+e.shift*.5+.12;Gt(Ao(e.W*.96+.03,e.cabH,.12,e.topW,1,0),s,0,c+e.bodyH+e.cabH/2,m,n);let f=e.cabZ+e.cabL/2-.05,v=(x,w)=>{for(let R of[-1,1])qt(n,.012,e.bodyH-.05-w,.025,nn,R*(e.W/2+.003),c+(w+e.bodyH-.05)/2,x)};v(f,.12),v(m-.06,.12),i!=="hatch"&&v(m-(f-m)*.85,Uv(e));for(let x of[-1,1])qt(n,.12,.03,.05,nn,x*(e.W/2+.04),c+e.bodyH+.1,f-.12),Gt(Dn(.16,.12,.1,.03),s,x*(e.W/2+.14),c+e.bodyH+.13,f-.14,n);if(i==="hatch"){let x=e.cabZ-e.cabL/2,w=e.cabZ+e.shift-e.cabL*e.topL/2,R=Math.atan2(e.cabH,w-x),A=new Ot;A.position.set(.14,c+e.bodyH+e.cabH*.07,x+(w-x)*.07-.02),A.rotation.x=-R,n.add(A),a=new Ot,A.add(a);let E=qt(a,.4,.02,.025,nn,-.2,.01,0);E.castShadow=!1,qt(a,.05,.035,.05,nn,0,.015,0)}}let l=new ee({color:"#fff7dc",emissive:"#000000"});n.userData.headMat=l;let h=Jd(e),u=new ee({color:"#a3121b",emissive:"#3a0003"});for(let g of[-1,1])qt(n,.32,.12,.05,l,g*(e.W/2-.28),c+h.head,e.L/2+.01),qt(n,.09,.1,.05,Lv,g*(e.W/2-.07),c+h.head,e.L/2-.005),qt(n,.24,.14,.05,u,g*(e.W/2-.22),c+h.tail,-e.L/2-.01);qt(n,.52,.11,.03,lt("#f4f4f0"),0,c+h.plate,e.L/2+h.plateOut),qt(n,.52,.11,.03,lt("#f2c81e"),0,c+.3,-e.L/2-h.plateOut);let d=e.L*.31;for(let g of[d,-d])for(let m of[-1,1])Pi(n,e.r,.24,m*(e.W/2-.13),e.r,g,r);let p=null,y=0;return n.userData.animate=(g,m)=>{if(ch(n,g,m),a){o=(o+m)%4;let v=ef&&o<1.2?Math.sin(o/1.2*Math.PI):0;a.rotation.y=v*2.3}if(m>0){let v=p==null?0:(Math.abs(g.v)-Math.abs(p))/m;y+=((v<-1.2?1:0)-y)*Math.min(1,m*8),p=g.v}let f=y>.5?1:ah?.35:.1;u.emissive.setRGB(f,f*.05,f*.03),ah?l.emissive.setRGB(.9,.8,.55):l.emissive.setRGB(0,0,0),g.flashT>0&&Math.floor(g.flashT*6)%2===0&&l.emissive.setRGB(1,.95,.75)},n}function lh(i="#3d7a3a",{trailer:t=!1}={}){let e=new Ot,n=rh(i),s=[];e.userData.wheels=s,e.userData.wheelR=.6;let r=new Ot;e.add(r),qt(r,.8,.45,3,nn,0,.75,.2),Gt(Dn(.95,.85,1.9,.12),n,0,1.25,1.05,r),qt(r,.98,.18,.12,lt("#cfcfcf"),0,1.3,2.02),qt(r,.7,.35,.3,nn,0,.55,2.15);let a=1.65;for(let l of[-.68,.68])for(let h of[-.2,-1.45])qt(r,.07,1.35,.07,nn,l,a+.65,h);Gt(Dn(1.45,.1,1.35,.04),lt("#efefef"),0,a+1.36,-.82,r),qt(r,1.3,1.2,1.2,Pv,0,a+.6,-.82),Gt(Dn(1.5,.3,1.4,.08),n,0,a-.12,-.82,r),qt(r,.45,.5,.45,nn,.1,a+.4,-1),Gt(se("headS",()=>new ue(.13,10,8)),lt("#e0b48f"),.1,a+.85,-.95,r),Gt(se("exh",()=>new re(.05,.05,1.3,8)),lt("#555555"),.36,2.05,1.6,r);let o=new ee({color:"#ffae00",emissive:"#000000"});Gt(se("beacon",()=>new re(.09,.11,.16,10)),o,-.5,a+1.48,-.3,r),e.userData.beacon=o,Pi(r,.85,.55,-.98,.85,-.85,s),Pi(r,.85,.55,.98,.85,-.85,s),Pi(r,.5,.34,-.85,.5,1.3,s),Pi(r,.5,.34,.85,.5,1.3,s);let c=se("guard",()=>new re(.97,.97,.62,16,1,!0,.3,Math.PI-.75).rotateZ(Math.PI/2));for(let l of[-.98,.98])Gt(c,rh(i,en),l,.85,-.85,r);if(qt(r,.4,.12,.05,lt("#f2c81e"),0,1.2,-1.55),t){r.position.z=9.4/2-2.35;let l=new Ot;l.position.z=r.position.z-2.4-2.6,e.add(l),qt(l,2.3,.25,4.6,lt("#7a5b3a"),0,1.05,0),qt(l,.12,.12,1.4,nn,0,.95,2.9);for(let u of[-1.15,1.15])qt(l,.06,.55,4.6,lt("#6b4e30"),u,1.42,0);Pi(l,.5,.35,-1.05,.5,-.4,s),Pi(l,.5,.35,1.05,.5,-.4,s);let h=se("bale",()=>new re(.6,.6,1.1,14).rotateZ(Math.PI/2));for(let u of[-1.5,0,1.5])Gt(h,lt("#d8b860"),0,1.78,u,l);Gt(h,lt("#d8b860"),0,2.95,-.75,l)}return e.userData.animate=(l,h,u)=>{ch(e,l,h);let d=Math.sin(u*9)>.3;o.emissive.setRGB(d?1:.15,d?.6:.08,0)},e}function Nv(){let i=new Ot,t=[];i.userData.wheels=t,i.userData.wheelR=.3,qt(i,.85,.35,1.5,lt("#b5281f"),0,.62,0),qt(i,.9,.06,.5,lt("#333333"),0,.85,-.6),qt(i,.8,.06,.4,lt("#333333"),0,.85,.65);for(let s of[.55,-.55])for(let r of[-.5,.5])Pi(i,.3,.26,r,.3,s,t);let e=js({style:"farmer",seated:!0});e.position.set(0,-.02,-.1),i.add(e);let n=Ro();return n.scale.setScalar(.8),n.position.set(0,.88,-.65),i.add(n),i.userData.animate=(s,r,a)=>{ch(i,s,r),e.userData.animate({v:0,waveT:s.waveT,sitting:!0},r,a)},i}function Ov(i="white",t=!1){let e=new Ot,n=lt(t?"#f4f1e8":"#e6e1d3"),s=lt(i==="black"?"#1d1a18":"#efe4d0"),r=lt(i==="black"?"#1d1a18":"#3a332c"),a=se("wool",()=>new Ri(.27,1));for(let[l,h,u,d]of[[0,.62,.22,1],[0,.66,-.12,1.08],[.14,.6,.02,.85],[-.14,.6,.02,.85],[0,.6,-.36,.8]])Gt(a,n,l,h,u,e).scale.setScalar(d);let o=new Ot;o.position.set(0,.7,.5),e.add(o),qn(o,.17,.2,.3,s,0,0,.06),qt(o,.2,.05,.08,s,0,.06,-.04);let c=[];for(let[l,h]of[[.11,.25],[-.11,.25],[.11,-.3],[-.11,-.3]]){let u=new Ot;u.position.set(l,.42,h),Gt(se("sleg",()=>new re(.035,.03,.42,6)),r,0,-.21,0,u),e.add(u),c.push(u)}return t&&e.scale.setScalar(.62),e.userData.animate=(l,h)=>{l.anim+=h*(2+Math.abs(l.vmag||0)*6);let u=Math.min(1,(l.vmag||0)*1.5)*.6;c.forEach((p,y)=>p.rotation.x=Math.sin(l.anim*2+(y%2?Math.PI:0)+(y>1?Math.PI:0))*u);let d=(l.vmag||0)<.08&&l.grazing;o.position.y+=((d?.42:.7)-o.position.y)*Math.min(1,h*3),o.rotation.x+=((d?.7:0)-o.rotation.x)*Math.min(1,h*3)},e}var sh=new Map;function kv(i="friesian"){let t=new Ot,e=[],n;if(i==="friesian"){let o=Math.floor(Math.random()*4)+1;if(!sh.has(o)){let c=Gd(o).clone();c.wrapS=c.wrapT=ri,c.repeat.set(2,1.5),c.needsUpdate=!0,sh.set(o,new ee({map:c}))}n=sh.get(o)}else i==="highland"?n=lt("#a5582b"):n=lt("#1f1b19");let s=lt(i==="highland"?"#7e3f1d":"#1b1817");if(i==="highland"){let o=se("shag",()=>new Ri(.5,1));for(let[c,l]of[[.55,1],[0,1.08],[-.55,1]])Gt(o,n,0,.95,c,t).scale.set(.95*l,.85*l,.9*l)}else{let o=Gt(is(.41,1.03,!0),n,0,1,0,t);o.scale.y=.98}let r=new Ot;if(r.position.set(0,1.15,1.05),t.add(r),qn(r,.42,.42,.55,i==="friesian"?lt("#1a1a1a"):s,0,0,.12),qn(r,.36,.2,.16,lt("#d9a2a0"),0,-.12,.42),i==="highland"){qt(r,.48,.2,.3,n,0,.2,.25);let o=se("horn",()=>new re(.03,.07,.75,6));for(let c of[-1,1]){let l=Gt(o,lt("#e9dfc4"),c*.42,.22,.05,r);l.rotation.z=c*-1.1,l.rotation.x=.3}}else for(let o of[-1,1])qt(r,.18,.06,.08,lt("#e9dfc4"),o*.26,.22,.02);for(let[o,c]of[[.28,.65],[-.28,.65],[.28,-.7],[-.28,-.7]]){let l=new Ot;l.position.set(o,.62,c),Gt(se("cleg",()=>Dn(.16,.64,.16,.05)),i==="friesian"?lt("#efece4"):s,0,-.32,0,l),t.add(l),e.push(l)}i==="friesian"&&qt(t,.3,.16,.3,lt("#e8aaa8"),0,.55,-.45);let a=qt(t,.06,.7,.06,s,0,.95,-.95);return a.rotation.x=.15,i==="highland"&&t.scale.set(.92,.88,.92),t.userData.animate=(o,c)=>{o.anim+=c*(1+(o.vmag||0)*4);let l=Math.min(1,(o.vmag||0)*1.3)*.45;e.forEach((u,d)=>u.rotation.x=Math.sin(o.anim*2.4+(d===0||d===3?0:Math.PI))*l),a.rotation.z=Math.sin(o.anim*1.7)*.25;let h=(o.vmag||0)<.08&&o.grazing;r.position.y+=((h?.6:1.15)-r.position.y)*Math.min(1,c*2),r.rotation.x+=((h?.8:0)-r.rotation.x)*Math.min(1,c*2)},t}function Ro(){let i=new Ot,t=lt("#141414"),e=lt("#f2f0ea");Gt(is(.12,.38,!0),t,0,.42,0,i),qt(i,.2,.18,.18,e,0,.38,.28);let n=new Ot;n.position.set(0,.58,.36),i.add(n),qn(n,.18,.18,.2,t,0,0,0),qn(n,.1,.09,.14,e,0,-.04,.14);for(let a of[-.06,.06])qt(n,.05,.09,.03,t,a,.12,-.03);let s=qt(i,.06,.06,.32,t,0,.5,-.42);s.rotation.x=-.6;let r=[];for(let[a,o]of[[.08,.22],[-.08,.22],[.08,-.22],[-.08,-.22]]){let c=new Ot;c.position.set(a,.32,o),Gt(se("dleg",()=>new Yt(.06,.32,.06)),o>0?e:t,0,-.16,0,c),i.add(c),r.push(c)}return i.userData.animate=(a,o)=>{a.anim=(a.anim||0)+o*(3+(a.vmag||0)*6);let c=Math.min(1,a.vmag||0)*.7;r.forEach((l,h)=>l.rotation.x=Math.sin(a.anim*2+(h%2?Math.PI:0))*c),s.rotation.y=Math.sin(a.anim*4)*.5},i}var jd=["#f1c9a5","#e0ac85","#c68863","#8d5a3b","#f6d7bd"],Kd=["#d6402f","#2f6db5","#f0b323","#3e8a4a","#7a3d8f","#e86b1c","#1f9aa0"];function js({style:i="rambler",seed:t=Math.random(),seated:e=!1}={}){let n=new Ot,s=(d,p)=>d[Math.floor((t*9301+p*49297)%1*d.length)%d.length],r=lt(s(jd,1)),a=lt(s(Kd,2)),o=lt(i==="rambler"?"#3d3f45":"#4a4237");i==="farmer"&&(a=lt("#4b5a33")),i==="rider"&&(a=lt("#d7f22b",{emissive:"#3a4400"}),o=lt("#e9e3d2"));let c=.9,l=[];for(let d of[-.1,.1]){let p=new Ot;p.position.set(d,c,0);let y=lt(i==="farmer"?"#25331f":"#3b2a1e");if(e===!0){Gt(is(.08,.3),o,0,-.22,0,p);let g=new Ot;g.position.y=-.44,g.rotation.x=1.45,Gt(is(.075,.36),o,0,-.23,0,g),Gt(se("boot",()=>Dn(.16,.12,.26,.04)),y,0,-.48,.04,g),p.add(g)}else Gt(is(.08,.7),o,0,-.43,0,p),Gt(se("boot",()=>Dn(.16,.12,.26,.04)),y,0,-.84,.04,p);n.add(p),l.push(p)}qn(n,.44,.62,.26,a,0,c+.31,0);let h=Gt(se("head",()=>new ue(.13,12,10)),r,0,c+.78,0,n);if(i==="farmer")qt(n,.3,.07,.34,lt("#6b5a3e"),0,c+.9,.03);else if(i==="rider"){let d=Gt(se("helm",()=>new ue(.15,12,8,0,Math.PI*2,0,Math.PI/2)),lt("#1d1d1d"),0,c+.82,0,n);d.castShadow=!0}else s([0,1,1],4)&&Gt(se("beanie",()=>new ue(.14,10,6,0,Math.PI*2,0,Math.PI/2)),lt(s(Kd,5)),0,c+.84,0,n);i==="rambler"&&qn(n,.34,.42,.18,lt(s(["#334455","#7b2a2a","#3b5d2e"],6)),0,c+.36,-.22);let u=[];for(let d of[-.28,.28]){let p=new Ot;p.position.set(d,c+.58,0),Gt(is(.06,.48),a,0,-.28,0,p),Gt(se("hand",()=>new ue(.06,6,5)),r,0,-.6,0,p),n.add(p),u.push(p)}return e==="astride"?l.forEach((d,p)=>{d.rotation.x=-.35,d.rotation.z=(p?1:-1)*.5}):e&&l.forEach((d,p)=>{d.rotation.x=-1.4,d.rotation.z=(p?-1:1)*.3}),n.userData.head=h,n.userData.animate=(d,p,y)=>{let g=d.vmag||0;if(!d.sitting&&!e){d.anim=(d.anim||0)+p*(1.5+g*4.5);let m=Math.min(1,g)*.55;l[0].rotation.x=Math.sin(d.anim)*m,l[1].rotation.x=-Math.sin(d.anim)*m,u[0].rotation.x=-Math.sin(d.anim)*m*.8,u[1].rotation.x=Math.sin(d.anim)*m*.8}u[1].rotation.z=0,d.armUp?u[1].rotation.x=-2.7:d.waveT>0?(u[1].rotation.x=-2.9,u[1].rotation.z=Math.sin(y*14)*.35):d.shout>0&&(u[0].rotation.x=-2.5,u[1].rotation.x=-2.5)},n}function Fv(i=Math.random()){let t=new Ot,e=lt(["#6b3f23","#3b2416","#a07850","#d9d2c4"][Math.floor(i*4)]),n=lt("#2a1a10"),s=new Ot;t.add(s);let r=Gt(is(.34,.92,!0),e,0,1.3,0,s);r.scale.x=.82;let a=qn(s,.3,.75,.38,e,0,1.75,.82);a.rotation.x=.55;let o=qn(s,.24,.26,.6,e,0,2.05,1.15);o.rotation.x=.5,qt(s,.08,.5,.36,n,0,1.92,.7);let c=qt(s,.12,.7,.12,n,0,1.25,-.88);c.rotation.x=.25;let l=[];for(let[u,d]of[[.18,.62],[-.18,.62],[.18,-.62],[-.18,-.62]]){let p=new Ot;p.position.set(u,1,d),Gt(se("hleg",()=>Dn(.13,1,.14,.04)),e,0,-.5,0,p),Gt(se("hoof",()=>new Yt(.15,.08,.16)),n,0,-.98,0,p),s.add(p),l.push(p)}qt(s,.62,.06,.5,lt("#3b2a1c"),0,1.66,.05);let h=js({style:"rider",seed:i,seated:"astride"});return h.position.set(0,.84,-.05),s.add(h),t.userData.animate=(u,d,p)=>{let y=Math.abs(u.v);u.anim=(u.anim||0)+d*(1+y*3.2);let g=Math.min(1,y*.9)*.45;l.forEach((f,v)=>f.rotation.x=Math.sin(u.anim*2+(v===0||v===3?0:Math.PI))*g),c.rotation.z=Math.sin(u.anim)*.2;let m=u.spookT>0?Math.min(1,u.spookT)*.55:0;s.rotation.x+=(-m-s.rotation.x)*Math.min(1,d*6),s.position.y=m*.5,h.userData.animate({v:0,waveT:u.waveT,sitting:!0},d,p)},t}function Hv(i=Math.random(),t=!1){let e=new Ot,n=lt(["#c0392b","#2c3e50","#16a085","#8e44ad"][Math.floor(i*4)]),s=[],r=se("bw",()=>new Xs(.34,.035,6,18).rotateY(Math.PI/2));for(let D of[.52,-.52]){let G=new Ot;G.position.set(0,.36,D),Gt(r,oh,0,0,0,G),e.add(G),s.push(G)}let a=se("bar",()=>new re(.025,.025,1,6)),o=(D,G,st,U,k,Y)=>{let at=Gt(a,n,(D+U)/2,(G+k)/2,(st+Y)/2,e),ot=Math.hypot(U-D,k-G,Y-st);at.scale.y=ot,at.lookAt(new I(U,k,Y).add(e.position)),at.rotateX(Math.PI/2)};if(o(0,.36,-.52,0,.85,-.1),o(0,.85,-.1,0,.92,.42),o(0,.36,.52,0,.92,.42),o(0,.85,-.1,0,.4,.05),t)for(let D of[-.18,.18])qt(e,.14,.32,.38,lt("#d4541b"),D,.62,-.5);o(0,.85,-.1,0,.93,-.12),qt(e,.12,.05,.25,nn,0,.95,-.13),o(0,.92,.42,0,.99,.5),qt(e,.48,.035,.035,nn,0,.99,.5);let c=(D,G)=>D[Math.floor((i*9301+G*49297)%1*D.length)%D.length],l=lt(c(jd,1)),h=lt(c(["#e8452c","#1c5fd0","#f6c400","#0f9e72"],3)),u=lt("#151515"),d=t?.55:.75,p=.97,y=-.14,g=new Ot;g.position.set(0,p,y),g.rotation.x=d,qn(g,.36,.58,.22,h,0,.29,0);let m=new Ot;m.position.set(0,.72,.02),m.rotation.x=-d*.8,Gt(se("head",()=>new ue(.13,12,10)),l,0,0,0,m),Gt(se("helm",()=>new ue(.15,12,8,0,Math.PI*2,0,Math.PI/2)),lt("#ffffff"),0,.04,0,m),g.add(m),e.add(g);let f=se("limb",()=>new re(.5,.5,1,8)),v=(D,G)=>{let st=Gt(f,D,0,0,0,e);return st.userData.w=G,st},x=new I(0,1,0),w=new I,R=(D,G,st)=>{w.subVectors(st,G);let U=w.length()||.001;D.position.addVectors(G,st).multiplyScalar(.5),D.quaternion.setFromUnitVectors(x,w.divideScalar(U)),D.scale.set(D.userData.w,U,D.userData.w)},A=new I,E=(D,G,st,U)=>{w.subVectors(G,D);let k=Math.min(w.length(),2*st-.001),Y=Math.sqrt(st*st-k*k/4);return A.set(0,-w.z,w.y).normalize(),A.z<0&&A.negate(),U.copy(D).addScaledVector(w,.5).addScaledVector(A,Y)},L=[-1,1].map(D=>({sx:D,hip:new I(D*.1,p,y),knee:new I,foot:new I,thigh:v(u,.14),shin:v(l,.11),shoe:qt(e,.1,.08,.24,nn,0,0,0),crank:v(Qd,.03),shoulder:new I(D*.19,p+.52*Math.cos(d),y+.52*Math.sin(d)),hand:new I,arm:v(h,.1),palm:Gt(se("hand",()=>new ue(.06,6,5)),l,0,0,0,e)})),M=new I(0,.4,.05),S=(D,G,st)=>{for(let[U,k]of L.entries()){let Y=D+U*Math.PI;k.foot.set(k.sx*.13,M.y-.17*Math.sin(Y),M.z+.17*Math.cos(Y)),E(k.hip,k.foot,.44,k.knee),R(k.thigh,k.hip,k.knee),R(k.shin,k.knee,k.foot),k.shoe.position.set(k.foot.x,k.foot.y+.02,k.foot.z+.04),R(k.crank,M.clone().setX(k.sx*.08),k.foot),G&&k.sx<0?k.hand.set(k.shoulder.x-.3,k.shoulder.y+.18+Math.sin(st*12)*.04,k.shoulder.z+.2):k.hand.set(k.sx*.21,.99,.5),R(k.arm,k.shoulder,k.hand),k.palm.position.copy(k.hand)}};return S(i*6,!1,0),e.userData.wheels=s,e.userData.wheelR=.34,e.userData.animate=(D,G,st)=>{for(let U of s)U.rotation.x+=D.v*G/.34;D.pedal=(D.pedal??i*6)+G*D.v*1.6,S(D.pedal,D.waveT>0,st)},e}function hi(i){let t=[],e=[],n=[],s=[],r=i.some(o=>o[4]!==void 0);for(let[o,c,l,h,u=1]of i){let d=new Yt(o,c,l).applyMatrix4(h),p=t.length/3;if(t.push(...d.attributes.position.array),e.push(...d.attributes.normal.array),r)for(let y=0;y<d.attributes.position.count;y++)n.push(u,u,u);for(let y of d.index.array)s.push(y+p);d.dispose()}let a=new he;return a.setAttribute("position",new Bt(t,3)),a.setAttribute("normal",new Bt(e,3)),r&&a.setAttribute("color",new Bt(n,3)),a.setIndex(s),a}function hh(i=!1){let t=se("gate"+i,()=>{let n=(o,c,l,h=0)=>new zt().makeRotationZ(h).setPosition(o,c,l),s=[];for(let o=0;o<5;o++)s.push([3.4,.09,.06,n(1.7,.3+o*.25,0)]);s.push([3.6,.09,.06,n(1.7,.8,0,Math.atan2(1,3.4))]),s.push([.1,1.2,.08,n(.05,.8,0)]),s.push([.1,1.2,.08,n(3.35,.8,0)]);let r=new zt().makeRotationY(i?-1.45:0).setPosition(-1.7,0,0),a=s.map(([o,c,l,h])=>[o,c,l,r.clone().multiply(h)]);return a.push([.2,1.5,.2,n(-1.8,.75,0)],[.2,1.5,.2,n(1.8,.75,0)]),a.push([.26,.07,.26,n(-1.8,1.53,0)],[.26,.07,.26,n(1.8,1.53,0)],[.16,.06,.1,n(1.66,1.05,0)]),hi(a)}),e=new mt(t,lt("#8f7e63"));return e.castShadow=!0,e}var ah=!1,tf=i=>ah=i,ef=!1,nf=i=>ef=i;function sf(i,t){switch(i.kind){case"sheep":return Ov(t.sheepFace,i.lamb);case"cow":return kv(i.breed||t.cowBreed);case"dog":return Ro();case"person":return js({style:i.style,seed:i.seed});case"npc":return i.type==="tractor"||i.type==="tractorTrailer"?lh(i.color,{trailer:i.type==="tractorTrailer"}):i.type==="quad"?Nv():i.type==="bike"?Hv(i.seed,i.touring):i.type==="horse"?Fv(i.seed):Qs(i.type,i.color);default:return new Ot}}var rf={},sn=(i,t)=>rf[i]||(rf[i]=t());function af(i,t=1){let e=new Ot,n=lt(i),s=new mt(sn("bBody",()=>new ue(.08,8,6).scale(1,.85,1.6)),n);s.position.y=.1;let r=new mt(sn("bHead",()=>new ue(.05,8,6)),n);r.position.set(0,.16,.11);let a=new mt(sn("bBeak",()=>new qi(.016,.06,5).rotateX(Math.PI/2)),lt("#3a3020"));a.position.set(0,.155,.17);let o=new mt(sn("bTail",()=>new Yt(.06,.01,.11)),n);o.position.set(0,.12,-.15),o.rotation.x=-.3,e.add(s,r,a,o);let c=[];for(let l of[-1,1]){let h=new Ot;h.position.set(l*.06,.13,0);let u=new mt(sn("bWing",()=>new Yt(.16,.01,.1).translate(.08,0,0)),n);u.scale.x=l,h.add(u),h.rotation.z=l*-1.2,e.add(h),c.push(h)}return e.scale.setScalar(t),{g:e,wings:c,head:r}}function Bv(){let i=new Ot,t=lt("#8a7158"),e=new mt(sn("rBody",()=>new ue(.13,10,8).scale(1,.95,1.35)),t);e.position.y=.13;let n=new mt(sn("rHead",()=>new ue(.075,8,6).scale(1,1,1.2)),t);n.position.set(0,.24,.15);let s=new mt(sn("rTail",()=>new ue(.04,6,4)),lt("#f2efe6"));s.position.set(0,.16,-.18),i.add(e,n,s);for(let r of[-.03,.03]){let a=new mt(sn("rEar",()=>new Gs(.018,.12,3,6)),t);a.position.set(r,.35,.12),a.rotation.x=-.35,i.add(a)}return{g:i,head:n}}function zv(){let i=new Ot,t=lt("#a5552a"),e=new mt(sn("pBody",()=>new ue(.16,10,8).scale(.85,.85,1.45)),t);e.position.y=.32;let n=new mt(sn("pNeck",()=>new re(.045,.06,.18,6)),lt("#1f4a3a"));n.position.set(0,.45,.17),n.rotation.x=.5;let s=new mt(sn("pHead",()=>new ue(.055,8,6)),lt("#1f4a3a"));s.position.set(0,.54,.23);let r=new mt(sn("pWattle",()=>new ue(.03,6,4)),lt("#c42020"));r.position.set(0,.54,.26);let a=new mt(sn("pCollar",()=>new Xs(.05,.012,4,10).rotateX(Math.PI/2)),lt("#f0f0f0"));a.position.set(0,.43,.15);let o=new mt(sn("pTail",()=>new Yt(.05,.02,.5).translate(0,0,-.25)),lt("#8a6a40"));o.position.set(0,.36,-.18),o.rotation.x=-.25,i.add(e,n,s,r,a,o);let c=[];for(let l of[-.05,.05]){let h=new Ot;h.position.set(l,.24,.02);let u=new mt(sn("pLeg",()=>new re(.01,.01,.24,4).translate(0,-.12,0)),lt("#8a7a60"));h.add(u),i.add(h),c.push(h)}return{g:i,legs:c,head:s}}function of(i,t,e,n,s){let r=new ge(i.seed+4242),a={},o=[],c=[],l=i.village?i.village.s0-20:i.length-60,h=(f,v,x)=>{i.toWorld(f,v,a);let w=new I(a.x,0,a.z);return i.toWorld(f,x,a),new I(a.x,0,a.z).sub(w).normalize()},u=(f,v,x,w,R)=>{f.g.position.set(v,x,w),f.g.rotation.y=R,f.home=new I(v,x,w),f.yaw=R,f.state=0,f.t=r.range(0,10),e.add(f.g),o.push(f)},d=f=>Math.atan2(f.x,f.z),p=t.id==="scotland"?["#6a5a48","#5a5048"]:["#7a5a3a","#6b5440","#8a6a48","#59606a"];for(let f=40;f<l;f+=r.range(70,140)){let v=Math.round(f),x=r.chance(.5)?1:-1,w=x>0?i.wL[v]:i.wR[v],R=x>0?i.bL[v]:i.bR[v];if(r.chance(.6)){let A=r.int(3,6),E=r.pick(p),L=h(f,0,x);for(let M=0;M<A;M++){let S=f+r.range(-2,2),D=x*r.range(Math.max(w,R-.9),R+.2);i.toWorld(S,D,a);let G=af(E,r.range(.9,1.1));G.kind="bird",G.trigger=13,G.dir=L.clone().applyAxisAngle(new I(0,1,0),r.range(-.8,.8)),G.speed=r.range(.8,1.2),u(G,a.x,a.y+.02,a.z,r.range(0,Math.PI*2))}}if(r.chance(t.id==="scotland"?.2:.4)){let A=r.chance(.3)?2:1,E=h(f,0,x);for(let L=0;L<A;L++){let M=f+r.range(8,14)+L*1.5,S=Math.round(M),D=x>0?i.bL[S]:i.bR[S],G=x>0?i.wL[S]:i.wR[S];i.toWorld(M,x*r.range(Math.min(G+.3,D),D),a);let st=Bv();st.kind="rabbit",st.trigger=11,st.dir=E.clone().applyAxisAngle(new I(0,1,0),r.range(-.5,.5)),u(st,a.x,a.y,a.z,d(st.dir)+Math.PI+r.range(-1,1))}}}let y=t.id==="england"?4:t.id==="wales"?2:1;for(let f=0;f<y;f++){let v=r.range(120,l-40),x=Math.round(v),w=r.chance(.5)?1:-1,R=w>0?i.bL[x]:i.bR[x],A=w>0?i.bR[x]:i.bL[x];i.toWorld(v,w*(R-.2),a);let E=zv();E.kind="pheasant",E.trigger=26,E.dir=h(v,w,-w),E.run=R+A+.6,u(E,a.x,a.y,a.z,d(E.dir))}for(let[f,v,x]of n){if(!r.chance(.4))continue;let w=r.int(1,3);for(let R=0;R<w;R++){let A=af("#18181c",1.6);A.kind="crow",A.trigger=20,A.dir=new I(r.range(-1,1),0,r.range(-1,1)).normalize(),A.speed=r.range(.8,1.1),u(A,f+R*.35,v-.02,x,r.range(0,Math.PI*2))}}let g=new I;return{update:(f,v)=>{for(let x of o){x.t+=f;let w=v.position.distanceTo(x.g.position);if(x.state===0){x.head&&(x.head.position.y+=Math.sin(x.t*(x.kind==="rabbit"?2:6))*8e-4),w<x.trigger&&(x.state=1,x.t=0,c.includes(x.kind)||c.push(x.kind));continue}if(x.state===1){let R=x.t;if(x.kind==="bird"||x.kind==="crow"){let A=x.speed*(x.kind==="crow"?.8:1);g.copy(x.dir).multiplyScalar((4*R+2*R*R)*A),g.y=(2.4*R+1.1*R*R)*A,x.g.position.copy(x.home).add(g),x.g.rotation.y=d(x.dir);let E=Math.sin(R*(x.kind==="crow"?22:40))*.9;x.wings[0].rotation.z=E,x.wings[1].rotation.z=-E,R>4&&(x.g.visible=!1,x.state=2)}else if(x.kind==="rabbit"){let A=Math.min(R,1.4),E=x.home.clone().addScaledVector(x.dir,A*3.2);E.y=s(E.x,E.z)+(R<1.4?Math.abs(Math.sin(R*9))*.22:0),x.g.position.copy(E),x.g.rotation.y=d(x.dir),R>1.4&&(x.state=2)}else{let A=Math.min(R,x.run/3.4),E=x.home.clone().addScaledVector(x.dir,A*3.4);E.y=x.home.y,x.g.position.copy(E);let L=R<x.run/3.4?Math.sin(R*24)*.6:0;x.legs[0].rotation.x=L,x.legs[1].rotation.x=-L,R>x.run/3.4+.5&&(x.state=2)}continue}w>90&&x.t>20&&(x.state=0,x.t=0,x.g.visible=!0,x.g.position.copy(x.home),x.g.rotation.y=x.yaw,x.wings&&x.wings.forEach((R,A)=>R.rotation.z=A?-1.2:1.2))}},events:c,count:o.length}}var Gr;function Gv(){if(Gr)return Gr;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=new ge(9407);function n(a,o,c,l,h,u){t.save(),t.translate(a,o),t.rotate(c),t.fillStyle=u,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-h*.53,0,-h),t.quadraticCurveTo(-l,-h*.47,0,0),t.fill(),t.restore()}function s(a,o,c,l,h,u){t.beginPath(),t.strokeStyle=u,t.lineWidth=h,t.moveTo(a,o),t.quadraticCurveTo(a,l+(o-l)*.5,c,l),t.stroke()}function r(a,o,c,l){t.fillStyle=l,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512+256,Math.floor(a/2)*512+500),a===0)for(let o=0;o<13;o++){let c=e.range(-.96,.96),l=e.range(220,400),h=Math.sin(c)*l*.6,u=-Math.cos(c)*l;s(0,0,h,u,6,"#796541");for(let d=0;d<15;d++){let p=.24+.05*d;n(h*p*p,u*p,c+e.range(.45,1.3)*(d%2?1:-1),e.range(25,55),e.range(45,83),e.pick(["#638839","#809d40","#456932","#a7b957","#477533","#77963e"]))}}else{for(let o=0;o<135;o++){let c=e.range(-175,175);n(c,0,e.range(-.5,.5),e.range(4,14),e.range(60,a===1?425:156),e.pick(["#a9b74c","#91a63d","#5b7930","#667c30","#d7c871"]))}if(a===2)for(let o=0;o<5;o++){let c=o*67-140,l=e.range(-455,-250),h=e.range(-33,33);s(c,0,c+h,l,6,"#889e43");for(let u=0;u<14;u++){let d=l+u*10,p=c+h*(d/l)**2+(u%2?-1:1)*(6+u*.75),y=6+u*.85;r(p,d,y,e.pick(["#de75ac","#ea8bcd","#bf579d","#f7afd7"])),r(p,d+y*.55,y*.48,"#943c7e")}}else if(a===3)for(let o=0;o<8;o++){let c=e.range(-160,160),l=e.range(-385,-180);s(c*.7,0,c,l,4,"#98a54e");for(let h=-3;h<=3;h++){let u=l-53+Math.abs(h)*6;s(c,l,c+h*17,u,2,"#c4c77b");for(let d=0;d<6;d++)r(c+h*17+e.range(-9,9),u+e.range(-6,6),e.range(4,8),"#fff9d8")}}}t.restore()}return Gr=new zs(i),Gr.colorSpace=Ae,Gr}function cf(i,t,e,n){let s=new ge(i.seed+841),r=Vn(i.seed+53),a={value:0},o=new ee({map:Gv(),alphaTest:.47,side:en,vertexColors:!0});o.onBeforeCompile=g=>{g.uniforms.breeze=a,g.vertexShader=`uniform float breeze;
`+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float tip = fract(uv.y * 2.0);
      transformed.x += tip * tip * (.028*sin(breeze*2.3+position.z*1.3) + .043*sin(breeze*1.7+position.x*.71+position.z*.45));
    `)};let c=new Vs(1,0),l=new ee({map:Eo("devon"),flatShading:!0}),h=new It(16777215),u=new It,d=new Pe,p=[],y=48;for(let g=0;g<i.village.s0;g+=y){let R=function(E,L,M,S,D,G,st,U){let k=Math.sign(M),Y=j=>k>0?i.leftBound(j):i.rightBound(j),at=Math.abs(M)-Y(L);function ot(j){let gt=j*D*.5;if(Math.abs(M)<1)return i.toWorld(L-gt*Math.sin(st),M+gt*Math.cos(st));let St=L+gt*Math.cos(st*.56),Rt=Math.max(-.12,at+gt*Math.sin(st)*.42);return i.toWorld(St,k*(Y(St)+Rt))}let tt=ot(-1),dt=ot(1),ht=f.length/3,bt=E%2*.5,K=E>1?0:.5;f.push(tt.x,tt.y+S,tt.z,dt.x,dt.y+S,dt.z,dt.x,dt.y+S+G,dt.z,tt.x,tt.y+S+G,tt.z),v.push(bt+.004,K+.004,bt+.496,K+.004,bt+.496,K+.496,bt+.004,K+.496),w.push(ht,ht+1,ht+2,ht,ht+2,ht+3);for(let j of[.38,.38,1,1])x.push(U*j,U*j,U*j)},m=[],f=[],v=[],x=[],w=[];for(let E=g;E<Math.min(g+y,i.village.s0);E++){for(let L of[-1,1]){let M=L>0?i.tL:i.tR,S=L>0?i.gapL:i.gapR;if(M[E]!==Ze||M[E+1]!==Ze||S[E]||S[E+1])continue;let D=Y=>L>0?i.leftBound(Y):i.rightBound(Y),G=Y=>L>0?i.leftEdge(Y):i.rightEdge(Y),st=n(L,E),U=D(E),k=r(E/5+L*63);if(s.chance(e?.54:.86)){let Y=Math.max(0,D(E-1)-U,D(E+1)-U),at=i.toWorld(E,L*(U+s.range(.94,1.25)+.5*Y));m.push({p:at,y:st*s.range(.79,1.01),size:s.range(.44,.82),tint:s.pick(["#648037","#56783a","#77933d","#466636","#718c3c"])})}for(let Y=0;Y<(e?2:4);Y++){let at=E+s.next(),ot=s.range(-1.25,1.25),tt=.65*G(at)+.35*D(at),dt=s.range(.23,.51);if(R(1,at,L*tt,-.014,dt*1.55,dt,ot,1.25),k>-.13&&s.chance(.48)){let bt=k>.47;R(bt?2:3,at,L*(tt+.05),.01,s.range(.38,.63),bt?s.range(.76,1.37):s.range(.47,.87),ot,1.65)}let ht=Y===0;R(0,at,L*(D(at)+(ht?.41:.055)),ht?st-.38:s.range(.05,st*.79),s.range(.54,1.05),s.range(.59,1.14),ot,ht?1.12:.84)}}i.grass[E]&&i.grass[E+1]&&s.chance(.8)&&R(1,E+.45,s.range(-.09,.09),.044,.32,s.range(.075,.16),s.range(-1,1),1)}let A={mid:g+y/2};if(m.length){let E=new Oe(c,l,m.length);m.forEach(({p:L,y:M,size:S,tint:D},G)=>{d.position.set(L.x,L.y+M,L.z),d.rotation.set(s.next(),s.next(),s.next()),d.scale.set(S,S*.86,S*1.25),d.updateMatrix(),E.setMatrixAt(G,d.matrix),E.setColorAt(G,u.set(D).lerp(h,.86).multiplyScalar(s.range(1.07,1.75)))}),E.receiveShadow=E.castShadow=!0,A.crown=E,t.add(E)}if(f.length){let E=new he;E.setAttribute("position",new Bt(f,3)),E.setAttribute("uv",new Bt(v,2)),E.setAttribute("color",new Bt(x,3)),E.setIndex(w),E.computeVertexNormals();let L=new mt(E,o);L.receiveShadow=!0,A.near=L,t.add(L)}p.push(A)}return(g,m,f)=>{a.value+=g;for(let v of p){let x=Math.abs(f-v.mid);v.near&&(v.near.visible=x<(e?61:98)),v.crown&&(v.crown.visible=x<210)}}}var lf=120;function ss(i,t,e,n,{flip:s=!1,include:r=null,colors:a=!1,caps:o=!1}={}){let c=[],l=[],h=[],u=[],d={},p=0,y=[];for(let m=t;m<=e;m++){let f=n(m);p=f.length,y.push(m);let v=m*i.step;for(let x of f)i.toWorld(v,x.d,d),c.push(d.x,d.y+x.h,d.z),l.push(x.u,x.v),a&&h.push(x.c[0],x.c[1],x.c[2])}for(let m=0;m<y.length-1;m++)if(!(r&&!(r(y[m])&&r(y[m+1]))))for(let f=0;f<p-1;f++){let v=m*p+f,x=(m+1)*p+f,w=m*p+f+1,R=(m+1)*p+f+1;s?u.push(v,w,x,w,R,x):u.push(v,x,w,w,x,R)}if(o&&r){let m=f=>f>=0&&f<y.length-1&&r(y[f])&&r(y[f+1]);for(let f=0;f<y.length;f++){let v=m(f)&&!m(f-1),x=m(f-1)&&!m(f);if(!(!v&&!x))for(let w of[!1,!0]){let R=c.length/3;for(let A=0;A<p;A++){let E=f*p+A;c.push(c[E*3],c[E*3+1],c[E*3+2]),l.push((c[E*3]+c[E*3+2])*.6,c[E*3+1]*.6),a&&h.push(h[E*3]*.8,h[E*3+1]*.8,h[E*3+2]*.8)}for(let A=1;A<p-1;A++)w?u.push(R,R+A+1,R+A):u.push(R,R+A,R+A+1)}}}if(!u.length)return null;let g=new he;return g.setAttribute("position",new Bt(c,3)),g.setAttribute("uv",new Bt(l,2)),a&&g.setAttribute("color",new Bt(h,3)),g.setIndex(u),g.computeVertexNormals(),g}function Co(i,t){for(let e=0;e<i.n-1;e+=lf)t(e,Math.min(i.n-1,e+lf))}var ke=i=>{let t=new It(i);return[t.r,t.g,t.b]},ui=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Yn=(i,t,e)=>[ye(i[0],t[0],e),ye(i[1],t[1],e),ye(i[2],t[2],e)];function hf(i,t,e){let n=new Ot;e.add(n);let s=new ge(i.seed+5),r=Vn(i.seed+3),a=t.terrain,o=[],c=(F,q,{cast:V=!1,receive:W=!0}={})=>{if(!F)return null;let T=F.isObject3D?F:new mt(F,q);return T.castShadow=V,T.receiveShadow=W,n.add(T),T},l=new ee({map:wo(t.id==="scotland"?-6:0),vertexColors:!0}),h=ke(t.id==="england"?"#8a8270":"#7f8073"),u=ke("#ffffff"),d=F=>{let q=F*i.step,V=i.wL[F],W=i.wR[F],T=i.hw[F],H=i.grass[F]?.86:1,B=[-W,-W+.35,-T*.45,0,T*.45,V-.35,V],z=[-.03,0,.012,.018,.012,0,-.03],P=ui(h,.92+.16*r(q/2.3+40)),X=ui(h,.92+.16*r(q/2.3+90)),$=[X,Yn(X,u,.7),u,ui(u,H),u,Yn(P,u,.7),P];if(r(q/13+300)>.45){let b=r(q/41+700)>0;for(let _=0;_<7;_++)(b?_>=2:_<=4)&&($[_]=ui($[_],.78))}return B.map((b,_)=>({d:b,h:z[_],u:b/3.2,v:q/3.2,c:$[_]}))};Co(i,(F,q)=>c(ss(i,F,q,d,{colors:!0}),l));let p=new ee({map:zr(88,34,32)});Co(i,(F,q)=>c(ss(i,F,q,V=>{let W=V*i.step,T=.22+.06*r(W/7);return[{d:-T-.08,h:.019,u:0,v:W/2},{d:-T*.4,h:.05,u:.4,v:W/2},{d:T*.4,h:.05,u:.6,v:W/2},{d:T+.08,h:.019,u:1,v:W/2}]},{include:V=>i.grass[V]===1}),p));let y=t.id==="scotland"?zr(70,30,30):t.id==="wales"?zr(95,34,30):zr(92,40,33),g=new ee({map:y,vertexColors:!0}),m=F=>q=>{let V=q*i.step,W=F>0?i.wL[q]:i.wR[q],T=F>0?i.bL[q]:i.bR[q],H=F>0?i.tL[q]:i.tR[q],B;if(H===ts)B=[[W,-.03],[W+.2,0],[T-.3,-.06],[T+.5,-.6],[T+1.3,-.55],[T+3.5,-.42]];else{let $=H===Ze?.18:.06;B=[[W,-.03],[W+.15,.02],[(W+T)/2+.05,.05],[T-.08,$],[T+.5,$],[T+2.6,-.42]]}let z=t.id==="scotland"||t.id==="wales"&&H===ts,P=ke(z?t.id==="scotland"?"#c2b98a":"#d6dcb0":"#ffffff"),X=ke(z?t.id==="scotland"?"#9e8c64":"#b3b48a":H===Ze?"#9a9a8a":"#d8d8d0");return B.map(([$,b],_)=>({d:$*F,h:b,u:$*F/2,v:V/2,c:_>=3?X:P}))};for(let F of[1,-1])Co(i,(q,V)=>c(ss(i,q,V,m(F),{flip:F<0,colors:!0}),g));Wv(i,t,n,s);let f=new ee({map:Eo(t.id==="england"?"devon":t.id==="wales"?"gorse":"heather"),vertexColors:!0}),v=Vn(i.seed+71),x=(F,q)=>{let V=F*1e3,W=v(q/19+V+200);return(F>0?i.hL[q]:i.hR[q])*(.92+.16*v(q/3+V)+.14*W+.12*Math.max(0,v(q/6+V+400)-.4))};if(t.id==="england"){let F=window.matchMedia?.("(pointer: coarse)").matches||new URLSearchParams(location.search).get("quality")==="low";o.push(cf(i,n,F,x))}let w=F=>q=>{let V=q*i.step,W=F>0?i.bL[q]:i.bR[q],T=F*1e3,H=x(F,q),B=v(V/2.1+T+50),z=v(V/1.7+T+90),P=.85+.25*(.5+.5*v(V/23+T+7)),X=t.id==="england"?[P*1.24,P*1.11,P*.95]:[P,P*(1+.06*B),P*.95],$=ui(X,.75),b=V/1.7;return[{d:W-.12,h:-.12,u:b,v:0,c:$},{d:W+.04+B*.1,h:H*.3,u:b,v:.5,c:$},{d:W+.08+z*.16,h:H*.72,u:b,v:1.2,c:X},{d:W+.32+B*.1,h:H*.97,u:b,v:1.65,c:X},{d:W+.95,h:H*(1.03+z*.06+.04*v(V/19+T+200)),u:b,v:1.95,c:ui(X,1.08)},{d:W+1.7,h:H*.92,u:b,v:1.7,c:X},{d:W+2.3,h:-.45,u:b,v:.4,c:$}].map(O=>({...O,d:O.d*F}))},R=new ee({map:Ql(t.id==="england"?"grey":"slate"),vertexColors:!0}),A=F=>q=>{let V=q*i.step,W=F>0?i.bL[q]:i.bR[q],T=(F>0?i.hL[q]:i.hR[q])*(.95+.06*v(V/1.3+F*300)+.1*v(V/23+F*500)),H=V/2.2,B=.9+.14*v(V/31+F*800),z=[B,B,B*.98],P=.13+.07*Math.abs(v(V/.45+F*60)),X=.04*v(V/5+F*150);return[{d:W-.02,h:-.15,u:H,v:0},{d:W+.03+X,h:T*.5,u:H,v:.45},{d:W+.07,h:T,u:H,v:.9},{d:W+.1,h:T+P,u:H,v:1},{d:W+.5,h:T+P,u:H,v:1},{d:W+.53,h:T,u:H,v:.9},{d:W+.62,h:-.15,u:H,v:0}].map(b=>({...b,d:b.d*F,c:z}))};for(let F of[1,-1]){let q=F>0?i.tL:i.tR,V=F>0?i.gapL:i.gapR;Co(i,(W,T)=>{c(ss(i,W,T,w(F),{flip:F<0,colors:!0,caps:!0,include:H=>q[H]===Ze&&!V[H]}),f,{cast:!0}),c(ss(i,W,T,A(F),{flip:F<0,colors:!0,caps:!0,include:H=>q[H]===Wn&&!V[H]}),R,{cast:!0})})}{let F=[],q=[],V={};for(let W of[1,-1]){let T=W>0?i.tL:i.tR,H=null;for(let B=0;B<i.n;B+=3){if(T[B]!==ji){H=null;continue}let z=W>0?i.bL[B]:i.bR[B];i.toWorld(B,W*(z+.05),V);let P=new I(V.x,V.y,V.z);if(F.push(P),H)for(let X of[.45,.8,1.1])q.push(H.x,H.y+X,H.z,P.x,P.y+X,P.z);H=P}}if(F.length){let W=new Oe(new Yt(.1,1.25,.1),lt("#7a6a52"),F.length),T=new zt;F.forEach((B,z)=>{T.makeTranslation(B.x,B.y+.55,B.z),W.setMatrixAt(z,T)}),n.add(W);let H=new he;H.setAttribute("position",new Bt(q,3)),n.add(new Bs(H,new Xi({color:"#5d5d58"})))}}let E=Rd(i.seed+99),L=i.bounds,M=(L.minY+L.maxY)/2,S=(F,q)=>{let V=Ol(E,F/a.scale,q/a.scale,4)*a.amp;return a.style!=="patchwork"&&(V+=Math.abs(Ol(E,F/(a.scale*.45)+40,q/(a.scale*.45)-20,3))*a.amp*.55),M+V},D=(F,q)=>{let V=S(F,q),W=i.nearest(F,q,3);if(!W)return V;let T=W.i,H=(W.d>0?i.bL[T]:i.bR[T])+2.5+20*Ue(i.village.s0-60,i.village.s0,T*i.step),B=Ue(H,H+55,W.dist);return ye(i.y[T]-.45,V,B)},G=a.waterLevel!=null?L.minY-2.5:null,st=Xv(t,E,M,G),U=D;{let V=Math.floor((L.minX-520)/10)*10,W=L.maxX+520,T=Math.floor((L.minZ-520)/10)*10,H=L.maxZ+520,B=Math.ceil((W-V)/10)+1,z=Math.ceil((H-T)/10)+1,P=new Float32Array(B*z*3),X=new Float32Array(B*z*3),$=new Float32Array(B*z*2),b=new Float32Array(B*z),_=0;for(let yt=0;yt<z;yt++)for(let ft=0;ft<B;ft++){let xt=V+ft*10,Pt=T+yt*10,Ut=D(xt,Pt);P[_*3]=xt,P[_*3+1]=Ut,P[_*3+2]=Pt;let ut=st(xt,Pt,Ut);X[_*3]=ut[0],X[_*3+1]=ut[1],X[_*3+2]=ut[2],b[_]=st.crop||0,$[_*2]=xt/9,$[_*2+1]=Pt/9,_++}U=(yt,ft)=>{let xt=(yt-V)/10,Pt=(ft-T)/10,Ut=Wt(Math.floor(xt),0,B-2),ut=Wt(Math.floor(Pt),0,z-2),$t=xt-Ut,Ct=Pt-ut,pt=(vt,At)=>P[((ut+At)*B+Ut+vt)*3+1];return $t+Ct<1?pt(0,0)+(pt(1,0)-pt(0,0))*$t+(pt(0,1)-pt(0,0))*Ct:pt(1,1)+(pt(0,1)-pt(1,1))*(1-$t)+(pt(1,0)-pt(1,1))*(1-Ct)};let O=new Uint32Array((B-1)*(z-1)*6),J=0;for(let yt=0;yt<z-1;yt++)for(let ft=0;ft<B-1;ft++){let xt=yt*B+ft,Pt=xt+1,Ut=xt+B,ut=Ut+1;O[J++]=xt,O[J++]=Ut,O[J++]=Pt,O[J++]=Pt,O[J++]=Ut,O[J++]=ut}let Q=new he;Q.setAttribute("position",new be(P,3)),Q.setAttribute("color",new be(X,3)),Q.setAttribute("uv",new be($,2)),Q.setIndex(new be(O,1)),Q.setAttribute("crop",new be(b,1)),Q.computeVertexNormals();let et=new ee({vertexColors:!0,map:zd()});if(et.onBeforeCompile=yt=>{yt.vertexShader=yt.vertexShader.replace("#include <common>",`#include <common>
attribute float crop;
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrop = crop;
vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),yt.fragmentShader=yt.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <map_fragment>",`#include <map_fragment>
float row = 0.5 + 0.5 * sin(dot(vWXZ, vec2(0.9394, -0.3429)) * 2.4);
diffuseColor.rgb *= 1.0 - smoothstep(0.5, 1.0, vCrop) * 0.2 * smoothstep(0.35, 0.75, row);`)},c(Q,et),G!=null){let yt=new $e(W-V,H-T).rotateX(-Math.PI/2);c(yt,new zn({color:t.id==="scotland"?"#2f4b60":"#3c565c",roughness:.08,metalness:0,transparent:!0,opacity:.93}),{receive:!1}).position.set((V+W)/2,G,(T+H)/2)}}let k=[],Y=[];if(a.hedgerowTrees>0){let F={};for(let q=30;q<i.n-30;q++){if(!s.chance(a.hedgerowTrees))continue;let V=s.sign();if((V>0?i.tL[q]:i.tR[q])!==Ze)continue;let T=V>0?i.bL[q]:i.bR[q];i.toWorld(q,V*(T+2.2+s.range(0,1.2)),F),k.push({x:F.x,y:F.y,z:F.z,h:s.range(8.5,11.5),r:s.range(2.4,3.4),near:!0})}}let at=Yv(i),ot=(F,q,V)=>{let W=i.nearest(F,q,2);if(W&&W.dist<=V)return!1;let T=(Math.min(V,12)+Un)**2;return F<at.minX-40||F>at.maxX+40||q<at.minZ-40||q>at.maxZ+40?!0:!at.pts.some(H=>(H.x-F)**2+(H.z-q)**2<T)},tt=(F,q,V,W=1,T=0)=>{let H=L.minX-420,B=L.maxX+420,z=L.minZ-300,P=L.maxZ+300,X=0;for(let $=0;$<F*6&&X<F;$++){let b=s.range(H,B),_=s.range(z,P);for(let O=0;O<W&&X<F;O++){let J=b+s.range(-T,T),Q=_+s.range(-T,T);if(!ot(J,Q,q))continue;let et=D(J,Q);G!=null&&et<G+.6||(V(J,et,Q),X++)}}};tt(a.fieldTrees*.6,16,(F,q,V)=>k.push({x:F,y:q,z:V,h:s.range(5,9),r:s.range(2.4,4.4)})),tt(a.fieldTrees*.4,16,(F,q,V)=>k.push({x:F,y:q,z:V,h:s.range(6,10),r:s.range(2.5,4)}),12,30),tt(a.conifers,18,(F,q,V)=>Y.push({x:F,y:q,z:V,h:s.range(9,15),r:s.range(1.6,2.4)}),30,45);let dt=new re(.22,.34,1,6).translate(0,.5,0),ht=new Ri(1,1),bt=new ee({color:"#ffffff"});for(let F of[k.filter(q=>q.near),k.filter(q=>!q.near)]){if(!F.length)continue;let q=F[0].near,V=new Oe(dt,lt("#5a4632"),F.length),W=new Oe(ht,bt,F.length*4),T=new zt,H=new mn,B=new It,z=t.id==="scotland"?["#56703a","#6d7f3b","#4a6233"]:["#3f6a2a","#4f7a30","#36592a","#5d8236"];F.forEach((P,X)=>{T.compose(new I(P.x,P.y-.3,P.z),H,new I(1,P.h*.75,1)),V.setMatrixAt(X,T);for(let b=0;b<3;b++){let _=(b-1)*P.r*.45+s.range(-.4,.4),O=s.range(-.8,.8),J=P.r*(b===1?1:.78);T.compose(new I(P.x+_,P.y+P.h*.72+(b===1?P.r*.35:0),P.z+O),H,new I(J,J*.85,J)),W.setMatrixAt(X*4+b,T),B.set(s.pick(z)).multiplyScalar(s.range(.85,1.15)),W.setColorAt(X*4+b,B)}let $=P.r*s.range(.5,.65);T.compose(new I(P.x+s.range(-.6,.6)*P.r,P.y+P.h*.72+P.r*.8,P.z+s.range(-.6,.6)*P.r),H,new I($,$*.85,$)),W.setMatrixAt(X*4+3,T),B.set(s.pick(z)).multiplyScalar(s.range(.95,1.2)),W.setColorAt(X*4+3,B)}),V.castShadow=q,W.castShadow=q,n.add(V,W)}if(Y.length){let F=new qi(1,1,7).translate(0,.5,0),q=new Oe(F,new ee({color:"#ffffff",flatShading:!0}),Y.length),V=new zt,W=new mn,T=new It;Y.forEach((H,B)=>{V.compose(new I(H.x,H.y-.5,H.z),W,new I(H.r,H.h,H.r)),q.setMatrixAt(B,V),T.set(s.pick(["#24402a","#2c4a30","#1f3a26"])).multiplyScalar(s.range(.85,1.15)),q.setColorAt(B,T)}),n.add(q)}if(a.bales){let F=[];tt(a.bales,25,(T,H,B)=>F.push([T,H,B]),8,40);let q=new Oe(new re(.75,.75,1.2,14).rotateZ(Math.PI/2),new ee({color:"#ffffff"}),F.length),V=new zt,W=new It;F.forEach(([T,H,B],z)=>{V.makeRotationY(s.range(0,Math.PI)),V.setPosition(T,H+.7,B),q.setMatrixAt(z,V),W.set(s.chance(.3)?"#202020":"#d4b866"),q.setColorAt(z,W)}),n.add(q)}if(t.id!=="england"){let F=[];tt(t.id==="scotland"?260:160,6,(P,X,$)=>F.push([P,X,$,s.range(.4,1.8)]),5,20);let q=new Oe(new Vs(1,0),new ee({color:"#8a877d",flatShading:!0}),F.length),V=new zt,W=new mn;F.forEach(([P,X,$,b],_)=>{W.setFromEuler(new Ns(s.range(0,3),s.range(0,3),0)),V.compose(new I(P,X,$),W,new I(b,b*.6,b*.9)),q.setMatrixAt(_,V)}),n.add(q);let T=[];tt(t.id==="scotland"?380:300,5,(P,X,$)=>T.push([P,X,$]),10,18);let H=new Oe(new Ri(.8,0),new ee({color:"#ffffff",flatShading:!0}),T.length),B=new It,z=t.id==="scotland"?["#6b4e6e","#7a5b3c","#5e6b33"]:["#6f7d2c","#c9a227","#8a6a35"];T.forEach(([P,X,$],b)=>{let _=s.range(.6,1.3);V.compose(new I(P,X+.2,$),W.identity(),new I(_,_*.6,_)),H.setMatrixAt(b,V),H.setColorAt(b,B.set(s.pick(z)))}),n.add(H)}{let F=a.fieldAnimals,q=[],V=[];tt(F.sheep,30,(z,P,X)=>q.push([z,P,X]),12,26),tt(F.cow,30,(z,P,X)=>V.push([z,P,X]),8,20);let W=(z,P,X)=>new zt().makeTranslation(z,P,X),T=(z,P,X,$,b,_,O)=>{let J=$+P/2,Q=[[z,P,X,W(0,J,0)],[_,_*1.1,_*1.4,W(0,J+P*.2,X/2+_*.5),O]];for(let et of[-z*.32,z*.32])for(let yt of[-X*.36,X*.36])Q.push([b,$,b,W(et,$/2,yt),O]);return hi(Q)},H=(z,P,X)=>{if(!z.length)return;let $=new Oe(P,new ee({color:"#ffffff",vertexColors:!0}),z.length),b=new zt,_=new It;z.forEach(([O,J,Q],et)=>{b.makeRotationY(s.range(0,Math.PI*2)),b.setPosition(O,J-.05,Q),$.setMatrixAt(et,b),$.setColorAt(et,_.set(s.pick(X)))}),n.add($)};H(q,T(.55,.48,.95,.38,.08,.22,t.sheepFace==="black"?.15:.45),["#e9e4d6","#efeadf","#dcd5c4"]);let B=t.cowBreed==="highland"?["#9c5228","#b0652f","#8a4a24"]:t.cowBreed==="welshblack"?["#1e1b1a"]:["#1f1f1f","#f0eee8","#2a2a2a","#e6e2d8"];H(V,T(.8,.8,1.8,.62,.15,.38,.6),B)}let K=[];if(t.features.telegraph){let F={},q=[],V=1;for(let X=20;X<i.length-30;X+=48){s.chance(.08)&&(V=-V);let $=Math.round(X),b=V>0?i.bL[$]:i.bR[$];(V>0?i.gapL[$]:i.gapR[$])||i.ppAt(X)||(i.toWorld(X,V*(b+2.2),F),q.push([F.x,F.y,F.z,F.theta]))}let W=new re(.12,.16,8.5,6).translate(0,4.25,0),T=new Oe(W,lt("#5c4a36"),q.length),H=new Oe(new Yt(1.4,.1,.1),lt("#5c4a36"),q.length),B=new zt,z=[];q.forEach(([X,$,b,_],O)=>{if(B.makeTranslation(X,$,b),T.setMatrixAt(O,B),B.makeRotationY(_),B.setPosition(X,$+8.1,b),H.setMatrixAt(O,B),O>0){let[J,Q,et,yt]=q[O-1];for(let ft of[-.6,0,.6]){let xt=J+Math.cos(yt)*ft,Pt=et-Math.sin(yt)*ft,Ut=X+Math.cos(_)*ft,ut=b-Math.sin(_)*ft,$t=xt,Ct=Q+8.15,pt=Pt;for(let vt=1;vt<=4;vt++){let At=vt/4,Dt=ye(xt,Ut,At),Ht=ye(Q,$,At)+8.15-Math.sin(At*Math.PI)*.6,le=ye(Pt,ut,At);z.push($t,Ct,pt,Dt,Ht,le),ft===0&&(vt===1||vt===3)&&K.push([Dt,Ht,le]),$t=Dt,Ct=Ht,pt=le}}}}),n.add(T,H);let P=new he;P.setAttribute("position",new Bt(z,3)),n.add(new Bs(P,new Xi({color:"#2a2a2a"})))}{let F={};for(let V of i.gates){let W=Math.round(V.s),T=V.side>0?i.bL[W]:i.bR[W];i.toWorld(V.s,V.side*(T+.15),F);let H=hh(V.open);H.position.set(F.x,F.y,F.z),H.rotation.y=F.theta+Math.PI/2+(V.side>0?0:Math.PI),n.add(H)}i.toWorld(1.2,0,F);let q=hh(!1);q.position.set(F.x,F.y,F.z),q.rotation.y=F.theta,n.add(q)}{let F={};for(let W of i.fords){let T=new zn({color:"#4a5c4d",roughness:.08,metalness:0,transparent:!0,opacity:.78}),H=Math.round(W.s),B=H;for(;H>0&&i.y[H-1]<W.waterY;)H--;for(;B<i.n-1&&i.y[B+1]<W.waterY;)B++;let z=ss(i,H-1,B+1,_=>[-(i.bR[_]-.05),0,i.bL[_]-.05].map(O=>({d:O,h:0,u:O/4,v:_/4}))),P=z.attributes.position;for(let _=0;_<P.count;_++)P.setY(_,W.waterY);z.computeVertexNormals();let X=c(z,T,{receive:!1});X.renderOrder=2;let $=W.s0-1;i.toWorld($,i.leftBound($)-.2,F);let b=new Ot;b.position.set(F.x,F.y-.4,F.z);for(let _=0;_<8;_++){let O=new mt(new Yt(.16,.25,.05),lt(_%2?"#111111":"#f2f2f2"));O.position.y=.125+_*.25,b.add(O)}b.rotation.y=F.theta+Math.PI,n.add(b)}for(let W of i.grids){let T=ss(i,Math.floor(W.s-1.6),Math.ceil(W.s+1.6),X=>{let $=i.hw[X]+.1;return[-$,$].map(b=>({d:b,h:.025,u:0,v:0}))});c(T,lt("#141414"));let H=[];for(let X=W.s-1.5;X<=W.s+1.5;X+=.2)i.toWorld(X,0,F),H.push([F.x,F.y+.05,F.z,F.theta]);let B=i.hw[Math.round(W.s)]+.1,z=new Oe(new re(.035,.035,B*2,6).rotateZ(Math.PI/2),lt("#8a8f93"),H.length),P=new zt;H.forEach(([X,$,b,_],O)=>{P.makeRotationY(_),P.setPosition(X,$,b),z.setMatrixAt(O,P)}),n.add(z)}let q=new ee({color:"#2e2d2b",polygonOffset:!0,polygonOffsetFactor:-2}),V=new io(1,10).rotateX(-Math.PI/2);for(let W of i.potholes){i.toWorld(W.s,W.d,F);let T=new mt(V,q);T.position.set(F.x,F.y+.03,F.z),T.scale.set(W.r*1.3,1,W.r),T.rotation.y=F.theta+s.range(-.5,.5),T.receiveShadow=!0,n.add(T)}for(let W of i.markings){let T=Math.round(W.s);i.toWorld(W.s,i.hw[T]*.48,F);let H=new mt(new $e(1.15,2.6).rotateX(-Math.PI/2),new ee({map:Vd(W.text),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3}));H.position.set(F.x,F.y+.035,F.z),H.rotation.y=F.theta+Math.PI,H.receiveShadow=!0,n.add(H)}}{let F={},q=lt("#9a9a9a");for(let V of i.signs){let W=Wt(Math.round(V.s),0,i.n-1),{rect:T,w:H,h:B}=go(V.kind),z=V.side>0?i.wL[W]:i.wR[W];i.toWorld(V.s,V.side*(z+Fl+H/2),F);let P=new Ot;P.position.set(F.x,F.y,F.z),P.rotation.y=F.theta+Math.PI;let X=Xd(V.kind,t),$=T?2.3:2.4,b=new ee({map:X,transparent:!T,alphaTest:.3}),_=new mt(new $e(H,B),b);if(_.position.y=$-B/2,_.castShadow=!0,P.add(_),V.kind==="pp"){let J=_.clone();J.rotation.y=Math.PI,J.position.z=-.03,P.add(J)}else{let J=T?lt("#7c7f82"):new ee({map:X,color:"#000000",emissive:"#5d6064",transparent:!0,alphaTest:.3}),Q=new mt(new $e(H,B),J);Q.rotation.y=Math.PI,Q.position.set(0,$-B/2,-.02),P.add(Q)}let O=T?[-H*.35,H*.35]:[0];for(let J of O){let Q=new mt(new re(.04,.04,$-.1,6),q);Q.position.set(J,($-.1)/2,-.05),Q.castShadow=!0,P.add(Q)}n.add(P)}}let j=$v(i,t,n,s,U,at,G);if(o.push(j.update),Vv(i,t,n),a.mountains){let F=a.mountains,q=(L.minX+L.maxX)/2,V=(L.minZ+L.maxZ)/2,W=Math.hypot(L.maxX-L.minX,L.maxZ-L.minZ)/2+700,T=new It(t.sky.fog);for(let H=0;H<F.count;H++){let B=H/F.count*Math.PI*2+s.range(-.15,.15),z=s.range(F.h[0],F.h[1]),P=z*s.range(1.3,1.9),X=new qi(P,z,11,6),$=X.attributes.position;for(let J=0;J<$.count;J++){let Q=$.getX(J),et=$.getY(J),yt=$.getZ(J),ft=E(Q/120+H*10,yt/120)*.22+E(Q/40,yt/40+H)*.08,xt=(et+z/2)/z;$.setXYZ(J,Q*(1+ft),et+ft*z*.25*(1-xt),yt*(1+ft))}X.computeVertexNormals();let b=new It(F.color).lerp(T,.45+s.range(0,.2)),_=new mt(X,new ee({color:b,flatShading:!0,fog:!1})),O=W+P*1.25+s.range(0,500);_.position.set(q+Math.cos(B)*O,M+z/2-60,V+Math.sin(B)*O),n.add(_)}}let gt=qv(t);e.add(gt),o.push((F,q)=>gt.position.copy(q.position));let St=new Ot;{let F=t.weather==="drizzle"?26:16;for(let q=0;q<F;q++){let V=So(q%3),W=new Bn({map:V,fog:!1,transparent:!0,opacity:t.weather==="drizzle"?.9:.75,depthWrite:!1,color:t.sky.cloud||(t.weather==="mist"?"#ffe9d0":"#ffffff")}),T=new li(W),H=s.range(0,Math.PI*2),B=s.range(700,1700);T.position.set(Math.cos(H)*B,s.range(220,420),Math.sin(H)*B),T.scale.set(s.range(380,650),s.range(140,220),1),St.add(T)}for(let q=0;q<10;q++){let V=new Bn({map:So(3),fog:!1,transparent:!0,opacity:.3,depthWrite:!1,color:t.sky.cloud||"#ffffff"}),W=new li(V),T=s.range(0,Math.PI*2),H=s.range(900,1900);W.position.set(Math.cos(T)*H,s.range(520,680),Math.sin(T)*H),W.scale.set(s.range(700,1100),s.range(70,120),1),St.add(W)}e.add(St),o.push((q,V)=>{St.position.set(V.position.x,0,V.position.z),St.rotation.y+=q*.002})}if(t.weather==="drizzle"){let q=new Float32Array(8400),V=[];for(let B=0;B<1400;B++)V.push([s.range(-25,25),s.range(-8,18),s.range(-25,25)]);let W=new he;W.setAttribute("position",new be(q,3));let T=new Float32Array(1400*6);for(let B=0;B<1400;B++){let z=s.range(.55,1);T.set([z,z,z,z*.6,z*.6,z*.6],B*6)}W.setAttribute("color",new be(T,3));let H=new Bs(W,new Xi({color:"#d4dde2",vertexColors:!0,transparent:!0,opacity:.38}));H.frustumCulled=!1,e.add(H),o.push((B,z)=>{H.position.copy(z.position);for(let P=0;P<1400;P++){let X=V[P];X[1]-=B*11,X[0]-=B*2.2,X[1]<-8&&(X[1]=18,X[0]=s.range(-25,25),X[2]=s.range(-25,25)),q.set([X[0],X[1],X[2],X[0]+.14,X[1]+.7,X[2]],P*6)}W.attributes.position.needsUpdate=!0})}if(t.weather==="mist"){let F=new Ot,q=[];for(let V=0;V<14;V++){let W=new li(new Bn({map:So(3),transparent:!0,opacity:.22,depthWrite:!1,color:t.sky.cloud||"#f1ece4"})),T=V/14*Math.PI*2+s.range(-.2,.2);q.push({sp:W,a:T,r:s.range(60,170),y:s.range(1,6)}),W.scale.set(s.range(90,160),s.range(10,18),1),F.add(W)}e.add(F),o.push((V,W)=>{for(let T of q){T.a+=V*.004;let H=W.position.x+Math.cos(T.a)*T.r,B=W.position.z+Math.sin(T.a)*T.r;T.sp.position.set(H,D(H,B)+T.y,B)}})}let Rt=of(i,t,n,K,D);return o.push(Rt.update),{root:n,terrainHeight:D,waterY:G,critterEvents:Rt.events,village:j.state,update(F,q,V){for(let W of o)W(F,q,V)}}}function Vv(i,t,e){let n=new ge(i.seed+7171),s={},r=new zt,a=[],o=i.village?i.village.s0-10:i.length;for(let l=30;l<o;l+=36){let h=Math.round(l);for(let u of[1,-1]){let d=u>0?i.tL[h]:i.tR[h];if(d!==ts&&d!==ji)continue;let p=u>0?i.wL[h]:i.wR[h];(u>0?i.bL[h]:i.bR[h])-p<.5||i.ppAt(l)||(i.toWorld(l,u*(p+.4),s),a.push([s.x,s.y,s.z,s.theta,u]))}}if(a.length){let l=new Oe(new Yt(.1,1,.1).translate(0,.5,0),lt("#f2f2ee"),a.length),h=new Oe(new Yt(.11,.16,.11).translate(0,.86,0),lt("#1a1a1a"),a.length),u=new Oe(new Yt(.06,.12,.02).translate(0,.86,.06),new ee({emissive:"#331111"}),a.length*2),d=new It;a.forEach(([p,y,g,m,f],v)=>{r.makeRotationY(m),r.setPosition(p,y,g),l.setMatrixAt(v,r),h.setMatrixAt(v,r);for(let x of[0,1]){r.makeRotationY(m+(x?0:Math.PI)),r.setPosition(p,y,g),u.setMatrixAt(v*2+x,r);let w=f>0?x===0:x===1;u.setColorAt(v*2+x,d.set(w?"#d01818":"#f4f4f4"))}});for(let p of[l,h,u])p.castShadow=!0,e.add(p)}let c=t.village;for(let l=1;;l++){let h=i.length-l*1609;if(h<40)break;let u=Math.round(h),d=1,p=i.wL[u],y=i.bL[u];i.toWorld(h,d*Math.min(p+.45,y-.1),s);let g=new Ot;g.position.set(s.x,s.y-.1,s.z),g.rotation.y=s.theta-Math.PI/2+.5;let m=new mt(new Yt(.42,.75,.24),lt("#b9b3a6"));m.position.y=.37;let f=new mt(new re(.21,.21,.24,12,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2),lt("#b9b3a6"));f.position.y=.75;let v=new mt(new $e(.36,.45),new ee({map:$d(c.name,l)}));v.position.set(0,.5,.125),g.add(m,f,v),g.traverse(x=>x.castShadow=!0),e.add(g)}for(let l of i.grids)for(let h of[-1.7,1.7]){let u=Math.round(l.s+h);for(let d of[1,-1]){i.toWorld(l.s+h,d*((d>0?i.wL[u]:i.wR[u])+.25),s);let p=new mt(new Yt(.22,1.1,.22),lt("#f0efe8"));p.position.set(s.x,s.y+.55,s.z),p.rotation.y=s.theta,p.castShadow=!0;let y=new mt(new Yt(.23,.18,.23),lt("#151515"));y.position.y=.4,p.add(y),e.add(p)}}}function Wv(i,t,e,n){let s={},r=t.id==="scotland",a=r?["#a69a5c","#8f8a50","#b5a86a"]:t.id==="wales"?["#5f8a38","#6e9640","#7a9a48"]:["#5c8a34","#6f9a3c","#86a548"],o=r?["#8a5a8c","#a06a9a","#f0e8d0"]:t.id==="wales"?["#f2c01e","#f2c01e","#f4f1e6","#d0507a"]:["#f4f1e6","#f4f1e6","#f2d22a","#d0507a","#9a6ad0"],c=[],l=[];for(let f=4;f<i.length-4;f+=.5){let v=Math.min(i.n-1,Math.round(f/i.step));if(i.village&&f>i.village.s0)break;for(let x of[1,-1]){let w=x>0?i.wL[v]:i.wR[v],R=x>0?i.bL[v]:i.bR[v];if(!(R-w<.12)){for(let A=0;A<2;A++)n.chance(.85)&&(i.toWorld(f,x*(n.chance(.7)?n.range(R-.15,R+.05):n.range(w+.08,R)),s),c.push([s.x,s.y,s.z,n.range(.6,1.5),n.pick(a)]));n.chance(r?.15:.45)&&(i.toWorld(f,x*n.range(R-.2,R+.05),s),l.push([s.x,s.y,s.z,n.range(.7,1.3),n.pick(o)]))}}}let h=new he,u=[];for(let f=0;f<3;f++){let v=f*Math.PI/3,x=Math.cos(v)*.07,w=Math.sin(v)*.07,R=.06*(f-1);u.push(-x,0,-w,x,0,w,R,.42,R*.5)}h.setAttribute("position",new Bt(u,3)),h.setAttribute("normal",new Bt(new Array(u.length/3).fill([0,1,0]).flat(),3));let d=new so(.06,0).translate(0,.38,0),p=new zt,y=new mn,g=new It,m=new I(0,1,0);for(let[f,v,x]of[[c,h,new ee({side:en})],[l,d,new ee({emissive:"#222222"})]]){if(!f.length)continue;let w=new Oe(v,x,f.length);f.forEach(([R,A,E,L,M],S)=>{y.setFromAxisAngle(m,n.range(0,Math.PI*2)),p.compose(new I(R,A,E),y,new I(L,L,L)),w.setMatrixAt(S,p),w.setColorAt(S,g.set(M).multiplyScalar(n.range(.85,1.1)))}),w.receiveShadow=!0,e.add(w)}}function Xv(i,t,e,n){let s=i.terrain,r=u=>u.map(d=>ke(d));if(s.style==="patchwork"){let u=r(["#5c9140","#6ea24a","#4d7e33","#87ab4b","#c8b25c","#5f8f3c","#679a41","#d9c95a","#557f38","#73a34a"]),d=ke("#2e4a22"),p=new Set([3,4,7]),y=(g,m)=>{let v=g*Math.cos(.35)-m*Math.sin(.35),x=g*Math.sin(.35)+m*Math.cos(.35),w=v+t(g/70,m/70)*16,R=x+t(g/70+30,m/70)*16,A=Math.floor(w/130),E=Math.floor(R/90),L=Math.floor(kl(A,E)*u.length),M=u[L],S=w/130-A,D=R/90-E,G=Math.min(Math.min(S,1-S)*130,Math.min(D,1-D)*90);return G<4&&(M=Yn(d,M,G/4)),y.crop=p.has(L)&&G>6?1:0,ui(M,.9+.18*t(g/13,m/13))};return y}if(s.style==="hills"){let u=r(["#5c8a3c","#6b9844","#55803a","#76a04a"]),d=ke("#8b7a3c"),p=ke("#6f773d"),y=ke("#85847a"),g=ke("#8f8d84");return(m,f,v)=>{let x=(v-e)/s.amp,w=Math.floor((m+t(m/60,f/60)*12)/110),R=Math.floor((f+t(m/60+9,f/60)*12)/80),A=u[Math.floor(kl(w,R)*u.length)],E=(m+t(m/60,f/60)*12)/110-w,L=(f+t(m/60+9,f/60)*12)/80-R;x<.25&&Math.min(E,1-E,L,1-L)<.025&&(A=g);let M=Ue(.15,.45,x+t(m/40,f/40)*.12);return A=Yn(A,t(m/90,f/90)>0?d:p,M),A=Yn(A,y,Ue(.7,.95,x)),n!=null&&v<n+1.2&&(A=Yn(A,ke("#7a7a62"),.6)),ui(A,.9+.18*t(m/11,f/11))}}let a=ke("#6f6f3c"),o=ke("#7b6040"),c=ke("#74506c"),l=ke("#5f7d3b"),h=ke("#8a877c");return(u,d,p)=>{let y=(p-e)/s.amp,g=t(u/70,d/70),m=t(u/25+50,d/25),f=g>.15?c:g<-.2?o:a;return f=Yn(f,a,.5+.5*m*.5),f=Yn(f,l,Ue(.1,-.3,y)),f=Yn(f,h,Ue(.55,.9,y+m*.1)),n!=null&&p<n+1.2&&(f=Yn(f,ke("#8c8466"),.7)),ui(f,.92+.16*t(u/9,d/9))}}function qv(i){let t=i.sky,e=new I(...t.sunDir).normalize(),n=new Pn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new It(t.top)},bottom:{value:new It(t.fog)},sunDir:{value:e},sunColor:{value:new It(t.sun)}},vertexShader:`varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.4 + 0.02, 0.0, 1.0);
        vec3 col = mix(bottom, top, pow(h, 0.65));
        float sd = max(dot(d, sunDir), 0.0);
        col += sunColor * (pow(sd, 600.0) * 1.5 + pow(sd, 12.0) * 0.18 + pow(sd, 3.0) * 0.08);
        col += sunColor * pow(sd, 2.0) * pow(1.0 - h, 3.0) * 0.14; // warm haze on the horizon under the sun
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),s=new mt(new ue(4e3,24,12),n);return s.renderOrder=-10,s.frustumCulled=!1,s}var Un=2.9;function Yv(i){let t={},e=[];for(let r=-110;r<=110;r+=2){let a=Math.max(0,Math.abs(r)-30)**2*.012;i.toWorld(i.length+Un+a,r,t),e.push({x:t.x,z:t.z,d:r,bend:a})}let n=e.map(r=>r.x),s=e.map(r=>r.z);return{pts:e,minX:Math.min(...n),maxX:Math.max(...n),minZ:Math.min(...s),maxZ:Math.max(...s)}}function $v(i,t,e,n,s,r,a=null){let o=t.village,c={},l=lt(o.walls),h=lt(o.thatch?"#a07d48":o.roof,{flatShading:!0}),u=lt("#2a3340"),d=new ee({color:"#3a2a14",emissive:"#ffb04a",emissiveIntensity:.85}),p=new Yt(.9,.9,.02),y=lt("#f1eee6"),g=lt(o.thatch?"#8a6a3a":"#5a4a42"),m=new re(.1,.12,.3,8),f=lt("#b0603c"),v=["#2d4f7c","#7c2d2d","#2d6b3f","#1e1e1e","#c9a33a"],x=new ge(i.seed+909),w=[],R=["hatch","estate","suv"],A=["#8c1c1c","#1f3d6b","#d9d6cf","#2f4a30","#565a5e","#6b5a3a"],E=(z,P,X,$)=>{let b=new Ot;b.position.set(P,X,$);let _=new mt(new ue(.3,10,5,0,Math.PI*2,Math.PI/2,Math.PI/2),lt("#5a4330")),O=new mt(new ue(.33,10,6).scale(1,.6,1),lt("#3f7a2c"));O.position.y=.02,b.add(_,O);for(let et=0;et<9;et++){let yt=new mt(new ue(.06,5,4),lt(x.pick(["#e8326e","#f4f1e6","#a050d0","#f2a020"]))),ft=et/9*Math.PI*2;yt.position.set(Math.cos(ft)*.3,x.range(-.12,.1),Math.sin(ft)*.3),b.add(yt)}let J=new mt(new re(.01,.01,.5,4),lt("#222222"));J.position.y=.4;let Q=new mt(new Yt(.06,.06,.6),lt("#222222"));Q.position.set(0,.66,-.25),b.add(J,Q),z.add(b)},L=(z,P,X,$,b,_=!1,O=0)=>{let J=Wt(Math.round(z),0,i.n-1),Q=P>0?i.bL[J]:i.bR[J],et=new Ot;i.toWorld(z,P?P*(Q+3+$/2):O,c),et.position.set(c.x,c.y-.1,c.z),et.rotation.y=c.theta+(P>0?-Math.PI/2:P<0?Math.PI/2:Math.PI);let yt=new mt(new Yt(X+.2,2.6,$+.2),lt("#6f6a60"));yt.position.y=-1.2,et.add(yt);let ft=new mt(new Yt(X,b,$),l);ft.position.y=b/2,ft.castShadow=!0,ft.receiveShadow=!0,et.add(ft);let xt=o.thatch?2.6:2.2,Pt=($+.7)/1.732,Ut=new re(Pt,Pt,X+.5,3).rotateZ(Math.PI/2).rotateX(-Math.PI/2),ut=new mt(Ut,h),$t=xt/(1.5*Pt);ut.scale.set(1,$t,1),ut.position.y=b+.5*Pt*$t,ut.castShadow=!0,et.add(ut);let Ct=new mt(new Yt(X+.6,.2,.3),g);Ct.position.y=b+xt-.02,et.add(Ct);let pt=new mt(new Yt(.6,1.6,.6),lt("#8a5a44"));pt.position.set(X*.35,b+xt*.7,0),pt.castShadow=!0,et.add(pt);for(let N of[-.14,.14]){let _t=new mt(m,f);_t.position.set(X*.35+N,b+xt*.7+.95,0),et.add(_t)}(_||x.chance(.7))&&w.push({g:et,local:new I(X*.35,b+xt*.7+1.15,0)});let vt=$/2,At=x.chance(.7)&&t.atDusk?!0:_&&t.atDusk,Dt=[],Ht=(N,_t,Et)=>new zt().makeTranslation(N,_t,Et);for(let N of[-X*.3,X*.3])for(let _t of[b*.3,b*.72]){let Et=new mt(p,At?d:u);Et.position.set(N,_t,vt+.01),et.add(Et),Dt.push([1.1,.1,.1,Ht(N,_t+.5,vt+.05)],[1.1,.1,.1,Ht(N,_t-.5,vt+.05)]),Dt.push([.1,.9,.1,Ht(N-.5,_t,vt+.05)],[.1,.9,.1,Ht(N+.5,_t,vt+.05)]),Dt.push([.05,.9,.06,Ht(N,_t,vt+.04)],[.9,.05,.06,Ht(N,_t+.08,vt+.04)]),Dt.push([1.25,.08,.2,Ht(N,_t-.58,vt+.1)])}Dt.push([1.3,.16,.12,Ht(0,2.08,vt+.06)],[.12,2,.12,Ht(-.54,1,vt+.06)],[.12,2,.12,Ht(.54,1,vt+.06)]);let le=new mt(hi(Dt),y);le.castShadow=!0,et.add(le);let Jt=new mt(new Yt(.95,2,.04),lt(n.pick(v)));Jt.position.set(0,1,vt+.02),et.add(Jt);let wt=new mt(new Yt(1.4,.16,.45),lt("#8d877b"));if(wt.position.set(0,.08,vt+.22),et.add(wt),!_&&x.chance(.35)&&E(et,x.chance(.5)?-1.1:1.1,2.3,vt+.6),!_&&P&&x.chance(.45)){let N=Qs(x.pick(R),x.pick(A));N.position.set(X/2+1.7,.1,vt-1.2),N.traverse(_t=>_t.castShadow=!0),et.add(N)}return e.add(et),et},M=i.village.s0+18,S=1;for(;M<i.length-55;)n.chance(.8)&&L(M,S,n.range(7,10),n.range(5,6),n.range(4.6,5.6)),S=-S,S>0&&(M+=n.range(16,24));let D=8,G=L(i.length-21,1,15,D,6.4,!0);{let z=Math.round(i.length-21),P=i.bL[z]+3-i.wL[z]+.4,X=new mt(new $e(17,P).rotateX(-Math.PI/2),new ee({map:wo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-2}));X.position.set(0,.19,D/2+P/2),X.receiveShadow=!0,G.add(X)}for(let z of[-3.2,3.2])E(G,z,3.3,D/2+.6);let st=new mt(new $e(7.5,1.1),new ee({map:Yd(o.pub)}));st.position.set(0,4.9,D/2+.05),G.add(st);let U=hi([[1.8,.06,.42,new zt().makeTranslation(0,.45,0)],[1.8,.32,.05,new zt().makeRotationX(-.12).setPosition(0,.72,-.2)],...[-.8,.8].flatMap(z=>[[.07,.45,.07,new zt().makeTranslation(z,.22,.16)],[.07,.88,.07,new zt().makeTranslation(z,.44,-.2)]])]);for(let z of[-5.2,5.2]){let P=new mt(U,lt("#6b4e30"));P.position.set(z,.1,D/2+.45),P.castShadow=!0,G.add(P)}let k=[],Y=(z,P,X,$,b,_,O=!0)=>{let J=js({seed:x.next(),..._});J.position.set(P,X,$),J.rotation.y=b,J.traverse(Q=>Q.castShadow=!0),z.add(J),k.push({m:J,e:{vmag:0},waves:O})};Y(G,-1.9,.1,D/2+1.1,.5,{style:"local"}),Y(G,-2.8,.1,D/2+1.5,2.2,{style:"local"}),Y(G,5.2,-.25,D/2+.5,0,{style:"local",seated:!0});let at=i.length-7;i.toWorld(at,i.leftEdge(at)+.4,c);let ot=new Ot;ot.position.set(c.x,c.y,c.z),ot.rotation.y=c.theta+Math.PI;let tt=new mt(new Yt(.16,3.6,.16),lt("#3a2d22"));tt.position.y=1.8;let dt=new mt(new Yt(1.4,.12,.12),lt("#3a2d22"));dt.position.set(.6,3.4,0);let ht=new mt(new $e(1.1,1.38),new ee({map:qd(o.pub,t.id==="wales"?"lion":t.id==="scotland"?"ship":"plough"),side:en})),bt=new Ot;bt.position.set(.8,3.34,0),ht.position.set(0,-.69,0),ht.rotation.y=Math.PI/2,bt.add(ht),ot.add(tt,dt,bt),ot.traverse(z=>z.castShadow=!0),e.add(ot);{let z=i.length-3;i.toWorld(z,-(i.rightEdge(z)+.9),c);let P=new Ot;P.position.set(c.x,c.y,c.z),P.rotation.y=c.theta-Math.PI/2;let X=lt("#c41d1d"),$=[],b=(pt,vt,At)=>new zt().makeTranslation(pt,vt,At);for(let pt of[-1,1])for(let vt of[-1,1])$.push([.12,2.3,.12,b(pt*.44,1.15,vt*.44)]);$.push([1,.12,1,b(0,.06,0)],[1,.3,1,b(0,2.2,0)]);for(let pt of[0,Math.PI/2,Math.PI,-Math.PI/2]){for(let vt of[.7,1.1,1.5,1.9])$.push([.8,.04,.05,new zt().makeRotationY(pt).multiply(b(0,vt,.44))]);for(let vt of[-.14,.14])$.push([.04,1.6,.05,new zt().makeRotationY(pt).multiply(b(vt,1.3,.44))])}let _=new mt(hi($),X),O=new mt(new Yt(.84,1.75,.84),new zn({color:"#40505a",roughness:.1,transparent:!0,opacity:.5}));O.position.y=1.25;let J=new mt(new re(.42,.55,.2,4,1).rotateY(Math.PI/4),X);J.position.y=2.45;let Q=new mt(new ue(.08,8,6),lt("#e0b030"));Q.position.y=2.58;let et=new mt(new Yt(1.02,.14,1.02),lt("#f1eee6",{emissive:"#3a3a30"}));et.position.y=2.17,P.add(_,O,J,Q,et),P.traverse(pt=>pt.castShadow=!0),e.add(P),Y(P,0,0,.95,Math.PI,{style:"local"},!1);let yt=i.village.s0+26,ft=Math.round(yt);i.toWorld(yt,i.wL[ft]+.5,c);let xt=new Ot;xt.position.set(c.x,c.y,c.z),xt.rotation.y=c.theta+Math.PI/2;let Pt=new mt(new re(.24,.26,1.25,14),X);Pt.position.y=.62;let Ut=new mt(new ue(.27,14,6,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1),X);Ut.position.y=1.25;let ut=new mt(new re(.28,.28,.12,14),lt("#151515"));ut.position.y=.06;let $t=new mt(new Yt(.22,.04,.05),lt("#151515"));$t.position.set(0,1,.24);let Ct=new mt(new Yt(.16,.12,.03),lt("#f1eee6"));Ct.position.set(0,.8,.25),xt.add(Pt,Ut,ut,$t,Ct),xt.traverse(pt=>pt.castShadow=!0),e.add(xt)}let K=null;{let z=i.y[i.n-1],P=[],X=[],$=[],b=r.pts.findIndex(Ct=>Ct.d===0),_=Ct=>(i.toWorld(i.length+Un+Ct.bend,Ct.d,c),a==null||s(c.x,c.z)>a+.3),O=b,J=b;for(;O>0&&_(r.pts[O-1]);)O--;for(;J<r.pts.length-1&&_(r.pts[J+1]);)J++;r.pts.slice(O,J+1).forEach((Ct,pt)=>{let vt=Ue(8,30,Math.abs(Ct.d));for(let At of[-1,1]){i.toWorld(i.length+Un+Ct.bend+At*Un,Ct.d,c);let Dt=s(c.x,c.z)+.08;P.push(c.x,Math.max(Dt,ye(z+.01,Dt,vt)),c.z),X.push(Ct.d/3.2,At*Un/3.2)}pt&&$.push(pt*2-2,pt*2-1,pt*2,pt*2-1,pt*2+1,pt*2)});let Q=new he;Q.setAttribute("position",new Bt(P,3)),Q.setAttribute("uv",new Bt(X,2)),Q.setIndex($),Q.computeVertexNormals(),Q.attributes.normal.getY(0)<0&&Q.setIndex($.map((Ct,pt)=>$[pt-pt%3+2-pt%3])),Q.computeVertexNormals();let et=new mt(Q,new ee({map:wo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-1}));et.receiveShadow=!0,e.add(et);let yt=O>0,ft=J<r.pts.length-1;if(t.id==="scotland"&&a!=null&&(yt||ft)){let Ct=yt&&(!ft||b-O<=J-b),[pt,vt]=Ct?[r.pts[O+1],r.pts[O]]:[r.pts[J-1],r.pts[J]],At=i.toWorld(i.length+Un+pt.bend,pt.d),Dt=i.toWorld(i.length+Un+vt.bend,vt.d),Ht=new I(Dt.x-At.x,0,Dt.z-At.z).normalize(),le=Math.atan2(Ht.x,Ht.z),Jt=s(Dt.x,Dt.z)+.08,wt=14,N=new mt(new Yt(Un*2,.3,wt),lt("#9a968c")),_t=Jt-(a-1.2);N.position.set(Dt.x+Ht.x*wt*.45,(Jt+a-1.2)/2-.1,Dt.z+Ht.z*wt*.45),N.rotation.order="YXZ",N.rotation.y=le,N.rotation.x=Math.atan2(_t,wt),N.receiveShadow=!0,e.add(N),K=new Ot;let Et=26,Vt=wt*.8+Et/2;K.position.set(Dt.x+Ht.x*Vt,a,Dt.z+Ht.z*Vt),K.rotation.y=le;let Ft=(gi,Jr,Kr)=>new zt().makeTranslation(gi,Jr,Kr),pe=new mt(hi([[8,2.4,Et,Ft(0,-.2,0)],[6.6,1.2,2,Ft(0,.4,Et/2+.6)]]),lt("#1f3f6b")),de=new mt(new Yt(8.05,.25,Et+.05),lt("#f2f2ee"));de.position.y=.85;let Ie=new mt(new Yt(7.6,.1,Et-1),lt("#4a4d52"));Ie.position.y=1.02;let Xe=new mt(hi([[.25,1.1,Et-2,Ft(-3.85,1.55,0)],[.25,1.1,Et-2,Ft(3.85,1.55,0)]]),lt("#f2f2ee")),fe=new mt(new Yt(2.4,2.6,13),lt("#f2f2ee"));fe.position.set(2.6,2.4,2);let Be=new mt(new Yt(2.6,1.6,4),lt("#f2f2ee"));Be.position.set(2.6,4.5,3);let un=new mt(new Yt(2.65,.5,4.05),lt("#22303c"));un.position.set(2.6,4.7,3);let ir=new mt(new re(.6,.7,2.2,12),lt("#e8b020"));ir.position.set(2.6,5.4,-1.5);let Zr=new mt(new re(.62,.62,.4,12),lt("#151515"));Zr.position.set(2.6,6.6,-1.5);let mi=new mt(new Yt(5,.2,4.5),lt("#5a5d62"));mi.position.set(-.6,.6,-Et/2-2),mi.rotation.x=-.25,K.add(pe,de,Ie,Xe,fe,Be,un,ir,Zr,mi);let sr=Qs("estate","#7a7f86");sr.position.set(-1.6,1.07,4),K.add(sr),K.traverse(gi=>gi.castShadow=!0),K.userData.y0=a-.25,e.add(K)}let xt=[],Pt=(Ct,pt,vt)=>new zt().makeTranslation(Ct,pt,vt);for(let Ct of[-.45,-1.05])for(let pt=-i.wR[i.n-1]+.3;pt<i.wL[i.n-1]-.3;pt+=.9)xt.push([.6,.02,.15,Pt(pt,0,Ct)]);i.toWorld(i.length,0,c);let Ut=new mt(hi(xt),lt("#f2f2ee",{emissive:"#222222"}));Ut.position.set(c.x,c.y+.025,c.z),Ut.rotation.y=c.theta,e.add(Ut);let ut=i.length+Un*2,$t=new ee({map:Ql(t.id==="england"?"grey":"slate")});for(let Ct of[-11.5,0,11]){let pt=x.range(7.5,9),vt=x.range(5,6);L(ut+4+vt/2,0,pt,vt,x.range(4.6,5.4),!1,Ct)}for(let Ct=-17;Ct<17;Ct+=1){if([-11.5,0,11].some(vt=>Math.abs(Ct+.5-vt)<.8))continue;i.toWorld(ut+.6,Ct+.5,c);let pt=new mt(new Yt(1.02,.95,.45),$t);pt.position.set(c.x,c.y+.4,c.z),pt.rotation.y=c.theta,pt.castShadow=pt.receiveShadow=!0,e.add(pt)}}let j=js({seed:x.next(),style:"rambler"}),gt=Ro();j.traverse(z=>z.castShadow=!0),e.add(j,gt);let St={d:-6,dir:1,e:{vmag:1},de:{vmag:1}},Rt=(z,P)=>{i.toWorld(i.length+Un*2-.7,z,P);let X=s(P.x,P.z)+.08;return P.y=Math.max(X,ye(i.y[i.n-1]+.01,X,Ue(8,30,Math.abs(z)))),P},F=[],q=To();for(let z of w){z.g.updateMatrixWorld(!0);let P=z.g.localToWorld(z.local.clone());for(let X=0;X<6;X++){let $=new li(new Bn({map:q,color:"#a4a6a6",transparent:!0,depthWrite:!1}));e.add($),F.push({sp:$,p0:P,phase:X/6+x.range(0,.05)})}}let V=new I(.6,0,.35),W=0,T={arrived:!1},H={};return{update:z=>{W+=z,K&&(K.position.y=K.userData.y0+Math.sin(W*.7)*.08,K.rotation.z=Math.sin(W*.5)*.012);for(let P of k)P.e.waveT=T.arrived&&P.waves?1:0,P.m.userData.animate(P.e,z,W+P.m.position.x);St.d+=St.dir*z*1.1,Math.abs(St.d)>22&&(St.dir=-St.dir),Rt(St.d,H),j.position.set(H.x,H.y,H.z),j.rotation.y=H.theta+(St.dir>0?Math.PI/2:-Math.PI/2),j.userData.animate(St.e,z,W),Rt(St.d+St.dir*1.3,H),gt.position.set(H.x,H.y,H.z),gt.rotation.y=j.rotation.y,gt.userData.animate(St.de,z,W),bt.rotation.z=Math.sin(W*1.4)*.1+Math.sin(W*.37)*.06;for(let P of F){let X=(W*.12+P.phase)%1;P.sp.position.copy(P.p0).addScaledVector(V,X*4.5),P.sp.position.y+=X*4,P.sp.scale.setScalar(.5+X*2.2),P.sp.material.opacity=.7*Math.min(1,X*6)*(1-X)}},state:T}}var uh=1/60,Li=["chase","cab","high"];var dh=class{constructor(t,e=500){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.grav=new Float32Array(e),this.next=0;for(let s=0;s<e;s++)this.pos[s*3+1]=-1e5;let n=new he;n.setAttribute("position",new be(this.pos,3)),n.setAttribute("color",new be(this.col,3)),this.geo=n,this.points=new Qa(n,new Sr({size:.3,map:To(),vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1})),this.points.frustumCulled=!1,t.add(this.points),this.c=new It}emit(t,e,n,{spread:s=1,up:r=2,life:a=1,gravity:o=9.8,size:c=1}={}){this.c.set(n);for(let l=0;l<e;l++){let h=this.next;this.next=(this.next+1)%this.max,this.pos[h*3]=t.x+(Math.random()-.5)*c,this.pos[h*3+1]=t.y+Math.random()*.4,this.pos[h*3+2]=t.z+(Math.random()-.5)*c,this.vel[h*3]=(Math.random()-.5)*s*2,this.vel[h*3+1]=r*(.5+Math.random()),this.vel[h*3+2]=(Math.random()-.5)*s*2;let u=.8+Math.random()*.4;this.col[h*3]=this.c.r*u,this.col[h*3+1]=this.c.g*u,this.col[h*3+2]=this.c.b*u,this.life[h]=a*(.6+Math.random()*.6),this.grav[h]=o}}update(t){for(let e=0;e<this.max;e++)if(!(this.life[e]<=0)){if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-1e5;continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Zv=new $e(1,1).rotateX(-Math.PI/2),uf;function df(i,t,e){uf??=new Cn({map:Bd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});let n=new mt(Zv,uf);n.scale.set(e+.5,1,t+.5),n.position.y=.04,i.add(n)}function Jv(i,t){let e=new Hs,n=new ue(1,32,16),s=new It(t.top),r=new It(t.bottom),a=new It(t.hemiGround),o=n.attributes.position,c=new It,l=[];for(let m=0;m<o.count;m++){let f=o.getY(m);f>=0?c.copy(r).lerp(s,Math.sqrt(f)):c.copy(a),l.push(c.r*.25,c.g*.25,c.b*.25)}n.setAttribute("color",new Bt(l,3));let h=new Cn({vertexColors:!0,side:We}),u=new ue(.1,12,8),d=new Cn({color:new It(t.sun).multiplyScalar(8)}),p=new mt(u,d);p.position.set(...t.sunDir).normalize().multiplyScalar(.85),e.add(new mt(n,h),p);let y=new Fs(i),g=y.fromScene(e,.03);y.dispose();for(let m of[n,h,u,d])m.dispose();return g}var Vr=class{constructor({renderer:t,regionId:e,vehicleId:n,colour:s,audio:r=null,hud:a=null,attract:o=!1,autopilot:c=!1,seed:l,onOver:h,forceEncounter:u=null,dusk:d=!1}){this.renderer=t,this.audio=r,this.hud=a,this.attract=o,this.arrived=!1,this.auto=c||o,this.onOver=h,this.sim=new bo({regionId:e,vehicleId:n,seed:l,forceEncounter:u});let p=this.sim.region;this.region=d?{...p,sky:{...p.sky,...p.dusk},atDusk:!0}:p,tf(d),nf(this.region.weather==="drizzle"),this.blobs=!t.shadowMap.enabled,this.road=this.sim.road,this.time=0,this.acc=0,this.shake=0,this.camIndex=0,this.mirrorOn=!o,this.labels=new Map;let y=this.region.sky,g=this.scene=new Hs;g.fog=new Za(y.fog,y.fogNear,y.fogFar),g.background=new It(y.fog),this.envRT=Jv(t,y),g.environment=this.envRT.texture,this.hemi=new ro(y.hemiSky,y.hemiGround,y.hemiI),g.add(this.hemi),this.sun=new co(y.sun,y.sunI),this.sunDir=new I(...y.sunDir).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let m=this.sun.shadow.camera;m.left=-42,m.right=42,m.top=42,m.bottom=-42,m.near=1,m.far=320,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,g.add(this.sun,this.sun.target),this.world=hf(this.road,this.region,g);let f=this.sim.vehicle;if(this.playerMesh=f.model==="tractor"?lh(s||f.colors[0]):Qs(f.model,s||f.colors[0]),this.playerMesh.rotation.order="YXZ",this.colour=s||f.colors[0],this.blobs&&df(this.playerMesh,this.player.len,this.player.wid),d){let R=new oo("#fff1d6",120,70,.5,.6,1.5);R.position.set(0,.8,this.player.len/2),R.target.position.set(0,0,this.player.len/2+20),this.playerMesh.add(R,R.target)}g.add(this.playerMesh),this.meshes=new Map,this.particles=new dh(g),this.camera=new Ye(60,1,.1,9e3),this.cam={s:this.sim.player.s-8,d:this.sim.player.d,look:new I,pos:new I},this.attractT=0,this.mirrorRT=new An(640,160),this.mirrorRT.texture.colorSpace=Ae,this.mirrorCam=new Ye(42,4,.3,600),this.hudScene=new Hs,this.hudCam=new ks(0,1,1,0,-1,1);let v=this.mirrorRT.texture;v.wrapS=ri,v.repeat.x=-1,this.mirrorFrame=new mt(new $e(1,1),new Cn({color:"#141414"})),this.mirrorGlass=new mt(new $e(1,1),new Cn({map:v})),this.mirrorGlass.position.z=.1,this.hudScene.add(this.mirrorFrame,this.mirrorGlass);let x=new $e(1,1),w=x.attributes.uv;for(let R=0;R<w.count;R++)w.setX(R,.65+.35*w.getX(R));this.doorGlass=new mt(x,new Cn({map:v})),this.doorGlass.visible=!1,this.hudScene.add(this.doorGlass),this.sim.on((R,A)=>this.onEvent(R,A)),this.resize(),this.syncAll(0),this.snapCamera()}get player(){return this.sim.player}resize(){let t=this.renderer,e=t.domElement.clientWidth||window.innerWidth,n=t.domElement.clientHeight||window.innerHeight;this.camera.aspect=e/n,this.camera.fov=e<n?75:60;let s=!this.attract&&!this.arrived&&Li[this.camIndex]==="cab"&&this.sim.vehicle.id!=="tractor";this.driverX=s&&e>n?.5+Math.min(.13,n/e*.2):.5,s?this.camera.setViewOffset(e,n,(.5-this.driverX)*e,0,e,n):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.hudCam.left=0,this.hudCam.right=e,this.hudCam.top=n,this.hudCam.bottom=0,this.hudCam.updateProjectionMatrix();let r=n<500&&e>n,a=r?e*.28:Math.min(380,e*.42),o=a/4,c=!r&&e<700?82:10;this.mirrorFrame.scale.set(a+10,o+10,1),this.mirrorFrame.position.set(e/2,n-c-o/2,0),this.mirrorGlass.scale.set(a,o,1),this.mirrorGlass.position.set(e/2,n-c-o/2,.1),this.mirrorRect={w:a,h:o,top:c};let l=Math.min(170,e*.14),h=l/1.4;this.doorMirrorRect={x:e-l-22,y:n*.62-h/2,w:l,h},this.doorGlass.scale.set(l,h,1),this.doorGlass.position.set(e-l/2-22,n*.38,.1),this.doorGlass.visible=s}onEvent(t,e){let n=this.hud,s=this.audio,r=a=>Math.max(0,1-Math.abs(a.s-this.player.s)/40);switch(t){case"spawn":this.addMesh(e);break;case"despawn":this.removeMesh(e);break;case"points":n?.points(e.pts,e.label,e.detail),s?.chime(e.pts>0);break;case"toast":n?.toast(e.text,e.kind);break;case"horn":s?.horn(this.sim.vehicle.id);break;case"baa":s?.baa(r(e));break;case"moo":s?.moo(r(e));break;case"neigh":s?.neigh(r(e));break;case"crash":s?.crash(Math.min(1,e.closing/6)),this.shake=Math.max(this.shake,Math.min(1,e.closing/4));break;case"impact":s?.thud(Math.min(1,e.strength/5)),this.shake=Math.max(this.shake,Math.min(.8,e.strength/5));break;case"scrape":{let a=e.side==="left"?1:-1,o=this.road.toWorld(this.player.s,this.player.d+a*this.player.wid*.5);this.particles.emit(o,10,e.type===0?"#3f6b2a":"#8a8478",{spread:1.2,up:1.5,life:.9});break}case"bump":s?.bump(e.strength),this.shake=Math.max(this.shake,e.strength*.5);break;case"splash":{s?.splash(Math.min(1,e.speed/8));let a=this.road.toWorld(this.player.s,this.player.d);this.particles.emit(a,40+e.speed*12,"#cfe3ea",{spread:1+e.speed*.4,up:2+e.speed*.5,life:1.2,size:2});break}case"rattle":s?.rattle(e.speed),this.shake=Math.max(this.shake,.25);break;case"waveRequest":n?.prompt(e.prompt);break;case"waveDone":case"waveExpired":n?.prompt(null);break;case"playerWave":n?.wave(),s?.whoosh();break;case"npcYield":n?.toast(`The ${e.name} pulls into a passing place for you`,"info");break;case"npcHold":n?.toast(`The ${e.name} stops and waits for you`,"info");break;case"npcPullOver":n?.toast(`The ${e.name} pulls over to let you by`,"info");break;case"npcReverse":n?.toast(`The ${e.name} backs up to a passing place for you`,"info");break;case"standoff":n?.toast("Stand-off! Someone has to give way\u2026","warn"),s?.chime(!1);break;case"finish":this.arrived=!0,this.arriveT=0,this.arriveDecel=Math.max(4,this.player.v*this.player.v/20),this.world.village.arrived=!0,this.resize(),this.onOver?.(t,e,this.sim);break;case"fail":this.onOver?.(t,e,this.sim);break}}addMesh(t){let e=sf(t,this.region);e.rotation.order="YXZ",this.blobs&&df(e,t.len,t.wid),this.scene.add(e),this.meshes.set(t,e),this.syncEntity(t,e,0)}removeMesh(t){let e=this.meshes.get(t);e&&this.scene.remove(e),this.meshes.delete(t)}badge(t,e){let n=e.userData.badge,s=t.waveT>0?"\u{1F44B}":t.shout>0?"\u{1F4A2}":null;if(!s){n&&(n.visible=!1);return}n||(n=new li(new Bn({map:jl(s),fog:!1})),n.scale.setScalar(.9),n.renderOrder=10,e.add(n),e.userData.badge=n),n.userData.emoji!==s&&(n.material.map=jl(s),n.userData.emoji=s);let r=t.kind==="npc"?t.type==="tractor"||t.type==="tractorTrailer"||t.type==="motorhome"?3.8:t.type==="horse"?3.2:2.6:t.kind==="cow"?2.3:2.4;n.position.set(0,r+Math.sin(this.time*6)*.08,0),n.visible=!0}syncEntity(t,e,n){let s=this.road,r=s.toWorld(t.s,t.d),a=r.y,o=t.d-s.leftEdge(t.s),c=-s.rightEdge(t.s)-t.d;(o>.1||c>.1)&&(a=Math.max(t.d-s.leftBound(t.s),-s.rightBound(t.s)-t.d)>.6?Math.max(this.world.terrainHeight(r.x,r.z),a-.6):a+.05),e.position.set(r.x,a,r.z),e.rotation.y=r.theta+t.ang,t.kind==="npc"&&(e.rotation.x=-Math.atan(s.grade(t.s)*Math.cos(t.ang))),e.userData.animate?.(t,n,this.time),this.badge(t,e)}syncPlayer(t){let e=this.player,n=this.road.toWorld(e.s,e.d),s=this.playerMesh,r=0;e.onVerge&&(r+=Math.sin(this.time*31)*.012*Math.min(1,Math.abs(e.v)/4)),s.position.set(n.x,n.y+r,n.z),s.rotation.y=n.theta+e.ang;let a=-Math.atan(this.road.grade(e.s)*Math.cos(e.ang))+Wt(e.longAcc*.006,-.04,.04);s.rotation.x+=(a-s.rotation.x)*Math.min(1,t*8);let o=Wt(-e.latAcc*.01,-.06,.06);s.rotation.z+=(o-s.rotation.z)*Math.min(1,t*6),s.userData.animate?.({v:e.v,flashT:0,anim:0},t,this.time),this.playerWorld=n}syncAll(t){this.syncPlayer(t);for(let[e,n]of this.meshes)this.syncEntity(e,n,t)}cycleCamera(){return this.camIndex=(this.camIndex+1)%Li.length,this.resize(),this.snapCamera(),Li[this.camIndex]}snapCamera(){this.cam.s=this.player.s-8,this.cam.d=this.player.d,this.updateCamera(1,!0)}updateCamera(t,e=!1){let n=this.player,s=this.road,r=this.sim.vehicle,a=s.toWorld(n.s,n.d),o=a.theta+n.ang,c=Math.sin(o),l=Math.cos(o),h=this.attract?this.attractMode():Li[this.camIndex],u=e?1:1-Math.exp(-t*5),d=new I,p=new I;if(h==="cab"){let g=-l,m=c,f=r.id==="tractor"?2.55:r.height*.82;d.set(a.x+g*r.width*.22+c*(r.id==="tractor"?-.6:.05),a.y+f,a.z+m*r.width*.22+l*(r.id==="tractor"?-.6:.05));let v=Math.min(1,Math.abs(n.v)/15),x=(Math.sin(n.s*1.1)+Math.sin(n.s*1.9+1.3)+.5*Math.sin(n.s*4.3))/2.5;this.headBob=e?0:ye(this.headBob||0,x*.05*v,1-Math.exp(-t*10)),this.headLean=e?0:ye(this.headLean||0,Wt(n.latAcc*.012,-.09,.09),1-Math.exp(-t*4)),d.x+=g*this.headLean,d.z+=m*this.headLean,d.y+=this.headBob,p.set(d.x+c*20,d.y-1.2,d.z+l*20),this.cam.pos.copy(d),this.cam.look.copy(p)}else{let g=h==="high"?13:5+r.length*.5,m=h==="high"?11:r.height+1.55+(r.id==="tractor"?.6:0),f=n.s-g*Math.cos(n.ang);this.cam.s=e?f:ye(this.cam.s,f,1-Math.exp(-t*6));let v=.4,x=Wt(n.d-Math.sin(n.ang)*g*.6,-s.rightBound(this.cam.s)+v,s.leftBound(this.cam.s)-v);this.cam.d=e?x:ye(this.cam.d,x,1-Math.exp(-t*4));let w=s.toWorld(this.cam.s,this.cam.d);d.set(w.x,Math.max(w.y,a.y)+m,w.z);let R=h==="high"?6:7;if(p.set(a.x+c*R,a.y+(h==="high"?0:r.height*.55),a.z+l*R),h==="orbit"){let A=this.time*.12;d.set(a.x+Math.cos(A)*11,a.y+4.5,a.z+Math.sin(A)*11),p.set(a.x,a.y+1,a.z)}this.cam.pos.lerp(d,e?1:u),this.cam.look.lerp(p,e?1:1-Math.exp(-t*8))}if(this.arrived){this.arriveT+=t;let g=Ue(0,3,this.arriveT),m=g*2.9,f=ye(5+r.length*.5,9.3,g),v=s.toWorld(n.s-f*Math.cos(m),n.d-f*Math.sin(m)),x=s.toWorld(n.s+2*g,n.d+4*g);this.cam.pos.set(v.x,Math.max(v.y,a.y)+ye(r.height+1.55,2.4,g),v.z),this.cam.look.set(x.x,x.y+ye(r.height*.55,1.6,g),x.z)}if(this.camera.position.copy(this.cam.pos),this.shake>.01){let g=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*g,this.camera.position.y+=(Math.random()-.5)*g,this.camera.position.z+=(Math.random()-.5)*g}if(this.camera.lookAt(this.cam.look),h==="cab"&&!this.arrived&&this.camera.rotateZ(Wt(-n.latAcc*.003,-.025,.025)),h==="chase"){let g=Math.min(1,Math.abs(n.v)/r.maxSpeed),m=e?0:Wt(-n.latAcc*.004,-.03,.03)+Math.sin(this.time*1.7)*.004*g;this.camRoll=ye(this.camRoll||0,m,e?1:1-Math.exp(-t*3)),this.camera.rotateZ(this.camRoll)}this.sun.position.set(a.x+this.sunDir.x*150,a.y+this.sunDir.y*150,a.z+this.sunDir.z*150),this.sun.target.position.set(a.x+c*12,a.y,a.z+l*12);let y=r.height+.25;this.mirrorCam.position.set(a.x-c*(r.length*.2),a.y+y,a.z-l*(r.length*.2)),this.mirrorCam.lookAt(a.x-c*30,a.y+y-1.2,a.z-l*30)}attractMode(){return Math.floor(this.time/14)%3===2?"orbit":"chase"}update(t,e){t=Math.min(t,.1),this.time+=t;let n=this.sim;if(!n.over){this.acc+=t;let r=!0;for(;this.acc>=uh;){let a=this.auto?Fd(n):{...e};if(r||(a.horn=!1,a.wave=!1),n.step(uh,a),r=!1,this.acc-=uh,n.over)break}}if(this.arrived&&this.player.v>0){let r=this.player;r.v=Math.max(0,r.v-this.arriveDecel*t),r.s=Math.min(r.s+r.v*t,this.road.length-8)}if(this.syncAll(t),this.shake=Math.max(0,this.shake-t*2.5),this.updateCamera(t),this.world.update(t,this.camera,this.player.s),n.health<35&&Math.random()<t*(40-n.health)*.15){let r=this.road.toWorld(this.player.s+this.player.len*.35,this.player.d);r.y+=1,this.particles.emit(r,1,n.health<15?"#333333":"#9a9a9a",{spread:.3,up:.8,life:2.2,gravity:-.6,size:.4})}let s=Math.abs(this.player.v);if(s>5){let r=this.region.weather!=="sunny";for(this.sprayAcc=(this.sprayAcc||0)+t*(s-5)*(r?3:.5);this.sprayAcc>=1;){this.sprayAcc-=1;let a=Math.random()<.5?1:-1,o=this.road.toWorld(this.player.s-Math.sign(this.player.v)*this.player.len*.45,this.player.d+a*this.player.wid*.4);this.particles.emit(o,1,r?"#c9d3d8":"#b8ad92",{spread:.5,up:r?1.2:.5,life:r?.6:1,gravity:r?6:-.2,size:.3})}}if(this.particles.update(t),this.audio&&!this.attract){let r=this.player;this.audio.engine(Math.abs(r.v)/n.vehicle.maxSpeed,(e?.throttle||0)+(e?.brake&&r.v<.2?e.brake:0),n.vehicle.id,n.over),this.audio.scrape(n.over?0:n.scrapeLevel,n.scrapeType);let a={sheep:1/0,cow:1/0,horse:1/0,inCab:Li[this.camIndex]==="cab"};for(let o of this.sim.entities){let c=o.kind==="npc"&&o.type==="horse"?"horse":o.kind;c in a&&(a[c]=Math.min(a[c],Math.abs(o.s-r.s)))}this.audio.ambience(t,this.region.id,a);for(let o of this.world.critterEvents.splice(0))this.audio.critter(o)}this.hud&&!this.attract&&this.hud.update(n,this)}render(){let t=this.renderer;this.frame=(this.frame||0)+1,this.mirrorOn&&!this.attract&&Li[this.camIndex]!=="high"&&this.frame%2===0&&(this.playerMesh.visible=!1,t.setRenderTarget(this.mirrorRT),t.render(this.scene,this.mirrorCam),t.setRenderTarget(null),this.playerMesh.visible=!0),this.playerMesh.visible=Li[this.camIndex]!=="cab"||this.attract||this.arrived,t.autoClear=!0,t.render(this.scene,this.camera),this.mirrorOn&&!this.attract&&Li[this.camIndex]!=="high"&&(t.autoClear=!1,t.clearDepth(),t.render(this.hudScene,this.hudCam),t.autoClear=!0),this.playerMesh.visible=!0}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.mirrorRT.dispose(),this.envRT.dispose(),this.renderer.renderLists.dispose()}};var On=!1;function oe(i,t,e,n,s,r,a=1){i.beginPath(),i.arc(t,e,n,0,2*Math.PI),s&&(i.fillStyle=s,i.fill()),r&&(i.lineWidth=a,i.strokeStyle=r,i.stroke())}function ce(i,t,e,n,s,r,a){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.lineWidth=a,i.strokeStyle=r,i.stroke()}function ff(i,t,e,n,s,r){i.save(),i.translate(t,e),oe(i,0,0,74,null,"#c3c8cb",4),oe(i,0,0,70,"#0b1215","#6e797a",4),oe(i,0,0,65,null,"#32393a",2),i.fillStyle=On?"#ffcf86":"#f4efd6",i.textAlign="center",i.font="bold 10px Arial";let a=l=>(.78+1.44*l)*Math.PI,o=s===100?40:32;for(let l=0;l<=o;l++){let h=a(l/o),u=Math.cos(h),d=Math.sin(h),p=l%4===0?49:54;ce(i,u*p,d*p,u*59,d*59,l>o-4&&s===80?"#ea9953":On?"#ffcf86":"#ecf2dc",l%4===0?2.5:1),l%4===0&&i.fillText(Math.round(l*s/o),u*39,d*39+3)}let c=a(Math.min(n/s,1));ce(i,0,0,Math.cos(c)*54,Math.sin(c)*54,"#ff6f3b",3),oe(i,0,0,7,"#676c70"),i.fillText(r,0,31),i.restore()}function fh(i,t,e,n){i.beginPath(),i.roundRect(t-n/2,e,n,40,6),i.fillStyle="#0a1012",i.fill(),i.strokeStyle="#52595a",i.lineWidth=2,i.stroke();for(let s=0;s<5;s++)ce(i,t-n/2+5,e+6+s*7,t+n/2-5,e+6+s*7,"#393f40",3);ce(i,t-10,e+20,t+10,e+20,"#9a9b91",4)}function Kv(i,t,e,n,s,r){let a=e-t,o=i.createLinearGradient(0,-174,0,-143);o.addColorStop(0,"#d7e0de"),o.addColorStop(.22,r),o.addColorStop(1,"#13191a"),i.fillStyle=o,i.beginPath(),i.moveTo(t,-125),i.quadraticCurveTo(s-a*.32,-173,s,-171),i.quadraticCurveTo(s+a*.37,-171,e,-119),i.lineTo(e,0),i.lineTo(t,0),i.fill();for(let c of[-1,1]){let l=c>0,h=l?e:t,u=Math.min(a*(l?.15:.04),l?185:54),d=l?60:28,p=h-c*u,y=h+c*18,g=i.createLinearGradient(p,n,p+c*d,n-10);g.addColorStop(0,"#363c3f"),g.addColorStop(1,"#181d20"),ce(i,p,n,y,-113,"#090e10",d+12),ce(i,p,n,y,-113,g,d),ce(i,p-c*(d/2-2),n,y-c*(d/2-2),-113,"#52595b",3)}}function Qv(i,t,e,n,s){let r=e-t,a=n.region.weather==="drizzle"?n.time%2.5:9,o=a<1.1?Math.sin(a/1.1*Math.PI):0,c=Math.min(r*.3,330),l=Math.PI+.05+o*1.45,h=[t+r*.3,t+r*.66].map(u=>s(u,-184));n.wipe={sweep:o,angle:l,pivots:h,len:c*s.scale};for(let u of[t+r*.3,t+r*.66]){let d=Math.PI+.05+o*1.45,p=u+Math.cos(d)*c,y=-184+Math.sin(d)*c*.75;ce(i,u,-184,p,y,"#121517",7),ce(i,u,-184,p,y,"#3a3f42",2),oe(i,u,-184,7,"#121517")}}function jv(i,t,e,n,s){let r=n.drops||=[];if(n.region.weather==="drizzle"&&n.player.v>-1){let o=Math.min(4,Math.round(s*(14+Math.abs(n.player.v)*1.2)+Math.random()*.6));for(let c=0;c<o&&r.length<260;c++)r.push({x:Math.random()*t,y:Math.random()*e*.8,r:1.5+Math.random()*3})}let a=n.wipe;if(a&&a.sweep>0)for(let o=r.length-1;o>=0;o--){let c=r[o];for(let l of a.pivots){let h=c.x-l.x,u=(c.y-l.y)/.75;if(h*h+u*u>a.len*a.len)continue;let d=Math.atan2(u,h);if(d<0&&(d+=Math.PI*2),d>=Math.PI&&d<=a.angle){r.splice(o,1);break}}}for(let o of r)i.fillStyle="rgba(225,235,245,0.32)",i.beginPath(),i.arc(o.x,o.y,o.r,0,Math.PI*2),i.fill(),i.fillStyle="rgba(40,50,60,0.25)",i.beginPath(),i.arc(o.x,o.y+o.r*.35,o.r*.7,0,Math.PI),i.fill()}function t1(i,t,e,n){let s=n.mirrorRect,r=Math.max(4,s.top-2),a=Math.max(r+30,e*.14),o=i.createLinearGradient(0,0,0,a);o.addColorStop(0,"#4b4741"),o.addColorStop(1,"#2c2a27"),i.fillStyle=o,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.closePath(),i.fill(),On&&(i.fillStyle="rgba(6,8,18,0.55)",i.fill()),i.strokeStyle="#1b1a18",i.lineWidth=3,i.beginPath(),i.moveTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.stroke();for(let[c,l]of[[.06,.36],[.64,.94]])i.fillStyle="#3a3733",i.beginPath(),i.roundRect(t*c,r+2,t*(l-c),Math.max(8,(a-r)*.35),6),i.fill();i.fillStyle="#1c1d1e",i.beginPath(),i.roundRect(t/2-14,0,28,s.top+2,4),i.fill()}var ae=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.round(Math.min(255,s*t));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`};function e1(i,t,e){i.fillStyle=e,i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()}function gf(i,t,e=!1){let n=-t*3.6,s=On?.5:1,r=e?Nn:di,a=e?xf:yf,o=ae(e?"#c99a3e":"#6b4a35",s),c=ae(e?"#e2b860":"#8a6248",s),l=ae(e?"#8c6626":"#3e2a1c",s),h=ae(e?"#4a3612":"#24170f",s),u=ae(e?"#4a4c2e":"#2f3f55",s),d=ae(e?"#66683f":"#41577a",s),p=ae(e?"#2c2e1a":"#1b2431",s);for(let y of[-1,1]){let g=y*.72+n,m=Math.sin(g)*r,f=a-Math.cos(g)*r,v=Math.cos(g),x=Math.sin(g),w=(j,gt)=>[m+j*v+gt*x,f+j*x-gt*v],[R,A]=w(0,40),E=y*560,L=460,M=E-R,S=L-A,D=Math.hypot(M,S),G=-S/D,st=M/D,U=(j,gt,St,Rt,F=0)=>{let q=(V,W,T)=>[R+M*V+G*(T*W+F),A+S*V+st*(T*W+F)];return[q(St,j,1),q(Rt,gt,1),q(Rt,gt,-1),q(St,j,-1)]},k=(j,gt)=>[R+M*j+G*gt,A+S*j+st*gt],Y=j=>30+40*j,at=k(.5,0),ot=i.createLinearGradient(at[0]+G*50*y,at[1]+st*50*y,at[0]-G*50*y,at[1]-st*50*y);ot.addColorStop(0,d),ot.addColorStop(.45,u),ot.addColorStop(1,p),i.fillStyle=ot,i.beginPath();let tt=k(.04,Y(.04));i.moveTo(tt[0],tt[1]);let dt=k(.5,Y(.5)+8),ht=k(1,Y(1));i.quadraticCurveTo(dt[0],dt[1],ht[0],ht[1]),tt=k(1,-Y(1)),i.lineTo(tt[0],tt[1]),dt=k(.5,-Y(.5)-8),ht=k(.04,-Y(.04)),i.quadraticCurveTo(dt[0],dt[1],ht[0],ht[1]),i.closePath(),i.fill(),i.strokeStyle=ae("#121922",s),i.lineWidth=2,i.stroke();for(let[j,gt,St]of[[.2,-8,18],[.3,10,22],[.42,-4,26]]){let[Rt,F]=k(j,gt-St/2),[q,V]=k(j+.03,gt+St/2);ce(i,Rt,F,q,V,p,2.5)}e1(i,U(32,35,.02,.09),p),i.save(),i.translate(m,f),i.rotate(g),i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(y*6,10,46,20,0,0,Math.PI*2),i.fill();let bt=i.createLinearGradient(0,-6,0,20);bt.addColorStop(0,o),bt.addColorStop(1,l);for(let j=0;j<4;j++){let gt=y*(-26+j*17)+y*4;i.fillStyle=bt,i.beginPath(),i.roundRect(gt-8,-12,16,31-Math.abs(j-1.5)*3,[4,4,8,8]),i.fill(),i.strokeStyle=h,i.lineWidth=1.5,i.stroke()}i.fillStyle=o,i.beginPath(),i.ellipse(-y*34,4,10,15,y*.5,0,Math.PI*2),i.fill(),i.strokeStyle=h,i.lineWidth=1.5,i.stroke(),i.fillStyle=c,i.beginPath(),i.ellipse(-y*36,0,4,7,y*.5,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(-34,-14);for(let j=0;j<4;j++){let gt=-34+j*17,St=gt+17;i.quadraticCurveTo((gt+St)/2,-4,St,-14)}i.bezierCurveTo(44,-30,30,-52,10,-54),i.lineTo(-10,-54),i.bezierCurveTo(-30,-52,-44,-30,-34,-14),i.closePath();let K=i.createLinearGradient(0,-54,0,-6);K.addColorStop(0,l),K.addColorStop(.6,o),K.addColorStop(1,c),i.fillStyle=K,i.fill(),i.strokeStyle=h,i.lineWidth=2,i.stroke();for(let j=0;j<3;j++)ce(i,-12+j*12,-40,-17+j*17,-16,ae("#5b3f2c",s),2);i.fillStyle=l,i.beginPath(),i.roundRect(-22,-53,44,9,4),i.fill(),oe(i,y*12,-48.5,3.2,ae("#c9b48a",s),h,1),i.restore()}}function n1(i,t){i.fillStyle="#1d2022",i.beginPath(),i.moveTo(t-120,10),i.lineTo(t-70,-250),i.lineTo(t+30,-290),i.lineTo(t+30,10),i.fill(),ce(i,t-70,-250,t+30,-290,"#55595b",6),i.fillStyle="#2c3033",i.beginPath(),i.moveTo(t-100,10),i.lineTo(t-62,-200),i.lineTo(t+30,-232),i.lineTo(t+30,10),i.fill(),ce(i,t-80,-120,t-20,-136,"#7d8285",10)}function pf(i,t,e,n,s,r){i.save(),i.translate(t,e),oe(i,0,0,29,"#0b1215","#c3c8cb",3),i.fillStyle="#f4efd6",i.font="bold 8px Arial",i.textAlign="center";for(let o=0;o<=4;o++){let c=(.8+.4*(o/4))*Math.PI;ce(i,Math.cos(c)*20,Math.sin(c)*20,Math.cos(c)*25,Math.sin(c)*25,o===r?"#ea9953":"#ecf2dc",1.5)}i.fillText(s,0,14);let a=(.8+.4*Math.min(1,Math.max(0,n)))*Math.PI;ce(i,0,0,Math.cos(a)*22,Math.sin(a)*22,"#ff6f3b",2.5),oe(i,0,0,4,"#676c70"),i.restore()}function i1(i,t,e){i.fillStyle="#0d1214",i.beginPath(),i.roundRect(t-92,e,184,30,5),i.fill(),i.strokeStyle="#4c5254",i.lineWidth=2,i.stroke(),i.fillStyle="#2a1d0c",i.fillRect(t-40,e+6,80,18),i.fillStyle="#ffb347",i.font="bold 13px monospace",i.textAlign="center",i.fillText("FM 93.5",t,e+20);for(let n of[-1,1])oe(i,t+n*66,e+15,10,"#272d30","#8a9092",2)}function s1(i,t,e,n){for(let s=0;s<n;s++)i.fillStyle="#0f1416",i.beginPath(),i.roundRect(t+s*30,e,22,30,4),i.fill(),i.fillStyle="#2b3235",i.beginPath(),i.roundRect(t+s*30+3,e+3+s%2*10,16,14,3),i.fill()}function Lo(i,t){On&&(i.shadowColor="rgba(255,170,80,0.85)",i.shadowBlur=14),t(),i.shadowBlur=0}var di=250,yf=62;function r1(i,t,e,n){let s=On?.5:1,r=n.v<-.2?.32:n.v>.2?-.22:0;e.gearLean=(e.gearLean||0)+(r-(e.gearLean||0))*.15,e.handbrake=(e.handbrake||0)+((Math.abs(n.v)<.3?1:0)-(e.handbrake||0))*.12,i.save(),i.translate(t-150,95+(1-e.handbrake)*45),i.rotate(.95),i.fillStyle=ae("#1a1d1f",s),i.beginPath(),i.roundRect(-14,-125,28,130,13),i.fill(),i.fillStyle=ae("#2f3538",s),i.beginPath(),i.roundRect(-8,-119,8,110,4),i.fill(),oe(i,0,-122,7,ae("#b8bdbf",s),ae("#5c6264",s),2),i.restore(),i.fillStyle=ae("#151819",s),i.beginPath(),i.moveTo(t-70,60),i.quadraticCurveTo(t-34,26,t-18,4),i.lineTo(t+18,4),i.quadraticCurveTo(t+34,26,t+70,60),i.fill(),ce(i,t-24,14,t+24,14,ae("#272c2e",s),3),i.save(),i.translate(t,6),i.rotate(e.gearLean),oe(i,0,0,9,ae("#8d9395",s),null),ce(i,0,0,0,-16,ae("#9aa0a2",s),8);let a=i.createRadialGradient(-7,-42,3,0,-34,22);a.addColorStop(0,ae("#5d6366",s)),a.addColorStop(1,ae("#0d0f10",s)),oe(i,0,-34,20,a,ae("#050607",s),2),i.lineWidth=1.5,i.strokeStyle=ae("#c9cdce",s),i.beginPath();for(let o of[-8,0,8])i.moveTo(o,-41),i.lineTo(o,-28);i.moveTo(-8,-34.5),i.lineTo(8,-34.5),i.stroke(),i.restore()}function a1(i,t,e,n){let s=n.sim,r=s.player,a=Math.abs(r.v)*2.23694,o=e>t,c=o?Math.min(e/740,t/640):Math.min(e/740,t/1160),l=e-(o&&n.touchH||0),h=-t*n.driverX/c,u=h+t/c,d=s.vehicle.id!=="tractor";On=!!n.region.atDusk;let p=d?Math.max(h+165,-403):0;i.save(),i.translate(t*n.driverX,l+Math.min(5,r.longAcc)*c*.8-(n.headBob||0)*600*c),i.scale(c,c),d&&Kv(i,h,u,-e/c-24,p,n.colour);let y=t*n.driverX,g=l+Math.min(5,r.longAcc)*c*.8-(n.headBob||0)*600*c,m=Object.assign((x,w)=>({x:y+x*c,y:g+w*c}),{scale:c});d&&Qv(i,h,u,n,m);let f=i.createLinearGradient(0,-173,0,-10);if(f.addColorStop(0,"#414749"),f.addColorStop(.36,"#202427"),f.addColorStop(1,"#0a0f10"),i.fillStyle=f,i.beginPath(),i.moveTo(h,10+(e-l)/c),i.lineTo(h,-124),i.quadraticCurveTo(p,-178,u,-124),i.lineTo(u,10+(e-l)/c),i.fill(),On&&(i.fillStyle="rgba(6,8,18,0.5)",i.fill()),ce(i,h,-70,u,-70,"#898678",4),d&&(i.beginPath(),i.moveTo(h,-124),i.quadraticCurveTo(p,-178,u,-124),i.lineWidth=9,i.strokeStyle=n.colour,i.stroke(),n1(i,u)),d){for(let x of[-1,1])fh(i,p+x*81,-127,109);i.fillStyle="#12181a",i.beginPath(),i.roundRect(p-17,-125,34,36,6),i.fill(),i.beginPath(),i.moveTo(p,-118),i.lineTo(p+11,-99),i.lineTo(p-11,-99),i.closePath(),i.strokeStyle="#e65846",i.lineWidth=3,i.stroke(),Lo(i,()=>i1(i,p,-86)),i.fillStyle="#080e10",i.beginPath(),i.roundRect(p-130,-57,260,60,8),i.fill();for(let x of[-1,1]){let w=p+x*100-(x<0?8:0);oe(i,w,-26,18,"#262d30","#707572",3),ce(i,w,-41,w,-33,"#efcf8e",2)}i.fillStyle="#182824",i.fillRect(p-86,-43,112,34),i.fillStyle="#ffc879",i.font="bold 18px monospace",i.textAlign="center",i.fillText(Math.floor(s.time/60)+":"+String(Math.floor(s.time%60)).padStart(2,"0"),p-30,-20)}else fh(i,-319,-124,110);fh(i,Math.min(360,u-60),-124,96),i.fillStyle="#14191a",i.beginPath(),i.roundRect(-206,-187,412,240,69),i.fill(),Lo(i,()=>{ff(i,-88,-100,a,80,"MPH"),ff(i,88,-100,s.health,100,"CAR %")});let v=Math.min(1,r.s/s.road.length);Lo(i,()=>{pf(i,-252,-112,.85-.5*v,"FUEL",0),pf(i,252,-112,Math.min(.5,s.time/60),"TEMP",4)}),d&&s1(i,Math.min(300,u-150),-66,4),i.textAlign="center",i.fillStyle="#ffcf70",i.font="bold 18px monospace",i.fillText(r.v<-.2?"R":r.v>.2?"D":"N",0,-118),d&&r1(i,p+62,n,r),(n.handbrake||0)>.5&&(i.save(),i.shadowColor="#ff3b2f",i.shadowBlur=10,oe(i,0,-92,9,null,"#ff4a3a",2.5),i.fillStyle="#ff4a3a",i.font="bold 12px sans-serif",i.fillText("!",0,-88),i.restore()),i.save(),i.translate(0,yf),i.rotate(-r.steer*3.6),oe(i,0,0,di,null,"#0c0b0a",50),oe(i,0,0,di,null,"#2b2420",40),oe(i,0,0,di+8,null,"#3d342e",10),i.setLineDash([9,7]),oe(i,0,0,di-6,null,"#6b5a4c",2),i.setLineDash([]),ce(i,0,-di-18,0,-di+16,"#e4b968",8);for(let x of[-1,1])ce(i,x*(di-4),-34,0,0,"#0b0f10",46),ce(i,x*(di-20),-36,0,0,"#72787a",5);oe(i,0,0,76,"#202526","#101617",6),oe(i,0,-17,21,"#15191a","#888f91",2),i.restore(),gf(i,r.steer),i.restore()}var Nn=215,xf=70;function mf(i,t,e,n,s,r,a,o){i.save(),i.translate(t,e),oe(i,0,0,n+4,"#111","#2a2d2c",3),oe(i,0,0,n,On?"#e9d9a8":"#f2f0e6",null);let c=h=>(.75+1.5*h)*Math.PI;i.fillStyle="#16191a",i.textAlign="center",i.font=`bold ${Math.round(n*.2)}px Arial`;for(let h=0;h<=r;h+=o/2){let u=c(h/r),d=Math.cos(u),p=Math.sin(u),y=Math.abs(h%o)<1e-6;ce(i,d*n*(y?.74:.82),p*n*(y?.74:.82),d*n*.9,p*n*.9,h>r*.85?"#c8261f":"#16191a",y?2.5:1.2),y&&i.fillText(String(h),d*n*.56,p*n*.56+n*.07)}i.font=`bold ${Math.round(n*.15)}px Arial`,i.fillText(a,0,-n*.22);let l=c(Math.min(s/r,1));ce(i,0,0,Math.cos(l)*n*.82,Math.sin(l)*n*.82,"#e0461f",3),oe(i,0,0,n*.1,"#16191a"),i.restore()}function Po(i,t,e,n,s,r){ce(i,t,e,n,s,"#3a3e40",9),ce(i,t-2,e,n-2,s,"#8d9496",2),oe(i,n,s,15,r,"#111",2),oe(i,n-4,s-5,4,"rgba(255,255,255,0.45)")}function o1(i,t,e,n){let s=n.sim,r=s.player,a=Math.abs(r.v)*2.23694;On=!!n.region.atDusk;let o=On?.55:1,c=ae(n.colour.startsWith("#")?n.colour:"#3d7a3a",o),l=ae(n.colour.startsWith("#")?n.colour:"#3d7a3a",1.35*o),h=ae(n.colour.startsWith("#")?n.colour:"#3d7a3a",.6*o),u=e>t,d=u?Math.min(e/740,t/600):Math.min(e/740,t/1160),p=e-(u&&n.touchH||0),y=-t/2/d,g=-y,m=-p/d,f=p+Math.min(5,r.longAcc)*d*.8-(n.headBob||0)*600*d;i.save(),i.translate(t/2,f),i.scale(d,d);let v=m*.47,x=-150,w=i.createLinearGradient(0,v,0,x);w.addColorStop(0,l),w.addColorStop(1,h),i.fillStyle=w,i.beginPath(),i.moveTo(-200,x),i.lineTo(-62,v+8),i.quadraticCurveTo(0,v-6,62,v+8),i.lineTo(200,x),i.closePath(),i.fill(),ce(i,0,v,0,x,ae("#ffffff",.25*o+.1),3);for(let E=1;E<6;E++){let L=E/6,M=v+(x-v)*L,S=62+138*L;for(let D of[-1,1])ce(i,D*(S-8),M,D*(S-8-24*L),M,h,3)}let R=x+(v-x)*.55;i.fillStyle=ae("#1c1f20",o),i.fillRect(-120,R-70,18,72),oe(i,-111,R-78,16,ae("#2b2f30",o),ae("#111",o),2),i.fillStyle=ae("#151718",o),i.fillRect(92,m*.62,16,R-m*.62+4),i.save(),i.translate(108,m*.62),i.rotate(-.5-Math.min(.5,a/50)),i.fillRect(-20,-4,22,5),i.restore(),i.fillStyle="#121414",i.fillRect(y,m,34,-m+10),i.fillRect(g-34,m,34,-m+10),ce(i,y+34,m*.45,y+120,m*.45,"#121414",10),i.fillStyle=ae("#3b3f3d",o),i.fillRect(y,m,g-y,46),ce(i,y,m+46,g,m+46,"#121414",6),i.fillStyle=ae("#262a29",o),i.beginPath(),i.moveTo(y,10+(e-p)/d),i.lineTo(y,-110),i.lineTo(-200,x),i.lineTo(200,x),i.lineTo(g,-110),i.lineTo(g,10+(e-p)/d),i.fill(),ce(i,-200,x,200,x,"#121414",5),i.fillStyle=c,i.beginPath(),i.roundRect(-170,-255,340,110,26),i.fill(),i.fillStyle=ae("#1a1d1d",o),i.beginPath(),i.roundRect(-158,-246,316,92,20),i.fill(),Lo(i,()=>{mf(i,-78,-200,40,8+Math.min(17,a*.7),25,"RPM\xD7100",5),mf(i,78,-200,40,a,30,"MPH",10)}),[["#ff4a3a",(n.handbrake||0)>.5],["#ffb12e",s.health<50],["#46d36a",r.v>.2]].forEach(([E,L],M)=>oe(i,0,-232+M*20,6,L?E:"#2c3132","#0c0e0e",1.5)),n.handbrake=(n.handbrake||0)+((Math.abs(r.v)<.3?1:0)-(n.handbrake||0))*.12,i.fillStyle="#ffcf70",i.font="bold 15px monospace",i.textAlign="center",i.fillText(r.v<-.2?"R":r.v>.2?"F":"N",0,-162),u||(Po(i,y+150,40,y+190,-70,"#1b1d1e"),Po(i,g-150,40,g-210,-90,"#c8261f"),Po(i,g-115,40,g-160,-60,"#e2b41e"),Po(i,g-85,40,g-110,-36,"#1b1d1e")),i.fillStyle="#151718",i.fillRect(-26,-150,52,170),i.save(),i.translate(0,xf),i.rotate(-r.steer*3.6),oe(i,0,0,Nn,null,"#0b0c0c",24),oe(i,0,0,Nn-4,null,"#2a2d2e",8);for(let E of[Math.PI/2,Math.PI*1.17,Math.PI*1.83])ce(i,0,0,Math.cos(E)*Nn,Math.sin(E)*Nn,"#0b0c0c",18),ce(i,0,0,Math.cos(E)*(Nn-10),Math.sin(E)*(Nn-10),"#2a2d2e",4);oe(i,0,0,44,"#111314","#2a2d2e",4),oe(i,0,0,20,c),oe(i,Math.cos(.35)*Nn,Math.sin(.35)*Nn,17,"#151718","#3d4244",3),oe(i,Math.cos(.35)*Nn-5,Math.sin(.35)*Nn-6,5,"rgba(255,255,255,0.35)"),i.restore(),gf(i,r.steer,!0),i.restore()}function vf(i,t){let e=t.camIndex===1&&!t.arrived&&!t.attract;if(i.hidden=!e,i.parentElement.classList.toggle("cab",e),!e)return;let n=innerWidth,s=innerHeight,r=Math.min(1.5,devicePixelRatio);(i.width!==Math.round(n*r)||i.height!==Math.round(s*r))&&(i.width=Math.round(n*r),i.height=Math.round(s*r),t.touchH=document.getElementById("touch")?.offsetHeight||0);let a=i.getContext("2d");a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,s);let o=performance.now(),c=Math.min(.1,(o-(t.dropT||o))/1e3);t.dropT=o,t.sim.vehicle.id!=="tractor"&&jv(a,n,s,t,c),t.sim.vehicle.id!=="tractor"&&t1(a,n,s,t),t.sim.vehicle.id==="tractor"?o1(a,n,s,t):a1(a,n,s,t),t.doorGlass.visible&&t.mirrorOn&&c1(a,n,t.doorMirrorRect,t.colour)}function c1(i,t,e,n){i.fillStyle="#1b1f21",i.beginPath(),i.moveTo(e.x+e.w,e.y+e.h*.55),i.lineTo(t,e.y+e.h*.4),i.lineTo(t,e.y+e.h*.95),i.lineTo(e.x+e.w,e.y+e.h*.85),i.fill(),i.fillStyle=n,i.beginPath(),i.roundRect(e.x-9,e.y-9,e.w+18,e.h+18,14),i.fill(),i.globalCompositeOperation="destination-out",i.beginPath(),i.roundRect(e.x,e.y,e.w,e.h,8),i.fill(),i.globalCompositeOperation="source-over"}var Ee=i=>document.getElementById(i),tr=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Io=class{constructor(){this.root=Ee("hud"),this.instruments=Ee("instruments"),this.el={score:Ee("hud-score"),streak:Ee("hud-streak"),speed:Ee("hud-speed"),gear:Ee("hud-gear"),advisory:Ee("hud-advisory"),health:Ee("hud-health"),healthPct:Ee("hud-health-pct"),dest:Ee("hud-dest"),bar:Ee("hud-progress-fill"),car:Ee("hud-progress-car"),dist:Ee("hud-dist"),time:Ee("hud-time"),toasts:Ee("toasts"),hint:Ee("hint"),hintIcon:Ee("hint-icon"),hintText:Ee("hint-text"),prompt:Ee("prompt"),promptText:Ee("prompt-text"),promptBar:Ee("prompt-bar"),hand:Ee("wave-hand"),banner:Ee("banner"),map:Ee("minimap"),cam:Ee("hud-cam")},this.ctx=this.el.map.getContext("2d"),this.hintsOn=!0,this.last={},this.frame=0}show(t){this.root.hidden=!t}reset(t){this.el.toasts.innerHTML="",this.prompt(null),this.el.dest.textContent=t.region.destination,this.last={},this.banner(t.region.title,t.region.goal)}set(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}banner(t,e){let n=this.el.banner;n.innerHTML='<div class="banner-title"></div><div class="banner-sub"></div>',n.firstChild.textContent=t,n.lastChild.textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}update(t,e){this.frame++,vf(this.instruments,e);let n=t.player,s=Math.round(Math.abs(n.v)*2.23694);this.set("score",this.el.score,t.score.total.toLocaleString("en-GB")),this.set("streak",this.el.streak,`Courtesy \xD7${(t.score.mult*t.score.streakMult).toFixed(2)}`),this.set("speed",this.el.speed,String(s)),this.set("gear",this.el.gear,n.v<-.2?"R":Math.abs(n.v)<.2?"N":"D");let r=Math.round(t.advisory*2.23694/5)*5;this.set("adv",this.el.advisory,String(r));let a=Math.abs(n.v)>t.advisory*1.12+1.5;this.last.over!==a&&(this.last.over=a,this.el.speed.parentElement.classList.toggle("over",a));let o=Math.round(t.health);this.last.hp!==o&&(this.last.hp=o,this.el.health.style.width=`${o}%`,this.el.health.style.background=o>60?"var(--good)":o>30?"var(--warn)":"var(--bad)",this.el.healthPct.textContent=`${o}%`);let c=Math.min(1,n.s/t.road.finishS);this.el.bar.style.width=`${c*100}%`,this.el.car.style.left=`${c*100}%`;let l=Math.max(0,t.road.finishS-n.s);this.set("dist",this.el.dist,l>400?`${(l/1609).toFixed(1)} mi to go`:`${Math.round(l/.9144)} yds to go`),this.set("time",this.el.time,`${tr(t.time)} / ${tr(t.region.targetTime)}`),this.last.late!==t.time>t.region.targetTime&&(this.last.late=t.time>t.region.targetTime,this.el.time.classList.toggle("late",this.last.late));let h=this.hintsOn?t.currentHint():null,u=h?h.text:"";if(this.last.hint!==u&&(this.last.hint=u,this.el.hint.classList.toggle("show",!!h),this.el.hint.classList.toggle("urgent",!!h?.urgent),h&&(this.el.hintIcon.textContent=h.icon||"\u2139\uFE0F",this.el.hintText.textContent=h.text)),t.waveWindow){let d=Math.max(0,t.waveWindow.until-t.time)/4.5;this.el.promptBar.style.transform=`scaleX(${d})`}this.drawMap(t,e)}points(t,e,n){this.toast(`${e}${n?" "+n:""}`,t>=0?"good":"bad",t)}toast(t,e="info",n=null){let s=this.el.toasts,r=document.createElement("div");if(r.className=`toast ${e}`,n!==null){let o=document.createElement("b");o.textContent=(n>0?"+":"")+n,r.appendChild(o)}let a=document.createElement("span");for(a.textContent=t,r.appendChild(a),s.prepend(r);s.children.length>5;)s.lastChild.remove();setTimeout(()=>r.classList.add("out"),e==="info"?3600:2600),setTimeout(()=>r.remove(),e==="info"?4200:3200)}prompt(t){let e=this.el.prompt;if(!t){e.classList.remove("show");return}this.el.promptText.textContent=t,this.el.promptBar.style.transform="scaleX(1)",e.classList.add("show")}wave(){let t=this.el.hand;t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}camLabel(t){let e=this.el.cam;e.textContent={chase:"Chase cam",cab:"Driver\u2019s seat",high:"High cam"}[t]||t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}drawMap(t,e){if(this.frame%2)return;let n=this.el.map,s=Math.min(2,window.devicePixelRatio||1),r=n.clientWidth,a=n.clientHeight;if(!r)return;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));let o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a);let c=t.road,l=t.player,h=c.toWorld(l.s,l.d),u=h.theta+l.ang,d=Math.sin(u),p=Math.cos(u),y=75,g=a*.5/y,m=r/2,f=a*.68,v=(E,L)=>{let M=E-h.x,S=L-h.z,D=M*d+S*p,G=-M*p+S*d;return[m+G*g,f-D*g]},x={},w=E=>{let L=[];for(let M=l.s-y*.6;M<=l.s+y*1.3;M+=2){if(M<0||M>c.length)continue;let S=E>0?c.leftEdge(M):-c.rightEdge(M);c.toWorld(M,S,x),L.push(v(x.x,x.z))}return L},R=w(1),A=w(-1);o.beginPath(),R.forEach(([E,L],M)=>M?o.lineTo(E,L):o.moveTo(E,L));for(let E=A.length-1;E>=0;E--)o.lineTo(A[E][0],A[E][1]);o.closePath(),o.fillStyle="rgba(70,70,74,0.95)",o.strokeStyle="rgba(255,255,255,0.35)",o.lineWidth=3,o.stroke(),o.fill(),o.font="700 9px Overpass, sans-serif",o.textAlign="center",o.textBaseline="middle";for(let E of c.passingPlaces){if(E.mid<l.s-y*.6||E.mid>l.s+y*1.3)continue;c.toWorld(E.mid,E.side*(c.baseHalf(E.mid)+E.extra*1.6),x);let[L,M]=v(x.x,x.z);o.fillStyle="#ffffff",o.beginPath(),o.moveTo(L,M-6),o.lineTo(L+6,M),o.lineTo(L,M+6),o.lineTo(L-6,M),o.closePath(),o.fill(),o.fillStyle="#111",o.fillText("P",L,M+.5)}for(let E of t.entities){if(Math.abs(E.s-l.s)>y*1.3)continue;c.toWorld(E.s,E.d,x);let[L,M]=v(x.x,x.z),S=E.kind==="npc"?E.category==="vehicle"?"#ff6b4a":"#ffd23f":E.kind==="sheep"?"#f4f1e8":E.kind==="cow"?"#c98b5a":E.kind==="person"?"#ffd23f":"#bbbbbb",D=E.kind==="npc"&&E.category==="vehicle"?3.6:2.4;o.fillStyle=S,o.beginPath(),o.arc(L,M,D,0,Math.PI*2),o.fill()}o.save(),o.translate(m,f),o.fillStyle="#4ad66d",o.strokeStyle="#0b2a14",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,6),o.lineTo(0,3),o.lineTo(-5,6),o.closePath(),o.fill(),o.stroke(),o.restore()}};var _f={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"handbrake",KeyH:"horn",KeyT:"wave",KeyC:"camera",KeyV:"mirror",KeyM:"mute",KeyP:"pause",Escape:"pause",KeyJ:"hints"},Do=["horn","wave","camera","mirror","mute","pause","hints"],Uo=class{constructor(){this.held=new Set,this.edges=new Set,this.touch=new Set,this.steerAxis=0,this.enabled=!0,window.addEventListener("keydown",t=>{let e=_f[t.code];e&&(t.target&&/input|textarea|select/i.test(t.target.tagName)||(t.preventDefault(),!this.held.has(e)&&Do.includes(e)&&this.edges.add(e),this.held.add(e)))}),window.addEventListener("keyup",t=>{let e=_f[t.code];e&&this.held.delete(e)}),window.addEventListener("blur",()=>this.held.clear())}bindTouch(t){let e=new Map,n=()=>{this.touch=new Set(e.values());for(let r of t.querySelectorAll("[data-act]"))r.classList.toggle("down",this.touch.has(r.dataset.act))};t.addEventListener("pointerdown",r=>{let a=r.target.closest?.("[data-act]");if(!a)return;r.preventDefault(),a.setPointerCapture?.(r.pointerId);let o=a.dataset.act;Do.includes(o)&&this.edges.add(o),e.set(r.pointerId,o),n()}),t.addEventListener("pointermove",r=>{let a=e.get(r.pointerId);if(!a||Do.includes(a))return;let o=document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")?.dataset.act;o&&o!==a&&!Do.includes(o)&&(e.set(r.pointerId,o),n())});let s=r=>e.delete(r.pointerId)&&n();for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,s);t.addEventListener("touchstart",r=>r.target.closest?.("[data-act]")&&r.preventDefault(),{passive:!1});for(let r of["contextmenu","selectstart"])t.addEventListener(r,a=>a.preventDefault());window.addEventListener("blur",()=>{e.clear(),n()})}is(t){return this.held.has(t)||this.touch.has(t)}read(){let t=(this.is("left")?1:0)-(this.is("right")?1:0),e=this.is("up")?1:0,n=this.is("down")?1:0,s=this.is("handbrake"),r=[];try{r=navigator.getGamepads?navigator.getGamepads():[]}catch{r=[]}for(let o of r){if(!o)continue;let c=o.axes[0]||0;Math.abs(c)>.15&&(t=-c);let l=o.buttons[7]?.value||0,h=o.buttons[6]?.value||0;l>.05&&(e=l),h>.05&&(n=h),o.buttons[0]?.pressed&&(s=!0);let u={2:"horn",3:"wave",4:"camera",9:"pause"};for(let[d,p]of Object.entries(u)){let y=o.buttons[d]?.pressed,g="gp"+d;y&&!this.held.has(g)&&this.edges.add(p),y?this.held.add(g):this.held.delete(g)}}let a={steer:t,throttle:e,brake:n,handbrake:s,horn:this.edges.has("horn"),wave:this.edges.has("wave"),camera:this.edges.has("camera"),mirror:this.edges.has("mirror"),mute:this.edges.has("mute"),pause:this.edges.has("pause"),hints:this.edges.has("hints")};return this.edges.clear(),a}};var No=class{constructor(){this.ctx=null,this.muted=!1,this.volume=.7,this.birdT=2,this.callT=6}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;let n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);let s=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,s,e.sampleRate);let r=this.noiseBuf.getChannelData(0),a=0;for(let o=0;o<s;o++){let c=Math.random()*2-1;a=.98*a+.02*c,r[o]=c*.6+a*3}this.engOsc1=e.createOscillator(),this.engOsc2=e.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.chug=e.createGain(),this.chug.gain.value=1,this.chugLfo=e.createOscillator(),this.chugDepth=e.createGain(),this.chugDepth.gain.value=0,this.chugLfo.connect(this.chugDepth).connect(this.chug.gain),this.engOsc1.connect(this.engFilter),this.engOsc2.connect(this.engFilter),this.engFilter.connect(this.chug).connect(this.engGain).connect(this.master),this.engOsc1.start(),this.engOsc2.start(),this.chugLfo.start(),this.scrapeLeaves=this.loopNoise("highpass",2400,.7),this.scrapeStone=this.loopNoise("bandpass",700,1.5),this.windLoop=this.loopNoise("lowpass",380,.5),this.rainLoop=this.loopNoise("highpass",5e3,.4)}loopNoise(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let a=s.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;let o=s.createGain();return o.gain.value=0,r.connect(a).connect(o).connect(this.master),r.start(),{g:o,f:a}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}get t(){return this.ctx.currentTime}engine(t,e,n,s){if(!this.ctx)return;let r=this.t,a;if(n==="tractor")a=32+t*38+e*6,this.chugLfo.frequency.setTargetAtTime(a/2,r,.1),this.chugDepth.gain.setTargetAtTime(.55,r,.1);else{let l=Math.min(4,Math.floor(t*5*1.15));a=46+(t*5*1.15-l)*62+l*7+e*8,this.chugDepth.gain.setTargetAtTime(.08,r,.1),this.chugLfo.frequency.setTargetAtTime(a/2,r,.1)}this.engOsc1.frequency.setTargetAtTime(a,r,.06),this.engOsc2.frequency.setTargetAtTime(a*.501,r,.06),this.engFilter.frequency.setTargetAtTime(260+e*900+t*500,r,.08);let o=s?0:(n==="tractor"?.09:.05)+e*.03+t*.03;this.engGain.gain.setTargetAtTime(o,r,.1)}quiet(){if(!this.ctx)return;let t=this.t;for(let e of[this.engGain,this.scrapeLeaves.g,this.scrapeStone.g,this.windLoop.g,this.rainLoop.g])e.gain.setTargetAtTime(0,t,.05)}scrape(t,e){if(!this.ctx)return;let n=this.t,s=e===1||e===3;this.scrapeLeaves.g.gain.setTargetAtTime(s?0:t*.35,n,.05),this.scrapeStone.g.gain.setTargetAtTime(s?t*.5:0,n,.05)}ambience(t,e,{sheep:n=1/0,cow:s=1/0,horse:r=1/0,inCab:a=!1}={}){if(!this.ctx)return;let o=this.t;this.gust=(this.gust??.5)+(Math.random()-.5)*t*.8,this.gust=Math.min(1,Math.max(0,this.gust+(.5-this.gust)*t*.05));let c=e==="scotland"?.12:e==="wales"?.08:.04;this.windLoop.g.gain.setTargetAtTime(c*(.5+this.gust),o,.4),this.windLoop.f.frequency.setTargetAtTime(260+this.gust*520,o,.4);let l=e==="wales";if(this.rainLoop.g.gain.setTargetAtTime(l?a?.075:.05:0,o,.5),l)for(this.dropT=(this.dropT??0)-t;this.dropT<0;)this.dropT+=(a?.03:.1)*(.3+Math.random()*1.4),this.noise(.018,a?.05:.015,"bandpass",2500+Math.random()*3500,3,Math.random()*.02);if(this.birdT-=t,this.birdT<0&&(this.birdT=e==="england"?.6+Math.random()*2.5:3+Math.random()*6,e==="scotland"?this.curlew():Math.random()<.4?this.song():this.chirp()),this.callT-=t,this.callT<0){let h=Math.min(n,s,r);if(this.callT=1.5+Math.random()*3.5,h<45){let u=1-h/45;h===n?this.baa(.2+.6*u):h===s?this.moo(.2+.6*u):this.neigh(.2+.5*u)}}}song(){let t=1500+Math.random()*700,e=4+Math.floor(Math.random()*4),n=0;for(let s=0;s<e;s++){let r=t*(1+Math.floor(Math.random()*5)*.12),a=s<e-2?.12+Math.random()*.1:.05;this.tone("sine",r,a,.022,{attack:.02,glideTo:r*(.92+Math.random()*.2),vibrato:25,vibRate:30,delay:n}),n+=a+.03}}critter(t){if(this.ctx){if(t==="bird"||t==="crow"||t==="pheasant")for(let e=0;e<6;e++)this.noise(.04,t==="bird"?.025:.04,"bandpass",t==="bird"?1800:900,1.2,e*.06);if(t==="crow")for(let e=0;e<2;e++)this.tone("sawtooth",620,.22,.03,{attack:.01,filter:["bandpass",1100,4],glideTo:470,delay:.15+e*.32});else if(t==="pheasant")for(let e=0;e<2;e++)this.tone("square",900,.12,.03,{attack:.005,filter:["bandpass",1400,5],glideTo:700,delay:e*.18})}}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}tone(t,e,n,s,{attack:r=.01,filter:a=null,glideTo:o=null,vibrato:c=0,vibRate:l=6,delay:h=0}={}){if(!this.ctx)return;let u=this.ctx,d=this.t+h,p=u.createOscillator();p.type=t,p.frequency.setValueAtTime(e,d),o&&p.frequency.exponentialRampToValueAtTime(o,d+n);let y=u.createGain(),g=p;if(a){let m=u.createBiquadFilter();m.type=a[0],m.frequency.value=a[1],m.Q.value=a[2]||1,g.connect(m),g=m}if(c){let m=u.createOscillator(),f=u.createGain();m.frequency.value=l,f.gain.value=c,m.connect(f).connect(p.frequency),m.start(d),m.stop(d+n+.1)}g.connect(y).connect(this.master),this.env(y,d,r,s,n),p.start(d),p.stop(d+r+n+.05)}noise(t,e,n,s,r=1,a=0){if(!this.ctx)return;let o=this.ctx,c=this.t+a,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r;let u=o.createGain();l.connect(h).connect(u).connect(this.master),this.env(u,c,.005,e,t),l.start(c,Math.random()),l.stop(c+t+.05)}horn(t){let e=t==="tractor"?260:t==="suv"?340:400;this.tone("square",e,.35,.09,{filter:["lowpass",1800]}),this.tone("square",e*1.25,.35,.07,{filter:["lowpass",1800]})}baa(t=1){if(t<=.02)return;let e=330+Math.random()*120;this.tone("sawtooth",e,.55,.06*t,{attack:.04,filter:["bandpass",1100,2],vibrato:28,vibRate:9,glideTo:e*.85})}moo(t=1){t<=.02||this.tone("sawtooth",125,1.3,.08*t,{attack:.25,filter:["lowpass",520,3],glideTo:92,vibrato:3,vibRate:5})}neigh(t=1){t<=.02||this.tone("sawtooth",700,.9,.05*t,{attack:.03,filter:["bandpass",1400,3],vibrato:90,vibRate:14,glideTo:380})}chirp(){let t=2600+Math.random()*1800,e=2+Math.floor(Math.random()*4);for(let n=0;n<e;n++)this.tone("sine",t*(1+n%2*.12),.07,.025,{attack:.005,glideTo:t*1.3,delay:n*.11})}curlew(){this.tone("sine",1700,.9,.03,{attack:.2,glideTo:2300}),this.tone("sine",2100,.6,.025,{attack:.1,glideTo:2500,delay:.95})}crash(t){this.noise(.5+t*.4,.25+t*.35,"lowpass",1800),this.tone("sine",70,.4,.3*t+.1,{glideTo:40}),this.noise(.25,.15*t,"highpass",4e3,1,.05)}thud(t){this.tone("sine",85,.3,.2+t*.2,{glideTo:45}),this.noise(.2,.1+t*.1,"lowpass",900)}bump(t){this.tone("sine",60,.15,.08+t*.12,{glideTo:40})}splash(t){this.noise(.7+t*.6,.15+t*.25,"bandpass",1300,.8),this.noise(.4,.1+t*.1,"highpass",3500,1,.1)}rattle(t){let e=6+Math.floor(t);for(let n=0;n<e;n++)this.noise(.03,.12,"bandpass",2200,4,n*.045)}chime(t){t?(this.tone("sine",880,.18,.05),this.tone("sine",1320,.25,.04,{delay:.08})):(this.tone("triangle",330,.22,.05),this.tone("triangle",247,.3,.05,{delay:.12}))}whoosh(){this.noise(.25,.04,"bandpass",1800,1.5)}};function l1(){let i=navigator.userAgent,t=window.matchMedia?.("(pointer: coarse)").matches,e=t?Math.min(screen.width,screen.height)>=600?"Tablet":"Phone":"Computer",n=/iPhone|iPad|iPod/.test(i)||/Macintosh/.test(i)&&t?"iOS":/Android/.test(i)?"Android":/Mac OS X/.test(i)?"macOS":/Windows/.test(i)?"Windows":/CrOS/.test(i)?"ChromeOS":/Linux/.test(i)?"Linux":"other",s=/Edg\//.test(i)?"Edge":/Firefox\//.test(i)?"Firefox":/CriOS|Chrome\//.test(i)?"Chrome":/Safari\//.test(i)?"Safari":`other (${i.slice(-60)})`;return`${e}, ${n}, ${s}, ${innerWidth}\xD7${innerHeight}`}function h1(i,t,e){let n=location.hostname,s=/itch\.zone$|hwcdn\.net$|itch\.io$/.test(n)?"itch.io":n.endsWith("github.io")?"GitHub Pages":n||"local file",r=[`v${po}`,s,e];if(t){let o=Math.round(Math.min(1,Math.max(0,t.player.s/t.road.length))*100);r.push(`${t.region.title}${i.random?` (random #${i.seed})`:i.daily?` (daily ${i.route?.slice(-8)??"lane"})`:""}${i.dusk?" at dusk":""}`,t.vehicle.name,`${o}% along`,tr(t.time),`score ${Math.round(t.summary?.final??t.score.total)}`,`condition ${Math.round(t.health)}%`),t.failReason&&r.push(`ended: ${t.failReason}`)}else r.push(Gn[i.region]?.title,In[i.vehicle]?.name);r.push(l1());let a=new URL(Ki.url);return Ki.detailsEntry&&(a.searchParams.set("usp","pp_url"),a.searchParams.set(Ki.detailsEntry,r.filter(Boolean).join(" \xB7 "))),a.toString()}function er(i,t,e){for(let n of document.querySelectorAll("[data-feedback-ask]"))n.hidden=!Ki.url;for(let n of document.querySelectorAll("[data-feedback]"))n.hidden=!Ki.url,Ki.url&&(n.href=h1(i,t,e))}async function Mf(i,t,e=1e4){if(!mo.url)return null;let n=new AbortController,s=setTimeout(()=>n.abort(),e);try{let r=await fetch(`${mo.url}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:mo.key,"Content-Type":"application/json"},body:JSON.stringify(t),signal:n.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(s)}}async function ph(i,t=10){let e=await Mf("top_scores",{p_route:i,p_limit:t});return Array.isArray(e)?e:null}async function bf({name:i,route:t,vehicle:e,score:n,time:s,condition:r}){let a=await Mf("submit_score",{p_name:i,p_route:t,p_vehicle:e,p_score:Math.round(n),p_time_s:Math.round(s),p_condition:Math.round(r),p_version:po});return a&&typeof a.ok=="boolean"?a:{ok:!1,reason:"offline"}}var u1=/(fuck|shit|cunt|bitch|wank|twat|pussy|nigg|fagg|slut|whore|rapist|nazi|hitler|retard|spastic|kike|bellend|tosser|bollock|asshole|dildo|porn)/,d1=/^[A-Za-z0-9][A-Za-z0-9 _.'-]{0,14}[A-Za-z0-9.]$/;function wf(i){let t=i.trim().replace(/\s+/g," ");if(t.length<2)return"At least 2 characters, please.";if(t.length>16)return"16 characters at most.";if(!d1.test(t))return"Letters, numbers, spaces and . _ ' - only.";let e=t.toLowerCase().replace(/[013457@$]/g,n=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s"})[n]).replace(/[^a-z]/g,"");return u1.test(e)?"Let\u2019s keep it family-friendly.":null}var Ef=(i,t=new Date)=>`daily-${i}-${t.toISOString().slice(0,10).replace(/-/g,"")}`,Sf=i=>(Math.imul(+i.slice(-8),2654435761)>>>0)%999983+1;var Nt=i=>document.getElementById(i),Le=new URLSearchParams(location.search);function ko(i){let t=Nt("error");t.hidden=!1,t.textContent=String(i).slice(0,800)}window.addEventListener("error",i=>ko(i.error?.stack||i.message));window.addEventListener("unhandledrejection",i=>ko(i.reason?.stack||i.reason));var xe={get(i,t){try{let e=localStorage.getItem("crs."+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("crs."+i,JSON.stringify(t))}catch{}}},f1=Nt("game"),hn;try{hn=new Er({canvas:f1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Le.has("shot")})}catch(i){throw ko("This browser could not start 3D graphics (WebGL), so the game cannot run here. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is switched on."),i}var Cf=window.matchMedia?.("(pointer: coarse)").matches||Le.get("quality")==="low";hn.setPixelRatio(Math.min(window.devicePixelRatio||1,Cf?1.25:1.5));hn.setSize(window.innerWidth,window.innerHeight,!1);hn.shadowMap.enabled=!Cf;hn.shadowMap.type=wl;hn.toneMapping=Sl;hn.toneMappingExposure=1.05;var kn=new Io,gh=new Uo;gh.bindTouch(Nt("touch"));var pi=new No;for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>i.touches.length>1&&i.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());{let i=document.querySelector("meta[name=viewport]"),t=i?.content,e=0,n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>{!i||e>0||!(window.visualViewport?.scale>1.01)||(i.content=t.replace("initial-scale=1","initial-scale=1.0"),requestAnimationFrame(()=>i.content=t),window.scrollTo(0,0))},400)};document.addEventListener("touchstart",r=>e=r.touches.length,{passive:!0}),document.addEventListener("touchend",r=>(e=r.touches.length,s()),{passive:!0}),window.visualViewport?.addEventListener("resize",s)}var ct={mode:"menu",region:Gn[xe.get("region","england")]?xe.get("region","england"):"england",vehicle:In[xe.get("vehicle","hatch")]?xe.get("vehicle","hatch"):"hatch",colour:xe.get("colour",0),random:xe.get("random",!1),daily:xe.get("daily",!1)&&!xe.get("random",!1),route:null,dusk:Le.has("dusk")?Le.get("dusk")==="1":xe.get("dusk",!1),seed:null,game:null,paused:!1,hints:xe.get("hints",!0),mirror:xe.get("mirror",!0),sound:xe.get("sound",!0)};pi.setMuted(!ct.sound);kn.hintsOn=ct.hints;var p1={england:3,wales:2,scotland:2},m1={hatch:'<path d="M6 32Q6 25 12 24L20 22Q26 14 34 14H42Q48 14 52 22L57 24Q61 25 61 30V32Q61 34 59 34H8Q6 34 6 32Z"/><path d="M23 22Q28 16.5 34 16.5H41Q45.5 16.5 49 22Z" fill="#cfe3ef"/><rect x="36" y="16" width="2.2" height="6.5" fill="currentColor"/><path d="M11 25.5 H57" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="58" y="26" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="6.5" y="26" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="17" cy="34" r="6" fill="#1d1d1d"/><circle cx="17" cy="34" r="2.5" fill="#b9bec2"/><circle cx="50" cy="34" r="6" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.5" fill="#b9bec2"/>',estate:'<path d="M4 32Q4 25 9 24L13 16Q14 14 17 14H44Q49 14 52 21L58 23.5Q62 24.5 62 29V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M15.5 21.5L17.6 16.5H43Q47 16.5 49.5 21.5Z" fill="#cfe3ef"/><rect x="27" y="16" width="2.2" height="6" fill="currentColor"/><rect x="38" y="16" width="2.2" height="6" fill="currentColor"/><path d="M8 25.5 H58" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="25.5" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="25.5" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="6" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.5" fill="#b9bec2"/><circle cx="51" cy="34" r="6" fill="#1d1d1d"/><circle cx="51" cy="34" r="2.5" fill="#b9bec2"/>',suv:'<path d="M4 32V22Q4 19 7 18L11 12Q12 10 15 10H46Q50 10 53 16L59 18Q62 19 62 23V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M13 17L15.5 12.5H45Q48 12.5 50 17Z" fill="#cfe3ef"/><rect x="27" y="12" width="2.2" height="5.5" fill="currentColor"/><rect x="38" y="12" width="2.2" height="5.5" fill="currentColor"/><path d="M7 21.5 H59" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="22" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="22" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="7" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.9" fill="#b9bec2"/><circle cx="50" cy="34" r="7" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.9" fill="#b9bec2"/>',tractor:'<rect x="10" y="6" width="18" height="20" rx="3" fill="#cfe3ef" stroke="currentColor" stroke-width="3"/><rect x="7" y="3" width="24" height="4" rx="2"/><path d="M27 16H52Q57 16 58 21V28H27Z"/><rect x="55.5" y="19" width="2" height="7" rx="1" fill="#333"/><rect x="46" y="6" width="3" height="11" rx="1" fill="#555"/><circle cx="19" cy="31" r="10" fill="#1d1d1d"/><circle cx="19" cy="31" r="4.5" fill="#b9bec2"/><circle cx="52" cy="34" r="6" fill="#1d1d1d"/><circle cx="52" cy="34" r="2.5" fill="#b9bec2"/>'};function Tf(i,t){return xe.get(`best.${i}.${t}`,0)}function qr(){queueMicrotask(Uf);let i=Nt("regions");i.innerHTML="";for(let n of Dl){let s=Gn[n],r=Math.max(...Ul.map(o=>Tf(n,o))),a=document.createElement("button");a.className="card"+(ct.region===n?" sel":""),a.innerHTML=`
      <div class="stripe" style="background:linear-gradient(90deg, ${s.stripe[0]} 50%, ${s.stripe[1]} 50%)"></div>
      <div class="kicker">${s.name}</div>
      <div class="name"></div>
      <p class="blurb"></p>
      <div class="stat"><span>Tightness</span><span class="dots">${Oo(p1[n],3)}</span></div>
      <div class="best">${r?"Best: "+r.toLocaleString("en-GB"):"&nbsp;"}</div>
      <div class="world" data-world="${n}"></div>`,a.querySelector(".name").textContent=s.title,a.querySelector(".blurb").textContent=s.blurb,a.onclick=()=>{ct.region=n,xe.set("region",n),qr(),Fo()},i.appendChild(a)}let t=Nt("vehicles");t.innerHTML="";for(let n of Ul){let s=In[n],r=s.colors[Math.min(ct.colour,s.colors.length-1)],a=Tf(ct.region,n),o=document.createElement("button");o.className="card"+(ct.vehicle===n?" sel":""),o.innerHTML=`
      <svg viewBox="0 0 66 42" style="color:${ct.vehicle===n?r:s.colors[0]}" fill="currentColor" aria-hidden="true">${m1[n]}</svg>
      <div class="name"></div>
      <div class="stat"><span>Width</span><span class="dots">${Oo(s.stats.width,5)}</span></div>
      <div class="stat"><span>Top speed</span><span class="dots">${Oo(s.stats.speed,5)}</span></div>
      <div class="stat"><span>Toughness</span><span class="dots">${Oo(s.stats.toughness,5)}</span></div>
      <span class="mult">Score \xD7${s.mult.toFixed(2)}</span>
      ${a?`<div class="best">Best here: ${a.toLocaleString("en-GB")}</div>`:""}`,o.querySelector(".name").textContent=s.name,o.title=s.blurb,o.onclick=()=>{ct.vehicle=n,ct.colour=Math.min(ct.colour,s.colors.length-1),xe.set("vehicle",n),qr()},t.appendChild(o)}let e=Nt("colours");e.innerHTML='<span class="lbl">Paint:</span>',In[ct.vehicle].colors.forEach((n,s)=>{let r=document.createElement("button");r.className="swatch"+(ct.colour===s?" sel":""),r.style.background=n,r.setAttribute("aria-label",`Colour ${s+1}`),r.onclick=()=>{ct.colour=s,xe.set("colour",s),qr()},e.appendChild(r)}),Nt("random-route").checked=ct.random,Nt("daily").checked=ct.daily,Nt("dusk").checked=ct.dusk}function Oo(i,t){let e="";for(let n=0;n<t;n++)e+=`<i class="${n<i?"on":""}"></i>`;return e}Nt("dusk").onchange=i=>{ct.dusk=i.target.checked,xe.set("dusk",ct.dusk),Fo()};Nt("random-route").onchange=i=>Pf({random:i.target.checked,daily:!1});Nt("daily").onchange=i=>Pf({random:!1,daily:i.target.checked});function Pf({random:i,daily:t}){Object.assign(ct,{random:i,daily:t}),xe.set("random",i),xe.set("daily",t),Nt("random-route").checked=i,Nt("daily").checked=t}function Lf(){ct.game&&(ct.game.dispose(),ct.game=null)}var Af=0;function Fo(){clearTimeout(Af),Af=setTimeout(()=>{if(ct.mode==="menu"){Lf(),ct.game=new Vr({renderer:hn,regionId:ct.region,vehicleId:"estate",colour:"#5b6770",attract:!0,dusk:ct.dusk});for(let i=0;i<40;i++)ct.game.update(.1,null)}},60)}function Yr(i){fi=null;for(let t of["menu","pause","intro","results","loading"])Nt(t).hidden=t!==i}function $r({sameSeed:i=!1}={}){pi.init(),document.activeElement?.blur(),window.focus(),Yr("loading"),ct.mode="loading",setTimeout(()=>{Lf(),(!i||!ct.route)&&(ct.route=ct.daily?Ef(ct.region):ct.region,ct.seed=ct.random?Math.floor(Math.random()*1e6)+1:ct.daily?Sf(ct.route):void 0);let t=In[ct.vehicle];if(ct.game=new Vr({renderer:hn,regionId:ct.region,vehicleId:ct.vehicle,colour:t.colors[Math.min(ct.colour,t.colors.length-1)],audio:pi,hud:kn,seed:ct.seed,autopilot:Le.get("auto")==="1",forceEncounter:Le.get("enc"),dusk:ct.dusk,onOver:(n,s,r)=>setTimeout(()=>g1(n,s,r),n==="fail"?1800:3400)}),ct.game.mirrorOn=ct.mirror,kn.reset(ct.game.sim),kn.show(!0),Yr(null),ct.mode="playing",ct.paused=!1,Le.get("at")){let n=ct.game.sim;n.player.s=Number(Le.get("at")),n.player.d=Number(Le.get("d")||n.player.d),n.encounters=n.encounters.filter(s=>s.s>n.player.s+240),ct.game.snapCamera()}!xe.get("introSeen",!1)&&(!Le.has("play")||Le.get("intro")==="1")&&kf("start");let e=Number(Le.get("ff")||0);for(let n=0;n<e;n+=.1)ct.game.update(.1,Ff());if(Le.get("cam"))for(;["chase","cab","high"][ct.game.camIndex]!==Le.get("cam");)ct.game.cycleCamera()},40)}function g1(i,t,e){if(ct.mode!=="playing")return;ct.mode="results";let n=`best.${ct.region}.${ct.vehicle}`,s=xe.get(n,0),r=i==="finish"&&t.final>s,a=mh()&&!ct.daily;r&&a&&xe.set(n,t.final),Nt("res-stars").innerHTML=[0,1,2].map(h=>`<span class="${h<t.stars?"":"off"}">\u2605</span>`).join(""),Nt("res-title").textContent=t.title,Nt("res-sub").textContent=i==="finish"?`${e.region.title} in the ${e.vehicle.name.toLowerCase()} \xB7 ${tr(e.time)} \xB7 ${Math.round(e.health)}% condition`:`${e.failReason} Have another go?`,Nt("res-score").textContent=t.final.toLocaleString("en-GB"),Nt("res-best").textContent=ct.random?"Random route: best scores not recorded":ct.daily?"Daily lane: a new one tomorrow":r&&a?"\u{1F3C6} New personal best!":s?`Your best: ${s.toLocaleString("en-GB")}`:"";let o=Nt("res-good"),c=Nt("res-bad");o.innerHTML="",c.innerHTML="";for(let h of e.score.entries()){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label+(h.count>1?` \xD7${h.count}`:"");let p=document.createElement("b");p.className=h.points>=0?"pos":"neg",p.textContent=(h.points>0?"+":"")+h.points.toLocaleString("en-GB"),u.append(d,p),(h.points>=0?o:c).appendChild(u)}o.children.length||(o.innerHTML="<li><span>Nothing yet. Patience pays!</span></li>"),c.children.length||(c.innerHTML="<li><span>Not a scratch. Impeccable.</span></li>");let l=Nt("res-bonus");l.innerHTML="";for(let h of t.bonuses){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label;let p=document.createElement("b");p.textContent="+"+h.points.toLocaleString("en-GB"),u.append(d,p),l.appendChild(u)}kn.prompt(null),y1(i,t,e),er(ct,e,i==="finish"?"finished":"run ended"),Yr("results")}var mh=()=>!ct.random&&(ct.seed==null||ct.daily)&&!["auto","ff","enc","at","seed"].some(i=>Le.has(i)),If=i=>i.startsWith("daily-")?`Today\u2019s lane \xB7 ${Gn[i.split("-")[1]].title}`:Gn[i].title,Df={};async function Ho(i=3){let t=await Promise.all(Dl.map(async e=>{let n=await ph(e,1);return n&&(Df[e]=n[0]||null),!!n}));Uf(),t.includes(!1)&&i>1&&setTimeout(()=>Ho(i-1),5e3)}function Uf(){for(let i of document.querySelectorAll("[data-world]")){let t=Df[i.dataset.world];i.textContent=t?`\u{1F30D} World best: ${t.score.toLocaleString("en-GB")} \xB7 ${t.name}`:t===null?"\u{1F30D} No world best yet":""}}var nr=null;async function y1(i,t,e){let n=Nt("board");if(n.hidden=!mh(),Nt("board-post").hidden=!0,Nt("board-msg").textContent="",nr=null,!mh())return;Nt("board-title").textContent=`World top 10 \xB7 ${If(ct.route)}`;let s=i==="finish"?{route:ct.route,vehicle:ct.vehicle,score:t.final,time:e.time,condition:e.health}:null;nr=s;let r=await Nf(ct.route);if(nr===s){if(!r){n.hidden=!0;return}s&&s.score>0&&(r.length<10||s.score>r[r.length-1].score)&&(Nt("board-post").hidden=!1,Nt("board-name").value=xe.get("boardName",""))}}async function Nf(i,t){let e=await ph(i,10),n=Nt("board-list");if(n.innerHTML="",!e)return null;for(let s of e){let r=document.createElement("li"),a=document.createElement("span");a.className="who",a.textContent=s.name;let o=document.createElement("span");o.className="car",o.textContent=In[s.vehicle]?.name||"";let c=document.createElement("b");c.textContent=s.score.toLocaleString("en-GB"),r.append(a,o,c),t&&s.name.toLowerCase()===t.name.toLowerCase()&&s.score===t.score&&(r.className="me"),n.appendChild(r)}return Nt("board-empty").hidden=e.length>0,e}Nt("board-post").onsubmit=async i=>{i.preventDefault();let t=nr;if(!t)return;let e=Nt("board-name").value.trim().replace(/\s+/g," "),n=wf(e),s=Nt("board-msg");if(n){s.textContent=n;return}let r=Nt("board-post").querySelector("button");r.disabled=!0,s.textContent="Posting\u2026";let a=await bf({name:e,...t});r.disabled=!1,nr===t&&(a.ok?(xe.set("boardName",e),nr=null,Nt("board-post").hidden=!0,await Nf(t.route,{name:e,score:t.score}),Nt("board-title").textContent=`You're #${a.rank} in the world \xB7 ${If(t.route)}`,Ho()):s.textContent={name:"That name isn\u2019t allowed. Try another.",invalid:"Sorry, this run couldn\u2019t be posted.",busy:"Lots of scores from here in the last hour. Try again later."}[a.reason]||"Couldn\u2019t reach the leaderboard. Check your connection and try again.")};function Of(){ct.mode="menu",ct.paused=!1,kn.show(!1),Yr("menu"),qr(),Ho(),er(ct,null,"menu"),Fo(),pi.quiet()}function Bo(i){ct.mode!=="playing"||fi||(ct.paused=i,Nt("pause").hidden=!i,i&&(pi.quiet(),er(ct,ct.game.sim,"paused")))}var fi=null;function kf(i){fi=i,ct.paused=!0,Nt("pause").hidden=!0,Nt("intro").hidden=!1,pi.quiet()}function zo(){fi&&(Nt("intro").hidden=!0,xe.set("introSeen",!0),fi==="pause"?Nt("pause").hidden=!1:ct.paused=!1,fi=null,document.activeElement?.blur())}Nt("intro-go").onclick=zo;Nt("howto-btn").onclick=()=>kf("pause");window.addEventListener("keydown",i=>fi&&i.key==="Enter"&&(i.preventDefault(),zo()));Nt("go").onclick=()=>$r();Nt("again").onclick=()=>$r({sameSeed:!0});Nt("menu-btn").onclick=Of;Nt("resume").onclick=()=>Bo(!1);Nt("restart").onclick=()=>$r({sameSeed:!0});Nt("quit").onclick=Of;Nt("pause-btn").onclick=()=>fi?zo():Bo(!ct.paused);Nt("opt-hints").checked=ct.hints;Nt("opt-mirror").checked=ct.mirror;Nt("opt-sound").checked=ct.sound;Nt("opt-hints").onchange=i=>{ct.hints=kn.hintsOn=i.target.checked,xe.set("hints",ct.hints)};Nt("opt-mirror").onchange=i=>{ct.mirror=i.target.checked,ct.game&&(ct.game.mirrorOn=ct.mirror),xe.set("mirror",ct.mirror)};Nt("opt-sound").onchange=i=>{ct.sound=i.target.checked,pi.setMuted(!ct.sound),xe.set("sound",ct.sound)};document.addEventListener("visibilitychange",()=>{document.hidden&&Bo(!0)});window.addEventListener("resize",()=>{hn.setSize(window.innerWidth,window.innerHeight,!1),ct.game?.resize()});for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>pi.init(),{passive:!0});var Ff=()=>({steer:0,throttle:0,brake:0,handbrake:!1,horn:!1,wave:!1}),Rf=performance.now(),Xr=0,x1=0;function Hf(i){requestAnimationFrame(Hf);try{v1(i)}catch(t){x1++<3&&ko(t.stack||t.message)}}function v1(i){let t=Math.min(.1,(i-Rf)/1e3);Rf=i;let e=gh.read();ct.mode==="playing"&&(e.pause&&(fi?zo():Bo(!ct.paused)),e.mute&&(ct.sound=!ct.sound,pi.setMuted(!ct.sound),Nt("opt-sound").checked=ct.sound,kn.toast(ct.sound?"Sound on":"Sound off","info")),e.hints&&(ct.hints=kn.hintsOn=!ct.hints,Nt("opt-hints").checked=ct.hints,kn.toast(ct.hints?"Hints on":"Hints off","info")),e.camera&&ct.game&&!ct.paused&&kn.camLabel(ct.game.cycleCamera()),e.mirror&&ct.game&&(ct.mirror=ct.game.mirrorOn=!ct.game.mirrorOn,Nt("opt-mirror").checked=ct.mirror));let n=ct.game;n&&((ct.mode==="menu"||ct.mode==="playing"&&!ct.paused||ct.mode==="results")&&n.update(t,ct.mode==="playing"?e:Ff()),Le.has("stats")&&(hn.info.autoReset=!1,hn.info.reset()),n.render()),Xr++,Xr===30&&(window.__ready=!0),Le.has("stats")&&Xr%5===0&&Xr<60&&console.log("render stats",Xr,JSON.stringify(hn.info.render),JSON.stringify(hn.info.memory))}async function _1(){window.__crsBooted=!0,qr(),Ho(),er(ct,null,"menu");for(let i of["pointerdown","focus"])Nt("menu").querySelector("[data-feedback]").addEventListener(i,()=>er(ct,null,"menu"));if(requestAnimationFrame(Hf),await Promise.race([document.fonts?.ready,new Promise(i=>setTimeout(i,1500))]),Le.get("play")){let i=Le.get("play");Gn[i]&&(ct.region=i);let t=Le.get("car");In[t]&&(ct.vehicle=t),Le.get("seed")?(ct.seed=Number(Le.get("seed")),ct.route=ct.region,$r({sameSeed:!0})):$r()}else Yr("menu"),Fo()}_1();window.__crs=ct;window.__crsInput=gh;})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
//# sourceMappingURL=country-road.js.map
