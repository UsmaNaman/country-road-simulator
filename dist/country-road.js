(()=>{var _l="160";var Bf=0,xh=1,zf=2;var nd=1,Ml=2,jn=3,On=0,Ge=1,Qe=2;var Mi=0,Rs=1,vh=2,_h=3,Mh=4,Gf=5,Fi=100,Vf=101,Wf=102,bh=103,wh=104,Xf=200,qf=201,Yf=202,$f=203,Ac=204,Rc=205,Zf=206,Jf=207,Kf=208,jf=209,Qf=210,tp=211,ep=212,np=213,ip=214,sp=0,rp=1,ap=2,Ca=3,op=4,cp=5,lp=6,hp=7,bl=0,up=1,dp=2,bi=0,fp=1,pp=2,mp=3,wl=4,gp=5,yp=6;var id=300,Ls=301,Is=302,Cc=303,Pc=304,oo=306,ii=1e3,En=1001,Lc=1002,rn=1003,Eh=1004;var Wo=1005;var yn=1006,xp=1007;var vr=1008;var wi=1009,vp=1010,_p=1011,El=1012,sd=1013,vi=1014,_i=1015,_r=1016,rd=1017,ad=1018,Bi=1020,Mp=1021,Sn=1023,bp=1024,wp=1025,zi=1026,Ds=1027,Ep=1028,od=1029,Sp=1030,cd=1031,ld=1033,Xo=33776,qo=33777,Yo=33778,$o=33779,Sh=35840,Th=35841,Ah=35842,Rh=35843,hd=36196,Ch=37492,Ph=37496,Lh=37808,Ih=37809,Dh=37810,Uh=37811,Nh=37812,Oh=37813,Fh=37814,kh=37815,Hh=37816,Bh=37817,zh=37818,Gh=37819,Vh=37820,Wh=37821,Zo=36492,Xh=36494,qh=36495,Tp=36283,Yh=36284,$h=36285,Zh=36286;var Pa=2300,La=2301,Jo=2302,Jh=2400,Kh=2401,jh=2402;var ud=3e3,Gi=3001,Ap=3200,Rp=3201,Sl=0,Cp=1,xn="",Ee="srgb",si="srgb-linear",Tl="display-p3",co="display-p3-linear",Ia="linear",xe="srgb",Da="rec709",Ua="p3";var ss=7680;var Qh=519,Pp=512,Lp=513,Ip=514,dd=515,Dp=516,Up=517,Np=518,Op=519,Ic=35044;var tu="300 es",Dc=1035,ei=2e3,Na=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Oa=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function jo(i,t,e){return(1-e)*i+e*t}function eu(i){return(i&i-1)===0&&i!==0}function Uc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],g=s[0],m=s[3],f=s[6],v=s[1],y=s[4],w=s[7],R=s[2],A=s[5],E=s[8];return r[0]=a*g+o*v+c*R,r[3]=a*m+o*y+c*A,r[6]=a*f+o*w+c*E,r[1]=l*g+h*v+u*R,r[4]=l*m+h*y+u*A,r[7]=l*f+h*w+u*E,r[2]=d*g+p*v+x*R,r[5]=d*m+p*y+x*A,r[8]=d*f+p*w+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new ie;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=Fa("canvas");return i.style.display="block",i}var nu={};function pr(i){i in nu||(nu[i]=!0,console.warn(i))}var iu=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),su=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[si]:{transfer:Ia,primaries:Da,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:xe,primaries:Da,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[co]:{transfer:Ia,primaries:Ua,toReference:i=>i.applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu)},[Tl]:{transfer:xe,primaries:Ua,toReference:i=>i.convertSRGBToLinear().applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu).convertLinearToSRGB()}},Hp=new Set([si,co]),de={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Hp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Jr[t].toReference,s=Jr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Jr[i].primaries},getTransfer:function(i){return i===xn?Ia:Jr[i].transfer}};function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,ka=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=Fa("canvas")),rs.width=t.width,rs.height=t.height;let n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,Ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ni(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zp=0,vn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=En,s=En,r=yn,a=vr,o=Sn,c=wi,l=i.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ni(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Gi?Ee:xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?Gi:ud}set encoding(t){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Gi?Ee:xn}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=id;vn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,w=(p+1)/2,R=(f+1)/2,A=(h+d)/4,E=(u+g)/4,L=(x+m)/4;return y>w&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=E/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gi?Ee:xn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ba=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oc=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==x){let m=1-o,f=c*d+l*p+h*x+u*g,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,f*v);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let w=o*v;if(c=c*m+d*w,l=l*m+p*w,h=h*m+x*w,u=u*m+g*w,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+c*p-l*d,t[e+1]=c*x+h*d+l*u-o*p,t[e+2]=l*x+h*p+o*d-c*u,t[e+3]=h*x-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new I,ru=new pn,ri=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),jr.subVectors(this.max,rr),as.subVectors(t.a,rr),os.subVectors(t.b,rr),cs.subVectors(t.c,rr),pi.subVectors(os,as),mi.subVectors(cs,os),Ii.subVectors(as,cs);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ii.z,Ii.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ii.z,0,-Ii.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ii.y,Ii.x,0];return!ic(e,as,os,cs,jr)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,as,os,cs,jr))?!1:(Qr.crossVectors(pi,mi),e=[Qr.x,Qr.y,Qr.z],ic(e,as,os,cs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,Kr=new ri,as=new I,os=new I,cs=new I,pi=new I,mi=new I,Ii=new I,rr=new I,jr=new I,Qr=new I,Di=new I;function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Gp=new ri,ar=new I,sc=new I,ai=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(sc)),this.expandByPoint(ar.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new I,rc=new I,ta=new I,gi=new I,ac=new I,ea=new I,oc=new I,Mr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=gi.dot(this.direction),c=-gi.dot(ta),l=gi.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(ta,d),p}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),ea.subVectors(n,t),oc.crossVectors(ac,ea);let a=this.direction.dot(oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);let c=o*this.direction.dot(ea.crossVectors(gi,ea));if(c<0)return null;let l=o*this.direction.dot(ac.cross(gi));if(l<0||c+l>a)return null;let h=-o*gi.dot(oc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=x+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=x*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Wp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),yi.crossVectors(n,dn),yi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),yi.crossVectors(n,dn)),yi.normalize(),na.crossVectors(dn,yi),s[0]=yi.x,s[4]=na.x,s[8]=dn.x,s[1]=yi.y,s[5]=na.y,s[9]=dn.y,s[2]=yi.z,s[6]=na.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],g=n[6],m=n[10],f=n[14],v=n[3],y=n[7],w=n[11],R=n[15],A=s[0],E=s[4],L=s[8],M=s[12],S=s[1],D=s[5],G=s[9],nt=s[13],U=s[2],B=s[6],Y=s[10],rt=s[14],at=s[3],et=s[7],dt=s[11],ht=s[15];return r[0]=a*A+o*S+c*U+l*at,r[4]=a*E+o*D+c*B+l*et,r[8]=a*L+o*G+c*Y+l*dt,r[12]=a*M+o*nt+c*rt+l*ht,r[1]=h*A+u*S+d*U+p*at,r[5]=h*E+u*D+d*B+p*et,r[9]=h*L+u*G+d*Y+p*dt,r[13]=h*M+u*nt+d*rt+p*ht,r[2]=x*A+g*S+m*U+f*at,r[6]=x*E+g*D+m*B+f*et,r[10]=x*L+g*G+m*Y+f*dt,r[14]=x*M+g*nt+m*rt+f*ht,r[3]=v*A+y*S+w*U+R*at,r[7]=v*E+y*D+w*B+R*et,r[11]=v*L+y*G+w*Y+R*dt,r[15]=v*M+y*nt+w*rt+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],v=u*m*l-g*d*l+g*c*p-o*m*p-u*c*f+o*d*f,y=x*d*l-h*m*l-x*c*p+a*m*p+h*c*f-a*d*f,w=h*g*l-x*u*l+x*o*p-a*g*p-h*o*f+a*u*f,R=x*u*c-h*g*c-x*o*d+a*g*d+h*o*m-a*u*m,A=e*v+n*y+s*w+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=v*E,t[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*E,t[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*f+n*c*f)*E,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*E,t[4]=y*E,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(x*c*r-a*m*r-x*s*l+e*m*l+a*s*f-e*c*f)*E,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*E,t[8]=w*E,t[9]=(x*u*r-h*g*r-x*n*p+e*g*p+h*n*f-e*u*f)*E,t[10]=(a*g*r-x*o*r+x*n*l-e*g*l-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*E,t[12]=R*E,t[13]=(h*g*s-x*u*s+x*n*d-e*g*d-h*n*m+e*u*m)*E,t[14]=(x*o*s-a*g*s-x*n*c+e*g*c+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,x=r*u,g=a*h,m=a*u,f=o*u,v=c*l,y=c*h,w=c*u,R=n.x,A=n.y,E=n.z;return s[0]=(1-(g+f))*R,s[1]=(p+w)*R,s[2]=(x-y)*R,s[3]=0,s[4]=(p-w)*A,s[5]=(1-(d+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(x+y)*E,s[9]=(m-v)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(o===ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Na)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,x,g;if(o===ei)x=(a+r)*u,g=-2*u;else if(o===Na)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new I,bn=new zt,Vp=new I(0,0,0),Wp=new I(1,1,1),yi=new I,na=new I,dn=new I,au=new zt,ou=new pn,Us=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Us.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,cu=new I,hs=new pn,Zn=new zt,ia=new I,or=new I,qp=new I,Yp=new pn,lu=new I(1,0,0),hu=new I(0,1,0),uu=new I(0,0,1),$p={type:"added"},Zp={type:"removed"},Ae=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Us,n=new pn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ie}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(or,ia,this.up):Zn.lookAt(ia,or,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Zn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($p)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new I(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new I,Jn=new I,cc=new I,Kn=new I,us=new I,ds=new I,du=new I,lc=new I,hc=new I,uc=new I,sa=!1,Hi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Jn.subVectors(n,e),cc.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(Jn),c=wn.dot(cc),l=Jn.dot(Jn),h=Jn.dot(cc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(t,e,n,s,r,a,o,c){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Jn.subVectors(t,e),wn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),wn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),lc.subVectors(t,n);let c=us.dot(lc),l=ds.dot(lc);if(c<=0&&l<=0)return e.copy(n);hc.subVectors(t,s);let h=us.dot(hc),u=ds.dot(hc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(us,a);uc.subVectors(t,r);let p=us.dot(uc),x=ds.dot(uc);if(x>=0&&p<=x)return e.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(ds,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(du,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Fp(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=tc(t.r),this.g=tc(t.g),this.b=tc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return de.fromWorkingColorSpace(je.copy(this),t),Math.round(We(je.r*255,0,255))*65536+Math.round(We(je.g*255,0,255))*256+Math.round(We(je.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ee){de.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(ra);let n=jo(xi.h,ra.h,e),s=jo(xi.s,ra.s,e),r=jo(xi.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new It;It.NAMES=pd;var Jp=0,An=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Rs,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ac&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new I,aa=new _t,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var Ga=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Kp=0,gn=new zt,fc=new Ae,fs=new I,fn=new ri,cr=new ri,Be=new I,oe=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?Va:Ga)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(fn.min,cr.min),fn.expandByPoint(Be),Be.addVectors(fn.max,cr.max),fn.expandByPoint(Be)):(fn.expandByPoint(cr.min),fn.expandByPoint(cr.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(t,l),Be.add(fs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<o;S++)l[S]=new I,h[S]=new I;let u=new I,d=new I,p=new I,x=new _t,g=new _t,m=new _t,f=new I,v=new I;function y(S,D,G){u.fromArray(s,S*3),d.fromArray(s,D*3),p.fromArray(s,G*3),x.fromArray(a,S*2),g.fromArray(a,D*2),m.fromArray(a,G*2),d.sub(u),p.sub(u),g.sub(x),m.sub(x);let nt=1/(g.x*m.y-m.x*g.y);isFinite(nt)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(nt),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(nt),l[S].add(f),l[D].add(f),l[G].add(f),h[S].add(v),h[D].add(v),h[G].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let S=0,D=w.length;S<D;++S){let G=w[S],nt=G.start,U=G.count;for(let B=nt,Y=nt+U;B<Y;B+=3)y(n[B+0],n[B+1],n[B+2])}let R=new I,A=new I,E=new I,L=new I;function M(S){E.fromArray(r,S*3),L.copy(E);let D=l[S];R.copy(D),R.sub(E.multiplyScalar(E.dot(D))).normalize(),A.crossVectors(L,D);let nt=A.dot(h[S])<0?-1:1;c[S*4]=R.x,c[S*4+1]=R.y,c[S*4+2]=R.z,c[S*4+3]=nt}for(let S=0,D=w.length;S<D;++S){let G=w[S],nt=G.start,U=G.count;for(let B=nt,Y=nt+U;B<Y;B+=3)M(n[B+0]),M(n[B+1]),M(n[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let f=0;f<h;f++)d[x++]=l[p++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new zt,Ui=new Mr,oa=new ai,pu=new I,ps=new I,ms=new I,gs=new I,pc=new I,ca=new I,la=new _t,ha=new _t,ua=new _t,mu=new I,gu=new I,yu=new I,da=new I,fa=new I,mt=class extends Ae{constructor(t=new oe,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(pc.fromBufferAttribute(u,t),a?ca.addScaledVector(pc,h):ca.addScaledVector(pc.sub(e),h))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(oa.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(oa,pu)===null||Ui.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=y;w<R;w+=3){let A=o.getX(w),E=o.getX(w+1),L=o.getX(w+2);s=pa(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=o.getX(m),y=o.getX(m+1),w=o.getX(m+2);s=pa(this,a,t,n,l,h,u,v,y,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=y;w<R;w+=3){let A=w,E=w+1,L=w+2;s=pa(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=m,y=m+1,w=m+2;s=pa(this,a,t,n,l,h,u,v,y,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jp(i,t,e,n,s,r,a,o){let c;if(t.side===Ge?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===On,o),c===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fa);return l<e.near||l>e.far?null:{distance:l,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let h=jp(i,t,e,n,ps,ms,gs,da);if(h){s&&(la.fromBufferAttribute(s,o),ha.fromBufferAttribute(s,c),ua.fromBufferAttribute(s,l),h.uv=Hi.getInterpolation(da,ps,ms,gs,la,ha,ua,new _t)),r&&(la.fromBufferAttribute(r,o),ha.fromBufferAttribute(r,c),ua.fromBufferAttribute(r,l),h.uv1=Hi.getInterpolation(da,ps,ms,gs,la,ha,ua,new _t),h.uv2=h.uv1),a&&(mu.fromBufferAttribute(a,o),gu.fromBufferAttribute(a,c),yu.fromBufferAttribute(a,l),h.normal=Hi.getInterpolation(da,ps,ms,gs,mu,gu,yu,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Hi.getNormal(ps,ms,gs,u.normal),h.face=u}return h}var Yt=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function x(g,m,f,v,y,w,R,A,E,L,M){let S=w/E,D=R/L,G=w/2,nt=R/2,U=A/2,B=E+1,Y=L+1,rt=0,at=0,et=new I;for(let dt=0;dt<Y;dt++){let ht=dt*D-nt;for(let wt=0;wt<B;wt++){let j=wt*S-G;et[g]=j*v,et[m]=ht*y,et[f]=U,l.push(et.x,et.y,et.z),et[g]=0,et[m]=0,et[f]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(wt/E),u.push(1-dt/L),rt+=1}}for(let dt=0;dt<L;dt++)for(let ht=0;ht<E;ht++){let wt=d+ht+B*dt,j=d+ht+B*(dt+1),ut=d+(ht+1)+B*(dt+1),Et=d+(ht+1)+B*dt;c.push(wt,j,Et),c.push(j,ut,Et),at+=6}o.addGroup(p,at,M),p+=at,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var tm={clone:Ns,merge:sn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wa=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xe=class extends Wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,xs=1,Fc=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ys,xs,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ys,xs,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ys,xs,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ys,xs,t,e);o.layers=this.layers,this.add(o);let c=new Xe(ys,xs,t,e);c.layers=this.layers,this.add(c);let l=new Xe(ys,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Xa=class extends vn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kc=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Gi?Ee:xn),this.texture=new Xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Mi});r.uniforms.tEquirect.value=e;let a=new mt(s,r),o=e.minFilter;return e.minFilter===vr&&(e.minFilter=yn),new Fc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mc=new I,im=new I,sm=new ie,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new ai,ma=new I,br=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],v=s[13],y=s[14],w=s[15];if(n[0].setComponents(c-r,d-l,m-p,w-f).normalize(),n[1].setComponents(c+r,d+l,m+p,w+f).normalize(),n[2].setComponents(c+a,d+h,m+x,w+v).normalize(),n[3].setComponents(c-a,d-h,m-x,w-v).normalize(),n[4].setComponents(c-o,d-u,m-g,w-y).normalize(),e===ei)n[5].setComponents(c+o,d+u,m+g,w+y).normalize();else if(e===Na)n[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&x.length===0&&i.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let f=x[g];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var qe=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let y=0;y<l;y++){let w=y*u-r;x.push(w,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let y=v+l*f,w=v+l*(f+1),R=v+1+l*(f+1),A=v+1+l*f;p.push(y,w,A),p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`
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
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:cm,alphamap_pars_fragment:lm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:ym,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:_m,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Sm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Cm,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Im,displacementmap_vertex:Dm,emissivemap_fragment:Um,emissivemap_pars_fragment:Nm,colorspace_fragment:Om,colorspace_pars_fragment:Fm,envmap_fragment:km,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Vm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_fragment:$m,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:c0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:x0,morphcolor_vertex:v0,morphnormal_vertex:_0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:S0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:I0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:O0,dithering_fragment:F0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:G0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:$0,specularmap_fragment:Z0,specularmap_pars_fragment:J0,tonemapping_fragment:K0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:cg,cube_vert:lg,cube_frag:hg,depth_vert:ug,depth_frag:dg,distanceRGBA_vert:fg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:yg,linedashed_frag:xg,meshbasic_vert:vg,meshbasic_frag:_g,meshlambert_vert:Mg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Sg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Ig,points_vert:Dg,points_frag:Ug,shadow_vert:Ng,shadow_frag:Og,sprite_vert:Fg,sprite_frag:kg},St={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Nn={basic:{uniforms:sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:sn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:sn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:sn([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:sn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:sn([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:sn([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:sn([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:sn([St.lights,St.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Nn.physical={uniforms:sn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ga={r:0,b:0,g:0};function Hg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(m,f){let v=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?e:t).get(y)),y===null?g(o,c):y&&y.isColor&&(g(y,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===oo)?(h===void 0&&(h=new mt(new Yt(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ns(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new mt(new qe(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ns(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,f){m.getRGB(ga,md(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),c=f,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:x}}function Bg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(U,B,Y,rt,at){let et=!1;if(a){let dt=g(rt,Y,B);l!==dt&&(l=dt,p(l.object)),et=f(U,rt,Y,at),et&&v(U,rt,Y,at)}else{let dt=B.wireframe===!0;(l.geometry!==rt.id||l.program!==Y.id||l.wireframe!==dt)&&(l.geometry=rt.id,l.program=Y.id,l.wireframe=dt,et=!0)}at!==null&&e.update(at,i.ELEMENT_ARRAY_BUFFER),(et||h)&&(h=!1,L(U,B,Y,rt),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(at).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,B,Y){let rt=Y.wireframe===!0,at=o[U.id];at===void 0&&(at={},o[U.id]=at);let et=at[B.id];et===void 0&&(et={},at[B.id]=et);let dt=et[rt];return dt===void 0&&(dt=m(d()),et[rt]=dt),dt}function m(U){let B=[],Y=[],rt=[];for(let at=0;at<s;at++)B[at]=0,Y[at]=0,rt[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:rt,object:U,attributes:{},index:null}}function f(U,B,Y,rt){let at=l.attributes,et=B.attributes,dt=0,ht=Y.getAttributes();for(let wt in ht)if(ht[wt].location>=0){let ut=at[wt],Et=et[wt];if(Et===void 0&&(wt==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),wt==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;dt++}return l.attributesNum!==dt||l.index!==rt}function v(U,B,Y,rt){let at={},et=B.attributes,dt=0,ht=Y.getAttributes();for(let wt in ht)if(ht[wt].location>=0){let ut=et[wt];ut===void 0&&(wt==="instanceMatrix"&&U.instanceMatrix&&(ut=U.instanceMatrix),wt==="instanceColor"&&U.instanceColor&&(ut=U.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),at[wt]=Et,dt++}l.attributes=at,l.attributesNum=dt,l.index=rt}function y(){let U=l.newAttributes;for(let B=0,Y=U.length;B<Y;B++)U[B]=0}function w(U){R(U,0)}function R(U,B){let Y=l.newAttributes,rt=l.enabledAttributes,at=l.attributeDivisors;Y[U]=1,rt[U]===0&&(i.enableVertexAttribArray(U),rt[U]=1),at[U]!==B&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,B),at[U]=B)}function A(){let U=l.newAttributes,B=l.enabledAttributes;for(let Y=0,rt=B.length;Y<rt;Y++)B[Y]!==U[Y]&&(i.disableVertexAttribArray(Y),B[Y]=0)}function E(U,B,Y,rt,at,et,dt){dt===!0?i.vertexAttribIPointer(U,B,Y,at,et):i.vertexAttribPointer(U,B,Y,rt,at,et)}function L(U,B,Y,rt){if(n.isWebGL2===!1&&(U.isInstancedMesh||rt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let at=rt.attributes,et=Y.getAttributes(),dt=B.defaultAttributeValues;for(let ht in et){let wt=et[ht];if(wt.location>=0){let j=at[ht];if(j===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let ut=j.normalized,Et=j.itemSize,At=e.get(j);if(At===void 0)continue;let Pt=At.buffer,F=At.type,q=At.bytesPerElement,W=n.isWebGL2===!0&&(F===i.INT||F===i.UNSIGNED_INT||j.gpuType===sd);if(j.isInterleavedBufferAttribute){let X=j.data,T=X.stride,k=j.offset;if(X.isInstancedInterleavedBuffer){for(let H=0;H<wt.locationSize;H++)R(wt.location+H,X.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<wt.locationSize;H++)w(wt.location+H);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let H=0;H<wt.locationSize;H++)E(wt.location+H,Et/wt.locationSize,F,ut,T*q,(k+Et/wt.locationSize*H)*q,W)}else{if(j.isInstancedBufferAttribute){for(let X=0;X<wt.locationSize;X++)R(wt.location+X,j.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let X=0;X<wt.locationSize;X++)w(wt.location+X);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let X=0;X<wt.locationSize;X++)E(wt.location+X,Et/wt.locationSize,F,ut,Et*q,Et/wt.locationSize*X*q,W)}}else if(dt!==void 0){let ut=dt[ht];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(wt.location,ut);break;case 3:i.vertexAttrib3fv(wt.location,ut);break;case 4:i.vertexAttrib4fv(wt.location,ut);break;default:i.vertexAttrib1fv(wt.location,ut)}}}}A()}function M(){G();for(let U in o){let B=o[U];for(let Y in B){let rt=B[Y];for(let at in rt)x(rt[at].object),delete rt[at];delete B[Y]}delete o[U]}}function S(U){if(o[U.id]===void 0)return;let B=o[U.id];for(let Y in B){let rt=B[Y];for(let at in rt)x(rt[at].object),delete rt[at];delete B[Y]}delete o[U.id]}function D(U){for(let B in o){let Y=o[B];if(Y[U.id]===void 0)continue;let rt=Y[U.id];for(let at in rt)x(rt[at].object),delete rt[at];delete Y[U.id]}}function G(){nt(),h=!0,l!==c&&(l=c,p(l.object))}function nt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:G,resetDefaultState:nt,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:w,disableUnusedAttributes:A}}function zg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,x;if(s)p=i,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Gg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,w=a||t.has("OES_texture_float"),R=y&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:w,floatVertexTextures:R,maxSamples:A}}function Vg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,w=f.clippingState||null;c.value=w,w=h(x,d,y,p);for(let R=0;R!==y;++R)w[R]=e[R];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let f=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,w=p;y!==g;++y,w+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Wg(i){let t=new WeakMap;function e(a,o){return o===Cc?a.mapping=Ls:o===Pc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cc||o===Pc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new kc(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends Wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,xu=[.125,.215,.35,.446,.526,.582],ki=20,gc=new Os,vu=new It,yc=null,xc=0,vc=0,Oi=(1+Math.sqrt(5))/2,vs=1/Oi,_u=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Oi,vs),new I(0,Oi,-vs),new I(vs,0,Oi),new I(-vs,0,Oi),new I(Oi,vs,0),new I(-Oi,vs,0)],Fs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,xc,vc),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:_r,format:Sn,colorSpace:si,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(r)),this._blurMaterial=qg(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vu),h.toneMapping=bi,h.autoClear=!1;let p=new Rn({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),x=new mt(new Yt,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(vu),g=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;ya(s,v*y,f>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_u[(s-1)%_u.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let f=[],v=0;for(let E=0;E<ki;++E){let L=E/g,M=Math.exp(-L*L/2);f.push(M),E===0?v+=M:E<m&&(v+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let w=this._sizeLods[s],R=3*w*(s>y-Ss?s-y+Ss:0),A=4*(this._cubeSize-w);ya(e,R,A,3*w,2*w),c.setRenderTarget(e),c.render(u,gc)}};function Xg(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+xu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ss?c=xu[a-i+Ss-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,v=new Float32Array(g*x*p),y=new Float32Array(m*x*p),w=new Float32Array(f*x*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,L=A>2?0:-1,M=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(M,g*x*A),y.set(d,m*x*A);let S=[A,A,A,A,A,A];w.set(S,f*x*A)}let R=new oe;R.setAttribute("position",new ve(v,g)),R.setAttribute("uv",new ve(y,m)),R.setAttribute("faceIndex",new ve(w,f)),t.push(R),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qg(i,t,e){let n=new Float32Array(ki),s=new I(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function bu(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function wu(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function Yg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Cc||c===Pc,h=c===Ls||c===Is;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Fs(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Fs(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let y=0,w=v.length;y<w;y+=3){let R=v[y+0],A=v[y+1],E=v[y+2];d.push(R,A,A,E,E,R)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,w=v.length/3-1;y<w;y+=3){let R=y+0,A=y+1,E=y+2;d.push(R,A,A,E,E,R)}}else return;let m=new(fd(d)?Va:Ga)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Jg(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,x){i.drawElements(r,x,o,p*c),e.update(x,r,1)}function u(p,x,g){if(g===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,x,o,p*c,g),e.update(x,r,g)}function d(p,x,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/c,x[f]);else{m.multiDrawElementsWEBGL(r,x,0,o,p,0,g);let f=0;for(let v=0;v<g;v++)f+=x[v];e.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t){return i[0]-t[0]}function Qg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function ty(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new ze,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==x){let U=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],L=0;v===!0&&(L=1),y===!0&&(L=2),w===!0&&(L=3);let M=h.attributes.position.count*L,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*S*4*x),G=new Ba(D,M,S,x);G.type=_i,G.needsUpdate=!0;let nt=L*4;for(let B=0;B<x;B++){let Y=R[B],rt=A[B],at=E[B],et=M*S*4*B;for(let dt=0;dt<Y.count;dt++){let ht=dt*nt;v===!0&&(a.fromBufferAttribute(Y,dt),D[et+ht+0]=a.x,D[et+ht+1]=a.y,D[et+ht+2]=a.z,D[et+ht+3]=0),y===!0&&(a.fromBufferAttribute(rt,dt),D[et+ht+4]=a.x,D[et+ht+5]=a.y,D[et+ht+6]=a.z,D[et+ht+7]=0),w===!0&&(a.fromBufferAttribute(at,dt),D[et+ht+8]=a.x,D[et+ht+9]=a.y,D[et+ht+10]=a.z,D[et+ht+11]=at.itemSize===4?a.w:1)}}g={count:x,texture:G,size:new _t(M,S)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==p){x=[];for(let y=0;y<p;y++)x[y]=[y,0];n[h.id]=x}for(let y=0;y<p;y++){let w=x[y];w[0]=y,w[1]=d[y]}x.sort(Qg);for(let y=0;y<8;y++)y<p&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(jg);let g=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let w=o[y],R=w[0],A=w[1];R!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+y)!==g[R]&&h.setAttribute("morphTarget"+y,g[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),s[y]=A,f+=A):(g&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function ey(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var qa=class extends vn{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:zi,h!==zi&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=vi),n===void 0&&h===Ds&&(n=Bi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yd=new vn,xd=new qa(1,1);xd.compareFunction=dd;var vd=new Ba,_d=new Oc,Md=new Xa,Eu=[],Su=[],Tu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Fe(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Fe(e,n)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Fe(e,n)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xd:yd;e.setTexture2D(t||r,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_d,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Md,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return _y}}function by(i,t){i.uniform1fv(this.addr,t)}function wy(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ey(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Sy(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ay(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ry(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cy(i,t){i.uniform1iv(this.addr,t)}function Py(i,t){i.uniform2iv(this.addr,t)}function Ly(i,t){i.uniform3iv(this.addr,t)}function Iy(i,t){i.uniform4iv(this.addr,t)}function Dy(i,t){i.uniform1uiv(this.addr,t)}function Uy(i,t){i.uniform2uiv(this.addr,t)}function Ny(i,t){i.uniform3uiv(this.addr,t)}function Oy(i,t){i.uniform4uiv(this.addr,t)}function Fy(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yd,r[a])}function ky(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_d,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Md,r[a])}function By(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function zy(i){switch(i){case 5126:return by;case 35664:return wy;case 35665:return Ey;case 35666:return Sy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Uy;case 36295:return Ny;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return By}}var Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function Gy(i,t,e){let n=i.name,s=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),a=_c.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cu(e,l===void 0?new Hc(o,i,t):new Bc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new zc(o),Cu(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vy=37297,Wy=0;function Xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function qy(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===Ua&&e===Da?n="LinearDisplayP3ToLinearSRGB":t===Da&&e===Ua&&(n="LinearSRGBToLinearDisplayP3"),i){case si:case co:return[n,"LinearTransferOETF"];case Ee:case Tl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xy(i.getShaderSource(t),a)}else return s}function Yy(i,t){let e=qy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $y(i,t){let e;switch(t){case fp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="OptimizedCineon";break;case wl:e="ACESFilmic";break;case yp:e="AgX";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ts).join(`
`)}function Jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ts).join(`
`)}function Ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(Qy,ex)}var tx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ex(i,t){let e=Qt[t];if(e===void 0){let n=tx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ax(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function ox(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function cx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function lx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=sx(e),l=rx(e),h=ax(e),u=ox(e),d=cx(e),p=e.isWebGL2?"":Zy(e),x=Jy(e),g=Ky(r),m=s.createProgram(),f,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),f.length>0&&(f+=`
`),v=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),v.length>0&&(v+=`
`)):(f=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),v=[p,Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==bi?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Yy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Gc(a),a=Iu(a,e),a=Du(a,e),o=Gc(o),o=Iu(o,e),o=Du(o,e),a=Uu(a),o=Uu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=y+f+a,R=y+v+o,A=Pu(s,s.VERTEX_SHADER,w),E=Pu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,A),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(G){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(E).trim(),Y=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,E);else{let at=Lu(s,A,"vertex"),et=Lu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+nt+`
`+at+`
`+et)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(U===""||B==="")&&(rt=!1);rt&&(G.diagnostics={runnable:Y,programLog:nt,vertexShader:{log:U,prefix:f},fragmentShader:{log:B,prefix:v}})}s.deleteShader(A),s.deleteShader(E),M=new Ps(s,m),S=jy(s,m)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Vy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=E,this}var hx=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i,t,e,n,s,r,a){let o=new za,c=new Vc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function m(M,S,D,G,nt){let U=G.fog,B=nt.geometry,Y=M.isMeshStandardMaterial?G.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),at=rt&&rt.mapping===oo?rt.image.height:null,et=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let dt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=dt!==void 0?dt.length:0,wt=0;B.morphAttributes.position!==void 0&&(wt=1),B.morphAttributes.normal!==void 0&&(wt=2),B.morphAttributes.color!==void 0&&(wt=3);let j,ut,Et,At;if(et){let Ve=Nn[et];j=Ve.vertexShader,ut=Ve.fragmentShader}else j=M.vertexShader,ut=M.fragmentShader,c.update(M),Et=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let Pt=i.getRenderTarget(),F=nt.isInstancedMesh===!0,q=nt.isBatchedMesh===!0,W=!!M.map,X=!!M.matcap,T=!!rt,k=!!M.aoMap,H=!!M.lightMap,z=!!M.bumpMap,P=!!M.normalMap,V=!!M.displacementMap,$=!!M.emissiveMap,b=!!M.metalnessMap,_=!!M.roughnessMap,O=M.anisotropy>0,J=M.clearcoat>0,K=M.iridescence>0,Q=M.sheen>0,gt=M.transmission>0,ft=O&&!!M.anisotropyMap,yt=J&&!!M.clearcoatMap,Ct=J&&!!M.clearcoatNormalMap,Ut=J&&!!M.clearcoatRoughnessMap,lt=K&&!!M.iridescenceMap,$t=K&&!!M.iridescenceThicknessMap,Rt=Q&&!!M.sheenColorMap,pt=Q&&!!M.sheenRoughnessMap,xt=!!M.specularMap,Tt=!!M.specularColorMap,Dt=!!M.specularIntensityMap,Ht=gt&&!!M.transmissionMap,ae=gt&&!!M.thicknessMap,Jt=!!M.gradientMap,Mt=!!M.alphaMap,N=M.alphaTest>0,vt=!!M.alphaHash,bt=!!M.extensions,Vt=!!B.attributes.uv1,kt=!!B.attributes.uv2,ue=!!B.attributes.uv3,le=bi;return M.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(le=i.toneMapping),{isWebGL2:h,shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:ut,defines:M.defines,customVertexShaderID:Et,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:q,instancing:F,instancingColor:F&&nt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:si,map:W,matcap:X,envMap:T,envMapMode:T&&rt.mapping,envMapCubeUVHeight:at,aoMap:k,lightMap:H,bumpMap:z,normalMap:P,displacementMap:d&&V,emissiveMap:$,normalMapObjectSpace:P&&M.normalMapType===Cp,normalMapTangentSpace:P&&M.normalMapType===Sl,metalnessMap:b,roughnessMap:_,anisotropy:O,anisotropyMap:ft,clearcoat:J,clearcoatMap:yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Ut,iridescence:K,iridescenceMap:lt,iridescenceThicknessMap:$t,sheen:Q,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:xt,specularColorMap:Tt,specularIntensityMap:Dt,transmission:gt,transmissionMap:Ht,thicknessMap:ae,gradientMap:Jt,opaque:M.transparent===!1&&M.blending===Rs,alphaMap:Mt,alphaTest:N,alphaHash:vt,combine:M.combine,mapUv:W&&g(M.map.channel),aoMapUv:k&&g(M.aoMap.channel),lightMapUv:H&&g(M.lightMap.channel),bumpMapUv:z&&g(M.bumpMap.channel),normalMapUv:P&&g(M.normalMap.channel),displacementMapUv:V&&g(M.displacementMap.channel),emissiveMapUv:$&&g(M.emissiveMap.channel),metalnessMapUv:b&&g(M.metalnessMap.channel),roughnessMapUv:_&&g(M.roughnessMap.channel),anisotropyMapUv:ft&&g(M.anisotropyMap.channel),clearcoatMapUv:yt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(M.sheenRoughnessMap.channel),specularMapUv:xt&&g(M.specularMap.channel),specularColorMapUv:Tt&&g(M.specularColorMap.channel),specularIntensityMapUv:Dt&&g(M.specularIntensityMap.channel),transmissionMapUv:Ht&&g(M.transmissionMap.channel),thicknessMapUv:ae&&g(M.thicknessMap.channel),alphaMapUv:Mt&&g(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(P||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:kt,vertexUv3s:ue,pointsUvs:nt.isPoints===!0&&!!B.attributes.uv&&(W||Mt),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:nt.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,useLegacyLights:i._useLegacyLights,decodeVideoTexture:W&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qe,flipSided:M.side===Ge,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:bt&&M.extensions.derivatives===!0,extensionFragDepth:bt&&M.extensions.fragDepth===!0,extensionDrawBuffers:bt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function w(M){let S=x[M.type],D;if(S){let G=Nn[S];D=tm.clone(G.uniforms)}else D=M.uniforms;return D}function R(M,S){let D;for(let G=0,nt=l.length;G<nt;G++){let U=l[G];if(U.cacheKey===S){D=U,++D.usedTimes;break}}return D===void 0&&(D=new lx(i,S,M,r),l.push(D)),D}function A(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function E(M){c.remove(M)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:l,dispose:L}}function dx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,x,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||fx),n.length>1&&n.sort(d||Ou),s.length>1&&s.sort(d||Ou)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function px(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yx=0;function xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i,t){let e=new mx,n=gx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new zt,o=new zt;function c(h,u){let d=0,p=0,x=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,m=0,f=0,v=0,y=0,w=0,R=0,A=0,E=0,L=0,M=0;h.sort(xx);let S=u===!0?Math.PI:1;for(let G=0,nt=h.length;G<nt;G++){let U=h[G],B=U.color,Y=U.intensity,rt=U.distance,at=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=B.r*Y*S,p+=B.g*Y*S,x+=B.b*Y*S;else if(U.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(U.sh.coefficients[et],Y);M++}else if(U.isDirectionalLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let dt=U.shadow,ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,s.directionalShadow[g]=ht,s.directionalShadowMap[g]=at,s.directionalShadowMatrix[g]=U.shadow.matrix,w++}s.directional[g]=et,g++}else if(U.isSpotLight){let et=e.get(U);et.position.setFromMatrixPosition(U.matrixWorld),et.color.copy(B).multiplyScalar(Y*S),et.distance=rt,et.coneCos=Math.cos(U.angle),et.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),et.decay=U.decay,s.spot[f]=et;let dt=U.shadow;if(U.map&&(s.spotLightMap[E]=U.map,E++,dt.updateMatrices(U),U.castShadow&&L++),s.spotLightMatrix[f]=dt.matrix,U.castShadow){let ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,s.spotShadow[f]=ht,s.spotShadowMap[f]=at,A++}f++}else if(U.isRectAreaLight){let et=e.get(U);et.color.copy(B).multiplyScalar(Y),et.halfWidth.set(U.width*.5,0,0),et.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=et,v++}else if(U.isPointLight){let et=e.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity*S),et.distance=U.distance,et.decay=U.decay,U.castShadow){let dt=U.shadow,ht=n.get(U);ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,ht.shadowCameraNear=dt.camera.near,ht.shadowCameraFar=dt.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=at,s.pointShadowMatrix[m]=U.shadow.matrix,R++}s.point[m]=et,m++}else if(U.isHemisphereLight){let et=e.get(U);et.skyColor.copy(U.color).multiplyScalar(Y*S),et.groundColor.copy(U.groundColor).multiplyScalar(Y*S),s.hemi[y]=et,y++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let D=s.hash;(D.directionalLength!==g||D.pointLength!==m||D.spotLength!==f||D.rectAreaLength!==v||D.hemiLength!==y||D.numDirectionalShadows!==w||D.numPointShadows!==R||D.numSpotShadows!==A||D.numSpotMaps!==E||D.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+E-L,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,D.directionalLength=g,D.pointLength=m,D.spotLength=f,D.rectAreaLength=v,D.hemiLength=y,D.numDirectionalShadows=w,D.numPointShadows=R,D.numSpotShadows=A,D.numSpotMaps=E,D.numLightProbes=M,s.version=yx++)}function l(h,u){let d=0,p=0,x=0,g=0,m=0,f=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let w=h[v];if(w.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(w.isSpotLight){let R=s.spot[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),x++}else if(w.isRectAreaLight){let R=s.rectArea[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(w.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function ku(i,t){let e=new vx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function _x(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new ku(i,t),e.set(r,[c])):a>=o.length?(c=new ku(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xc=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function wx(i,t,e){let n=new br,s=new _t,r=new _t,a=new ze,o=new Xc({depthPacking:Rp}),c=new qc,l={},h=e.maxTextureSize,u={[On]:Ge,[Ge]:On,[Qe]:Qe},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new oe;x.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let f=this.type;this.render=function(A,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Mi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let nt=f!==jn&&this.type===jn,U=f===jn&&this.type!==jn;for(let B=0,Y=A.length;B<Y;B++){let rt=A[B],at=rt.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let et=at.getFrameExtents();if(s.multiply(et),r.copy(at.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,at.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,at.mapSize.y=r.y)),at.map===null||nt===!0||U===!0){let ht=this.type!==jn?{minFilter:rn,magFilter:rn}:{};at.map!==null&&at.map.dispose(),at.map=new Tn(s.x,s.y,ht),at.map.texture.name=rt.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let dt=at.getViewportCount();for(let ht=0;ht<dt;ht++){let wt=at.getViewport(ht);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),G.viewport(a),at.updateMatrices(rt,ht),n=at.getFrustum(),w(E,L,at.camera,rt,this.type)}at.isPointLightShadow!==!0&&this.type===jn&&v(at,L),at.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,D)};function v(A,E){let L=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Tn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,L,p,g,null)}function y(A,E,L,M){let S=null,D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=S.uuid,nt=E.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let B=U[nt];B===void 0&&(B=S.clone(),U[nt]=B,E.addEventListener("dispose",R)),S=B}if(S.visible=E.visible,S.wireframe=E.wireframe,M===jn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=L}return S}function w(A,E,L,M,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let nt=t.update(A),U=A.material;if(Array.isArray(U)){let B=nt.groups;for(let Y=0,rt=B.length;Y<rt;Y++){let at=B[Y],et=U[at.materialIndex];if(et&&et.visible){let dt=y(A,et,M,S);A.onBeforeShadow(i,A,E,L,nt,dt,at),i.renderBufferDirect(L,null,nt,dt,A,at),A.onAfterShadow(i,A,E,L,nt,dt,at)}}}else if(U.visible){let B=y(A,U,M,S);A.onBeforeShadow(i,A,E,L,nt,B,null),i.renderBufferDirect(L,null,nt,B,A,null),A.onAfterShadow(i,A,E,L,nt,B,null)}}let G=A.children;for(let nt=0,U=G.length;nt<U;nt++)w(G[nt],E,L,M,S)}function R(A){A.target.removeEventListener("dispose",R);for(let L in l){let M=l[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Ex(i,t,e){let n=e.isWebGL2;function s(){let N=!1,vt=new ze,bt=null,Vt=new ze(0,0,0,0);return{setMask:function(kt){bt!==kt&&!N&&(i.colorMask(kt,kt,kt,kt),bt=kt)},setLocked:function(kt){N=kt},setClear:function(kt,ue,le,Pe,Ve){Ve===!0&&(kt*=Pe,ue*=Pe,le*=Pe),vt.set(kt,ue,le,Pe),Vt.equals(vt)===!1&&(i.clearColor(kt,ue,le,Pe),Vt.copy(vt))},reset:function(){N=!1,bt=null,Vt.set(-1,0,0,0)}}}function r(){let N=!1,vt=null,bt=null,Vt=null;return{setTest:function(kt){kt?q(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(kt){vt!==kt&&!N&&(i.depthMask(kt),vt=kt)},setFunc:function(kt){if(bt!==kt){switch(kt){case sp:i.depthFunc(i.NEVER);break;case rp:i.depthFunc(i.ALWAYS);break;case ap:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case op:i.depthFunc(i.EQUAL);break;case cp:i.depthFunc(i.GEQUAL);break;case lp:i.depthFunc(i.GREATER);break;case hp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=kt}},setLocked:function(kt){N=kt},setClear:function(kt){Vt!==kt&&(i.clearDepth(kt),Vt=kt)},reset:function(){N=!1,vt=null,bt=null,Vt=null}}}function a(){let N=!1,vt=null,bt=null,Vt=null,kt=null,ue=null,le=null,Pe=null,Ve=null;return{setTest:function(he){N||(he?q(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(he){vt!==he&&!N&&(i.stencilMask(he),vt=he)},setFunc:function(he,ke,hn){(bt!==he||Vt!==ke||kt!==hn)&&(i.stencilFunc(he,ke,hn),bt=he,Vt=ke,kt=hn)},setOp:function(he,ke,hn){(ue!==he||le!==ke||Pe!==hn)&&(i.stencilOp(he,ke,hn),ue=he,le=ke,Pe=hn)},setLocked:function(he){N=he},setClear:function(he){Ve!==he&&(i.clearStencil(he),Ve=he)},reset:function(){N=!1,vt=null,bt=null,Vt=null,kt=null,ue=null,le=null,Pe=null,Ve=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},p={},x=new WeakMap,g=[],m=null,f=!1,v=null,y=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,nt=null,U=null,B=null,Y=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,et=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(dt)[1]),at=et>=1):dt.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),at=et>=2);let ht=null,wt={},j=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Et=new ze().fromArray(j),At=new ze().fromArray(ut);function Pt(N,vt,bt,Vt){let kt=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<bt;le++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(vt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(vt+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return ue}let F={};F[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(F[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),q(i.DEPTH_TEST),c.setFunc(Ca),$(!1),b(xh),q(i.CULL_FACE),P(Mi);function q(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function W(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function X(N,vt){return p[N]!==vt?(i.bindFramebuffer(N,vt),p[N]=vt,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=vt),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=vt)),!0):!1}function T(N,vt){let bt=g,Vt=!1;if(N)if(bt=x.get(vt),bt===void 0&&(bt=[],x.set(vt,bt)),N.isWebGLMultipleRenderTargets){let kt=N.texture;if(bt.length!==kt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,le=kt.length;ue<le;ue++)bt[ue]=i.COLOR_ATTACHMENT0+ue;bt.length=kt.length,Vt=!0}}else bt[0]!==i.COLOR_ATTACHMENT0&&(bt[0]=i.COLOR_ATTACHMENT0,Vt=!0);else bt[0]!==i.BACK&&(bt[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function k(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let H={[Fi]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};if(n)H[bh]=i.MIN,H[wh]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(H[bh]=N.MIN_EXT,H[wh]=N.MAX_EXT)}let z={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,vt,bt,Vt,kt,ue,le,Pe,Ve,he){if(N===Mi){f===!0&&(W(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),N!==Gf){if(N!==v||he!==D){if((y!==Fi||A!==Fi)&&(i.blendEquation(i.FUNC_ADD),y=Fi,A=Fi),he)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,R=null,E=null,L=null,M.set(0,0,0),S=0,v=N,D=he}return}kt=kt||vt,ue=ue||bt,le=le||Vt,(vt!==y||kt!==A)&&(i.blendEquationSeparate(H[vt],H[kt]),y=vt,A=kt),(bt!==w||Vt!==R||ue!==E||le!==L)&&(i.blendFuncSeparate(z[bt],z[Vt],z[ue],z[le]),w=bt,R=Vt,E=ue,L=le),(Pe.equals(M)===!1||Ve!==S)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Ve),M.copy(Pe),S=Ve),v=N,D=!1}function V(N,vt){N.side===Qe?W(i.CULL_FACE):q(i.CULL_FACE);let bt=N.side===Ge;vt&&(bt=!bt),$(bt),N.blending===Rs&&N.transparent===!1?P(Mi):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let Vt=N.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),O(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function b(N){N!==Bf?(q(i.CULL_FACE),N!==nt&&(N===xh?i.cullFace(i.BACK):N===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),nt=N}function _(N){N!==U&&(at&&i.lineWidth(N),U=N)}function O(N,vt,bt){N?(q(i.POLYGON_OFFSET_FILL),(B!==vt||Y!==bt)&&(i.polygonOffset(vt,bt),B=vt,Y=bt)):W(i.POLYGON_OFFSET_FILL)}function J(N){N?q(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function K(N){N===void 0&&(N=i.TEXTURE0+rt-1),ht!==N&&(i.activeTexture(N),ht=N)}function Q(N,vt,bt){bt===void 0&&(ht===null?bt=i.TEXTURE0+rt-1:bt=ht);let Vt=wt[bt];Vt===void 0&&(Vt={type:void 0,texture:void 0},wt[bt]=Vt),(Vt.type!==N||Vt.texture!==vt)&&(ht!==bt&&(i.activeTexture(bt),ht=bt),i.bindTexture(N,vt||F[N]),Vt.type=N,Vt.texture=vt)}function gt(){let N=wt[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){Et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Et.copy(N))}function Ht(N){At.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),At.copy(N))}function ae(N,vt){let bt=u.get(vt);bt===void 0&&(bt=new WeakMap,u.set(vt,bt));let Vt=bt.get(N);Vt===void 0&&(Vt=i.getUniformBlockIndex(vt,N.name),bt.set(N,Vt))}function Jt(N,vt){let Vt=u.get(vt).get(N);h.get(vt)!==Vt&&(i.uniformBlockBinding(vt,Vt,N.__bindingPointIndex),h.set(vt,Vt))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ht=null,wt={},p={},x=new WeakMap,g=[],m=null,f=!1,v=null,y=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,nt=null,U=null,B=null,Y=null,Et.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:q,disable:W,bindFramebuffer:X,drawBuffers:T,useProgram:k,setBlending:P,setMaterial:V,setFlipSided:$,setCullFace:b,setLineWidth:_,setPolygonOffset:O,setScissorTest:J,activeTexture:K,bindTexture:Q,unbindTexture:gt,compressedTexImage2D:ft,compressedTexImage3D:yt,texImage2D:xt,texImage3D:Tt,updateUBOMapping:ae,uniformBlockBinding:Jt,texStorage2D:Rt,texStorage3D:pt,texSubImage2D:Ct,texSubImage3D:Ut,compressedTexSubImage2D:lt,compressedTexSubImage3D:$t,scissor:Dt,viewport:Ht,reset:Mt}}function Sx(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,_){return p?new OffscreenCanvas(b,_):Fa("canvas")}function g(b,_,O,J){let K=1;if((b.width>J||b.height>J)&&(K=J/Math.max(b.width,b.height)),K<1||_===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let Q=_?Uc:Math.floor,gt=Q(K*b.width),ft=Q(K*b.height);u===void 0&&(u=x(gt,ft));let yt=O?x(gt,ft):u;return yt.width=gt,yt.height=ft,yt.getContext("2d").drawImage(b,0,0,gt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+gt+"x"+ft+")."),yt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return eu(b.width)&&eu(b.height)}function f(b){return o?!1:b.wrapS!==En||b.wrapT!==En||b.minFilter!==rn&&b.minFilter!==yn}function v(b,_){return b.generateMipmaps&&_&&b.minFilter!==rn&&b.minFilter!==yn}function y(b){i.generateMipmap(b)}function w(b,_,O,J,K=!1){if(o===!1)return _;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Q=_;if(_===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),_===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RGBA){let gt=K?Ia:de.getTransfer(J);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=gt===xe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function R(b,_,O){return v(b,O)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==yn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function A(b){return b===rn||b===Eh||b===Wo?i.NEAREST:i.LINEAR}function E(b){let _=b.target;_.removeEventListener("dispose",E),M(_),_.isVideoTexture&&h.delete(_)}function L(b){let _=b.target;_.removeEventListener("dispose",L),D(_)}function M(b){let _=n.get(b);if(_.__webglInit===void 0)return;let O=b.source,J=d.get(O);if(J){let K=J[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(b),Object.keys(J).length===0&&d.delete(O)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let O=b.source,J=d.get(O);delete J[_.__cacheKey],a.memory.textures--}function D(b){let _=b.texture,O=n.get(b),J=n.get(_);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(O.__webglFramebuffer[K]))for(let Q=0;Q<O.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(O.__webglFramebuffer[K]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[K])}else{if(Array.isArray(O.__webglFramebuffer))for(let K=0;K<O.__webglFramebuffer.length;K++)i.deleteFramebuffer(O.__webglFramebuffer[K]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let K=0;K<O.__webglColorRenderbuffer.length;K++)O.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[K]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let K=0,Q=_.length;K<Q;K++){let gt=n.get(_[K]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(_[K])}n.remove(_),n.remove(b)}let G=0;function nt(){G=0}function U(){let b=G;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function B(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Y(b,_){let O=n.get(b);if(b.isVideoTexture&&V(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(O,b,_);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function rt(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){Et(O,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function at(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){Et(O,b,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function et(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){At(O,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let dt={[ii]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Lc]:i.MIRRORED_REPEAT},ht={[rn]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[xp]:i.LINEAR_MIPMAP_NEAREST,[vr]:i.LINEAR_MIPMAP_LINEAR},wt={[Pp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[dd]:i.LEQUAL,[Ip]:i.EQUAL,[Np]:i.GEQUAL,[Dp]:i.GREATER,[Up]:i.NOTEQUAL};function j(b,_,O){if(O?(i.texParameteri(b,i.TEXTURE_WRAP_S,dt[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,dt[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,dt[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ht[_.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==En||_.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,A(_.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,A(_.minFilter)),_.minFilter!==rn&&_.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,wt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let J=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===rn||_.minFilter!==Wo&&_.minFilter!==vr||_.type===_i&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===_r&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function ut(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,K=d.get(J);K===void 0&&(K={},d.set(J,K));let Q=B(_);if(Q!==b.__cacheKey){K[Q]===void 0&&(K[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[Q].usedTimes++;let gt=K[b.__cacheKey];gt!==void 0&&(K[b.__cacheKey].usedTimes--,gt.usedTimes===0&&S(_)),b.__cacheKey=Q,b.__webglTexture=K[Q].texture}return O}function Et(b,_,O){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let K=ut(b,_),Q=_.source;e.bindTexture(J,b.__webglTexture,i.TEXTURE0+O);let gt=n.get(Q);if(Q.version!==gt.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let ft=de.getPrimaries(de.workingColorSpace),yt=_.colorSpace===xn?null:de.getPrimaries(_.colorSpace),Ct=_.colorSpace===xn||ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Ut=f(_)&&m(_.image)===!1,lt=g(_.image,Ut,!1,s.maxTextureSize);lt=$(_,lt);let $t=m(lt)||o,Rt=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),xt=w(_.internalFormat,Rt,pt,_.colorSpace,_.isVideoTexture);j(J,_,$t);let Tt,Dt=_.mipmaps,Ht=o&&_.isVideoTexture!==!0&&xt!==hd,ae=gt.__version===void 0||K===!0,Jt=R(_,lt,$t);if(_.isDepthTexture)xt=i.DEPTH_COMPONENT,o?_.type===_i?xt=i.DEPTH_COMPONENT32F:_.type===vi?xt=i.DEPTH_COMPONENT24:_.type===Bi?xt=i.DEPTH24_STENCIL8:xt=i.DEPTH_COMPONENT16:_.type===_i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===zi&&xt===i.DEPTH_COMPONENT&&_.type!==El&&_.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=vi,pt=r.convert(_.type)),_.format===Ds&&xt===i.DEPTH_COMPONENT&&(xt=i.DEPTH_STENCIL,_.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Bi,pt=r.convert(_.type))),ae&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,xt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,xt,lt.width,lt.height,0,Rt,pt,null));else if(_.isDataTexture)if(Dt.length>0&&$t){Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,xt,Dt[0].width,Dt[0].height);for(let Mt=0,N=Dt.length;Mt<N;Mt++)Tt=Dt[Mt],Ht?e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,Rt,pt,Tt.data):e.texImage2D(i.TEXTURE_2D,Mt,xt,Tt.width,Tt.height,0,Rt,pt,Tt.data);_.generateMipmaps=!1}else Ht?(ae&&e.texStorage2D(i.TEXTURE_2D,Jt,xt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Rt,pt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,lt.width,lt.height,0,Rt,pt,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,xt,Dt[0].width,Dt[0].height,lt.depth);for(let Mt=0,N=Dt.length;Mt<N;Mt++)Tt=Dt[Mt],_.format!==Sn?Rt!==null?Ht?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Tt.width,Tt.height,lt.depth,Rt,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,xt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Tt.width,Tt.height,lt.depth,Rt,pt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,xt,Tt.width,Tt.height,lt.depth,0,Rt,pt,Tt.data)}else{Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,xt,Dt[0].width,Dt[0].height);for(let Mt=0,N=Dt.length;Mt<N;Mt++)Tt=Dt[Mt],_.format!==Sn?Rt!==null?Ht?e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,xt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt.width,Tt.height,Rt,pt,Tt.data):e.texImage2D(i.TEXTURE_2D,Mt,xt,Tt.width,Tt.height,0,Rt,pt,Tt.data)}else if(_.isDataArrayTexture)Ht?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,xt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Rt,pt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,lt.width,lt.height,lt.depth,0,Rt,pt,lt.data);else if(_.isData3DTexture)Ht?(ae&&e.texStorage3D(i.TEXTURE_3D,Jt,xt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Rt,pt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,lt.width,lt.height,lt.depth,0,Rt,pt,lt.data);else if(_.isFramebufferTexture){if(ae)if(Ht)e.texStorage2D(i.TEXTURE_2D,Jt,xt,lt.width,lt.height);else{let Mt=lt.width,N=lt.height;for(let vt=0;vt<Jt;vt++)e.texImage2D(i.TEXTURE_2D,vt,xt,Mt,N,0,Rt,pt,null),Mt>>=1,N>>=1}}else if(Dt.length>0&&$t){Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,xt,Dt[0].width,Dt[0].height);for(let Mt=0,N=Dt.length;Mt<N;Mt++)Tt=Dt[Mt],Ht?e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Rt,pt,Tt):e.texImage2D(i.TEXTURE_2D,Mt,xt,Rt,pt,Tt);_.generateMipmaps=!1}else Ht?(ae&&e.texStorage2D(i.TEXTURE_2D,Jt,xt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,pt,lt)):e.texImage2D(i.TEXTURE_2D,0,xt,Rt,pt,lt);v(_,$t)&&y(J),gt.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function At(b,_,O){if(_.image.length!==6)return;let J=ut(b,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let Q=n.get(K);if(K.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let gt=de.getPrimaries(de.workingColorSpace),ft=_.colorSpace===xn?null:de.getPrimaries(_.colorSpace),yt=_.colorSpace===xn||gt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ct=_.isCompressedTexture||_.image[0].isCompressedTexture,Ut=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let Mt=0;Mt<6;Mt++)!Ct&&!Ut?lt[Mt]=g(_.image[Mt],!1,!0,s.maxCubemapSize):lt[Mt]=Ut?_.image[Mt].image:_.image[Mt],lt[Mt]=$(_,lt[Mt]);let $t=lt[0],Rt=m($t)||o,pt=r.convert(_.format,_.colorSpace),xt=r.convert(_.type),Tt=w(_.internalFormat,pt,xt,_.colorSpace),Dt=o&&_.isVideoTexture!==!0,Ht=Q.__version===void 0||J===!0,ae=R(_,$t,Rt);j(i.TEXTURE_CUBE_MAP,_,Rt);let Jt;if(Ct){Dt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Tt,$t.width,$t.height);for(let Mt=0;Mt<6;Mt++){Jt=lt[Mt].mipmaps;for(let N=0;N<Jt.length;N++){let vt=Jt[N];_.format!==Sn?pt!==null?Dt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N,0,0,vt.width,vt.height,pt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N,Tt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N,0,0,vt.width,vt.height,pt,xt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N,Tt,vt.width,vt.height,0,pt,xt,vt.data)}}}else{Jt=_.mipmaps,Dt&&Ht&&(Jt.length>0&&ae++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Tt,lt[0].width,lt[0].height));for(let Mt=0;Mt<6;Mt++)if(Ut){Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,lt[Mt].width,lt[Mt].height,pt,xt,lt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Tt,lt[Mt].width,lt[Mt].height,0,pt,xt,lt[Mt].data);for(let N=0;N<Jt.length;N++){let bt=Jt[N].image[Mt].image;Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N+1,0,0,bt.width,bt.height,pt,xt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N+1,Tt,bt.width,bt.height,0,pt,xt,bt.data)}}else{Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,pt,xt,lt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Tt,pt,xt,lt[Mt]);for(let N=0;N<Jt.length;N++){let vt=Jt[N];Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N+1,0,0,pt,xt,vt.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,N+1,Tt,pt,xt,vt.image[Mt])}}}v(_,Rt)&&y(i.TEXTURE_CUBE_MAP),Q.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Pt(b,_,O,J,K,Q){let gt=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),yt=w(O.internalFormat,gt,ft,O.colorSpace);if(!n.get(_).__hasExternalTextures){let Ut=Math.max(1,_.width>>Q),lt=Math.max(1,_.height>>Q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Q,yt,Ut,lt,_.depth,0,gt,ft,null):e.texImage2D(K,Q,yt,Ut,lt,0,gt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,n.get(O).__webglTexture,0,z(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,n.get(O).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(b,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer&&!_.stencilBuffer){let J=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||P(_)){let K=_.depthTexture;K&&K.isDepthTexture&&(K.type===_i?J=i.DEPTH_COMPONENT32F:K.type===vi&&(J=i.DEPTH_COMPONENT24));let Q=z(_);P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,J,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,J,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(_.depthBuffer&&_.stencilBuffer){let J=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let J=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let K=0;K<J.length;K++){let Q=J[K],gt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),yt=w(Q.internalFormat,gt,ft,Q.colorSpace),Ct=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,yt,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,yt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let J=n.get(_.depthTexture).__webglTexture,K=z(_);if(_.depthTexture.format===zi)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Ds)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function W(b){let _=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");q(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]=i.createRenderbuffer(),F(_.__webglDepthbuffer[J],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),F(_.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(b,_,O){let J=n.get(b);_!==void 0&&Pt(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&W(b)}function T(b){let _=b.texture,O=n.get(b),J=n.get(_);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++);let K=b.isWebGLCubeRenderTarget===!0,Q=b.isWebGLMultipleRenderTargets===!0,gt=m(b)||o;if(K){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let yt=0;yt<_.mipmaps.length;yt++)O.__webglFramebuffer[ft][yt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let ft=b.texture;for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Ut=n.get(ft[yt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&P(b)===!1){let ft=Q?_:[_];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){let Ct=ft[yt];O.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[yt]);let Ut=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),$t=w(Ct.internalFormat,Ut,lt,Ct.colorSpace,b.isXRRenderTarget===!0),Rt=z(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,$t,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,O.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),F(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),j(i.TEXTURE_CUBE_MAP,_,gt);for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Pt(O.__webglFramebuffer[ft][yt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else Pt(O.__webglFramebuffer[ft],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);v(_,gt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){let ft=b.texture;for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Ut=ft[yt],lt=n.get(Ut);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),j(i.TEXTURE_2D,Ut,gt),Pt(O.__webglFramebuffer,b,Ut,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(Ut,gt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,J.__webglTexture),j(ft,_,gt),o&&_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Pt(O.__webglFramebuffer[yt],b,_,i.COLOR_ATTACHMENT0,ft,yt);else Pt(O.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ft,0);v(_,gt)&&y(ft),e.unbindTexture()}b.depthBuffer&&W(b)}function k(b){let _=m(b)||o,O=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let J=0,K=O.length;J<K;J++){let Q=O[J];if(v(Q,_)){let gt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ft=n.get(Q).__webglTexture;e.bindTexture(gt,ft),y(gt),e.unbindTexture()}}}function H(b){if(o&&b.samples>0&&P(b)===!1){let _=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],O=b.width,J=b.height,K=i.COLOR_BUFFER_BIT,Q=[],gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(b),yt=b.isWebGLMultipleRenderTargets===!0;if(yt)for(let Ct=0;Ct<_.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ct=0;Ct<_.length;Ct++){Q.push(i.COLOR_ATTACHMENT0+Ct),b.depthBuffer&&Q.push(gt);let Ut=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Ut===!1&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]),Ut===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[gt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[gt])),yt){let lt=n.get(_[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,K,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<_.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]);let Ut=n.get(_[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function z(b){return Math.min(s.maxSamples,b.samples)}function P(b){let _=n.get(b);return o&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function V(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function $(b,_){let O=b.colorSpace,J=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Dc||O!==si&&O!==xn&&(de.getTransfer(O)===xe?o===!1?t.has("EXT_sRGB")===!0&&J===Sn?(b.format=Dc,b.minFilter=yn,b.generateMipmaps=!1):_=ka.sRGBToLinear(_):(J!==Sn||K!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}this.allocateTextureUnit=U,this.resetTextureUnits=nt,this.setTexture2D=Y,this.setTexture2DArray=rt,this.setTexture3D=at,this.setTextureCube=et,this.rebindTextures=X,this.setupRenderTarget=T,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=P}function Tx(i,t,e){let n=e.isWebGL2;function s(r,a=xn){let o,c=de.getTransfer(a);if(r===wi)return i.UNSIGNED_BYTE;if(r===rd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ad)return i.UNSIGNED_SHORT_5_5_5_1;if(r===vp)return i.BYTE;if(r===_p)return i.SHORT;if(r===El)return i.UNSIGNED_SHORT;if(r===sd)return i.INT;if(r===vi)return i.UNSIGNED_INT;if(r===_i)return i.FLOAT;if(r===_r)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Mp)return i.ALPHA;if(r===Sn)return i.RGBA;if(r===bp)return i.LUMINANCE;if(r===wp)return i.LUMINANCE_ALPHA;if(r===zi)return i.DEPTH_COMPONENT;if(r===Ds)return i.DEPTH_STENCIL;if(r===Dc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ep)return i.RED;if(r===od)return i.RED_INTEGER;if(r===Sp)return i.RG;if(r===cd)return i.RG_INTEGER;if(r===ld)return i.RGBA_INTEGER;if(r===Xo||r===qo||r===Yo||r===$o)if(c===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sh||r===Th||r===Ah||r===Rh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Sh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Th)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ah)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hd)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ch||r===Ph)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ch)return c===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ph)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===Oh||r===Fh||r===kh||r===Hh||r===Bh||r===zh||r===Gh||r===Vh||r===Wh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Lh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ih)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Oh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zo||r===Xh||r===qh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Zo)return c===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tp||r===Yh||r===$h||r===Zh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Zo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Yh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$h)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Yc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ot=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$c=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,g=e.getContextAttributes(),m=null,f=null,v=[],y=[],w=new _t,R=null,A=new Xe;A.layers.enable(1),A.viewport=new ze;let E=new Xe;E.layers.enable(2),E.viewport=new ze;let L=[A,E],M=new Yc;M.layers.enable(1),M.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=v[j];return ut===void 0&&(ut=new mr,v[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=v[j];return ut===void 0&&(ut=new mr,v[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=v[j];return ut===void 0&&(ut=new mr,v[j]=ut),ut.getHandSpace()};function G(j){let ut=y.indexOf(j.inputSource);if(ut===-1)return;let Et=v[ut];Et!==void 0&&(Et.update(j.inputSource,j.frame,l||a),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function nt(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",U);for(let j=0;j<v.length;j++){let ut=y[j];ut!==null&&(y[j]=null,v[j].disconnect(ut))}S=null,D=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ut={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Tn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,Et=null,At=null;g.depth&&(At=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?Ds:zi,Et=g.stencil?Bi:vi);let Pt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new Tn(d.textureWidth,d.textureHeight,{format:Sn,type:wi,depthTexture:new qa(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let F=t.properties.get(f);F.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(j){for(let ut=0;ut<j.removed.length;ut++){let Et=j.removed[ut],At=y.indexOf(Et);At>=0&&(y[At]=null,v[At].disconnect(Et))}for(let ut=0;ut<j.added.length;ut++){let Et=j.added[ut],At=y.indexOf(Et);if(At===-1){for(let F=0;F<v.length;F++)if(F>=y.length){y.push(Et),At=F;break}else if(y[F]===null){y[F]=Et,At=F;break}if(At===-1)break}let Pt=v[At];Pt&&Pt.connect(Et)}}let B=new I,Y=new I;function rt(j,ut,Et){B.setFromMatrixPosition(ut.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);let At=B.distanceTo(Y),Pt=ut.projectionMatrix.elements,F=Et.projectionMatrix.elements,q=Pt[14]/(Pt[10]-1),W=Pt[14]/(Pt[10]+1),X=(Pt[9]+1)/Pt[5],T=(Pt[9]-1)/Pt[5],k=(Pt[8]-1)/Pt[0],H=(F[8]+1)/F[0],z=q*k,P=q*H,V=At/(-k+H),$=V*-k;ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX($),j.translateZ(V),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let b=q+V,_=W+V,O=z-$,J=P+(At-$),K=X*W/_*b,Q=T*W/_*b;j.projectionMatrix.makePerspective(O,J,K,Q,b,_),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function at(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;M.near=E.near=A.near=j.near,M.far=E.far=A.far=j.far,(S!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,D=M.far);let ut=j.parent,Et=M.cameras;at(M,ut);for(let At=0;At<Et.length;At++)at(Et[At],ut);Et.length===2?rt(M,A,E):M.projectionMatrix.copy(A.projectionMatrix),et(j,M,ut)};function et(j,ut,Et){Et===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)};let dt=null;function ht(j,ut){if(h=ut.getViewerPose(l||a),x=ut,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let At=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,At=!0);for(let Pt=0;Pt<Et.length;Pt++){let F=Et[Pt],q=null;if(p!==null)q=p.getViewport(F);else{let X=u.getViewSubImage(d,F);q=X.viewport,Pt===0&&(t.setRenderTargetTextures(f,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(f))}let W=L[Pt];W===void 0&&(W=new Xe,W.layers.enable(Pt),W.viewport=new ze,L[Pt]=W),W.matrix.fromArray(F.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(F.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(q.x,q.y,q.width,q.height),Pt===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),At===!0&&M.cameras.push(W)}}for(let Et=0;Et<v.length;Et++){let At=y[Et],Pt=v[Et];At!==null&&Pt!==void 0&&Pt.update(At,ut,l||a)}dt&&dt(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let wt=new gd;wt.setAnimationLoop(ht),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}};function Rx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,md(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,y,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ge&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ge&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*y,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,y){let w=y.program;n.uniformBlockBinding(v,w)}function l(v,y){let w=s[v.id];w===void 0&&(x(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let y=u();v.__bindingPointIndex=y;let w=i.createBuffer(),R=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,w),w}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],w=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,E=w.length;A<E;A++){let L=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,S=L.length;M<S;M++){let D=L[M];if(p(D,A,M,R)===!0){let G=D.__offset,nt=Array.isArray(D.value)?D.value:[D.value],U=0;for(let B=0;B<nt.length;B++){let Y=nt[B],rt=g(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+U,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,U),U+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,w,R){let A=v.value,E=y+"_"+w;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let L=R[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function x(v){let y=v.uniforms,w=0,R=16;for(let E=0,L=y.length;E<L;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,D=M.length;S<D;S++){let G=M[S],nt=Array.isArray(G.value)?G.value:[G.value];for(let U=0,B=nt.length;U<B;U++){let Y=nt[U],rt=g(Y),at=w%R;at!==0&&R-at<rt.boundary&&(w+=R-at),G.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=rt.storage}}}let A=w%R;return A>0&&(w+=R-A),v.__size=w,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wr=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,f=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=bi,this.toneMappingExposure=1;let y=this,w=!1,R=0,A=0,E=null,L=-1,M=null,S=new ze,D=new ze,G=null,nt=new It(0),U=0,B=e.width,Y=e.height,rt=1,at=null,et=null,dt=new ze(0,0,B,Y),ht=new ze(0,0,B,Y),wt=!1,j=new br,ut=!1,Et=!1,At=null,Pt=new zt,F=new _t,q=new I,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function X(){return E===null?rt:1}let T=n;function k(C,Z){for(let it=0;it<C.length;it++){let st=C[it],tt=e.getContext(st,Z);if(tt!==null)return tt}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_l}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",vt,!1),T===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),T=k(Z,C),T===null)throw k(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),T.getShaderPrecisionFormat===void 0&&(T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,z,P,V,$,b,_,O,J,K,Q,gt,ft,yt,Ct,Ut,lt,$t,Rt,pt,xt,Tt,Dt,Ht;function ae(){H=new $g(T),z=new Gg(T,H,t),H.init(z),Tt=new Tx(T,H,z),P=new Ex(T,H,z),V=new Kg(T),$=new dx,b=new Sx(T,H,P,$,z,Tt,V),_=new Wg(y),O=new Yg(y),J=new rm(T,z),Dt=new Bg(T,H,J,z),K=new Zg(T,J,V,Dt),Q=new ey(T,K,J,V),Rt=new ty(T,z,b),Ut=new Vg($),gt=new ux(y,_,O,H,z,Dt,Ut),ft=new Rx(y,$),yt=new px,Ct=new _x(H,z),$t=new Hg(y,_,O,P,Q,d,c),lt=new wx(y,Q,z),Ht=new Cx(T,V,z,P),pt=new zg(T,H,V,z),xt=new Jg(T,H,V,z),V.programs=gt.programs,y.capabilities=z,y.extensions=H,y.properties=$,y.renderLists=yt,y.shadowMap=lt,y.state=P,y.info=V}ae();let Jt=new $c(y,T);this.xr=Jt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(C){C!==void 0&&(rt=C,this.setSize(B,Y,!1))},this.getSize=function(C){return C.set(B,Y)},this.setSize=function(C,Z,it=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,Y=Z,e.width=Math.floor(C*rt),e.height=Math.floor(Z*rt),it===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(B*rt,Y*rt).floor()},this.setDrawingBufferSize=function(C,Z,it){B=C,Y=Z,rt=it,e.width=Math.floor(C*it),e.height=Math.floor(Z*it),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,Z,it,st){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,Z,it,st),P.viewport(S.copy(dt).multiplyScalar(rt).floor())},this.getScissor=function(C){return C.copy(ht)},this.setScissor=function(C,Z,it,st){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,Z,it,st),P.scissor(D.copy(ht).multiplyScalar(rt).floor())},this.getScissorTest=function(){return wt},this.setScissorTest=function(C){P.setScissorTest(wt=C)},this.setOpaqueSort=function(C){at=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(C=!0,Z=!0,it=!0){let st=0;if(C){let tt=!1;if(E!==null){let Lt=E.texture.format;tt=Lt===ld||Lt===cd||Lt===od}if(tt){let Lt=E.texture.type,Ft=Lt===wi||Lt===vi||Lt===El||Lt===Bi||Lt===rd||Lt===ad,Xt=$t.getClearColor(),Zt=$t.getClearAlpha(),te=Xt.r,Kt=Xt.g,jt=Xt.b;Ft?(p[0]=te,p[1]=Kt,p[2]=jt,p[3]=Zt,T.clearBufferuiv(T.COLOR,0,p)):(x[0]=te,x[1]=Kt,x[2]=jt,x[3]=Zt,T.clearBufferiv(T.COLOR,0,x))}else st|=T.COLOR_BUFFER_BIT}Z&&(st|=T.DEPTH_BUFFER_BIT),it&&(st|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),yt.dispose(),Ct.dispose(),$.dispose(),_.dispose(),O.dispose(),Q.dispose(),Dt.dispose(),Ht.dispose(),gt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Ve),Jt.removeEventListener("sessionend",he),At&&(At.dispose(),At=null),ke.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=V.autoReset,Z=lt.enabled,it=lt.autoUpdate,st=lt.needsUpdate,tt=lt.type;ae(),V.autoReset=C,lt.enabled=Z,lt.autoUpdate=it,lt.needsUpdate=st,lt.type=tt}function vt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bt(C){let Z=C.target;Z.removeEventListener("dispose",bt),Vt(Z)}function Vt(C){kt(C),$.remove(C)}function kt(C){let Z=$.get(C).programs;Z!==void 0&&(Z.forEach(function(it){gt.releaseProgram(it)}),C.isShaderMaterial&&gt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,it,st,tt,Lt){Z===null&&(Z=W);let Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Xt=Of(C,Z,it,st,tt);P.setMaterial(st,Ft);let Zt=it.index,te=1;if(st.wireframe===!0){if(Zt=K.getWireframeAttribute(it),Zt===void 0)return;te=2}let Kt=it.drawRange,jt=it.attributes.position,Le=Kt.start*te,un=(Kt.start+Kt.count)*te;Lt!==null&&(Le=Math.max(Le,Lt.start*te),un=Math.min(un,(Lt.start+Lt.count)*te)),Zt!==null?(Le=Math.max(Le,0),un=Math.min(un,Zt.count)):jt!=null&&(Le=Math.max(Le,0),un=Math.min(un,jt.count));let He=un-Le;if(He<0||He===1/0)return;Dt.setup(tt,st,Xt,it,Zt);let qn,we=pt;if(Zt!==null&&(qn=J.get(Zt),we=xt,we.setIndex(qn)),tt.isMesh)st.wireframe===!0?(P.setLineWidth(st.wireframeLinewidth*X()),we.setMode(T.LINES)):we.setMode(T.TRIANGLES);else if(tt.isLine){let ne=st.linewidth;ne===void 0&&(ne=1),P.setLineWidth(ne*X()),tt.isLineSegments?we.setMode(T.LINES):tt.isLineLoop?we.setMode(T.LINE_LOOP):we.setMode(T.LINE_STRIP)}else tt.isPoints?we.setMode(T.POINTS):tt.isSprite&&we.setMode(T.TRIANGLES);if(tt.isBatchedMesh)we.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)we.renderInstances(Le,He,tt.count);else if(it.isInstancedBufferGeometry){let ne=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Bo=Math.min(it.instanceCount,ne);we.renderInstances(Le,He,Bo)}else we.render(Le,He)};function ue(C,Z,it){C.transparent===!0&&C.side===Qe&&C.forceSinglePass===!1?(C.side=Ge,C.needsUpdate=!0,fi(C,Z,it),C.side=On,C.needsUpdate=!0,fi(C,Z,it),C.side=Qe):fi(C,Z,it)}this.compile=function(C,Z,it=null){it===null&&(it=C),m=Ct.get(it),m.init(),v.push(m),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),C!==it&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights(y._useLegacyLights);let st=new Set;return C.traverse(function(tt){let Lt=tt.material;if(Lt)if(Array.isArray(Lt))for(let Ft=0;Ft<Lt.length;Ft++){let Xt=Lt[Ft];ue(Xt,it,tt),st.add(Xt)}else ue(Lt,it,tt),st.add(Lt)}),v.pop(),m=null,st},this.compileAsync=function(C,Z,it=null){let st=this.compile(C,Z,it);return new Promise(tt=>{function Lt(){if(st.forEach(function(Ft){$.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){tt(C);return}setTimeout(Lt,10)}H.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let le=null;function Pe(C){le&&le(C)}function Ve(){ke.stop()}function he(){ke.start()}let ke=new gd;ke.setAnimationLoop(Pe),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(C){le=C,Jt.setAnimationLoop(C),C===null?ke.stop():ke.start()},Jt.addEventListener("sessionstart",Ve),Jt.addEventListener("sessionend",he),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(Z),Z=Jt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Z,E),m=Ct.get(C,v.length),m.init(),v.push(m),Pt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(Pt),Et=this.localClippingEnabled,ut=Ut.init(this.clippingPlanes,Et),g=yt.get(C,f.length),g.init(),f.push(g),hn(C,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(at,et),this.info.render.frame++,ut===!0&&Ut.beginShadows();let it=m.state.shadowsArray;if(lt.render(it,C,Z),ut===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),$t.render(g,C),m.setupLights(y._useLegacyLights),Z.isArrayCamera){let st=Z.cameras;for(let tt=0,Lt=st.length;tt<Lt;tt++){let Ft=st[tt];nr(g,C,Ft,Ft.viewport)}}else nr(g,C,Z);E!==null&&(b.updateMultisampleRenderTarget(E),b.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,Z),Dt.resetDefaultState(),L=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function hn(C,Z,it,st){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){st&&q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);let Ft=Q.update(C),Xt=C.material;Xt.visible&&g.push(C,Ft,Xt,it,q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){let Ft=Q.update(C),Xt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),q.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),q.copy(Ft.boundingSphere.center)),q.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Xt)){let Zt=Ft.groups;for(let te=0,Kt=Zt.length;te<Kt;te++){let jt=Zt[te],Le=Xt[jt.materialIndex];Le&&Le.visible&&g.push(C,Ft,Le,it,q.z,jt)}}else Xt.visible&&g.push(C,Ft,Xt,it,q.z,null)}}let Lt=C.children;for(let Ft=0,Xt=Lt.length;Ft<Xt;Ft++)hn(Lt[Ft],Z,it,st)}function nr(C,Z,it,st){let tt=C.opaque,Lt=C.transmissive,Ft=C.transparent;m.setupLightsView(it),ut===!0&&Ut.setGlobalState(y.clippingPlanes,it),Lt.length>0&&Yr(tt,Lt,Z,it),st&&P.viewport(S.copy(st)),tt.length>0&&di(tt,Z,it),Lt.length>0&&di(Lt,Z,it),Ft.length>0&&di(Ft,Z,it),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Yr(C,Z,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Lt=z.isWebGL2;At===null&&(At=new Tn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")?_r:wi,minFilter:vr,samples:Lt?4:0})),y.getDrawingBufferSize(F),Lt?At.setSize(F.x,F.y):At.setSize(Uc(F.x),Uc(F.y));let Ft=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(nt),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let Xt=y.toneMapping;y.toneMapping=bi,di(C,it,st),b.updateMultisampleRenderTarget(At),b.updateRenderTargetMipmap(At);let Zt=!1;for(let te=0,Kt=Z.length;te<Kt;te++){let jt=Z[te],Le=jt.object,un=jt.geometry,He=jt.material,qn=jt.group;if(He.side===Qe&&Le.layers.test(st.layers)){let we=He.side;He.side=Ge,He.needsUpdate=!0,ir(Le,it,st,un,He,qn),He.side=we,He.needsUpdate=!0,Zt=!0}}Zt===!0&&(b.updateMultisampleRenderTarget(At),b.updateRenderTargetMipmap(At)),y.setRenderTarget(Ft),y.setClearColor(nt,U),y.toneMapping=Xt}function di(C,Z,it){let st=Z.isScene===!0?Z.overrideMaterial:null;for(let tt=0,Lt=C.length;tt<Lt;tt++){let Ft=C[tt],Xt=Ft.object,Zt=Ft.geometry,te=st===null?Ft.material:st,Kt=Ft.group;Xt.layers.test(it.layers)&&ir(Xt,Z,it,Zt,te,Kt)}}function ir(C,Z,it,st,tt,Lt){C.onBeforeRender(y,Z,it,st,tt,Lt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(y,Z,it,st,C,Lt),tt.transparent===!0&&tt.side===Qe&&tt.forceSinglePass===!1?(tt.side=Ge,tt.needsUpdate=!0,y.renderBufferDirect(it,Z,st,tt,C,Lt),tt.side=On,tt.needsUpdate=!0,y.renderBufferDirect(it,Z,st,tt,C,Lt),tt.side=Qe):y.renderBufferDirect(it,Z,st,tt,C,Lt),C.onAfterRender(y,Z,it,st,tt,Lt)}function fi(C,Z,it){Z.isScene!==!0&&(Z=W);let st=$.get(C),tt=m.state.lights,Lt=m.state.shadowsArray,Ft=tt.state.version,Xt=gt.getParameters(C,tt.state,Lt,Z,it),Zt=gt.getProgramCacheKey(Xt),te=st.programs;st.environment=C.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(C.isMeshStandardMaterial?O:_).get(C.envMap||st.environment),te===void 0&&(C.addEventListener("dispose",bt),te=new Map,st.programs=te);let Kt=te.get(Zt);if(Kt!==void 0){if(st.currentProgram===Kt&&st.lightsStateVersion===Ft)return Zr(C,Xt),Kt}else Xt.uniforms=gt.getUniforms(C),C.onBuild(it,Xt,y),C.onBeforeCompile(Xt,y),Kt=gt.acquireProgram(Xt,Zt),te.set(Zt,Kt),st.uniforms=Xt.uniforms;let jt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=Ut.uniform),Zr(C,Xt),st.needsLights=kf(C),st.lightsStateVersion=Ft,st.needsLights&&(jt.ambientLightColor.value=tt.state.ambient,jt.lightProbe.value=tt.state.probe,jt.directionalLights.value=tt.state.directional,jt.directionalLightShadows.value=tt.state.directionalShadow,jt.spotLights.value=tt.state.spot,jt.spotLightShadows.value=tt.state.spotShadow,jt.rectAreaLights.value=tt.state.rectArea,jt.ltc_1.value=tt.state.rectAreaLTC1,jt.ltc_2.value=tt.state.rectAreaLTC2,jt.pointLights.value=tt.state.point,jt.pointLightShadows.value=tt.state.pointShadow,jt.hemisphereLights.value=tt.state.hemi,jt.directionalShadowMap.value=tt.state.directionalShadowMap,jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,jt.spotShadowMap.value=tt.state.spotShadowMap,jt.spotLightMatrix.value=tt.state.spotLightMatrix,jt.spotLightMap.value=tt.state.spotLightMap,jt.pointShadowMap.value=tt.state.pointShadowMap,jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),st.currentProgram=Kt,st.uniformsList=null,Kt}function $r(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Ps.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Zr(C,Z){let it=$.get(C);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function Of(C,Z,it,st,tt){Z.isScene!==!0&&(Z=W),b.resetTextureUnits();let Lt=Z.fog,Ft=st.isMeshStandardMaterial?Z.environment:null,Xt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:si,Zt=(st.isMeshStandardMaterial?O:_).get(st.envMap||Ft),te=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),jt=!!it.morphAttributes.position,Le=!!it.morphAttributes.normal,un=!!it.morphAttributes.color,He=bi;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(He=y.toneMapping);let qn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,we=qn!==void 0?qn.length:0,ne=$.get(st),Bo=m.state.lights;if(ut===!0&&(Et===!0||C!==M)){let mn=C===M&&st.id===L;Ut.setState(st,C,mn)}let Te=!1;st.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Bo.state.version||ne.outputColorSpace!==Xt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||ne.envMap!==Zt||st.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ut.numPlanes||ne.numIntersection!==Ut.numIntersection)||ne.vertexAlphas!==te||ne.vertexTangents!==Kt||ne.morphTargets!==jt||ne.morphNormals!==Le||ne.morphColors!==un||ne.toneMapping!==He||z.isWebGL2===!0&&ne.morphTargetsCount!==we)&&(Te=!0):(Te=!0,ne.__version=st.version);let Pi=ne.currentProgram;Te===!0&&(Pi=fi(st,Z,tt));let gh=!1,sr=!1,zo=!1,Je=Pi.getUniforms(),Li=ne.uniforms;if(P.useProgram(Pi.program)&&(gh=!0,sr=!0,zo=!0),st.id!==L&&(L=st.id,sr=!0),gh||M!==C){Je.setValue(T,"projectionMatrix",C.projectionMatrix),Je.setValue(T,"viewMatrix",C.matrixWorldInverse);let mn=Je.map.cameraPosition;mn!==void 0&&mn.setValue(T,q.setFromMatrixPosition(C.matrixWorld)),z.logarithmicDepthBuffer&&Je.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Je.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,sr=!0,zo=!0)}if(tt.isSkinnedMesh){Je.setOptional(T,tt,"bindMatrix"),Je.setOptional(T,tt,"bindMatrixInverse");let mn=tt.skeleton;mn&&(z.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Je.setValue(T,"boneTexture",mn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(Je.setOptional(T,tt,"batchingTexture"),Je.setValue(T,"batchingTexture",tt._matricesTexture,b));let Go=it.morphAttributes;if((Go.position!==void 0||Go.normal!==void 0||Go.color!==void 0&&z.isWebGL2===!0)&&Rt.update(tt,it,Pi),(sr||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,Je.setValue(T,"receiveShadow",tt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Li.envMap.value=Zt,Li.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),sr&&(Je.setValue(T,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&Ff(Li,zo),Lt&&st.fog===!0&&ft.refreshFogUniforms(Li,Lt),ft.refreshMaterialUniforms(Li,st,rt,Y,At),Ps.upload(T,$r(ne),Li,b)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ps.upload(T,$r(ne),Li,b),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Je.setValue(T,"center",tt.center),Je.setValue(T,"modelViewMatrix",tt.modelViewMatrix),Je.setValue(T,"normalMatrix",tt.normalMatrix),Je.setValue(T,"modelMatrix",tt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let mn=st.uniformsGroups;for(let Vo=0,Hf=mn.length;Vo<Hf;Vo++)if(z.isWebGL2){let yh=mn[Vo];Ht.update(yh,Pi),Ht.bind(yh,Pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pi}function Ff(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,Z,it){$.get(C.texture).__webglTexture=Z,$.get(C.depthTexture).__webglTexture=it;let st=$.get(C);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){let it=$.get(C);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,it=0){E=C,R=Z,A=it;let st=!0,tt=null,Lt=!1,Ft=!1;if(C){let Zt=$.get(C);Zt.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(T.FRAMEBUFFER,null),st=!1):Zt.__webglFramebuffer===void 0?b.setupRenderTarget(C):Zt.__hasExternalTextures&&b.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);let te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ft=!0);let Kt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?tt=Kt[Z][it]:tt=Kt[Z],Lt=!0):z.isWebGL2&&C.samples>0&&b.useMultisampledRTT(C)===!1?tt=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?tt=Kt[it]:tt=Kt,S.copy(C.viewport),D.copy(C.scissor),G=C.scissorTest}else S.copy(dt).multiplyScalar(rt).floor(),D.copy(ht).multiplyScalar(rt).floor(),G=wt;if(P.bindFramebuffer(T.FRAMEBUFFER,tt)&&z.drawBuffers&&st&&P.drawBuffers(C,tt),P.viewport(S),P.scissor(D),P.setScissorTest(G),Lt){let Zt=$.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt.__webglTexture,it)}else if(Ft){let Zt=$.get(C.texture),te=Z||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,it||0,te)}L=-1},this.readRenderTargetPixels=function(C,Z,it,st,tt,Lt,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){P.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let Zt=C.texture,te=Zt.format,Kt=Zt.type;if(te!==Sn&&Tt.convert(te)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Kt===_r&&(H.has("EXT_color_buffer_half_float")||z.isWebGL2&&H.has("EXT_color_buffer_float"));if(Kt!==wi&&Tt.convert(Kt)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===_i&&(z.isWebGL2||H.has("OES_texture_float")||H.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-st&&it>=0&&it<=C.height-tt&&T.readPixels(Z,it,st,tt,Tt.convert(te),Tt.convert(Kt),Lt)}finally{let Zt=E!==null?$.get(E).__webglFramebuffer:null;P.bindFramebuffer(T.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(C,Z,it=0){let st=Math.pow(2,-it),tt=Math.floor(Z.image.width*st),Lt=Math.floor(Z.image.height*st);b.setTexture2D(Z,0),T.copyTexSubImage2D(T.TEXTURE_2D,it,0,0,C.x,C.y,tt,Lt),P.unbindTexture()},this.copyTextureToTexture=function(C,Z,it,st=0){let tt=Z.image.width,Lt=Z.image.height,Ft=Tt.convert(it.format),Xt=Tt.convert(it.type);b.setTexture2D(it,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,it.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,it.unpackAlignment),Z.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,st,C.x,C.y,tt,Lt,Ft,Xt,Z.image.data):Z.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,st,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ft,Z.mipmaps[0].data):T.texSubImage2D(T.TEXTURE_2D,st,C.x,C.y,Ft,Xt,Z.image),st===0&&it.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,it,st,tt=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Lt=C.max.x-C.min.x+1,Ft=C.max.y-C.min.y+1,Xt=C.max.z-C.min.z+1,Zt=Tt.convert(st.format),te=Tt.convert(st.type),Kt;if(st.isData3DTexture)b.setTexture3D(st,0),Kt=T.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)b.setTexture2DArray(st,0),Kt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,st.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,st.unpackAlignment);let jt=T.getParameter(T.UNPACK_ROW_LENGTH),Le=T.getParameter(T.UNPACK_IMAGE_HEIGHT),un=T.getParameter(T.UNPACK_SKIP_PIXELS),He=T.getParameter(T.UNPACK_SKIP_ROWS),qn=T.getParameter(T.UNPACK_SKIP_IMAGES),we=it.isCompressedTexture?it.mipmaps[tt]:it.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,we.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,C.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,C.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,C.min.z),it.isDataTexture||it.isData3DTexture?T.texSubImage3D(Kt,tt,Z.x,Z.y,Z.z,Lt,Ft,Xt,Zt,te,we.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),T.compressedTexSubImage3D(Kt,tt,Z.x,Z.y,Z.z,Lt,Ft,Xt,Zt,we.data)):T.texSubImage3D(Kt,tt,Z.x,Z.y,Z.z,Lt,Ft,Xt,Zt,te,we),T.pixelStorei(T.UNPACK_ROW_LENGTH,jt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Le),T.pixelStorei(T.UNPACK_SKIP_PIXELS,un),T.pixelStorei(T.UNPACK_SKIP_ROWS,He),T.pixelStorei(T.UNPACK_SKIP_IMAGES,qn),tt===0&&st.generateMipmaps&&T.generateMipmap(Kt),P.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?b.setTextureCube(C,0):C.isData3DTexture?b.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?b.setTexture2DArray(C,0):b.setTexture2D(C,0),P.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,P.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Tl?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?Gi:ud}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Gi?Ee:si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Zc=class extends wr{};Zc.prototype.isWebGL1Renderer=!0;var Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Jc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new I,$a=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fn=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,lr=new I,Ms=new I,bs=new I,ws=new _t,hr=new _t,bd=new zt,xa=new I,ur=new I,va=new I,Hu=new _t,Mc=new _t,Bu=new _t,oi=class extends Ae{constructor(t=new Fn){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jc(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new $a(n,3,0,!1)),_s.setAttribute("uv",new $a(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_a(xa.set(-.5,-.5,0),bs,a,Ms,s,r),_a(ur.set(.5,-.5,0),bs,a,Ms,s,r),_a(va.set(.5,.5,0),bs,a,Ms,s,r),Hu.set(0,0),Mc.set(1,0),Bu.set(1,1);let o=t.ray.intersectTriangle(xa,ur,va,!1,lr);if(o===null&&(_a(ur.set(-.5,.5,0),bs,a,Ms,s,r),Mc.set(0,1),o=t.ray.intersectTriangle(xa,va,ur,!1,lr),o===null))return;let c=t.ray.origin.distanceTo(lr);c<t.near||c>t.far||e.push({distance:c,point:lr.clone(),uv:Hi.getInterpolation(lr,xa,ur,va,Hu,Mc,Bu,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _a(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*ws.x-s*ws.y,hr.y=s*ws.x+r*ws.y):hr.copy(ws),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(bd)}var Za=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new zt,zu=new zt,Ma=[],Gu=new ri,Px=new zt,dr=new mt,fr=new ai,Ue=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Gu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),fr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),zu.multiplyMatrices(n,Es),dr.matrixWorld=zu,dr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){let c=Ma[a];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vi=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vu=new I,Wu=new I,Xu=new zt,bc=new Mr,ba=new ai,Kc=class extends Ae{constructor(t=new oe,e=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vu.fromBufferAttribute(e,s-1),Wu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vu.distanceTo(Wu);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Xu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,d=new I,p=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){let f=Math.max(0,a.start),v=Math.min(x.count,a.start+a.count);for(let y=f,w=v-1;y<w;y+=p){let R=x.getX(y),A=x.getX(y+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,A),bc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=f,w=v-1;y<w;y+=p){if(l.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),bc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},qu=new I,Yu=new I,Hs=class extends Kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qu.fromBufferAttribute(e,s),Yu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qu.distanceTo(Yu);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Er=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new zt,jc=new Mr,wa=new ai,Ea=new I,Ja=class extends Ae{constructor(t=new oe,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;$u.copy(s).invert(),jc.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let m=l.getX(x);Ea.fromBufferAttribute(u,m),Zu(Ea,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p;x<g;x++)Ea.fromBufferAttribute(u,x),Zu(Ea,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zu(i,t,e,n,s,r,a){let o=jc.distanceSqToPoint(i);if(o<e){let c=new I;jc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var Bs=class extends vn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new _t:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new zt;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(We(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(We(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new _t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Sa=new I,wc=new Rl,Ec=new Rl,Sc=new Rl,tl=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),wc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),Ec.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Sc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ec.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Sc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(wc.calc(c),Ec.calc(c),Sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Lx(i,t){let e=1-i;return e*e*t}function Ix(i,t){return 2*(1-i)*i*t}function Dx(i,t){return i*i*t}function gr(i,t,e,n){return Lx(i,t)+Ix(i,e)+Dx(i,n)}function Ux(i,t){let e=1-i;return e*e*e*t}function Nx(i,t){let e=1-i;return 3*e*e*i*t}function Ox(i,t){return 3*(1-i)*i*i*t}function Fx(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Ux(i,t)+Nx(i,e)+Ox(i,n)+Fx(i,s)}var Ka=class extends _n{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends _n{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends _n{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends _n{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends _n{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends _n{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ju(o,c.x,l.x,h.x,u.x),Ju(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:tl,CubicBezierCurve:Ka,CubicBezierCurve3:el,EllipseCurve:Sr,LineCurve:ja,LineCurve3:nl,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:il,SplineCurve:to}),rl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sl[s.type]().fromJSON(s))}return this}},Tr=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qa(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ar=class i extends oe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=We(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new I,d=new _t,p=new I,x=new I,g=new I,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(x)}for(let v=0;v<=e;v++){let y=n+v*h*s,w=Math.sin(y),R=Math.cos(y);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),o.push(d.x,d.y);let E=c[3*A+0]*w,L=c[3*A+1],M=c[3*A+0]*R;l.push(E,L,M)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let w=y+v*t.length,R=w,A=w+t.length,E=w+t.length+1,L=w+1;r.push(R,A,L),r.push(E,L,A)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},zs=class i extends Ar{constructor(t=1,e=1,n=4,s=8){let r=new Tr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},eo=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new _t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=n/2,f=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function v(){let w=new I,R=new I,A=0,E=(e-t)/n;for(let L=0;L<=r;L++){let M=[],S=L/r,D=S*(e-t)+t;for(let G=0;G<=s;G++){let nt=G/s,U=nt*c+o,B=Math.sin(U),Y=Math.cos(U);R.x=D*B,R.y=-S*n+m,R.z=D*Y,u.push(R.x,R.y,R.z),w.set(B,E,Y).normalize(),d.push(w.x,w.y,w.z),p.push(nt,1-S),M.push(x++)}g.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let S=g[M][L],D=g[M+1][L],G=g[M+1][L+1],nt=g[M][L+1];h.push(S,D,nt),h.push(D,G,nt),A+=6}l.addGroup(f,A,0),f+=A}function y(w){let R=x,A=new _t,E=new I,L=0,M=w===!0?t:e,S=w===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),x++;let D=x;for(let G=0;G<=s;G++){let U=G/s*c+o,B=Math.cos(U),Y=Math.sin(U);E.x=M*Y,E.y=m*S,E.z=M*B,u.push(E.x,E.y,E.z),d.push(0,S,0),A.x=B*.5+.5,A.y=Y*.5*S+.5,p.push(A.x,A.y),x++}for(let G=0;G<s;G++){let nt=R+G,U=D+G;w===!0?h.push(U,U+1,nt):h.push(U+1,U,nt),L+=3}l.addGroup(f,L,w===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class i extends re{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,w=new I,R=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],w),p(e[A+2],R),c(y,w,R,v)}function c(v,y,w,R){let A=R+1,E=[];for(let L=0;L<=A;L++){E[L]=[];let M=v.clone().lerp(w,L/A),S=y.clone().lerp(w,L/A),D=A-L;for(let G=0;G<=D;G++)G===0&&L===A?E[L][G]=M:E[L][G]=M.clone().lerp(S,G/D)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){let S=Math.floor(M/2);M%2===0?(d(E[L][S+1]),d(E[L+1][S]),d(E[L][S])):(d(E[L][S+1]),d(E[L+1][S+1]),d(E[L+1][S]))}}function l(v){let y=new I;for(let w=0;w<r.length;w+=3)y.x=r[w+0],y.y=r[w+1],y.z=r[w+2],y.normalize().multiplyScalar(v),r[w+0]=y.x,r[w+1]=y.y,r[w+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let w=m(v)/2/Math.PI+.5,R=f(v)/Math.PI+.5;a.push(w,1-R)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],w=a[v+2],R=a[v+4],A=Math.max(y,w,R),E=Math.min(y,w,R);A>.9&&E<.1&&(y<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let w=v*3;y.x=t[w+0],y.y=t[w+1],y.z=t[w+2]}function x(){let v=new I,y=new I,w=new I,R=new I,A=new _t,E=new _t,L=new _t;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),R.copy(v).add(y).add(w).divideScalar(3);let D=m(R);g(A,S+0,v,D),g(E,S+2,y,D),g(L,S+4,w,D)}}function g(v,y,w,R){R<0&&v.x===1&&(a[y]=v.x-1),w.x===0&&w.z===0&&(a[y]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Gs=class i extends Rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vs=class extends Tr{constructor(t){super(t),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}},kx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Vx(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)u=i[x],d=i[x+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Cr(r,a,e,o,c,p,0),a}};function wd(i,t,e,n,s){let r,a;if(s===tv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ku(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ku(r,i[r],i[r+1],a);return a&&ho(a,a.next)&&(Lr(a),a=a.next),a}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||Se(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$x(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Bx(i,n,s,r):Hx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Lr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zx(Xi(i),t,e),Cr(i,t,e,n,s,r,2)):a===2&&Gx(i,t,e,n,s,r):Cr(Xi(i),t,e,n,s,r,1);break}}}function Hx(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&As(s,o,r,c,a,l,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Bx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,g=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=al(p,x,t,e,n),v=al(g,m,t,e,n),y=i.prevZ,w=i.nextZ;for(;y&&y.z>=f&&w&&w.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&As(o,h,c,u,l,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=g&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&As(o,h,c,u,l,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&As(o,h,c,u,l,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=g&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&As(o,h,c,u,l,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function zx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ho(s,r)&&Ed(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Lr(n),Lr(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function Gx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kx(a,o)){let c=Sd(a,o);a=Xi(a,a.next),c=Xi(c,c.next),Cr(a,t,e,n,s,r,0),Cr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vx(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=wd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Jx(l));for(s.sort(Wx),r=0;r<s.length;r++)e=Xx(s[r],e);return e}function Wx(i,t){return i.x-t.x}function Xx(i,t){let e=qx(i,t);if(!e)return t;let n=Sd(e,i);return Xi(n,n.next),Xi(e,e.next)}function qx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&As(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Yx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Yx(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function $x(i,t,e,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zx(s)}function Zx(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Kx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jx(i,t)&&(Pr(i,t)&&Pr(t,i)&&Qx(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||ho(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Ed(i,t,e,n){let s=Aa(Se(i,t,e)),r=Aa(Se(i,t,n)),a=Aa(Se(e,n,i)),o=Aa(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&Ta(i,e,t)||r===0&&Ta(i,n,t)||a===0&&Ta(e,i,n)||o===0&&Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Aa(i){return i>0?1:i<0?-1:0}function jx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Qx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){let e=new ol(i.i,i.x,i.y),n=new ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=new ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ju(t),Qu(n,t);let a=t.length;e.forEach(ju);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Qu(n,e[c]);let o=kx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends oe{constructor(t=new Vs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ev,y,w=!1,R,A,E,L;f&&(y=f.getSpacedPoints(h),w=!0,d=!1,R=f.computeFrenetFrames(h,!1),A=new I,E=new I,L=new I),d||(m=0,p=0,x=0,g=0);let M=o.extractPoints(l),S=M.shape,D=M.holes;if(!xr.isClockWise(S)){S=S.reverse();for(let T=0,k=D.length;T<k;T++){let H=D[T];xr.isClockWise(H)&&(D[T]=H.reverse())}}let nt=xr.triangulateShape(S,D),U=S;for(let T=0,k=D.length;T<k;T++){let H=D[T];S=S.concat(H)}function B(T,k,H){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(k,H)}let Y=S.length,rt=nt.length;function at(T,k,H){let z,P,V,$=T.x-k.x,b=T.y-k.y,_=H.x-T.x,O=H.y-T.y,J=$*$+b*b,K=$*O-b*_;if(Math.abs(K)>Number.EPSILON){let Q=Math.sqrt(J),gt=Math.sqrt(_*_+O*O),ft=k.x-b/Q,yt=k.y+$/Q,Ct=H.x-O/gt,Ut=H.y+_/gt,lt=((Ct-ft)*O-(Ut-yt)*_)/($*O-b*_);z=ft+$*lt-T.x,P=yt+b*lt-T.y;let $t=z*z+P*P;if($t<=2)return new _t(z,P);V=Math.sqrt($t/2)}else{let Q=!1;$>Number.EPSILON?_>Number.EPSILON&&(Q=!0):$<-Number.EPSILON?_<-Number.EPSILON&&(Q=!0):Math.sign(b)===Math.sign(O)&&(Q=!0),Q?(z=-b,P=$,V=Math.sqrt(J)):(z=$,P=b,V=Math.sqrt(J/2))}return new _t(z/V,P/V)}let et=[];for(let T=0,k=U.length,H=k-1,z=T+1;T<k;T++,H++,z++)H===k&&(H=0),z===k&&(z=0),et[T]=at(U[T],U[H],U[z]);let dt=[],ht,wt=et.concat();for(let T=0,k=D.length;T<k;T++){let H=D[T];ht=[];for(let z=0,P=H.length,V=P-1,$=z+1;z<P;z++,V++,$++)V===P&&(V=0),$===P&&($=0),ht[z]=at(H[z],H[V],H[$]);dt.push(ht),wt=wt.concat(ht)}for(let T=0;T<m;T++){let k=T/m,H=p*Math.cos(k*Math.PI/2),z=x*Math.sin(k*Math.PI/2)+g;for(let P=0,V=U.length;P<V;P++){let $=B(U[P],et[P],z);Pt($.x,$.y,-H)}for(let P=0,V=D.length;P<V;P++){let $=D[P];ht=dt[P];for(let b=0,_=$.length;b<_;b++){let O=B($[b],ht[b],z);Pt(O.x,O.y,-H)}}}let j=x+g;for(let T=0;T<Y;T++){let k=d?B(S[T],wt[T],j):S[T];w?(E.copy(R.normals[0]).multiplyScalar(k.x),A.copy(R.binormals[0]).multiplyScalar(k.y),L.copy(y[0]).add(E).add(A),Pt(L.x,L.y,L.z)):Pt(k.x,k.y,0)}for(let T=1;T<=h;T++)for(let k=0;k<Y;k++){let H=d?B(S[k],wt[k],j):S[k];w?(E.copy(R.normals[T]).multiplyScalar(H.x),A.copy(R.binormals[T]).multiplyScalar(H.y),L.copy(y[T]).add(E).add(A),Pt(L.x,L.y,L.z)):Pt(H.x,H.y,u/h*T)}for(let T=m-1;T>=0;T--){let k=T/m,H=p*Math.cos(k*Math.PI/2),z=x*Math.sin(k*Math.PI/2)+g;for(let P=0,V=U.length;P<V;P++){let $=B(U[P],et[P],z);Pt($.x,$.y,u+H)}for(let P=0,V=D.length;P<V;P++){let $=D[P];ht=dt[P];for(let b=0,_=$.length;b<_;b++){let O=B($[b],ht[b],z);w?Pt(O.x,O.y+y[h-1].y,y[h-1].x+H):Pt(O.x,O.y,u+H)}}}ut(),Et();function ut(){let T=s.length/3;if(d){let k=0,H=Y*k;for(let z=0;z<rt;z++){let P=nt[z];F(P[2]+H,P[1]+H,P[0]+H)}k=h+m*2,H=Y*k;for(let z=0;z<rt;z++){let P=nt[z];F(P[0]+H,P[1]+H,P[2]+H)}}else{for(let k=0;k<rt;k++){let H=nt[k];F(H[2],H[1],H[0])}for(let k=0;k<rt;k++){let H=nt[k];F(H[0]+Y*h,H[1]+Y*h,H[2]+Y*h)}}n.addGroup(T,s.length/3-T,0)}function Et(){let T=s.length/3,k=0;At(U,k),k+=U.length;for(let H=0,z=D.length;H<z;H++){let P=D[H];At(P,k),k+=P.length}n.addGroup(T,s.length/3-T,1)}function At(T,k){let H=T.length;for(;--H>=0;){let z=H,P=H-1;P<0&&(P=T.length-1);for(let V=0,$=h+m*2;V<$;V++){let b=Y*V,_=Y*(V+1),O=k+z+b,J=k+P+b,K=k+P+_,Q=k+z+_;q(O,J,K,Q)}}}function Pt(T,k,H){c.push(T),c.push(k),c.push(H)}function F(T,k,H){W(T),W(k),W(H);let z=s.length/3,P=v.generateTopUV(n,s,z-3,z-2,z-1);X(P[0]),X(P[1]),X(P[2])}function q(T,k,H,z){W(T),W(k),W(z),W(k),W(H),W(z);let P=s.length/3,V=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);X(V[0]),X(V[1]),X(V[3]),X(V[1]),X(V[2]),X(V[3])}function W(T){s.push(c[T*3+0]),s.push(c[T*3+1]),s.push(c[T*3+2])}function X(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,t.options)}},ev={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new _t(r,a),new _t(o,c),new _t(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new _t(a,1-c),new _t(l,1-u),new _t(d,1-x),new _t(g,1-f)]:[new _t(o,1-c),new _t(h,1-u),new _t(p,1-x),new _t(m,1-f)]}};function nv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Si=class i extends Rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},no=class i extends Rr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ce=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,p=[],x=[],g=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,w=0;f===0&&a===0?w=.5/e:f===n&&c===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+w,1-y),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],w=h[f][v],R=h[f+1][v],A=h[f+1][v+1];(f!==0||a>0)&&p.push(y,w,A),(f!==n-1||c<Math.PI)&&p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,v=(s+1)*p+x;a.push(g,m,v),a.push(m,f,v)}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kn=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ee=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,o=2*e-n;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,c=2*n-e;break;case jh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-p)*m+(1.5+p)*g+.5*x,w=p*m-p*g;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+v*a[l+R]+y*a[c+R]+w*a[u+R];return r}},ll=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},hl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&iv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=La;var qi=class extends Pn{};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Pa;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Pn{};ul.prototype.ValueTypeName="color";var dl=class extends Pn{};dl.prototype.ValueTypeName="number";var fl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends Pn{InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=La;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Pn{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pa;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Pn{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},sv=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},io=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tc=new zt,td=new I,ed=new I,so=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=class extends so{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Oa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ro=class extends Ur{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl=class extends so{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cl="\\[\\]\\.:\\/",rv=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",av="[^"+Cl.replace("\\.","")+"]",ov=/((?:WC+[\/:])*)/.source.replace("WC",Pl),cv=/(WCOD+)?/.source.replace("WCOD",av),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),uv=new RegExp("^"+ov+cv+lv+hv+"$"),dv=["material","materials","bones","map"],vl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rv,"")}static parseTrackName(t){let e=uv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=vl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);var Ln={hatch:{id:"hatch",name:"Hatchback",blurb:"Nippy and narrow. Slips past almost anything, but crumples if it so much as looks at a stone wall.",width:1.74,length:4,height:1.45,wheelbase:2.5,maxSpeed:26,accel:3.7,brake:8.5,reverseMax:4.8,engineBrake:.9,maxSteer:.62,durability:.85,mult:1,model:"hatch",colors:["#c8352b","#2f6fb5","#f2f0ea","#2f8a4c","#e5b83a"],stats:{width:1,speed:4,toughness:1}},estate:{id:"estate",name:"Family Estate",blurb:"Dog in the boot, kids in the back. Long, so reversing into passing places takes a steady hand.",width:1.84,length:4.75,height:1.5,wheelbase:2.8,maxSpeed:27,accel:3.3,brake:8,reverseMax:4.5,engineBrake:.9,maxSteer:.58,durability:.65,mult:1.15,model:"estate",colors:["#5b6770","#1f3b5c","#7a1f2b","#d9d6cf","#3b5b3a"],stats:{width:2,speed:4,toughness:2}},suv:{id:"suv",name:"Chelsea Tractor",blurb:"A big shiny SUV. Tough, but nearly as wide as the lane. Every wing mirror is a liability.",width:2.02,length:4.9,height:1.8,wheelbase:2.95,maxSpeed:28,accel:3.5,brake:8,reverseMax:4.5,engineBrake:1,maxSteer:.56,durability:.5,mult:1.35,model:"suv",colors:["#1c1c1e","#e8e8e6","#2b4a6b","#6b6f73","#7b2d26"],stats:{width:3,speed:5,toughness:3}},tractor:{id:"tractor",name:"Tractor",blurb:"Wider than everything and slower than everyone. Hedges barely bother you, but everyone ends up behind you.",width:2.45,length:4.3,height:2.9,wheelbase:2.6,maxSpeed:12,accel:2.7,brake:6,reverseMax:3.5,engineBrake:1.4,maxSteer:.72,durability:.2,mult:1.5,model:"tractor",colors:["#3d7a3a","#c23b22","#2c5aa0","#e0b42a"],stats:{width:5,speed:1,toughness:5}}},fv={id:"england",name:"England",title:"Devon Lanes",stripe:["#ffffff","#ce1124"],blurb:"Sunken lanes between towering hedgebanks. Blind bends, tractors, ramblers and a herd of Friesians heading for milking.",destination:"The Plough Inn",goal:"Get to The Plough before last orders",targetTime:470,length:2600,seed:1847,road:{halfWidth:[1.55,1.85],minR:24,maxR:110,straightProb:.28,straight:[20,70],maxDev:1.2,hills:14,maxGrade:.1},pp:{spacing:[150,250],len:[20,26],extra:2.6,signed:!1,gateways:!0},zones:[{to:1,weights:{hedge:.93,wall:.07}}],boundary:{hedgeHeight:[2.4,3.7],wallHeight:[1,1.4],verge:{hedge:[.15,.45],wall:[.3,.7],open:[1.2,2],fence:[.9,1.5]}},grassStrip:.6,encounters:{weights:{oncoming:6,tractorAhead:2,tractorOncoming:1.5,walkers:2.5,horseAhead:1.5,horseOncoming:1,cyclistAhead:1,cyclistOncoming:1},mandatory:["cattleCrossing","tractorAhead","walkers"],spacing:[150,220]},features:{fords:1,potholes:18,telegraph:!0},terrain:{amp:26,scale:380,style:"patchwork",waterLevel:null,mountains:null,hedgerowTrees:.04,fieldTrees:520,conifers:0,bales:40,fieldAnimals:{cow:40,sheep:30}},sky:{top:"#4f9be0",bottom:"#cfe5f4",fog:"#c6dbe9",fogNear:70,fogFar:460,sun:"#fff1d0",sunI:2.6,hemiSky:"#d6ecff",hemiGround:"#5f7a3c",hemiI:1.25,sunDir:[-.45,.8,.35]},dusk:{top:"#2e3d6b",bottom:"#f0a868",fog:"#d39a78",fogNear:55,fogFar:400,sun:"#ff9d5c",sunI:2,hemiSky:"#a9a8d0",hemiGround:"#4a3d2a",hemiI:1.25,cloud:"#f4b892",sunDir:[-.6,.14,.35]},weather:"sunny",advisoryMph:40,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"white",cowBreed:"friesian",lang:"en",village:{name:"Little Wendlecombe",pub:"The Plough Inn",walls:"#efe9dc",roof:"#6b4e2e",thatch:!0}},pv={id:"wales",name:"Wales",title:"Welsh Hills",stripe:["#ffffff","#00b140"],blurb:"Over the cattle grid onto open mountain. Sheep everywhere, a farmer moving the whole flock, and drizzle. Araf!",destination:"Tafarn y Llew Coch",goal:"Reach the chapel for choir practice",targetTime:520,length:2800,seed:2026,road:{halfWidth:[1.65,1.95],minR:26,maxR:130,straightProb:.32,straight:[25,90],maxDev:1.15,hills:34,maxGrade:.13},pp:{spacing:[160,260],len:[22,28],extra:2.6,signed:!0,gateways:!1},zones:[{to:.3,weights:{hedge:.55,wall:.45}},{to:.74,weights:{open:.6,wall:.4},grid:!0,sheepy:!0},{to:1,weights:{wall:.55,hedge:.45},grid:!0}],boundary:{hedgeHeight:[1.9,2.8],wallHeight:[1,1.35],verge:{hedge:[.25,.6],wall:[.4,.9],open:[1.4,2.4],fence:[1,1.6]}},grassStrip:.35,encounters:{weights:{sheep:4,oncoming:4.5,landroverOncoming:1.5,walkers:1.5,tractorAhead:1,cyclistOncoming:1,tractorOncoming:.8},mandatory:["flock","sheep","sheep"],spacing:[150,220]},features:{fords:1,potholes:14,telegraph:!0},terrain:{amp:70,scale:520,style:"hills",waterLevel:-30,mountains:{count:14,h:[180,420],color:"#5d6f4c"},hedgerowTrees:.015,fieldTrees:260,conifers:220,bales:0,fieldAnimals:{cow:0,sheep:160}},sky:{top:"#8c9caa",bottom:"#cdd3d6",fog:"#b9c2c6",fogNear:45,fogFar:330,sun:"#e9eef0",sunI:1.6,hemiSky:"#dfe7ea",hemiGround:"#4d6038",hemiI:1.5,sunDir:[.3,.9,.25]},dusk:{top:"#4b5368",bottom:"#b99c8c",fog:"#9f918d",fogNear:40,fogFar:290,sun:"#ffb27c",sunI:1.3,hemiSky:"#b8b6cc",hemiGround:"#3f4a32",hemiI:1.35,cloud:"#c8aaa2",sunDir:[.45,.16,.25]},weather:"drizzle",advisoryMph:40,npcCars:["hatch","estate","landrover","landrover","van","suv"],sheepFace:"white",cowBreed:"welshblack",lang:"cy",village:{name:"Cwm Mawr",pub:"Tafarn y Llew Coch",walls:"#d9d4c7",roof:"#3c4249",thatch:!1}},mv={id:"scotland",name:"Scotland",title:"Highland Single Track",stripe:["#0065bd","#ffffff"],blurb:"Single-track road with passing places, lochs and mountains. Motorhomes, touring cyclists and Highland coos that will not be hurried.",destination:"Ardnacraig Ferry",goal:"Catch the last ferry to the isles",targetTime:510,length:3100,seed:1314,road:{halfWidth:[1.75,1.95],minR:35,maxR:180,straightProb:.4,straight:[30,120],maxDev:1.1,hills:26,maxGrade:.1},pp:{spacing:[120,200],len:[24,30],extra:2.7,signed:!0,gateways:!1},zones:[{to:.16,weights:{fence:.5,wall:.5}},{to:.86,weights:{open:.82,fence:.18},grid:!0,sheepy:!0},{to:1,weights:{wall:.6,fence:.4},grid:!0}],boundary:{hedgeHeight:[1.8,2.4],wallHeight:[.9,1.25],verge:{hedge:[.3,.6],wall:[.5,1],open:[1.5,2.6],fence:[1.2,1.8]}},grassStrip:0,encounters:{weights:{oncoming:5,motorhome:2.5,sheep:2,cyclistOncoming:1.5,cyclistAhead:1.2,walkers:1},mandatory:["highlandCow","highlandCow","motorhome"],spacing:[160,230]},features:{fords:0,potholes:14,telegraph:!0},terrain:{amp:60,scale:600,style:"moor",waterLevel:-14,mountains:{count:16,h:[380,820],color:"#5a5a6b"},hedgerowTrees:0,fieldTrees:160,conifers:260,bales:0,fieldAnimals:{cow:14,sheep:60}},sky:{top:"#6f8fb8",bottom:"#f3d9b4",fog:"#d9d2c6",fogNear:80,fogFar:520,sun:"#ffd9a0",sunI:2.2,hemiSky:"#e8e2f0",hemiGround:"#5a5233",hemiI:1.3,sunDir:[.75,.38,-.3]},dusk:{top:"#363d74",bottom:"#f4a46c",fog:"#cf9d82",fogNear:65,fogFar:460,sun:"#ff914c",sunI:2,hemiSky:"#b0a4cc",hemiGround:"#4a4030",hemiI:1.25,cloud:"#f2ad8c",sunDir:[.8,.11,-.3]},weather:"mist",advisoryMph:45,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"black",cowBreed:"highland",lang:"en",village:{name:"Ardnacraig",pub:"Ferry Inn",walls:"#f2f0ea",roof:"#2f3439",thatch:!1}},Nr={hatch:{len:4,wid:1.74,name:"hatchback"},estate:{len:4.75,wid:1.84,name:"estate car"},suv:{len:4.9,wid:2.02,name:"SUV"},landrover:{len:4.6,wid:1.95,name:"farm 4x4"},van:{len:5.2,wid:2,name:"delivery van"},postvan:{len:5.2,wid:2,name:"post van"},motorhome:{len:6.6,wid:2.3,name:"motorhome"},tractor:{len:4.3,wid:2.4,name:"tractor"},tractorTrailer:{len:9.4,wid:2.4,name:"tractor and trailer"},quad:{len:2.1,wid:1.2,name:"quad bike"},bike:{len:1.8,wid:.65,name:"cyclist"},horse:{len:2.5,wid:.9,name:"horse rider"}},Td=["#c8352b","#2f6fb5","#e8e6df","#3a3a3c","#7d8a90","#2f6b45","#b8902f","#5a2a4a","#9fb3c8"],Hn={england:fv,wales:pv,scotland:mv},Ll=["england","wales","scotland"],Il=["hatch","estate","suv","tractor"],uo="0.9",Zi={url:"https://docs.google.com/forms/d/e/1FAIpQLSfOYL87_qVdiY4cWI9cIi-6SNo2ORyUzIXHuVCVsewzGAaMgA/viewform",detailsEntry:"entry.1854141009"},fo={url:"https://dxvxcvxylpclpalfekyh.supabase.co",key:"sb_publishable_nchgAzPKr9w_p6s0uc8FEA_kl24AESY"};function gv(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fe=class{constructor(t){this.f=gv(t)}next(){return this.f()}range(t,e){return t+(e-t)*this.f()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.f()<t}sign(){return this.f()<.5?-1:1}pick(t){return t[Math.floor(this.f()*t.length)]}weighted(t){let e=0;for(let s in t)e+=t[s];let n=this.f()*e;for(let s in t)if(n-=t[s],n<=0)return s;return Object.keys(t)[0]}shuffle(t){for(let e=t.length-1;e>0;e--){let n=Math.floor(this.f()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}},Dl=i=>i*i*(3-2*i);function Bn(i){let t=new fe(i),e=1024,n=new Float32Array(e);for(let s=0;s<e;s++)n[s]=t.next()*2-1;return s=>{let r=Math.floor(s),a=Dl(s-r),o=n[r&e-1],c=n[r+1&e-1];return o+(c-o)*a}}function Ad(i){let t=new fe(i),e=new Uint16Array(512),n=[];for(let a=0;a<256;a++)n.push(a);t.shuffle(n);for(let a=0;a<512;a++)e[a]=n[a&255];let s=new Float32Array(256);for(let a=0;a<256;a++)s[a]=t.next()*2-1;let r=(a,o)=>s[e[e[a&255]+o&511]&255];return(a,o)=>{let c=Math.floor(a),l=Math.floor(o),h=Dl(a-c),u=Dl(o-l),d=r(c,l),p=r(c+1,l),x=r(c,l+1),g=r(c+1,l+1),m=d+(p-d)*h,f=x+(g-x)*h;return m+(f-m)*u}}function Ul(i,t,e,n=4){let s=0,r=1,a=0,o=1;for(let c=0;c<n;c++)s+=i(t*o,e*o)*r,a+=r,r*=.5,o*=2.03;return s/a}function Nl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var Wt=(i,t,e)=>i<t?t:i>e?e:i,pe=(i,t,e)=>i+(t-i)*e,Ie=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ji=(i,t,e)=>i<t?Math.min(t,i+e):Math.max(t,i-e);var Ye=0,zn=1,ji=2,Ki=3,Pd={[Ye]:{name:"hedge",damage:.45,label:"Scraped the hedge"},[zn]:{name:"wall",damage:1.3,label:"Scraped a stone wall"},[ji]:{name:"ditch",damage:.6,label:"Dropped a wheel in the ditch"},[Ki]:{name:"fence",damage:.8,label:"Clipped the fence"}},Rd={hedge:Ye,wall:zn,open:ji,fence:Ki},_e=1;function po(i){let t=!["pp","sheep","cattle","horse","ford","grid"].includes(i),e=t?1.6:i==="pp"?1:.95;return{rect:t,w:e,h:t?e/2:e}}var Ol=.2,mo=class{constructor(t,e=t.seed){this.region=t,this.seed=e,this.rng=new fe(e),this.step=_e,this.length=t.length,this.n=Math.floor(this.length/_e)+1;let n=this.n,s=()=>new Float32Array(n),r=()=>new Uint8Array(n);Object.assign(this,{x:s(),z:s(),y:s(),th:s(),k:s(),hw:s(),wL:s(),wR:s(),vL:s(),vR:s(),bL:s(),bR:s(),hL:s(),hR:s(),tL:r(),tR:r(),gapL:r(),gapR:r(),grass:r(),zone:r()}),this.passingPlaces=[],this.gates=[],this.fords=[],this.grids=[],this.potholes=[],this.markings=[],this.signs=[],this.encounters=[],this.village={s0:this.length-190,s1:this.length},this.finishS=this.length-32,this._genPlan(),this._genElevation(),this._genWidths(),this._genZones(),this._genPassingPlaces(),this._genBoundaryTypes(),this._genEncounters(),this._genFeatures(),this._genGates(),this._finalizeBoundaries(),this._genSigns(),this._buildIndex()}_genPlan(){let{rng:t,n:e}=this,n=this.region.road,s=new Float32Array(e),r=0,a=0,o=1.3;for(;r<e;){let h,u;if(r<60||r>e-200||t.chance(n.straightProb))h=t.range(n.straight[0],n.straight[1]),u=t.range(-.002,.002);else{let d=t.range(n.minR,n.maxR),p=Wt(a/n.maxDev,-1,1),x=t.next()<.5-.42*p?1:-1,g=t.range(.3,1.35);h=Wt(g*d,14,120),Math.abs(a+x*h/d)>o&&(x=-x),u=x/d}h=Math.max(4,Math.round(h));for(let d=0;d<h&&r<e;d++)s[r++]=u,a+=u*_e}let c=this.k;Ys(s,c,9),Ys(c,s,9),c.set(s);let l=0;for(let h=0;h<e;h++)(l>o&&c[h]>0||l<-o&&c[h]<0)&&(c[h]*=.2),this.th[h]=l,l+=c[h]*_e;this.x[0]=0,this.z[0]=0;for(let h=1;h<e;h++){let u=(this.th[h-1]+this.th[h])*.5;this.x[h]=this.x[h-1]+Math.sin(u)*_e,this.z[h]=this.z[h-1]+Math.cos(u)*_e}}_genElevation(){let{n:t}=this,e=this.region.road,n=Bn(this.seed+11),s=Bn(this.seed+23),r=new Float32Array(t);for(let a=0;a<t;a++){let o=a*_e;r[a]=e.hills*(.75*n(o/260)+.25*s(o/85+40))}for(let a=0;a<t;a++){let o=a*_e,c=Ie(0,60,o),l=1-Ie(this.length-200,this.length-120,o),h=r[0];r[a]=pe(h,r[a],c),l<1&&(r[a]=pe(r[Math.max(0,a-1)],r[a],l))}for(let a=1;a<t;a++){let o=r[a]-r[a-1];r[a]=r[a-1]+Wt(o,-e.maxGrade*_e,e.maxGrade*_e)}Ys(r,this.y,12),Ys(this.y,r,12),this.y.set(r)}_genWidths(){let t=this.region.road,e=Bn(this.seed+37);for(let n=0;n<this.n;n++){let s=n*_e,r=.5+.5*e(s/140),a=pe(t.halfWidth[0],t.halfWidth[1],r);a=pe(a,2.7,Ie(this.village.s0-30,this.village.s0+10,s));let o=Ie(this.length-45,this.length-25,s)*2.8;this.hw[n]=a,this.wL[n]=a+o,this.wR[n]=a}}_genZones(){let t=this.region.zones,e=0;for(let n=0;n<this.n;n++){let s=n*_e/this.length;for(;e<t.length-1&&s>t[e].to;)e++;this.zone[n]=e}}_genPassingPlaces(){let{rng:t}=this,e=this.region.pp,n=80+t.range(0,60),s=0;for(;n<this.village.s0-40;){let r=t.range(e.len[0],e.len[1]),a=t.sign(),o={id:s++,s0:n,s1:n+r,mid:n+r/2,side:a,extra:e.extra,gate:e.gateways&&t.chance(.6)};this.passingPlaces.push(o),this._widen(o),n+=t.range(e.spacing[0],e.spacing[1])}}_widen(t){let n=Math.max(0,Math.floor(t.s0)),s=Math.min(this.n-1,Math.ceil(t.s1));for(let r=n;r<=s;r++){let a=r*_e,o=Ie(t.s0,t.s0+7,a)*(1-Ie(t.s1-7,t.s1,a)),c=t.extra*o;t.side>0?this.wL[r]=Math.max(this.wL[r],this.hw[r]+c):this.wR[r]=Math.max(this.wR[r],this.hw[r]+c)}}_genBoundaryTypes(){let{rng:t}=this,e=this.region,n=Bn(this.seed+51),s=0;for(;s<this.n;){let a=e.zones[this.zone[s]],o=Math.round(t.range(60,220)),c=Rd[t.weighted(a.weights)],l=t.chance(.65)?c:Rd[t.weighted(a.weights)],h=t.range(...e.boundary.verge[Cd(c)]),u=t.range(...e.boundary.verge[Cd(l)]);for(let d=0;d<o&&s<this.n&&!(this.zone[s]!==this.zone[Math.max(0,s-1)]&&d>0);d++,s++)this.tL[s]=c,this.tR[s]=l,this.vL[s]=h,this.vR[s]=u}for(let a=0;a<this.n;a++){let o=a*_e;o>this.village.s0&&(this.tL[a]=zn,this.tR[a]=zn,this.vL[a]=1.2,this.vR[a]=1.2),o>this.length-38&&(this.gapL[a]=1)}Ys(this.vL,this.bL,6),this.vL.set(this.bL),Ys(this.vR,this.bR,6),this.vR.set(this.bR);let r=e.boundary;for(let a=0;a<this.n;a++){let o=a*_e,c=.5+.5*n(o/35),l=.5+.5*n(o/35+300);this.hL[a]=this.tL[a]===Ye?pe(r.hedgeHeight[0],r.hedgeHeight[1],c):this.tL[a]===zn?pe(r.wallHeight[0],r.wallHeight[1],c):1.1,this.hR[a]=this.tR[a]===Ye?pe(r.hedgeHeight[0],r.hedgeHeight[1],l):this.tR[a]===zn?pe(r.wallHeight[0],r.wallHeight[1],l):1.1,o>this.village.s0&&(this.hL[a]=.95,this.hR[a]=.95);let h=e.zones[this.zone[a]];if(this.grass[a]=0,!h.sheepy&&e.grassStrip>0){let u=.5+.5*n(o/60+900);this.grass[a]=u<e.grassStrip?1:0}}}_genEncounters(){let{rng:t}=this,e=this.region.encounters,n=[],s=230+t.range(0,40);for(;s<this.village.s0-110;)n.push(s),s+=t.range(e.spacing[0],e.spacing[1]);let r=[...e.mandatory];for(;r.length<n.length;)r.push(t.weighted(e.weights));r.length=n.length,t.shuffle(r);let a=this.region.zones,o=h=>h==="sheep"||h==="flock"||h==="highlandCow",c=h=>!!a[this.zone[Math.floor(h)]].sheepy;if(a.some(h=>h.sheepy)){for(let h=0;h<r.length;h++)if(!(!o(r[h])||c(n[h]))){for(let u=0;u<r.length;u++)if(!o(r[u])&&c(n[u])){[r[h],r[u]]=[r[u],r[h]];break}}}for(let h=0;h<r.length;h++){let u=n[h];if(r[h]==="cattleCrossing")for(let d of this.passingPlaces)u>d.s0-14&&u<d.s1+14&&(u=d.s1+16);this.encounters.push({type:r[h],s:u,id:h})}}_genFeatures(){let{rng:t}=this,e=this.region.features,n=(a,o)=>this.encounters.every(c=>Math.abs(c.s-a)>o)&&this.passingPlaces.every(c=>a<c.s0-o*.5||a>c.s1+o*.5)&&a>150&&a<this.village.s0-40,s=this.region.zones;for(let a=1;a<s.length;a++){if(!s[a].grid)continue;let o=s[a-1].to*this.length,c=0;for(;!n(o,25)&&c++<40;)o+=6;c<40&&this.grids.push({s:o})}for(let a=0;a<e.fords;a++)for(let o=0;o<80;o++){let c=t.range(400,this.village.s0-150);if(!n(c,45)||this.grids.some(u=>Math.abs(u.s-c)<60))continue;let l={s:c,s0:c-7,s1:c+7},h=.42;for(let u=Math.floor(c-22);u<=Math.ceil(c+22);u++){let d=Math.abs(u*_e-c);this.y[u]-=h*(1-Ie(4,22,d))}l.waterY=this.y[Math.round(c)]+.24,this.fords.push(l);break}for(let a=0;a<e.potholes;a++){let o=t.range(120,this.village.s0-20);if(this.fords.some(l=>Math.abs(l.s-o)<25)||this.grids.some(l=>Math.abs(l.s-o)<10))continue;let c=this.hw[Math.floor(o)];this.potholes.push({s:o,d:t.range(-c+.4,c-.4),r:t.range(.22,.42)})}let r=-1e9;for(let a=80;a<this.village.s0;a+=2)if(Math.abs(this.k[a])>1/38&&a-r>160){let o=a-28;if(this.fords.some(c=>Math.abs(c.s-o)<20)||this.grids.some(c=>Math.abs(c.s-o)<12))continue;this.markings.push({s:o,text:this.region.lang==="cy"?"ARAF":"SLOW"}),r=a}}_genGates(){let{rng:t}=this;for(let n of this.encounters)n.type==="cattleCrossing"&&this.gates.push({s:n.s,side:1,open:!0},{s:n.s,side:-1,open:!0});for(let n of this.passingPlaces)n.gate&&this.gates.push({s:n.mid,side:n.side,open:!1,bay:!0});let e=60+t.range(0,80);for(;e<this.village.s0-20;){let n=t.sign(),s=n>0?this.tL[Math.floor(e)]:this.tR[Math.floor(e)],r=this.passingPlaces.every(a=>e<a.s0-6||e>a.s1+6)&&this.gates.every(a=>Math.abs(a.s-e)>15)&&this.fords.every(a=>Math.abs(a.s-e)>25)&&this.grids.every(a=>Math.abs(a.s-e)>12);(s===Ye||s===zn)&&r&&this.gates.push({s:e,side:n,open:!1}),e+=t.range(90,210)}}_finalizeBoundaries(){for(let t=0;t<this.n;t++)this.bL[t]=this.wL[t]+this.vL[t],this.bR[t]=this.wR[t]+this.vR[t];for(let t of this.gates){let e=Math.max(0,Math.floor(t.s-2)),n=Math.min(this.n-1,Math.ceil(t.s+2));for(let s=e;s<=n;s++)t.side>0?(this.gapL[s]=1,this.bL[s]+=.9):(this.gapR[s]=1,this.bR[s]+=.9)}for(let t of this.grids)for(let e=Math.floor(t.s-4);e<=Math.ceil(t.s+4);e++)this.tL[e]=Ki,this.tR[e]=Ki}_genSigns(){let t=this.region;if(t.pp.signed&&this.signs.push({s:22,side:1,kind:"singletrack"}),t.pp.signed)for(let e of this.passingPlaces)this.signs.push({s:e.mid,side:e.side,kind:"pp",pp:e});for(let e of this.grids)this.signs.push({s:e.s-45,side:1,kind:"grid"});for(let e of this.fords)this.signs.push({s:e.s-50,side:1,kind:"ford"});for(let e of this.encounters)e.type==="cattleCrossing"&&this.signs.push({s:e.s-70,side:1,kind:"cattle"}),(e.type==="horseAhead"||e.type==="horseOncoming")&&this.signs.push({s:e.s-90,side:1,kind:"horse"});t.zones.forEach((e,n)=>{e.sheepy&&n>0&&this.signs.push({s:t.zones[n-1].to*this.length+25,side:1,kind:"sheep"})}),this.signs.push({s:this.village.s0-20,side:1,kind:"village"}),this.signs=this.signs.filter(e=>e.s>5&&e.s<this.length-5);for(let e of this.signs){let n=Ol+po(e.kind).w+.45,s=po(e.kind).w/2+1.2,r=4,a=Math.max(0,Math.floor(e.s-s-r)),o=Math.min(this.n-1,Math.ceil(e.s+s+r));for(let c=a;c<=o;c++){let l=c*_e,h=Ie(e.s-s-r,e.s-s,l)*(1-Ie(e.s+s,e.s+s+r,l)),u=e.side>0?this.wL:this.wR,d=e.side>0?this.bL:this.bR;d[c]+=Math.max(0,u[c]+n-d[c])*h}}}_buildIndex(){this.cell=25,this.buckets=new Map;for(let o=0;o<this.n;o+=2){let c=this._key(Math.floor(this.x[o]/this.cell),Math.floor(this.z[o]/this.cell)),l=this.buckets.get(c);l||this.buckets.set(c,l=[]),l.push(o)}let t=1/0,e=-1/0,n=1/0,s=-1/0,r=1/0,a=-1/0;for(let o=0;o<this.n;o++)t=Math.min(t,this.x[o]),e=Math.max(e,this.x[o]),n=Math.min(n,this.z[o]),s=Math.max(s,this.z[o]),r=Math.min(r,this.y[o]),a=Math.max(a,this.y[o]);this.bounds={minX:t,maxX:e,minZ:n,maxZ:s,minY:r,maxY:a}}_key(t,e){return(t+5e3)*1e4+(e+5e3)}_lerp(t,e){let n=Wt(e/_e,0,this.n-1.0001),s=Math.floor(n),r=n-s;return t[s]+(t[s+1]-t[s])*r}_near(t,e){return t[Wt(Math.round(e/_e),0,this.n-1)]}theta(t){return this._lerp(this.th,t)}curvature(t){return this._lerp(this.k,t)}height(t){return this._lerp(this.y,t)}leftEdge(t){return this._lerp(this.wL,t)}rightEdge(t){return this._lerp(this.wR,t)}leftBound(t){return this._lerp(this.bL,t)}rightBound(t){return this._lerp(this.bR,t)}baseHalf(t){return this._lerp(this.hw,t)}typeLeft(t){return this._near(this.tL,t)}typeRight(t){return this._near(this.tR,t)}grade(t){return(this.height(t+1.5)-this.height(t-1.5))/3}toWorld(t,e,n={}){let s=Wt(t/_e,0,this.n-1.0001),r=Math.floor(s),a=s-r,o=this.th[r]+(this.th[r+1]-this.th[r])*a,c=this.x[r]+(this.x[r+1]-this.x[r])*a,l=this.z[r]+(this.z[r+1]-this.z[r])*a,h=0;t<0?h=t:t>(this.n-1)*_e&&(h=t-(this.n-1)*_e);let u=Math.sin(o),d=Math.cos(o);return n.x=c+u*h+d*e,n.z=l+d*h-u*e,n.y=this.y[r]+(this.y[r+1]-this.y[r])*a,n.theta=o,n}nearest(t,e,n=3){let s=Math.floor(t/this.cell),r=Math.floor(e/this.cell),a=-1,o=1/0;for(let d=0;d<=n;d++){for(let p=-d;p<=d;p++)for(let x=-d;x<=d;x++){if(Math.max(Math.abs(p),Math.abs(x))!==d)continue;let g=this.buckets.get(this._key(s+p,r+x));if(g)for(let m of g){let f=this.x[m]-t,v=this.z[m]-e,y=f*f+v*v;y<o&&(o=y,a=m)}}if(a>=0&&Math.sqrt(o)<d*this.cell)break}if(a<0)return null;for(let d=0;d<3;d++)for(let p of[a-1,a+1]){if(p<0||p>=this.n)continue;let x=this.x[p]-t,g=this.z[p]-e,m=x*x+g*g;m<o&&(o=m,a=p)}let c=this.th[a],l=t-this.x[a],h=e-this.z[a],u=l*Math.cos(c)-h*Math.sin(c);return{i:a,s:a*_e,d:u,dist:Math.sqrt(o)}}maxCurvatureAhead(t,e){let n=0,s=Wt(Math.floor(t/_e),0,this.n-1),r=Wt(Math.floor((t+e)/_e),0,this.n-1);for(let a=s;a<=r;a+=2)n=Math.max(n,Math.abs(this.k[a]));return n}advisorySpeed(t,e=2.4){let n=this.maxCurvatureAhead(t,40),s=this.region.advisoryMph/2.23694;return Wt(Math.sqrt(e/Math.max(n,1e-4)),6.5,s)}ppAt(t){for(let e of this.passingPlaces)if(t>=e.s0&&t<=e.s1)return e;return null}ppsBetween(t,e){let n=Math.min(t,e),s=Math.max(t,e);return this.passingPlaces.filter(r=>r.s0>=n&&r.s1<=s)}fordAt(t){for(let e of this.fords)if(t>=e.s0&&t<=e.s1)return e;return null}};function Cd(i){return i===Ye?"hedge":i===zn?"wall":i===ji?"open":"fence"}function Ys(i,t,e){let n=i.length,s=0,r=0;for(let a=-e;a<=e;a++){let o=Wt(a,0,n-1);s+=i[o],r++}for(let a=0;a<n;a++){t[a]=s/r;let o=Wt(a-e,0,n-1),c=Wt(a+e+1,0,n-1);s+=i[c]-i[o]}}function Ld(i){return{s:i.s,d:i.d,a:i.ang,hl:i.len/2,hw:i.wid/2}}function yv(i){return i.hl*Math.abs(Math.sin(i.a))+i.hw*Math.abs(Math.cos(i.a))}function cn(i){return i.hl*Math.abs(Math.cos(i.a))+i.hw*Math.abs(Math.sin(i.a))}function Ti(i){let t=yv(i);return[i.d-t,i.d+t]}function Id(i,t){let e=[[Math.cos(i.a),Math.sin(i.a)],[-Math.sin(i.a),Math.cos(i.a)],[Math.cos(t.a),Math.sin(t.a)],[-Math.sin(t.a),Math.cos(t.a)]],n=i.s-t.s,s=i.d-t.d,r=null;for(let[a,o]of e){let c=i.hl*Math.abs(Math.cos(i.a)*a+Math.sin(i.a)*o)+i.hw*Math.abs(-Math.sin(i.a)*a+Math.cos(i.a)*o),l=t.hl*Math.abs(Math.cos(t.a)*a+Math.sin(t.a)*o)+t.hw*Math.abs(-Math.sin(t.a)*a+Math.cos(t.a)*o),h=n*a+s*o,u=c+l-Math.abs(h);if(u<=0)return null;if(!r||u<r.depth){let d=h>=0?1:-1;r={ns:a*d,nd:o*d,depth:u}}}return r}function Or(i,t){let[e,n]=Ti(i),[s,r]=Ti(t);return Math.max(s-n,e-r)}function Fl(i,t,e=0){return Math.abs(i.s-t.s)<cn(i)+cn(t)+e}var go=class{constructor(t,e=12,n=.4){this.def=t,this.kind="player",this.category="player",this.len=t.length,this.wid=t.width,this.s=e,this.d=n,this.ang=0,this.v=0,this.steer=0,this.solid=!0,this.odometer=0,this.reverseDist=0,this.contactL=!1,this.contactR=!1,this.onVerge=!1,this.inWater=!1,this.latAcc=0,this.longAcc=0}get speed(){return Math.abs(this.v)}box(){return{s:this.s,d:this.d,a:this.ang,hl:this.len/2,hw:this.wid/2}}local(t,e){let n=Math.cos(this.ang),s=Math.sin(this.ang);return{s:this.s+t*n-e*s,d:this.d+t*s+e*n}}wheels(){let t=this.def.wheelbase/2,e=this.wid/2-.22;return[this.local(t,e),this.local(t,-e),this.local(-t,e),this.local(-t,-e)]}step(t,e,n){let s=this.def,r=Math.abs(this.v),a=s.maxSteer/(1+r/11),o=Wt(e.steer,-1,1)*a,c=1.4+1.6*(1-Math.min(1,r/15));this.steer+=Wt(o-this.steer,-c*t,c*t);let l=this.wheels(),h=0;for(let M of l)(M.d>n.leftEdge(M.s)+.05||M.d<-n.rightEdge(M.s)-.05)&&h++;this.onVerge=h>0,this.inWater=!!n.fordAt(this.s);let u=0,d=e.throttle||0,p=e.brake||0;d>0&&(this.v<-.25?u+=s.brake*d:u+=s.accel*d*Math.max(0,1-Math.max(0,this.v)/s.maxSpeed)),p>0&&(this.v>.25?u-=s.brake*p:u-=s.accel*.75*p*Math.max(0,1-Math.max(0,-this.v)/s.reverseMax));let x=n.grade(this.s)*Math.cos(this.ang);u-=9.81*x*.55;let g=.3+.0018*this.v*this.v+h*.35;this.inWater&&(g+=.35+.14*this.v*this.v),d===0&&p===0&&(g+=s.engineBrake),e.handbrake&&(g+=9);let m=this.v,f=this.v+u*t,v=g*t;f>0?f=Math.max(0,f-v):f<0&&(f=Math.min(0,f+v)),p>0&&m>.25&&f<0&&(f=0),d>0&&m<-.25&&f>0&&(f=0),this.v=Wt(f,-s.reverseMax,s.maxSpeed),this.longAcc=(this.v-m)/t;let y=n.curvature(this.s),w=Math.max(.2,1-y*this.d),R=this.v*Math.cos(this.ang)/w,A=this.v*Math.sin(this.ang),E=this.v*Math.tan(this.steer)/s.wheelbase;this.latAcc=E*this.v,this.ang+=(E-y*R)*t,this.ang=Math.atan2(Math.sin(this.ang),Math.cos(this.ang));let L=R*t;return this.s+=L,this.d+=A*t,this.odometer+=Math.max(0,L),L<0&&(this.reverseDist+=-L),this._collideBoundaries(n,t)}_collideBoundaries(t,e){let n=this.len/2,s=this.wid/2,r=0,a=0,o=0,c=0;for(let d of[-n,0,n])for(let p of[-s,s]){let x=this.local(d,p),g=t.leftBound(x.s),m=t.rightBound(x.s);x.d-g>r&&(r=x.d-g,o=x.s),-m-x.d>a&&(a=-m-x.d,c=x.s)}let l={left:null,right:null,end:!1},h=this.v*Math.sin(this.ang);if(r>0){this.d-=r;let d=this.contactL?0:Math.max(0,h);l.left={type:t.typeLeft(o),impact:d,slide:Math.abs(this.v)},h>0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}if(a>0){this.d+=a;let d=this.contactR?0:Math.max(0,-h);l.right={type:t.typeRight(c),impact:d,slide:Math.abs(this.v)},h<0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}this.contactL=r>0,this.contactR=a>0;let u=cn(this.box());return this.s-u<1.5&&(this.s=1.5+u,this.v<0&&(l.end=Math.abs(this.v),this.v=0)),this.s+u>t.length-1&&(this.s=t.length-1-u,this.v>0&&(l.end=Math.abs(this.v),this.v=0)),l}};var xv=1,ye=new fe(4242);function Dd(i){ye=new fe(i)}var yo=i=>Math.atan2(Math.sin(i),Math.cos(i)),xo=class{constructor(t){this.id=xv++,this.kind=t.kind,this.category=t.category,this.name=t.name||t.kind,this.s=t.s,this.d=t.d??0,this.dir=t.dir??1,this.ang=t.ang??(this.dir>0?0:Math.PI),this.v=t.v??0,this.len=t.len,this.wid=t.wid,this.solid=!0,this.removed=!1,this.vulnerable=!!t.vulnerable,this.anim=ye.range(0,10),this.seed=ye.next(),this.waveT=0,this.flashT=0,this.shout=0,this.spookT=0,this.vmag=0,this.prevS=this.s,this.prevD=this.d}box(){return Ld(this)}tickTimers(t){this.waveT=Math.max(0,this.waveT-t),this.flashT=Math.max(0,this.flashT-t),this.shout=Math.max(0,this.shout-t),this.spookT=Math.max(0,this.spookT-t)}update(){}},$s=class extends xo{constructor(t){super(t),this.vs=0,this.vd=0,this.accel=t.accel??3,this.turnRate=t.turnRate??4,this.free=!1}move(t,e,n,s){[e,n]=this.avoidPlayer(s.player,e,n),this.vs=Ji(this.vs,e,this.accel*t),this.vd=Ji(this.vd,n,this.accel*t),this.s+=this.vs*t,this.d+=this.vd*t;let r=Math.hypot(this.vs,this.vd);if(this.vmag=r,this.v=r,r>.06){let a=Math.atan2(this.vd,this.vs),o=yo(a-this.ang);this.ang=yo(this.ang+Wt(o,-this.turnRate*t,this.turnRate*t))}this.free||this.clampToLane(s.road)}clampToLane(t){let e=this.wid/2+.05-(this.squeeze?.35:0),n=t.leftBound(this.s)-e,s=-t.rightBound(this.s)+e;this.d>n&&(this.d=n,this.vd=Math.min(0,this.vd)),this.d<s&&(this.d=s,this.vd=Math.max(0,this.vd))}avoidPlayer(t,e,n){let s=Math.cos(t.ang),r=Math.sin(t.ang),a=this.s-t.s,o=this.d-t.d,c=a*s+o*r,l=-a*r+o*s,h=t.len/2+this.len/2,u=t.wid/2+this.wid/2,d=Math.max(0,Math.abs(c)-h),p=Math.max(0,Math.abs(l)-u),x=Math.hypot(d,p),g=1;if(x>g)return[e,n];let m=0,f=0;p>0?f=Math.sign(l):d>0?m=Math.sign(c):h-Math.abs(c)<u-Math.abs(l)?m=Math.sign(c)||1:f=Math.sign(l)||1;let v=m*s-f*r,y=m*r+f*s,w=e*v+n*y;w<0&&(e-=w*v,n-=w*y);let R=(g-x)*1.6,A=m!==0?Math.sign(this.d-t.d||1)*R*.8:0;return[e+v*R*.4,n+y*R+A]}playerInfo(t){let e=this.s-t.s,n=Math.hypot(e,this.d-t.d),s=t.v>.3&&e>-2||t.v<-.3&&e<2,r=Math.abs(t.v)<.5&&Math.abs(e)<12;return{rs:e,dist:n,approaching:s,near:s||r,pSpeed:Math.abs(t.v)}}},Zs=class extends $s{constructor(t){let e=t.lamb?.62:1;super({kind:"sheep",category:"animal",name:"sheep",len:1.15*e,wid:.55*e,vulnerable:!0,accel:4,turnRate:5,...t}),this.lamb=!!t.lamb,this.state=t.state||"graze",this.timer=ye.range(.5,4),this.stubborn=!!t.stubborn,this.stubbornT=0,this.grazing=!0,this.target=null,this.fleeVs=0,this.fleeVd=0,this.startled=!1,this.flockVs=0,this.flockVd=0,this.ang=ye.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=e.road,r=this.playerInfo(n);this.timer-=t;let a=0,o=0;if(this.state!=="flee"&&this.state!=="flock"&&r.approaching&&r.dist<22&&r.pSpeed>9.5){this.state="flee",this.timer=ye.range(2.5,4);let l=Math.sign(this.d-n.d)||ye.sign();this.fleeVd=l*ye.range(1.2,2.6),this.fleeVs=Math.sign(r.rs||1)*ye.range(1.5,3.2),this.startled||(this.startled=!0,e.emit("startle",this))}let c=this.d<s.leftEdge(this.s)+.1&&this.d>-s.rightEdge(this.s)-.1;switch(this.state){case"graze":this.grazing=!0,this.timer<0&&(this.state="wander",this.timer=ye.range(1.2,3),this.target={s:this.s+ye.range(-2,2),d:this.d+ye.range(-1.2,1.2)}),c&&r.near&&r.dist<18&&(!this.stubborn||(this.stubbornT+=r.dist<9&&r.pSpeed<2.5?t:0)>2.5)&&this.startYield(n,s);break;case"wander":{this.grazing=!1;let l=this.target.s-this.s,h=this.target.d-this.d,u=Math.hypot(l,h);u<.2||this.timer<0?(this.state="graze",this.timer=ye.range(2,6)):(a=l/u*.35,o=h/u*.35),c&&r.near&&r.dist<18&&!this.stubborn&&this.startYield(n,s);break}case"yield":{this.grazing=!1;let l=this.target.d-this.d;Math.abs(l)<.15?(this.state="graze",this.timer=ye.range(3,7),this.ang=ye.chance(.5)?0:Math.PI):(o=Math.sign(l)*1,a=.15*Math.sign(r.rs||1));break}case"flee":this.grazing=!1,a=this.fleeVs,o=this.fleeVd,this.timer<0&&(this.state="graze",this.timer=ye.range(2,5));break;case"flock":this.grazing=!1,a=this.flockVs,o=this.flockVd;break}this.move(t,a,o,e),r.dist<25&&ye.chance(t*.12)&&e.emit("baa",this)}startYield(t,e){let n=Math.sign(this.d-t.d)||ye.sign(),s=a=>(a>0?e.leftBound(this.s):e.rightBound(this.s))-(a>0?e.leftEdge(this.s):e.rightEdge(this.s));s(n)<.3&&s(-n)>s(n)+.4&&(n=-n);let r=n>0?e.leftBound(this.s):e.rightBound(this.s);this.target={s:this.s,d:n*(r-this.wid/2-.1)},this.state="yield"}},Fr=class extends $s{constructor(t){super({kind:"cow",category:"animal",name:"cow",len:2.3,wid:.9,vulnerable:!1,accel:1.5,turnRate:1.8,...t}),this.breed=t.breed,this.path=t.path||null,this.pi=0,this.speed=t.speed??ye.range(.85,1.1),this.state=this.path?"path":t.state||"block",this.grazing=this.state!=="path",this.waitNeeded=ye.range(4,7),this.waitT=0,this.pauseT=0,this.free=!!this.path,this.path?this.ang=Math.atan2(this.path[1].d-this.path[0].d,this.path[1].s-this.path[0].s):this.ang=ye.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=this.playerInfo(n),r=0,a=0;if(this.pauseT=Math.max(0,this.pauseT-t),this.state==="path"){let o=this.path[this.pi],c=o.s-this.s,l=o.d-this.d,h=Math.hypot(c,l);if(h<.4)this.pi++,this.pi>=this.path.length&&(this.state="gone",this.removed=!0);else if(this.pauseT<=0){let d=s.dist<this.len+n.len*.6&&this.headingAt(n)?0:this.speed;r=c/h*d,a=l/h*d}this.grazing=!1}else if(this.state==="block"){if(ye.chance(t*.25)&&(this.grazing=!this.grazing),s.dist<30&&s.pSpeed<2.2&&(this.waitT+=t),this.waitT>this.waitNeeded){this.state="moving";let c=ye.sign(),l=c>0?e.road.leftBound(this.s):e.road.rightBound(this.s);this.target={s:this.s+ye.range(-2,3),d:c*(l-this.wid/2-.15)}}}else if(this.state==="moving"){let o=this.target.s-this.s,c=this.target.d-this.d,l=Math.hypot(o,c);l<.3?(this.state="graze",this.grazing=!0,this.ang=ye.chance(.5)?0:Math.PI):(r=o/l*.6,a=c/l*.6)}this.move(t,r,a,e)}headingAt(t){let e=Math.cos(this.ang),n=Math.sin(this.ang);return(t.s-this.s)*e+(t.d-this.d)*n>0}},kr=class extends $s{constructor(t){super({kind:"person",category:"person",name:t.name||"walker",len:.5,wid:.6,vulnerable:!0,accel:2.5,turnRate:6,...t}),this.style=t.style||"rambler",this.targetD=this.d,this.targetSpeed=0,this.armUp=!1,this.lookAt=null,this.ang=this.dir>0?0:Math.PI}update(t,e){this.tickTimers(t);let n=this.dir*this.targetSpeed,s=Wt((this.targetD-this.d)*1.6,-1.1,1.1);if(this.move(t,n,s,e),this.vmag<.05&&this.lookAt){let r=Math.atan2(this.lookAt.d-this.d,this.lookAt.s-this.s);this.ang=yo(this.ang+Wt(yo(r-this.ang),-3*t,3*t))}}},Js=class extends $s{constructor(t){super({kind:"dog",category:"animal",name:"dog",len:.75,wid:.3,vulnerable:!0,accel:8,turnRate:8,...t}),this.owner=t.owner||null,this.mode=t.mode||"heel",this.offS=t.offS??.6,this.offD=t.offD??.5,this.phase=ye.range(0,6)}update(t,e){if(this.tickTimers(t),!this.owner||this.owner.removed){this.move(t,0,0,e);return}let n,s;this.mode==="herd"?(this.phase+=t*.9,n=this.owner.s+this.offS,s=Math.sin(this.phase)*(e.road.baseHalf(this.s)+.4)):(n=this.owner.s+this.owner.dir*this.offS,s=this.owner.d+this.offD);let r=n-this.s,a=s-this.d,o=this.mode==="herd"?1.2:2.2;this.move(t,Wt(r*o,-4,4),Wt(a*o,-3,3),e)}},Qi=class extends xo{constructor(t){super({kind:"npc",category:t.category||"vehicle",...t}),this.type=t.type,this.role=t.role||"free",this.color=t.color,this.cruise=t.cruise??9,this.canReverse=t.canReverse??!0,this.edgeHugger=!!t.edgeHugger,this.patience=t.patience??5,this.touring=!!t.touring,this.state="cruise",this.stateT=0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.targetPP=null,this.holdPoint=null,this.yielded=!1,this.reversed=!1,this.resolved=!1,this.engaged=!1,this.followT=0,this.waitT=0,this.blockT=0,this.ghostT=0,this.planT=0,this.playerStillT=0,this.revTarget=null,this.afterReverse=null,this.blockedBy=null,this.yaw=0,this.history=[],this.v=t.v??this.cruise,this.d=t.d??0}setState(t){this.state!==t&&(this.history.push(t),this.state=t,this.stateT=0)}ownLeftEdge(t,e=this.s){return this.dir>0?t.leftEdge(e):t.rightEdge(e)}laneLimits(t,e,n=.2){let s=this.wid/2;return this.edgeHugger?[-(t.rightBound(e)-.2)+s,t.leftBound(e)-.2-s]:[-(t.rightEdge(e)+n)+s,t.leftEdge(e)+n-s]}defaultD(t){let e=t.baseHalf(this.s);return this.edgeHugger?this.dir*Math.max(0,e-this.wid/2-.35):2*e>2*this.wid+1.6?this.dir*Math.max(0,e-this.wid/2-.5):this.dir*Math.min(.25,Math.max(0,e-this.wid/2-.3))}playerPassed(t){let e=cn(t.box());return this.dir<0?this.s+this.len/2<t.s-e-.5:t.s-e>this.s+this.len/2+1.5}passFit(t,e){let n=t.box(),[s,r]=Ti(n),a=this.wid/2,o=cn(n),c=this.edgeHugger?.15:.3,l=s-c,h=r+c,u=1/0,d=1/0;for(let p of[t.s-o,t.s,t.s+o]){let[x,g]=this.laneLimits(e,p,.25);u=Math.min(u,l-a-x),d=Math.min(d,g-(h+a))}return u<0&&d<0?null:u>=d?{side:-1,room:u,roomy:u>.7}:{side:1,room:d,roomy:d>.7}}update(t,e){this.tickTimers(t),this.stateT+=t,this.ghostT>0&&(this.ghostT-=t);let n=e.player;this.playerStillT=Math.abs(n.v)<.4?this.playerStillT+t:0,this.role==="oncoming"?this.thinkOncoming(t,e):this.role==="ahead"?this.thinkAhead(t,e):(this.role==="oncomingSimple"||this.role==="quad")&&this.thinkSimple(t,e),this.spookT>0?(this.v=Ji(this.v,0,6*t),this.s+=this.dir*this.v*t):this.state==="reverse"?this.reverseDrive(t,e)&&(this.setState(this.afterReverse),this.v=0):this.drive(t,e);let s=["waitPP","holdOpp","standoff"].includes(this.state);this.v<.05&&this.blockedBy&&this.blockedBy!==n&&!s?(this.blockT+=t,this.blockT>6&&(this.ghostT=8,this.blockT=0)):this.blockT=0,this.vmag=Math.abs(this.v)}resolve(){this.resolved=!0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.setState("cruise")}thinkOncoming(t,e){let n=e.player,s=e.road;if(this.resolved)return;let r=n.s-this.s;if(this.engaged&&this.playerPassed(n)){this.resolve();return}if(this.engaged&&["toPP","holdOpp","standoff"].includes(this.state)){let a=this.passFit(n,s);a&&(this.playerStillT>.6||a.roomy)&&this.setState("passing")}switch(this.state){case"cruise":this.holdAt=null,this.prefD=null,this.speedCap=1/0,r<0&&r>-(e.sightDistance??85)&&!this.engaged&&(this.engaged=!0,this.plan(e));break;case"toPP":{let a=this.targetPP;if(n.s-cn(n.box())>a.s1-1){this.plan(e);break}this.holdAt=Math.max(a.s0+this.len/2+1,Math.min(a.mid,this.s)),this.speedCap=7,this.s-this.len/2<a.s1+3&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2)),Math.abs(this.s-this.holdAt)<1.2&&this.v<.15&&Math.abs(this.prefD-this.d)<.2&&(this.setState("waitPP"),this.yielded=!0,this.flashT=1.4,e.emit("npcYield",this));break}case"waitPP":this.holdAt=this.s,this.playerStillT>4&&this.flashT<=0&&this.stateT>4&&(this.flashT=1.4);break;case"holdOpp":{let a=this.targetPP;if(n.s-cn(n.box())>a.s1+1||this.s-this.len/2<a.s1-3){this.plan(e);break}this.holdAt=this.holdPoint,this.prefD=-(s.rightEdge(this.s)-this.wid/2-.15),this.speedCap=6,this.v<.1&&Math.abs(this.s-this.holdPoint)<1.5&&!this.yielded&&(this.yielded=!0,this.flashT=1.4,e.emit("npcHold",this)),this.playerStillT>8&&this.stateT>8&&this.canReverse&&this.v<.1&&(this.revTarget=this.s-this.dir*8,this.holdPoint=this.revTarget,this.afterReverse="holdOpp",this.setState("reverse"));break}case"standoff":{if(this.holdAt=n.s+cn(n.box())+this.len/2+6,this.prefD=null,this.speedCap=4,this.planT-=t,this.planT<=0&&(this.planT=.8,this.plan(e,!0),this.state!=="standoff"))break;this.playerStillT>7&&this.canReverse&&this.v<.1&&this.startReverse(e);break}case"reverse":{let a=this.targetPP;this.afterReverse==="waitPP"&&this.s+this.len/2>a.s0+1&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2));break}case"passing":this.holdAt=null,this.prefD=null,this.speedCap=4.5,this.blockedBy===n&&this.v<.1&&this.stateT>2&&this.plan(e);break}}plan(t,e=!1){let n=t.player,s=t.road,r=cn(n.box()),a=this.passFit(n,s);if(a&&(Math.abs(n.v)<1.2||a.roomy)){this.setState("passing");return}let o=n.s+r,c=this.s-this.len/2,l=s.passingPlaces.filter(u=>u.s0>o-3&&(u.side<0?u.s0<this.s+this.len/2-1:u.s1<c+1));if(!l.length){this.state!=="standoff"&&(this.setState("standoff"),this.planT=.8,e||t.emit("standoff",this));return}l.sort((u,d)=>d.s0-u.s0);let h=l[0];this.targetPP=h,h.side<0?this.setState("toPP"):(this.holdPoint=Math.min(this.s,h.s1+this.len/2+2),this.setState("holdOpp"))}startReverse(t){let n=t.road.passingPlaces.filter(r=>r.s0>this.s-2&&r.s0<this.s+170).sort((r,a)=>r.s0-a.s0);if(!n.length){this.noBayBehind=!0;return}let s=n[0];this.targetPP=s,this.reversed=!0,this.yielded=!0,s.side<0?(this.revTarget=s.mid,this.afterReverse="waitPP"):(this.revTarget=s.s1+this.len/2+2,this.holdPoint=this.revTarget,this.afterReverse="holdOpp"),this.setState("reverse"),t.emit("npcReverse",this)}thinkAhead(t,e){let n=e.player,s=e.road,r=this.s-this.len/2-(n.s+cn(n.box()));if(this.followGap=r,this.resolved){this.state==="waitPP"?(this.holdAt=this.s,n.s-this.s>60&&(this.removed=!0)):(this.prefD=null,this.holdAt=null,n.s-this.s>70&&(this.removed=!0));return}if(this.playerPassed(n)){this.resolved=!0;return}switch(this.state){case"cruise":if(this.holdAt=null,this.prefD=null,this.speedCap=1/0,r>-1&&r<35?this.followT+=t:this.followT=Math.max(0,this.followT-t*.5),this.followT>this.patience){let a=c=>e.obstacles.some(l=>l!==this&&l.targetPP===c&&(l.state==="toPP"||l.state==="waitPP")),o=s.passingPlaces.find(c=>c.side>0&&c.s0>this.s+4&&c.s0<this.s+220&&!a(c));if(this.vulnerable){let c=s.gates.find(l=>l.side>0&&l.s>this.s+6&&l.s<this.s+220&&(!o||l.s<o.mid));c&&(o={s0:c.s-3,s1:c.s+3,mid:c.s,side:1,gateway:!0})}o&&(this.targetPP=o,this.setState("toPP"))}this.s>s.village.s0-25&&(this.removed=!0);break;case"toPP":{let a=this.targetPP;this.holdAt=a.mid,this.s+this.len/2>a.s0+1&&(this.prefD=(a.gateway?s.leftBound(a.mid):s.leftEdge(a.mid))-this.wid/2-.2),Math.abs(this.s-a.mid)<1.2&&this.v<.15&&(this.setState("waitPP"),this.yielded=!0,this.waitT=0,e.emit("npcPullOver",this));break}case"waitPP":{this.holdAt=this.s,this.waitT+=t;let a=this.d-this.wid/2+s.rightEdge(this.s);(this.waitT>20&&r>20||this.waitT>5&&a<n.wid+.3)&&(this.setState("cruise"),this.followT=-15);break}}}thinkSimple(t,e){!this.resolved&&this.playerPassed(e.player)&&this.engaged&&this.resolve();let n=this.dir*(e.player.s-this.s);n>0&&n<80&&(this.engaged=!0)}drive(t,e){let n=e.road,s=this.prefD??this.defaultD(n),r=1/0;this.holdAt!=null&&(r=this.dir*(this.holdAt-this.s));let a=this.dir>0?this.s:this.s-40,o=Math.min(this.cruise,this.speedCap,n.advisorySpeed(a,2.2)),c=14+this.v*this.v/5,l=this.wid/2,h=this.len/2;this.blockedBy=null;let u=[];for(let g of e.obstacles){if(g===this||g.removed||!g.solid||this.ghostT>0&&g!==e.player||g.riderOf===this)continue;let m=g.box(),f=cn(m),v=this.dir*(g.s-this.s),y=v-f-h;y>c||v<-(f+h)+.3||u.push({o:g,ob:m,near:y})}u.sort((g,m)=>g.near-m.near);for(let g of u){let[m,f]=Ti(g.ob),v=g.o.category,y=v==="player"&&this.edgeHugger?.15:v==="vehicle"||v==="player"?.3:v==="animal"?.4:.8,w=m-y,R=f+y,[A,E]=this.laneLimits(n,g.o.s),L=[A,Math.min(E,w-l)],M=[Math.max(A,R+l),E],S=L[1]>=L[0],D=M[1]>=M[0],G=null;if(S&&D){let U=Math.abs(Wt(s,L[0],L[1])-s),B=Math.abs(Wt(s,M[0],M[1])-s);G=Math.abs(U-B)<.05?this.dir>0?M:L:U<B?L:M}else G=S?L:D?M:null;if(!G){r=Math.min(r,g.near-(v==="player"?5:2.5)),this.blockedBy=g.o;break}s=Wt(s,G[0],G[1]),Math.abs(s-this.d)>.12&&(o=Math.min(o,1.2+Math.max(0,g.near)*.35)),g.o.vulnerable&&g.near<12&&(o=Math.min(o,3.5))}r<1/0&&(o=Math.min(o,Math.sqrt(2*2.6*Math.max(0,r-.2))),r<.3&&(o=0)),this.v=Ji(this.v,Math.max(0,o),(o>this.v?2.2:6.5)*t);let d=this.prefD!=null&&this.v<.5?.6:.12,p=.32*Math.abs(this.v)+d,x=Wt(s-this.d,-p*t,p*t);this.d+=x,this.s+=this.dir*this.v*t,this.updateYaw(x/t,t)}reverseDrive(t,e){let n=(this.revTarget-this.s)*-this.dir,s=-Math.min(2.6,Math.sqrt(2*1.2*Math.max(0,n)));n<.3&&(s=0),this.v=Ji(this.v,s,2.5*t);let r=this.prefD??this.defaultD(e.road),a=.4*Math.abs(this.v)+.1,o=Wt(r-this.d,-a*t,a*t);return this.d+=o,this.s+=this.dir*this.v*t,this.updateYaw(o/t,t),n<.3&&Math.abs(this.v)<.05&&Math.abs(r-this.d)<.15}updateYaw(t,e){let n=t*this.dir,s=this.yaw;Math.abs(this.v)>.3?s=Wt(Math.atan(n/this.v),-.5,.5):s=this.yaw*.98,this.yaw=Ji(this.yaw,s,1.5*e),this.ang=(this.dir>0?0:Math.PI)+this.yaw}};var ts=class{constructor(t){this.e=t,this.active=!1,this.minGap=1/0,this.maxSpeed=0,this.done=!1,this.startSide=0,this.result=null}update(t){if(this.done||this.e.removed)return null;let e=t.box(),n=this.e.box(),s=Math.sign(t.s-this.e.s)||1;if(this.startSide||(this.startSide=s),Fl(e,n,1.2))this.active=!0,this.minGap=Math.min(this.minGap,Or(e,n)),this.maxSpeed=Math.max(this.maxSpeed,Math.abs(t.v));else if(this.active){if(this.active=!1,s!==this.startSide)return this.done=!0,this.result={gap:this.minGap,speed:this.maxSpeed},this.result;this.minGap=1/0,this.maxSpeed=0}else if(s!==this.startSide&&Math.abs(t.s-this.e.s)>6)return this.done=!0,this.result={gap:9,speed:Math.abs(t.v)},this.result;return null}};function Ud(i,t){return!i.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.role!=="quad"&&e.s>i.player.s-5&&e.s<t)}var Gn=class{constructor(t,e){this.def=t,this.type=t.type,this.s=t.s,this.game=e,this.rng=new fe(t.id*977+e.road.seed),this.spawned=!1,this.done=!1,this.crashed=!1,this.entities=[]}get spawnAt(){return this.s-200}canSpawn(){return!0}add(t){return t.enc=this,this.entities.push(t),this.game.addEntity(t),t}focusS(){let t=this.entities.filter(e=>!e.removed);return t.length?t[0].s:this.s}distTo(t){return Math.abs(this.focusS()-t.s)}update(){}hint(){return null}onHorn(){return!1}};function Nd(i,t,e){if(!i||i.resolved||e||!i.engaged)return null;let n=t.player,s=t.road,r=i.name;switch(i.state){case"toPP":return{text:`Oncoming ${r} is heading for a passing place. Hang back and let them tuck in.`,icon:"\u{1F697}"};case"waitPP":return{text:`The ${r} has pulled in for you. Pass slowly, then wave (T).`,icon:"\u{1F44B}"};case"holdOpp":return{text:`The ${r} is waiting for you. Pull into the passing place on your LEFT.`,icon:"\u2B05\uFE0F"};case"passing":return{text:`Hold still and let the ${r} squeeze by.`,icon:"\u270B"};case"reverse":return{text:`The ${r} is reversing to a passing place for you. Follow slowly.`,icon:"\u21A9\uFE0F"};case"standoff":{let a=s.passingPlaces.filter(l=>l.s1<n.s+2),o=a[a.length-1],c="Stand-off! ";if(o&&n.s-o.mid<170){let l=Math.round(n.s-o.mid);c+=o.side>0?`Passing place ${l} m behind you on your left. Reverse into it.`:`Passing place ${l} m behind on the right. Reverse past it so they can pull in.`}else c+="No passing place close behind you.";return c+=i.canReverse&&!i.noBayBehind?" Or sit tight and they may back up.":` The ${r} can't back up. It's down to you.`,{text:c,icon:"\u26A0\uFE0F",urgent:!0}}}return null}var kl=class extends Gn{constructor(t,e){super(t,e);let n=this.rng,s=t.type;this.vtype=s==="tractorOncoming"?n.chance(.5)?"tractorTrailer":"tractor":s==="motorhome"?"motorhome":s==="landroverOncoming"?"landrover":n.pick(e.region.npcCars)}spawnS(){return Math.min(Math.max(this.s+40,this.game.player.s+190),this.game.road.village.s0+60)}canSpawn(){return Ud(this.game,this.spawnS()+10)}spawn(){let t=this.rng,e=Nr[this.vtype],n=this.vtype.startsWith("tractor"),s=n?t.pick(["#3d7a3a","#c23b22","#2c5aa0"]):this.vtype==="postvan"?"#d4202a":this.vtype==="motorhome"?"#f1efe8":this.vtype==="landrover"?t.pick(["#3f5a3a","#7d8a6a","#2b3a4a"]):this.vtype==="van"?t.pick(["#f2f2f2","#2b4a7a","#d8d8d0"]):t.pick(Td);this.npc=this.add(new Qi({type:this.vtype,role:"oncoming",name:e.name,s:this.spawnS(),d:-.2,dir:-1,len:e.len,wid:e.wid,cruise:n?7.5:this.vtype==="motorhome"?9.5:t.range(10.5,13),canReverse:!n&&this.vtype!=="motorhome",color:s})),this.startS=null,this.minPS=1/0,this.maxPassSpeed=0}update(){let t=this.npc,e=this.game.player;!t||this.done||(t.engaged&&!t.resolved&&(this.startS===null&&(this.startS=e.s),this.minPS=Math.min(this.minPS,e.s),Fl(e.box(),t.box(),.5)&&(this.maxPassSpeed=Math.max(this.maxPassSpeed,Math.abs(e.v)))),t.resolved?this.finish():t.removed&&(this.done=!0))}finish(){this.done=!0;let t=this.game,e=this.npc;if(this.crashed)return;let n=e.name,s=(this.startS??0)-this.minPS,r=this.maxPassSpeed;if(r<1){let a=!!t.road.ppAt(t.player.s);t.score.add(a?130:110,a?"Pulled into a passing place":"Waited to let them by"),s>6&&t.score.add(100,"Reversed to a passing place"),t.npcThanks(e,`The ${n} driver waves thanks \u{1F44B}`)}else e.yielded?(r<6.7?t.score.add(60,"Passed with care"):r<9.5?t.score.add(20,"Passed oncoming traffic"):t.score.add(-60,"Barged past too fast"),t.requestWave(e,{points:50,label:"Raised a hand to say thanks",miss:-20,missLabel:"No wave? Tut tut.",prompt:`The ${n} let you through`})):r<9?t.score.add(40,"Passed oncoming traffic safely"):t.score.add(-50,"Too fast past oncoming traffic")}hint(){return Nd(this.npc,this.game,this.done)}onHorn(){let t=this.npc;return!t||t.resolved||this.done||!t.engaged||Math.abs(t.s-this.game.player.s)>70?!1:(this.game.score.add(-30,"Impatient toot"),t.flashT=1,!0)}},vv={tractorAhead:{type:"tractor",who:"tractor",thanks:"tractor driver",cruise:6.5,patience:6,tailgate:4.5,patient:7},horseAhead:{type:"horse",who:"horse rider",thanks:"rider",cruise:1.7,patience:4,tailgate:8,patient:10,cat:"horse"},cyclistAhead:{type:"bike",who:"cyclist",thanks:"cyclist",cruise:5.2,patience:3,tailgate:5,patient:7,cat:"cyclist"}},Hl=class extends Gn{constructor(t,e){super(t,e),this.cfg=vv[t.type]}get spawnAt(){return this.s-210}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&e.dir<0&&!e.resolved&&e.s>t.player.s&&e.s<this.s+20)}spawn(){let t=this.rng,e=this.cfg,n=e.type;n==="tractor"&&t.chance(.45)&&(n="tractorTrailer");let s=Nr[n];this.npc=this.add(new Qi({type:n,role:"ahead",name:s.name,category:e.cat||"vehicle",vulnerable:!!e.cat,edgeHugger:!!e.cat,touring:this.game.region.id==="scotland",s:Math.max(this.s,this.game.player.s+120),d:.3,dir:1,len:s.len,wid:s.wid,cruise:e.cruise,patience:e.patience,color:t.pick(["#3d7a3a","#c23b22","#2c5aa0","#3d7a3a"])})),this.tracker=new ts(this.npc),this.tailT=0,this.patientT=0,this.spooked=!1}update(t){let e=this.game,n=this.npc,s=e.player;if(!n||this.done)return;let r=n.followGap??99;!n.resolved&&r>-.5&&r<40&&(r<this.cfg.tailgate&&Math.abs(s.v)>1.5?(this.tailT+=t,this.tailT>1.5&&(e.score.add(-15,`Tailgating the ${this.cfg.who}`),this.tailT=0)):r>=this.cfg.patient&&(this.patientT+=t,this.tailT=Math.max(0,this.tailT-t))),this.cfg.cat==="horse"&&!this.spooked&&r>-1&&r<20&&Math.abs(s.v)>7&&this.spook("Rushed up behind the horse");let a=this.tracker.update(s);a&&(this.passResult=a),n.resolved&&!this.done?this.finish():n.removed&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(){this.done=!0;let t=this.game;if(this.crashed)return;let e=this.cfg,n=this.passResult||{gap:2,speed:Math.abs(t.player.v)};this.patientT>3&&t.score.add(Math.min(150,Math.round(this.patientT*4)),`Patient behind the ${e.who}`);let s=!0;e.cat==="horse"?n.speed<4.5&&n.gap>=1.4?t.score.add(150,"Passed the horse dead slow and wide"):n.speed<6.7&&n.gap>=.9?t.score.add(50,"Passed the horse"):(s=!1,this.spooked||this.spook("Too close and fast past a horse!")):e.cat==="cyclist"?n.gap>=1.5?t.score.add(100,"Gave the cyclist 1.5 m"):n.gap>=1&&n.speed<9?t.score.add(40,"Passed the cyclist"):(s=!1,t.score.add(-100,"Close pass on a cyclist!"),this.npc.shout=2):this.npc.yielded?t.score.add(40,`Overtook the ${e.who} safely`):n.speed>9&&(s=!1,t.score.add(-40,"Risky overtake")),s&&this.npc.yielded&&t.requestWave(this.npc,{points:40,label:`Thanked the ${e.thanks}`,miss:-15,missLabel:"They pulled over and got no wave",prompt:`The ${e.who} pulled over for you`})}hint(){let t=this.npc;if(!t||this.done||t.resolved||(t.followGap??99)>70)return null;let n=this.cfg;return t.state==="toPP"?n.cat==="horse"?{text:"The rider is heading for a gateway to let you by. Stay well back until they\u2019re in.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist is making for a wider spot to let you by. Hang back a moment.",icon:"\u{1F6B2}"}:{text:"The tractor is heading for a passing place to let you by. Hang back until it\u2019s in.",icon:"\u{1F69C}"}:t.state==="waitPP"?n.cat==="horse"?{text:"The rider has pulled in. Pass dead slow (under 10 mph) and wide.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist has pulled in. Pass slowly with room to spare.",icon:"\u{1F6B2}"}:{text:"The tractor has pulled over. Pass carefully, then wave (T).",icon:"\u{1F69C}"}:n.cat==="horse"?{text:"Horse rider ahead. Hang well back and keep it quiet. They\u2019ll find a gateway.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"Cyclist ahead. No room to give 1.5 m here, so wait for a wider bit.",icon:"\u{1F6B2}"}:{text:"Slow tractor ahead. Hang back. The driver will pull in when they can.",icon:"\u{1F69C}"}}onHorn(){let t=this.npc;return!t||this.done||t.resolved||Math.abs(t.s-this.game.player.s)>50?!1:(this.cfg.cat==="horse"?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-30,"Impatient toot"),!0)}},Bl=class extends Gn{constructor(t,e){super(t,e),this.horse=t.type==="horseOncoming"}get spawnAt(){return this.s-180}canSpawn(){return Ud(this.game,Math.max(this.s+30,this.game.player.s+160)+10)}spawn(){let t=this.game,e=this.horse?"horse":"bike",n=Nr[e],s=Math.max(this.s+30,t.player.s+160);this.npc=this.add(new Qi({type:e,role:"oncoming",name:n.name,category:this.horse?"horse":"cyclist",vulnerable:!0,edgeHugger:!0,touring:t.region.id==="scotland",s,d:-(t.road.baseHalf(s)-n.wid/2-.35),dir:-1,len:n.len,wid:n.wid,cruise:this.horse?1.6:this.rng.range(4.8,6.2),canReverse:!1})),this.tracker=new ts(this.npc),this.spooked=!1}update(){let e=this.game.player,n=this.npc;if(!n||this.done)return;let s=n.s-e.s;this.horse&&!this.spooked&&s>0&&s<25&&e.v>7&&this.spook("Rushed towards a horse!");let r=this.tracker.update(e);r?this.finish(r):(n.removed||e.s-n.s>60)&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(t){this.done=!0;let e=this.game;this.crashed||(this.horse?t.speed<1?(e.score.add(150,"Stopped for the horse"),e.npcThanks(this.npc,"The rider smiles and nods \u{1F40E}")):t.speed<4.5&&t.gap>=1.2?e.score.add(100,"Passed the horse dead slow"):this.spooked||this.spook("Too close and fast past a horse!"):t.speed<9&&t.gap>=1?(e.score.add(60,"Gave the cyclist room"),e.npcThanks(this.npc,"The cyclist gives a cheery wave \u{1F6B2}")):t.speed>13||t.gap<.5?(e.score.add(-80,"Close pass on a cyclist!"),this.npc.shout=2):e.score.add(15,"Passed the cyclist"))}hint(){return!this.npc||this.done||this.npc.s-this.game.player.s>90?null:["standoff","holdOpp","waitPP","toPP"].includes(this.npc.state)?Nd(this.npc,this.game,this.done):this.horse?{text:"Horse rider coming towards you. Slow right down, or stop and let them pass.",icon:"\u{1F40E}"}:{text:"Cyclist coming. Slow down and keep left to give them room.",icon:"\u{1F6B2}"}}onHorn(){return!this.npc||this.done||Math.abs(this.npc.s-this.game.player.s)>50?!1:(this.horse?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-20,"Tooted at a cyclist"),!0)}},zl=class extends Gn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(2,4);this.dir=e.chance(.6)?-1:1,this.side=this.dir<0?1:e.sign();let r=this.dir<0?Math.max(this.s+25,t.player.s+120):Math.max(this.s,t.player.s+110);this.members=[];for(let a=0;a<s;a++){let o=r-this.dir*1.7*Math.floor(a/2)-this.dir*.4*(a%2),c=n.baseHalf(o),l=this.side*(c-.45-a%2*.7),h=this.add(new kr({s:o,d:l,dir:this.dir,style:"rambler",name:"walker"}));h.homeD=l,h.targetD=l,h.targetSpeed=1.25,this.members.push(h)}if(e.chance(.55)){let a=this.add(new Js({s:r+this.dir*.8,d:this.members[0].d,owner:this.members[0],offS:.9,offD:this.side*.25}));this.dog=a}this.trackers=this.entities.map(a=>new ts(a)),this.aware=!1,this.minGap=1/0,this.maxSpeed=0}update(){let t=this.game,e=t.player,n=t.road;if(this.done||!this.members)return;let r=this.members[0].s-e.s,a=Math.abs(r),o=e.v>.3&&r>-6||e.v<-.3&&r<6;!this.aware&&(this.dir<0&&a<50||this.dir>0&&a<14)&&(this.aware=!0);let c=Math.abs(e.v)<.3,l=this.aware&&a<45&&(o||c&&r>-8);this.dog&&(this.dog.offS=l?-1:.9,this.dog.offD=l?0:this.side*.25),this.members.forEach((u,d)=>{if(l){let p=Math.abs(u.s-e.s);u.squeeze=p<10;let x=u.squeeze?-.05:.38;u.targetD=this.side>0?n.leftBound(u.s)-x:-(n.rightBound(u.s)-x);let g=this.members[d-1],m=g?this.dir*(g.s-u.s):99,f=this.dir*(e.s-u.s)>0;u.targetSpeed=(f?p<8&&!c:p<14)?0:m<1.3?.15:.75,u.lookAt=e}else u.targetD=u.homeD,u.targetSpeed=1.25,u.lookAt=null,u.squeeze=!1});for(let u=0;u<this.members.length;u++)for(let d=u+1;d<this.members.length;d++){let p=this.members[u],x=this.members[d],g=p.s-x.s;if(Math.abs(g)<.7&&Math.abs(p.d-x.d)<.5){let m=(.7-Math.abs(g))/2,f=g>=0?1:-1;p.s+=f*m,x.s-=f*m}}let h=!0;for(let u of this.trackers){let d=u.update(e);d&&(this.minGap=Math.min(this.minGap,d.gap),this.maxSpeed=Math.max(this.maxSpeed,d.speed)),u.done||(h=!1)}(h||e.s-Math.max(...this.members.map(u=>u.s))>40)&&this.finish()}finish(){this.done=!0;let t=this.game;if(!(this.crashed||this.minGap===1/0))if(this.maxSpeed<6.7&&this.minGap>=1){t.score.add(80,"Passed the walkers wide and slow");for(let e of this.members)e.waveT=2.5;t.toast("The walkers wave thanks \u{1F97E}","info")}else if(this.maxSpeed<9&&this.minGap>=.6)t.score.add(30,"Passed the walkers");else if(this.maxSpeed<2.6&&this.minGap>=.35)t.score.add(50,"Crept past the walkers");else{t.score.add(-100,"Far too close to the walkers!");for(let e of this.members)e.shout=2.5;t.toast('"Oi! Slow down!"',"bad")}}hint(){if(this.done||!this.members)return null;let t=this.members[0].s-this.game.player.s;return t<-5||t>80?null:{text:"Walkers on the lane. Slow right down and give them plenty of room.",icon:"\u{1F97E}"}}onHorn(){if(this.done||!this.members)return!1;let t=Math.abs(this.members[0].s-this.game.player.s);if(t>50)return!1;if(this.aware=!0,t<12){this.game.score.add(-40,"Made the walkers jump");for(let e of this.members)e.shout=1.5}return!0}},Gl=class extends Gn{get spawnAt(){return this.s-190}spawn(){let t=this.game,e=this.rng;this.farmer=this.add(new kr({s:this.s-9,d:.2,dir:-1,style:"farmer",name:"farmer"})),this.farmer.armUp=!0,this.farmer.lookAt=t.player,this.dog=this.add(new Js({s:this.s-8,d:1,owner:this.farmer,offS:-.5,offD:.9})),this.count=e.int(6,9),this.made=0,this.timer=0,this.cows=[],this.waited=!1,this.pushed=!1,this.nudged=!1,this.waved=!1}crossing(){return this.made<this.count||this.cows.some(t=>!t.removed&&Math.abs(t.d)<6)}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.farmer)return;if(this.timer-=t,this.made<this.count&&this.timer<=0){this.timer=this.rng.range(2.2,3.2),this.made++;let o=this.rng.range(-.8,.8),c=s.leftBound(this.s),l=s.rightBound(this.s),h=[{s:this.s+o,d:c+8},{s:this.s+o*.3,d:c+.3},{s:this.s,d:0},{s:this.s-o*.3,d:-(l+.3)},{s:this.s-o*2,d:-(l+12)}];this.cows.push(this.add(new Fr({s:h[0].s,d:h[0].d,path:h,breed:e.region.cowBreed})))}let r=this.crossing(),a=this.farmer.s-n.s;if(r){if(this.farmer.armUp=!0,this.farmer.targetD=.2,a>2&&a<45&&Math.abs(n.v)<.3&&(this.waited=!0),!this.nudged&&Math.abs(n.v)>.8){for(let o of this.cows)if(!o.removed&&Math.abs(o.s-n.s)<6&&_v(n,o)<1.2){this.nudged=!0,e.score.add(-80,"Nudging into the herd");break}}!this.pushed&&n.s+cn(n.box())>this.s-1.5&&(this.pushed=!0,e.score.add(-150,"Pushed through the herd"))}else this.farmer.armUp=!1,this.farmer.dir=1,this.farmer.targetSpeed=this.farmer.s<this.s-.6?.9:0,this.farmer.targetD=this.farmer.s>this.s-2.5?-(s.rightBound(this.s)-.35):-(s.rightEdge(this.farmer.s)-.2),this.dog.offS=-.8,this.dog.offD=0,!this.waved&&a<30&&a>-2&&(this.waved=!0,this.farmer.waveT=3,e.requestWave(this.farmer,{points:40,label:"Thanked the farmer",miss:-10,missLabel:"Ignored the farmer",prompt:"The farmer waves you on"}));!r&&n.s>this.s+12&&this.finish()}finish(){this.done=!0,!this.crashed&&(this.waited&&!this.pushed?this.game.score.add(250,"Waited for the herd to cross"):this.pushed||this.game.score.add(60,"Got past the herd"))}focusS(){return this.s}hint(){if(this.done||!this.farmer)return null;let t=this.s-this.game.player.s;return t>130||t<-10?null:this.crossing()?{text:"The farmer is holding the traffic. Stop, and wait for the herd to cross.",icon:"\u{1F404}",urgent:t<40}:{text:"The farmer waves you on. Wave back (T) and drive on slowly.",icon:"\u{1F44B}"}}onHorn(){if(this.done||!this.farmer||!this.crossing()||Math.abs(this.s-this.game.player.s)>70)return!1;this.game.score.add(-80,"Tooted at the cows");for(let t of this.cows)t.pauseT=3;return this.farmer.shout=2,this.game.emit("moo",this.cows[0]||this.farmer),!0}};function _v(i,t){return Or(i.box(),t.box())}var Vl=class extends Gn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(4,8);this.sheep=[];let r=Math.max(this.s,t.player.s+110);for(let a=0;a<s;a++){let o=a===0?r:r+e.range(-28,28),c=a===0||e.chance(.55),l=e.sign(),h=l>0?n.leftEdge(o):n.rightEdge(o),u=l>0?n.leftBound(o):n.rightBound(o),d=a===0?e.range(-.4,.4):c?e.range(-h+.4,h-.4):l*(h+(u-h)*e.range(.3,.8)),p=this.add(new Zs({s:o,d,stubborn:a===0&&e.chance(.6)}));this.sheep.push(p),e.chance(.35)&&this.sheep.push(this.add(new Zs({s:o+e.range(-1.5,1.5),d:d+e.range(-.8,.8),lamb:!0})))}this.trackers=this.sheep.map(a=>new ts(a)),this.gentle=0,this.fast=0,this.startled=!1}update(){let t=this.game.player;if(this.done||!this.sheep)return;let e=!0;for(let s of this.trackers){let r=s.update(t);r&&(r.speed<6.7?this.gentle++:r.speed>11&&this.fast++),s.done||(e=!1)}let n=Math.max(...this.sheep.map(s=>s.s));(e||t.s>n+30)&&this.finish()}onStartle(){this.startled||(this.startled=!0,this.game.score.add(-40,"Startled the sheep"))}finish(){this.done=!0;let t=this.game;this.gentle>0&&!this.crashed&&t.score.add(15*this.gentle,"Gentle past the sheep",{detail:`\xD7${this.gentle}`}),this.fast>0&&t.score.add(-15*this.fast,"Too fast past sheep")}hint(){if(this.done||!this.sheep)return null;let t=this.game.player,e=this.sheep.filter(r=>!r.removed&&r.s-t.s>-3&&r.s-t.s<70);if(!e.length)return null;let n=this.game.road,s=e.find(r=>r.stubborn&&r.state==="graze"&&Math.abs(r.d)<n.baseHalf(r.s)-.2);return s&&s.s-t.s<20?{text:"This one is stubborn. Wait a moment, or give a gentle toot (H).",icon:"\u{1F411}"}:{text:"Sheep on the road. Take it slowly and they\u2019ll shuffle aside.",icon:"\u{1F411}"}}onHorn(){if(this.done||!this.sheep)return!1;let t=this.game.player,e=!1;for(let n of this.sheep)Math.abs(n.s-t.s)<40&&(e=!0,n.stubborn&&n.state==="graze"&&n.startYield(t,this.game.road));return e}},Wl=class extends Gn{get spawnAt(){return this.s-240}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.s>t.player.s&&e.s<this.s+100)}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(22,28),r=Math.max(this.s+40,t.player.s+150);this.sheep=[];for(let o=0;o<s;o++){let c=r+e.range(0,22),l=n.baseHalf(c),h=this.add(new Zs({s:c,d:e.range(-l+.3,l-.3),state:"flock",lamb:e.chance(.2)}));h.wd=e.range(-.3,.3),h.pace=e.range(.85,1.2),this.sheep.push(h)}let a=Nr.quad;this.quad=this.add(new Qi({type:"quad",role:"quad",name:a.name,s:r+30,d:0,dir:-1,len:a.len,wid:a.wid,cruise:1.3,canReverse:!1,edgeHugger:!0})),this.dog=this.add(new Js({s:r+25,d:0,owner:this.quad,mode:"herd",offS:-5})),this.dog.riderOf=this.quad,this.flockV=1.15,this.maxNear=0,this.nearT=0,this.tucked=!1,this.hornPenalty=!1}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.sheep)return;let r=this.rng,a=!1;for(let c of this.sheep){if(c.removed)continue;c.wd=Wt(c.wd+r.range(-.6,.6)*t,-.35,.35);let l=-this.flockV*c.pace,h=c.wd;for(let d of this.sheep){if(c===d||d.removed)continue;let p=c.s-d.s,x=c.d-d.d,g=p*p+x*x;if(g<.8&&g>1e-4){let m=(.8-g)*1.6;l+=p*m,h+=x*m}}let u=s.baseHalf(c.s);Math.abs(c.d)>u+.2&&(h-=Math.sign(c.d)*.4),c.flockVs=l,c.flockVd=h,Math.hypot(c.s-n.s,c.d-n.d)<12&&(a=!0),c.s<n.s-70&&(c.removed=!0)}if(a){this.nearT+=t,this.maxNear=Math.max(this.maxNear,Math.abs(n.v));let c=Math.min(s.leftBound(n.s)-(n.d+n.wid/2),n.d-n.wid/2+s.rightBound(n.s));Math.abs(n.v)<.3&&c<.7&&(this.tucked=!0)}let o=this.sheep.every(c=>c.removed||c.s<n.s-n.len/2-1);o&&this.dog.mode==="herd"&&(this.dog.mode="heel",this.dog.offS=-2.5,this.dog.offD=0),o&&(this.quad.resolved||this.quad.removed)&&this.finish()}finish(){this.done=!0;let t=this.game;this.nearT<1||(this.maxNear<.8?t.score.add(300,"Let the flock flow past"):this.maxNear<3?t.score.add(120,"Crept through the flock"):t.score.add(-60,"Ploughed through the flock"),this.tucked&&t.score.add(50,"Tucked in to the side"),this.quad.waveT=2.5,t.requestWave(this.quad,{points:40,label:"Thanked the shepherd",miss:-10,missLabel:"Ignored the shepherd",prompt:"The shepherd gives you a nod"}))}focusS(){let t=this.sheep?this.sheep.filter(e=>!e.removed):[];return t.length?Math.min(...t.map(e=>e.s)):this.s}hint(){if(this.done||!this.sheep)return null;let t=this.focusS()-this.game.player.s;return t>140?null:t>15?{text:"A whole flock is coming your way! Pull right over to the side and stop.",icon:"\u{1F411}"}:{text:"Stay still and let them flow around you.",icon:"\u{1F411}"}}onHorn(){return this.done||!this.sheep||Math.abs(this.focusS()-this.game.player.s)>50?!1:(this.hornPenalty||(this.hornPenalty=!0,this.game.score.add(-50,"Tooted at the flock")),!0)}},Xl=class extends Gn{get spawnAt(){return this.s-220}spawn(){let t=this.game,e=this.rng,n=e.chance(.4)?2:1,s=Math.max(this.s,t.player.s+140);this.cows=[];for(let r=0;r<n;r++)this.cows.push(this.add(new Fr({s:s+r*5,d:e.range(-.7,.7),breed:"highland",state:"block"})));this.trackers=this.cows.map(r=>new ts(r)),this.good=0,this.speeding=!1}update(){let t=this.game.player;if(this.done||!this.cows)return;let n=this.cows[0].s-t.s;!this.speeding&&n>0&&n<35&&t.v>9&&(this.speeding=!0,this.game.score.add(-40,"Too fast for the coos"));let s=!0;for(let r of this.trackers){let a=r.update(t);a&&a.speed<5.5&&this.good++,r.done||(s=!1)}(s||t.s>Math.max(...this.cows.map(r=>r.s))+30)&&this.finish()}finish(){this.done=!0,this.good>0&&!this.crashed&&this.game.score.add(150*this.good,"Respected the Highland coo",{detail:this.good>1?`\xD7${this.good}`:""})}hint(){if(this.done||!this.cows)return null;let t=this.cows[0],e=t.s-this.game.player.s;return e>90||e<-5?null:t.state==="block"?{text:"A Highland coo is standing in the road. Stop and wait. It\u2019ll move in its own sweet time.",icon:"\u{1F402}"}:{text:"It\u2019s ambling aside. Pass slowly.",icon:"\u{1F402}"}}onHorn(){if(this.done||!this.cows||Math.abs(this.cows[0].s-this.game.player.s)>50)return!1;for(let t of this.cows)t.waitNeeded+=3;return this.game.score.add(-20,"Highland coos ignore horns"),this.game.emit("moo",this.cows[0]),!0}};function Od(i,t){switch(i.type){case"oncoming":case"tractorOncoming":case"landroverOncoming":case"motorhome":return new kl(i,t);case"tractorAhead":case"horseAhead":case"cyclistAhead":return new Hl(i,t);case"horseOncoming":case"cyclistOncoming":return new Bl(i,t);case"walkers":return new zl(i,t);case"cattleCrossing":return new Gl(i,t);case"sheep":return new Vl(i,t);case"flock":return new Wl(i,t);case"highlandCow":return new Xl(i,t);default:return null}}var vo=class{constructor(t=1){this.mult=t,this.total=0,this.streak=0,this.best=0,this.tally=new Map,this.listeners=[],this.frac=new Map}get streakMult(){return 1+Math.min(this.streak,10)*.05}_tally(t,e,n=1){let s=this.tally.get(t)||{label:t,count:0,points:0};s.count+=n,s.points+=e,this.tally.set(t,s)}add(t,e,n={}){let s=t;s>0&&!n.flat&&(s=s*this.mult*this.streakMult),s=Math.round(s),this.total+=s,this._tally(e,s),n.streak!==!1&&(s>0?this.streak=Math.min(this.streak+1,10):s<0&&(this.streak=0)),this.best=Math.max(this.best,this.streak);for(let r of this.listeners)r(s,e,n);return s}accrue(t,e){let n=(this.frac.get(e)||0)+t*(t>0?this.mult:1),s=Math.trunc(n);if(this.frac.set(e,n-s),s!==0){this.total+=s;let r=this.tally.has(e);this._tally(e,s,r?0:1)}}entries(){return[...this.tally.values()].filter(t=>t.points!==0).sort((t,e)=>e.points-t.points)}},Mv={oncoming:130,tractorOncoming:130,landroverOncoming:130,motorhome:130,tractorAhead:160,horseAhead:230,cyclistAhead:160,horseOncoming:150,cyclistOncoming:60,walkers:80,cattleCrossing:290,sheep:75,flock:340,highlandCow:150};function ql({score:i,road:t,vehicle:e,health:n,time:s,finished:r,failReason:a}){let o=[];if(r){o.push({label:"Arrived at "+t.region.destination,points:300}),o.push({label:`No-claims bonus (${Math.round(n)}% condition)`,points:Math.round(n*5)});let x=t.region.targetTime-s;x>0&&o.push({label:t.region.goal+" \u2713",points:Math.min(300,Math.round(x*2))})}let c=o.reduce((x,g)=>x+g.points,0),l=Math.max(0,i.total+c),h=800+t.length/5+120;for(let x of t.encounters)h+=(Mv[x.type]||100)*e.mult*1.2;let u=l/h,d=r?u>=.85?3:u>=.6?2:u>=.35?1:0:0,p=r?d===3?"Country Lane Legend":d===2?"Considerate Driver":d===1?"Needs a Few More Lessons":"Menace of the Lanes":a?.startsWith("Written off")?"Written Off":"Run Ended";return{final:l,bonuses:o,stars:d,title:p,par:Math.round(h),ratio:u}}var _o=class{constructor({regionId:t="england",vehicleId:e="hatch",seed:n,forceEncounter:s=null}={}){this.region=Hn[t],this.vehicle=Ln[e],this.road=new mo(this.region,n??this.region.seed),s&&(this.road.encounters.sort((r,a)=>r.s-a.s),this.road.encounters[0]={...this.road.encounters[0],type:s,s:230}),Dd((n??this.region.seed)*7+1),this.player=new go(this.vehicle,12,Math.min(.35,this.road.baseHalf(12)-this.vehicle.width/2-.1)),this.entities=[],this.listeners=[],this.score=new vo(this.vehicle.mult),this.score.listeners.push((r,a,o)=>this.emit("points",{pts:r,label:a,detail:o.detail})),this.encounters=this.road.encounters.map(r=>Od(r,this)).filter(Boolean),this.health=100,this.time=0,this.over=!1,this.finished=!1,this.failReason=null,this.waveWindow=null,this.contact={left:!1,right:!1},this.lastScrape={left:-10,right:-10},this.scrapeLevel=0,this.scrapeType=Ye,this.lastHorn=-10,this.lastBendToot=-100,this.lastAnimalWave=-100,this.speedingT=0,this.advisory=10,this.potholeHit=new Map,this.inFord=!1,this.gridsCrossed=new Set,this.lastDamageT=-10,this.stats={collisions:0,scrapes:0,maxSpeed:0},this.sightDistance={england:75,wales:110,scotland:150}[this.region.id]??90}get obstacles(){return[this.player,...this.entities]}on(t){this.listeners.push(t)}emit(t,e={}){t==="startle"&&e.enc?.onStartle&&e.enc.onStartle();for(let n of this.listeners)n(t,e)}addEntity(t){this.entities.push(t),this.emit("spawn",t)}toast(t,e="info"){this.emit("toast",{text:t,kind:e})}requestWave(t,e){this.waveWindow={entity:t,...e,until:this.time+4.5},this.emit("waveRequest",this.waveWindow)}npcThanks(t,e){t.waveT=2.5,this.toast(e,"info"),this.requestWave(t,{points:20,label:"Waved back",miss:0,prompt:"Wave back?"})}damage(t){t<=0||(this.health=Math.max(0,this.health-t),this.lastDamageT=this.time,t>.4&&this.emit("damage",{amount:t}))}step(t,e){if(this.over)return;this.time+=t;let n=this.player;e.horn&&this.horn(),e.wave&&this.wave();let s=n.step(t,e,this.road);this.stats.maxSpeed=Math.max(this.stats.maxSpeed,Math.abs(n.v)),this.handleBoundary(s,t),this.handleSurface(t);for(let r of this.encounters)!r.spawned&&n.s>r.spawnAt&&r.canSpawn()&&(r.spawned=!0,r.spawn());for(let r of this.entities)r.prevS=r.s,r.prevD=r.d,r.update(t,this);this.collide(t);for(let r of this.encounters)r.spawned&&!r.done&&r.update(t);for(let r of this.entities)!r.removed&&(n.s-r.s>160||r.s-n.s>480)&&(r.removed=!0);if(this.entities.some(r=>r.removed)){for(let r of this.entities)r.removed&&this.emit("despawn",r);this.entities=this.entities.filter(r=>!r.removed)}if(this.drivingScore(t),this.waveWindow&&this.time>this.waveWindow.until){let r=this.waveWindow;this.waveWindow=null,r.miss&&this.score.add(r.miss,r.missLabel),this.emit("waveExpired",r)}!this.over&&n.s>=this.road.finishS&&this.finish(),!this.over&&this.health<=0&&this.fail("Written off! Your car has had enough of the countryside.")}handleBoundary(t,e){let n=this.vehicle.durability,s=0;for(let r of["left","right"]){let a=t[r];if(!a){this.contact[r]=!1;continue}let o=Pd[a.type];this.damage(o.damage*(.25+a.slide*.18)*e*n),s=Math.max(s,.3+Math.min(1,a.slide/8)),this.scrapeType=a.type,this.contact[r]||(this.stats.scrapes++,this.time-this.lastScrape[r]>2.5&&(this.score.add(Math.round((a.type===Ye?-15:-30)*Math.max(.4,n)),o.label),this.lastScrape[r]=this.time),this.emit("scrape",{type:a.type,side:r})),a.impact>1.2&&(this.damage(o.damage*a.impact*a.impact*1*n),this.score.add(-40,`Thumped into the ${o.name}`),this.emit("impact",{strength:a.impact})),this.contact[r]=!0}this.scrapeLevel=s,t.end&&t.end>1&&(this.damage(t.end*t.end*1*n),this.score.add(-40,"Hit the gate"),this.emit("impact",{strength:t.end}))}handleSurface(t){let e=this.player,n=this.road,s=Math.abs(e.v),r=this.vehicle.durability,a=e.wheels();for(let c of n.potholes){if(Math.abs(c.s-e.s)>4)continue;let l=this.potholeHit.get(c)??-10;if(!(this.time-l<1)){for(let h of a)if(Math.hypot(h.s-c.s,h.d-c.d)<c.r+.08){this.potholeHit.set(c,this.time),s>6&&this.vehicle.id!=="tractor"&&(this.damage((s-6)*.8*r),this.score.add(-15,"Pothole!",{streak:!1})),this.emit("bump",{strength:Math.min(1,s/12)});break}}}let o=e.inWater;o&&!this.inFord&&(s<4.5?this.score.add(50,"Took the ford gently"):s>8.5&&(this.damage(8*r),this.score.add(-60,"Hit the ford like a speedboat")),this.emit("splash",{speed:s})),this.inFord=o;for(let c of n.grids)Math.abs(e.s-c.s)<1.6&&!this.gridsCrossed.has(c)&&(this.gridsCrossed.add(c),this.emit("rattle",{speed:s}),s>13&&this.damage(2*r)),Math.abs(e.s-c.s)>6&&this.gridsCrossed.delete(c)}collide(t){let e=this.player;for(let n of this.entities){if(n.removed||!n.solid||Math.abs(n.s-e.s)>14)continue;let s=e.box(),r=Id(s,n.box());if(!r)continue;let a=e.v*Math.cos(e.ang),o=e.v*Math.sin(e.ang),c=(n.s-n.prevS)/t,l=(n.d-n.prevD)/t,h=-((a-c)*r.ns+(o-l)*r.nd),u=-(a*r.ns+o*r.nd),d=n.category==="vehicle"||n.kind==="cow"||n.category==="horse";d?(e.s+=r.ns*r.depth,e.d+=r.nd*r.depth):(e.s+=r.ns*r.depth*.25,e.d+=r.nd*r.depth*.25,n.s-=r.ns*r.depth*.75,n.d-=r.nd*r.depth*.75,n.vs!==void 0&&(n.vs-=r.ns*1.5,n.vd-=r.nd*1.5)),a*r.ns+o*r.nd<0&&(e.v*=d?.1:.6),h>.3&&u>.3&&this.time>(n.hitUntil||0)&&(n.hitUntil=this.time+1.5,this.onHit(n,h,u))}}onHit(t,e,n=e){let s=this.vehicle.durability;if(this.stats.collisions++,this.emit("crash",{entity:t,closing:e}),t.category==="person"||t.category==="horse"||t.category==="cyclist"){if(t.enc&&(t.enc.crashed=!0),n>1.3){let a=t.category==="horse"?"a horse and rider":t.category==="cyclist"?"a cyclist":`a ${t.name}`;this.fail(`You hit ${a}. On a real lane that changes lives. Slow down around people.`);return}t.shout=2.5,this.score.add(-200,`Nudged a ${t.name}. Never OK!`);return}if(t.kind==="cow"){t.enc&&(t.enc.crashed=!0),this.damage((8+e*3)*s),this.score.add(-200,"Hit a cow!"),this.emit("moo",t);return}if(t.category==="animal"){this.damage((2+e*1.5)*s),this.score.add(-120,`Hit a ${t.name}!`),t.kind==="sheep"&&(t.state="flee",t.timer=3,t.fleeVs=Math.sign(t.s-this.player.s||1)*3,t.fleeVd=Math.sign(t.d-this.player.d||1)*2,this.emit("baa",t));return}t.enc&&(t.enc.crashed=!0),e<1.5?(this.damage((2+e*e)*s),this.score.add(-80,`Bumped the ${t.name}`)):(this.damage((5+e*e*.9)*s),this.score.add(-150,`Collided with the ${t.name}!`)),t.flashT=1.5,t.v=0}drivingScore(t){let e=this.player,n=e.v,s=this.road.advisorySpeed(e.s);this.advisory=s;let r=!e.contactL&&!e.contactR&&this.time-this.lastDamageT>3;if(n>1&&n<=s+1.5&&r&&this.score.accrue(n*t/5,"Steady, considerate driving"),n>s*1.12+1.5){if(this.speedingT+=t,this.speedingT>1.5){let a=this.road.maxCurvatureAhead(e.s,40)>.022222222222222223;this.score.add(-25,a?"Too fast for this bend":"Too fast for the lane"),this.speedingT=-2.5}}else this.speedingT=Math.max(0,this.speedingT-t)}horn(){if(this.time-this.lastHorn<.5)return;this.lastHorn=this.time,this.emit("horn");let t=!1;for(let e of this.encounters)e.spawned&&!e.done&&e.onHorn()&&(t=!0);!t&&this.region.id==="england"&&this.road.maxCurvatureAhead(this.player.s,30)>1/40&&this.time-this.lastBendToot>20&&(this.lastBendToot=this.time,this.score.add(10,"Warning toot on a blind bend"))}wave(){if(this.emit("playerWave"),this.waveWindow){let e=this.waveWindow;this.waveWindow=null,this.score.add(e.points,e.label),e.entity&&(e.entity.waveT=Math.max(e.entity.waveT,1.2)),this.emit("waveDone",e);return}let t=this.entities.find(e=>e.category==="animal"&&Math.abs(e.s-this.player.s)<20);t&&this.time-this.lastAnimalWave>8&&(this.lastAnimalWave=this.time,this.toast(t.kind==="sheep"?"You wave at a sheep. It does not wave back.":t.kind==="cow"?"The cow regards your wave with total indifference.":"The dog wags. Close enough.","info"))}currentHint(){let t=null,e=1/0;for(let n of this.encounters){if(!n.spawned||n.done)continue;let s=n.hint();if(!s)continue;let r=n.distTo(this.player);s.urgent&&(r-=1e3),r<e&&(e=r,t=s)}return t}finish(){this.over=!0,this.finished=!0,this.summary=ql({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!0}),this.emit("finish",this.summary)}fail(t){this.over=!0,this.failReason=t,this.summary=ql({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!1,failReason:t}),this.emit("fail",this.summary)}};function Fd(i){let t=i.player,e=i.road,n=t.wid/2,s=Wt(e.baseHalf(t.s)-n-.35,0,.5),r=Math.min(e.advisorySpeed(t.s)*.85,t.def.maxSpeed);(e.fordAt(t.s+18)||e.fordAt(t.s))&&(r=Math.min(r,3.5));for(let g of i.entities)g.kind==="npc"&&g.dir<0&&!g.resolved&&g.s>t.s&&g.s-t.s<90&&(r=Math.min(r,4+Math.max(0,g.s-t.s-25)*.12));let a=i.entities.find(g=>g.kind==="npc"&&g.dir<0&&(g.state==="passing"||g.state==="cruise")&&!g.resolved&&g.blockedBy===t&&g.v<.2&&g.s-t.s<25);if(a&&(!i._ap||i._ap.mode==="drive")){let g=e.leftEdge(t.s+2)+.1-n-.05,m=a.s-t.s-t.len/2-a.len/2,f=Math.abs(g-t.d)>.12;return Yl(i,g,f?m>2.5?.8:-.6:0)}let o=t.s-t.len/2-1,c=t.s+t.len/2+14,l=[];for(let g of i.entities){let m=g.s-t.s,f=m-t.len/2-g.len/2,v=g.vulnerable||g.category==="animal",y=g.dir>0&&g.kind==="npc"&&g.v>.5;if(f>-t.len&&f<45&&(y?r=Math.min(r,g.v+Math.max(-g.v,(f-8)*.3)):v&&(r=Math.min(r,f<14?3:4.4)),g.category==="animal"&&f<10&&Math.abs(g.d-t.d)<2&&(r=Math.min(r,1.5))),g.s+g.len/2<o||g.s-g.len/2>c)continue;let w=g.dir<0&&g.kind==="npc"&&Math.abs(g.v)>.5&&m>t.len,[R,A]=Ti(g.box());l.push({e:g,lo:R,hi:A,gapAhead:f,careful:v,wait:w})}if(l.length){let g=Math.min(c,Math.max(...l.map(R=>R.e.s))),m=-e.rightEdge(g)-.1+n,f=e.leftEdge(g)+.1-n,v=null,y=0;for(let R of[1.3,.9,.6,.4,.25]){let A=S=>S.careful?R<.4&&S.e.category!=="animal"?.4:R:Math.min(R,.4),E=l.map(S=>[S.lo-A(S)-n,S.hi+A(S)+n]),M=[s,m,f,...E.flatMap(([S,D])=>[S,D])].map(S=>Wt(S,m,f)).filter(S=>E.every(([D,G])=>S<=D||S>=G)).sort((S,D)=>Math.abs(S-s)-Math.abs(D-s));if(M.length&&m<=f){v=M[0],y=R;break}}let w=l.filter(R=>R.gapAhead>-.5).sort((R,A)=>R.gapAhead-A.gapAhead)[0];v===null||l.some(R=>R.wait)?w&&(r=Math.min(r,Math.max(0,(w.gapAhead-4)*.45))):(s=v,Math.abs(v-t.d)>.3&&w&&w.gapAhead<10&&(r=Math.min(r,1.5)),y<.9&&l.some(R=>R.careful)&&(r=Math.min(r,2.2)),y<.4&&(r=Math.min(r,1)))}let h=i._ap||={mode:"drive"},u=i.entities.find(g=>g.role==="oncoming"&&g.state==="standoff"&&(!g.canReverse||g.noBayBehind||g.stateT>14)&&g.s-t.s<45);if(h.mode==="drive"&&u){let g=e.passingPlaces.filter(m=>m.s1<t.s-1).pop();g&&(h.mode="reverse",h.npc=u,h.pp=g,h.s=g.side>0?g.mid:g.s0-t.len/2-3,h.lane=s)}let d=i.entities.find(g=>g.role==="oncoming"&&g.state==="holdOpp"&&g.targetPP&&g.targetPP.side>0&&g.targetPP.s1>t.s),p=i.entities.find(g=>g.role==="oncoming"&&g.engaged&&!g.resolved&&g.s>t.s&&g.s-t.s<60),x=d?d.targetPP:p?e.ppAt(t.s+1):null;if(h.mode==="drive"&&x&&x.side>0&&t.s+t.len/2>x.s0+2&&t.s<x.s1){let g=e.leftEdge(x.mid)-n-.3,f=t.s>=x.mid-1&&Math.abs(g-t.d)<.3?0:1.8;return p&&(f=Math.min(f,Math.max(0,(p.s-t.s-t.len/2-p.len/2-3)*.5))),Yl(i,g,f)}if(h.mode==="reverse")if(h.npc.removed||h.npc.resolved)h.mode="drive";else if(Math.abs(t.s-h.s)<.6&&Math.abs(t.v)<.1&&(h.waitT=(h.waitT||0)+1/60)>10)h.mode="drive",h.waitT=0;else{if(h.npc.state==="passing"||h.npc.state==="reverse")return{steer:0,throttle:0,brake:0,handbrake:!0,horn:!1,wave:!1};if(h.npc.state==="standoff")return bv(i,h);h.mode="drive"}return Yl(i,s,r)}function Yl(i,t,e){let n=i.player,s=i.road,r=6+Math.abs(n.v)*.6,a=s.curvature(n.s+r*.5),o=e<0||n.v<-.2,c=(o?-1:1)*Math.atan2(t-n.d,r),l=Math.atan(a*n.def.wheelbase)+(o?-1.6:1.8)*(c-n.ang),h=n.def.maxSteer/(1+Math.abs(n.v)/11),u=e-n.v;return{steer:Wt(l/h,-1,1),throttle:u>.3?Math.min(1,u*.5):0,brake:u<-.3?Math.min(1,-u*.4):0,handbrake:!1,horn:!1,wave:!!i.waveWindow&&i.time>i.waveWindow.until-3.5}}function bv(i,t){let e=i.player,n=i.road,s=e.wid/2,r=t.pp.side>0&&e.s-e.len/2<t.pp.s1-2;if(t.d=r?n.leftEdge(t.pp.mid)-s-.25:t.lane,!r)for(let g of i.entities){let m=e.s-g.s;if(m<0||m>14)continue;let[f,v]=Ti(g.box());g.d>e.d?t.d=Math.max(-n.rightEdge(e.s)+s+.05,Math.min(t.d,f-.5-s)):t.d=Math.min(n.leftEdge(e.s)-s-.05,Math.max(t.d,v+.5+s))}let a=e.s-t.s,o=Math.abs(t.d-e.d)<.3,c=a>.4?-Math.min(3,.8+a*.25):0;for(let g of i.entities){let m=e.s-g.s;if(m>0&&m<e.len/2+g.len/2+4){let f=Or(e.box(),g.box());f<.1?c=0:f<.5&&(c=Math.max(c,-.8))}}let l=5,h=n.curvature(e.s),u=-Math.atan2(t.d-e.d,l),d=Math.atan(h*e.def.wheelbase)-(u-e.ang)*1.6,p=e.def.maxSteer/(1+Math.abs(e.v)/11),x=c-e.v;return{steer:Wt(d/p,-1,1),throttle:x>.3?Math.min(1,x*.5):0,brake:x<-.2?Math.min(1,-x*.5):0,handbrake:a<=.4&&o,horn:!1,wave:!1}}var $l=new Map,Zl='"Overpass", "Helvetica Neue", Arial, sans-serif';function $e(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ze(i,{repeat:t=!0,srgb:e=!0}={}){let n=new Bs(i);return e&&(n.colorSpace=Ee),t&&(n.wrapS=n.wrapT=ii),n.anisotropy=8,n.needsUpdate=!0,n}function an(i,t){return $l.has(i)||$l.set(i,t()),$l.get(i)}function Hd(){return an("blob",()=>{let[i,t]=$e(64,64),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.7)"),e.addColorStop(.5,"rgba(0,0,0,0.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ze(i,{repeat:!1,srgb:!1})})}var Hr=(i,t,e,n=1)=>`hsla(${i}, ${t}%, ${e}%, ${n})`;function Mo(i=0){return an("tarmac"+i,()=>{let[e,n]=$e(512,512),s=new fe(77+i),r=88+i;n.fillStyle=`rgb(${r},${r},${r+2})`,n.fillRect(0,0,512,512);for(let a=0;a<7;a++){let o=r+s.range(-16,10);n.fillStyle=`rgba(${o},${o},${o},0.55)`;let c=s.range(60,200),l=s.range(40,140);n.fillRect(s.range(0,512),s.range(0,512),c,l)}for(let a=0;a<26e3;a++){let o=r+s.range(-40,45);n.fillStyle=`rgba(${o},${o},${o-2},${s.range(.4,.9)})`;let c=s.range(.6,2.2);n.fillRect(s.range(0,512),s.range(0,512),c,c)}n.strokeStyle="rgba(30,30,30,0.55)";for(let a=0;a<9;a++){n.lineWidth=s.range(.8,1.8),n.beginPath();let o=s.range(0,512),c=s.range(0,512);n.moveTo(o,c);for(let l=0;l<12;l++)o+=s.range(-18,18),c+=s.range(-18,18),n.lineTo(o,c);n.stroke()}return Ze(e)})}function Br(i=95,t=38,e=34){return an(`grass${i}${t}${e}`,()=>{let[s,r]=$e(256,256),a=new fe(i*7+e);r.fillStyle=Hr(i,t,e),r.fillRect(0,0,256,256);for(let o=0;o<4500;o++){r.strokeStyle=Hr(i+a.range(-14,14),t+a.range(-10,12),e+a.range(-12,16),.8),r.lineWidth=a.range(.6,1.6);let c=a.range(0,256),l=a.range(0,256);r.beginPath(),r.moveTo(c,l),r.lineTo(c+a.range(-3,3),l-a.range(3,9)),r.stroke()}return Ze(s)})}function Bd(){return an("detail",()=>{let[t,e]=$e(256,256),n=new fe(5);e.fillStyle="#d8d8d8",e.fillRect(0,0,256,256);for(let s=0;s<7e3;s++){let r=n.range(170,255);e.fillStyle=`rgba(${r},${r},${r},0.7)`,e.fillRect(n.range(0,256),n.range(0,256),n.range(1,3),n.range(1,4))}return Ze(t)})}function bo(i="hawthorn"){return an("hedge"+i,()=>{let[n,s]=$e(256,256),r=new fe(41);s.fillStyle="#28461f",s.fillRect(0,0,256,256);let a=256;for(let c=0;c<2600;c++){let l=r.range(-6,a+6),h=r.range(0,1);s.fillStyle=i==="devon"?Hr(r.range(74,109),r.range(26,46),19+h*14,.83):Hr(r.range(85,120),r.range(30,55),16+h*24,.9),s.beginPath(),s.ellipse(r.range(0,256),l,r.range(2,6),r.range(1.5,4),r.range(0,Math.PI),0,Math.PI*2),s.fill()}let o={hawthorn:["#fbfaf2","#f6d6e0"],gorse:["#f2cf2a","#e8b51c"],heather:["#b07ab8","#9a62a6"]}[i];if(o)for(let c=0;c<160;c++)s.fillStyle=r.pick(o),s.beginPath(),s.arc(r.range(0,256),r.range(0,256),r.range(1,2.4),0,Math.PI*2),s.fill();return Ze(n)})}function Jl(i="grey"){return an("stone"+i,()=>{let[n,s]=$e(256,128),r=new fe(i.length*31);s.fillStyle="#2f2c27",s.fillRect(0,0,256,128);let a=i==="slate"?38:52,o=0;for(;o<128;){let c=r.range(10,20),l=-r.range(0,20);for(;l<256;){let h=r.range(16,40),u=a+r.range(-12,14);s.fillStyle=Hr(r.range(30,50),r.range(4,12),u),s.beginPath(),wv(s,l+1,o+1,h-2,c-2,5),s.fill(),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(l+3,o+2,h-8,2),r.chance(.18)&&(s.fillStyle="rgba(110,140,60,0.45)",s.beginPath(),s.ellipse(l+h*.4,o+c*.3,h*.3,c*.3,0,0,Math.PI*2),s.fill()),l+=h}o+=c}return Ze(n)})}function wv(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function zd(i=1){return an("cow"+i,()=>{let[e,n]=$e(128,128),s=new fe(i*13);n.fillStyle="#f4f2ec",n.fillRect(0,0,128,128),n.fillStyle="#151515";for(let r=0;r<9;r++){n.beginPath();let a=s.range(0,128),o=s.range(0,128);for(let c=0;c<Math.PI*2;c+=.5){let l=s.range(10,26);n.lineTo(a+Math.cos(c)*l,o+Math.sin(c)*l)}n.fill()}return Ze(e,{repeat:!1})})}function wo(i=0){return an("cloud"+i,()=>{let[e,n]=$e(256,128),s=new fe(9+i*17),r=i===3;for(let a=0;a<(r?40:26);a++){let o=s.range(50,206),c=s.range(40,256/2-30),l=r?s.range(10,22):s.range(18,42),h=r?256/4+s.range(-8,8):c,u=r?s.range(20,236):o,d=n.createRadialGradient(u,h,0,u,h,l);d.addColorStop(0,r?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.85)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(u-l,h-l,l*2,l*2)}if(!r){n.globalCompositeOperation="source-atop";let a=n.createLinearGradient(0,30,0,256/2);a.addColorStop(0,"rgba(150,160,178,0)"),a.addColorStop(1,"rgba(150,160,178,0.75)"),n.fillStyle=a,n.fillRect(0,0,256,256/2),n.globalCompositeOperation="source-over"}return Ze(e,{repeat:!1})})}function Kl(i){return an("emoji"+i,()=>{let[t,e]=$e(128,128);return e.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70),Ze(t,{repeat:!1})})}function Gd(i){return an("mark"+i,()=>{let[t,e]=$e(256,512);return e.clearRect(0,0,256,512),e.fillStyle="rgba(245,245,240,0.92)",e.font=`800 140px ${Zl}`,e.textAlign="center",e.textBaseline="middle",e.save(),e.translate(128,256),e.scale(.62,2.6),e.fillText(i,0,0),e.restore(),Ze(t,{repeat:!1})})}function Vd(i,t,e,n,s,r){let a=t.split(" "),o=[],c="";for(let h of a){let u=c?c+" "+h:h;i.measureText(u).width>s&&c?(o.push(c),c=h):c=u}o.push(c);let l=n-(o.length-1)*r/2;o.forEach((h,u)=>i.fillText(h,e,l+u*r))}function Ev(i,t,e){i.clearRect(0,0,t,t);let n=10,s=()=>{i.beginPath(),i.moveTo(t/2,n),i.lineTo(t-n,t-n*2),i.lineTo(n,t-n*2),i.closePath()};i.lineJoin="round",i.fillStyle="#ffffff",s(),i.fill(),i.lineWidth=26,i.strokeStyle="#d0202a",s(),i.stroke(),i.fillStyle="#111",i.strokeStyle="#111",e(i,t)}var kd={sheep(i,t){let e=t/2,n=t*.64;for(let[s,r,a]of[[-22,0,20],[0,-8,22],[22,0,20],[-8,10,18],[12,10,18]])i.beginPath(),i.arc(e+s,n+r,a,0,Math.PI*2),i.fill();i.beginPath(),i.ellipse(e+46,n-10,13,9,-.4,0,Math.PI*2),i.fill(),i.lineWidth=6;for(let s of[-26,-12,14,28])i.beginPath(),i.moveTo(e+s,n+18),i.lineTo(e+s,n+42),i.stroke()},cattle(i,t){let e=t/2,n=t*.64;i.fillRect(e-44,n-20,76,36),i.fillRect(e+28,n-30,24,22),i.lineWidth=6,i.beginPath(),i.moveTo(e+34,n-30),i.lineTo(e+28,n-42),i.moveTo(e+48,n-30),i.lineTo(e+56,n-42);for(let s of[-38,-26,14,26])i.moveTo(e+s,n+14),i.lineTo(e+s,n+44);i.moveTo(e-44,n-16),i.lineTo(e-54,n+14),i.stroke()},horse(i,t){let e=t/2,n=t*.66;i.fillRect(e-38,n-12,62,26),i.beginPath(),i.moveTo(e+20,n-10),i.lineTo(e+40,n-44),i.lineTo(e+54,n-38),i.lineTo(e+34,n),i.fill(),i.lineWidth=6,i.beginPath();for(let s of[-32,-22,14,22])i.moveTo(e+s,n+10),i.lineTo(e+s,n+42);i.moveTo(e-38,n-8),i.lineTo(e-50,n+20),i.stroke(),i.beginPath(),i.arc(e-4,n-48,8,0,Math.PI*2),i.fill(),i.fillRect(e-10,n-40,12,28)},ford(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=0;s<3;s++){i.beginPath();for(let r=-44;r<=44;r+=2){let a=n-18+s*18+Math.sin(r/7)*5;r===-44?i.moveTo(e+r,a):i.lineTo(e+r,a)}i.stroke()}},grid(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=-3;s<=3;s++)i.beginPath(),i.moveTo(e+s*12,n-30),i.lineTo(e+s*12-8,n+34),i.stroke();i.fillRect(e-50,n+30,100,8)}};function Wd(i,t){return an("sign"+i+t.id,()=>{if(kd[i]){let[l,h]=$e(256,256);return Ev(h,256,kd[i]),Ze(l,{repeat:!1})}if(i==="pp"){let[l,h]=$e(256,256);return h.clearRect(0,0,256,256),h.save(),h.translate(256/2,256/2),h.rotate(Math.PI/4),h.fillStyle="#ffffff",h.fillRect(-82,-82,164,164),h.lineWidth=6,h.strokeStyle="#111",h.strokeRect(-76,-76,152,152),h.restore(),h.fillStyle="#111",h.font=`700 34px ${Zl}`,h.textAlign="center",h.textBaseline="middle",h.fillText("Passing",256/2,256/2-18),h.fillText("Place",256/2,256/2+20),Ze(l,{repeat:!1})}let[n,s]=$e(256*2,256),r=256*2,a="",o="#ffffff",c="#111111";return i==="singletrack"&&(a=t.lang==="cy"?"Ffordd sengl gyda mannau pasio \xB7 Single track road with passing places":"Single track road with passing places"),i==="unsuitable"&&(a="Unsuitable for heavy goods vehicles"),i==="village"&&(a=t.lang==="cy"?`${t.village.name} \xB7 Gyrrwch yn ofalus \xB7 Please drive carefully`:`${t.village.name} \xB7 Please drive carefully`),i==="ferry"&&(o="#1d5aa8",c="#ffffff",a="Ferry \u27F6"),s.fillStyle=o,s.fillRect(0,0,r,256),s.lineWidth=10,s.strokeStyle=c,s.strokeRect(14,14,r-28,228),s.fillStyle=c,s.textAlign="center",s.textBaseline="middle",s.font=`700 ${a.length>40?40:50}px ${Zl}`,Vd(s,a,r/2,256/2,r-70,a.length>40?46:58),Ze(n,{repeat:!1})})}function Xd(i,t="plough"){return an("pub"+i,()=>{let[e,n]=$e(256,320);return n.fillStyle="#2a3d2a",n.fillRect(0,0,256,320),n.lineWidth=10,n.strokeStyle="#c9a646",n.strokeRect(8,8,240,304),n.fillStyle="#e9dcb5",n.textAlign="center",n.font="700 30px Georgia, serif",Vd(n,i,128,60,210,34),n.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',n.textBaseline="middle",n.fillText({plough:"\u{1F37A}",lion:"\u{1F981}",ship:"\u26F4\uFE0F"}[t]||"\u{1F37A}",128,200),Ze(e,{repeat:!1})})}function qd(i){return an("board"+i,()=>{let[t,e]=$e(1024,150);return e.fillStyle="#1f3a2a",e.fillRect(0,0,1024,150),e.strokeStyle="#c9a646",e.lineWidth=8,e.strokeRect(10,10,1004,130),e.fillStyle="#e9d9a6",e.font="700 78px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,80,960),Ze(t,{repeat:!1})})}function Eo(){return an("puff",()=>{let[i,t]=$e(64,64),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ze(i,{repeat:!1})})}function Yd(i,t){return an("mile"+i+t,()=>{let[e,n]=$e(128,160);n.fillStyle="#ece8de",n.fillRect(0,0,128,160),n.fillStyle="#1c1c1c",n.textAlign="center",n.textBaseline="middle",n.font="700 22px Georgia, serif",n.fillText("TO",64,34);let s=i.toUpperCase().split(" "),r=s.length>1?[s.slice(0,-1).join(" "),s[s.length-1]]:s;return n.font="700 19px Georgia, serif",r.forEach((a,o)=>n.fillText(a,64,64+o*22,116)),n.font="700 40px Georgia, serif",n.fillText(String(t),64,126),Ze(e,{repeat:!1})})}var jl=new Map;function ct(i,t={}){let e=i+JSON.stringify(t);return jl.has(e)||jl.set(e,new ee({color:i,...t})),jl.get(e)}var Ql=new Map;function ih(i,t=On){let e=i+t;return Ql.has(e)||Ql.set(e,new kn({color:new It(i).multiplyScalar(.78),roughness:.25,metalness:0,side:t})),Ql.get(e)}var th=new kn({color:"#4b6070",roughness:.05,metalness:.15}),Tv=new kn({color:"#9fb6c8",roughness:.05,metalness:0,transparent:!0,opacity:.32}),rh=ct("#1b1b1b"),Kd=ct("#b9bcbf"),tn=ct("#262626"),Av=ct("#f0a020",{emissive:"#3a2000"}),eh=new Map;function se(i,t){return eh.has(i)||eh.set(i,t()),eh.get(i)}var Rv=(i,t,e)=>se(`b${i},${t},${e}`,()=>new Yt(i,t,e));function Gt(i,t,e=0,n=0,s=0,r){let a=new mt(i,t);return a.position.set(e,n,s),a.castShadow=!0,r&&r.add(a),a}var qt=(i,t,e,n,s,r,a,o)=>Gt(Rv(t,e,n),s,r,a,o,i),Vn=(i,t,e,n,s,r,a,o)=>Gt(In(t,e,n,Math.min(t,e,n)*.3),s,r,a,o,i),es=(i,t,e=!1)=>se(`cap${i},${t},${e}`,()=>{let n=new zs(i,t,4,10);return e?n.rotateX(Math.PI/2):n});function So(i,t,e,n,s,r){return se(`t${i},${t},${e},${n},${s},${r}`,()=>{let a=new Yt(i,t,e),o=a.attributes.position;for(let c=0;c<o.count;c++)o.getY(c)>0&&(o.setX(c,o.getX(c)*n),o.setZ(c,o.getZ(c)*s+r));return a.computeVertexNormals(),a})}function Cv(i){let{L:t,W:e,bodyH:n,r:s,clear:r}=i,a=i.nose??.25,o=i.cabZ+i.cabL/2;return se(`body${t},${e},${n},${a}`,()=>{let c=new Vs,l=t*.31,h=s+.06,u=s-r,d=Math.asin(Math.min(1,Math.max(-1,-u/h))),p=h*Math.cos(d);c.moveTo(-t/2+.1,0);for(let m of[-l,l])c.lineTo(m-p,0),c.absarc(m,u,h,Math.PI-d,d,!0);c.lineTo(t/2-.1,0),c.lineTo(t/2,.14),c.lineTo(t/2,n*(1-a)*.8),c.quadraticCurveTo(t/2,n*(1-a),t/2-.3,n*(1-a*.75)),c.lineTo(o,n),c.lineTo(-t/2+.18,n),c.quadraticCurveTo(-t/2,n,-t/2,n*.8),c.lineTo(-t/2,.12),c.closePath();let x=.07,g=new Ir(c,{depth:e-2*x,bevelEnabled:!0,bevelThickness:x,bevelSize:x,bevelOffset:-x,bevelSegments:2,curveSegments:10});return g.translate(0,0,-(e-2*x)/2),g.rotateY(-Math.PI/2),g})}function In(i,t,e,n=.1){return se(`sb${i},${t},${e},${n}`,()=>{let s=new Vs,r=e/2,a=t/2;s.moveTo(-r+n,-a),s.lineTo(r-n,-a),s.quadraticCurveTo(r,-a,r,-a+n),s.lineTo(r,a-n),s.quadraticCurveTo(r,a,r-n,a),s.lineTo(-r+n,a),s.quadraticCurveTo(-r,a,-r,a-n),s.lineTo(-r,-a+n),s.quadraticCurveTo(-r,-a,-r+n,-a);let o=new Ir(s,{depth:i-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:4});return o.translate(0,0,-(i-2*n)/2),o.rotateY(-Math.PI/2),o})}function Ai(i,t,e,n,s,r,a){let o=new Ot;o.position.set(n,s,r);let c=Gt(se(`w${t},${e}`,()=>{let u=Math.min(e,t)*.22,d=t*.6,p=[[d,-e/2],[t-u,-e/2],[t-u*.3,-e/2+u*.3],[t,-e/2+u],[t,e/2-u],[t-u*.3,e/2-u*.3],[t-u,e/2],[d,e/2]];return new Ar(p.map(([x,g])=>new _t(x,g)),18).rotateZ(Math.PI/2)}),rh),l=Gt(se(`h${t},${e}`,()=>new re(t*.6,t*.6,e-.04,14).rotateZ(Math.PI/2)),Kd),h=Gt(se(`c${t},${e}`,()=>new re(t*.2,t*.24,e+.02,8).rotateZ(Math.PI/2)),tn);return o.add(c,l,h),i.add(o),a.push(o),o}function ah(i,t,e){let n=i.userData.wheelR||.32;for(let s of i.userData.wheels)s.rotation.x+=t.v*e/n}var $d={hatch:{L:4,W:1.74,bodyH:.62,clear:.27,cabH:.58,cabL:2.25,cabZ:-.3,topL:.62,topW:.8,shift:-.15,r:.31},estate:{L:4.75,W:1.84,bodyH:.6,clear:.27,cabH:.6,cabL:3.05,cabZ:-.55,topL:.84,topW:.82,shift:-.12,r:.32},suv:{nose:.15,L:4.9,W:2.02,bodyH:.82,clear:.42,cabH:.68,cabL:3,cabZ:-.45,topL:.85,topW:.85,shift:-.1,r:.4,rails:!0},landrover:{nose:.04,L:4.6,W:1.95,bodyH:.88,clear:.45,cabH:.78,cabL:3,cabZ:-.55,topL:.97,topW:.95,shift:-.02,r:.42,spare:!0},van:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},postvan:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},motorhome:{L:6.6,W:2.3,bodyH:1.15,clear:.4,r:.4,motorhome:!0}},Pv=i=>i.r-i.clear+i.r+.1;function Zd(i){if(i.van||i.motorhome)return{head:.42,tail:.5,plate:.24,plateOut:.08};let t=i.bodyH*(1-(i.nose??.25))*.8;return{head:Math.min(.42,t-.08),tail:Math.min(.5,i.bodyH*.8-.08),plate:.14,plateOut:.06}}function Ks(i,t){let e=$d[i]||$d.hatch,n=new Ot,s=ih(t),r=[];n.userData.wheels=r,n.userData.wheelR=e.r;let a=null,o=Math.random()*4,c=e.clear;if(e.van||e.motorhome){let g=e.motorhome?2.55:1.95,m=e.motorhome?1.4:1.25;Gt(In(e.W,g-.1,e.L-m),s,0,c+(g-.1)/2,-m/2,n);let f=Gt(So(e.W,1.25,m,.94,.55,-.25),s,0,c+.62,e.L/2-m/2);if(n.add(f),Gt(So(e.W*.9,.62,m*.52,.96,.6,-.12),th,0,c+1.36,e.L/2-m*.62,n),e.motorhome){Gt(In(e.W,.6,1,.08),s,0,c+2.2,e.L/2-m-.1,n),qt(n,e.W+.02,.14,e.L-m-.2,ct("#2e6fa8"),0,c+.9,-m/2),qt(n,e.W+.02,.06,e.L-m-.2,ct("#d8a43a"),0,c+1.05,-m/2);for(let v of[-2.2,-.6])qt(n,e.W+.03,.55,.9,th,0,c+1.55,v);qt(n,1,.25,.8,ct("#e6e6e6"),.2,c+g,-1.2)}else i==="postvan"&&qt(n,e.W+.02,.12,e.L-m-.4,ct("#f2c230"),0,c+.75,-m/2)}else{Gt(Cv(e),s,0,c,0,n),Gt(So(e.W*.96,e.cabH,e.cabL,e.topW,e.topL,e.shift),th,0,c+e.bodyH+e.cabH/2,e.cabZ,n);let g=e.cabL*e.topL*.98;if(qt(n,e.W*.96*e.topW,.07,g,s,0,c+e.bodyH+e.cabH,e.cabZ+e.shift),e.rails)for(let y of[-1,1])qt(n,.05,.06,g*.9,ct("#999999"),y*e.W*.36,c+e.bodyH+e.cabH+.07,e.cabZ+e.shift);if(e.spare){let y=Gt(se("spare",()=>new re(.38,.38,.24,14).rotateX(Math.PI/2)),rh,0,c+.7,-e.L/2-.12,n);y.castShadow=!0}qt(n,e.W*.97,.16,.14,tn,0,c+.12,e.L/2-.03),qt(n,e.W*.97,.16,.14,tn,0,c+.12,-e.L/2+.03),qt(n,e.W*.36,.1,.03,tn,0,c+Zd(e).head,e.L/2+.005);let m=e.cabZ+e.shift*.5+.12;Gt(So(e.W*.96+.03,e.cabH,.12,e.topW,1,0),s,0,c+e.bodyH+e.cabH/2,m,n);let f=e.cabZ+e.cabL/2-.05,v=(y,w)=>{for(let R of[-1,1])qt(n,.012,e.bodyH-.05-w,.025,tn,R*(e.W/2+.003),c+(w+e.bodyH-.05)/2,y)};v(f,.12),v(m-.06,.12),i!=="hatch"&&v(m-(f-m)*.85,Pv(e));for(let y of[-1,1])qt(n,.12,.03,.05,tn,y*(e.W/2+.04),c+e.bodyH+.1,f-.12),Gt(In(.16,.12,.1,.03),s,y*(e.W/2+.14),c+e.bodyH+.13,f-.14,n);if(i==="hatch"){let y=e.cabZ-e.cabL/2,w=e.cabZ+e.shift-e.cabL*e.topL/2,R=Math.atan2(e.cabH,w-y),A=new Ot;A.position.set(.14,c+e.bodyH+e.cabH*.07,y+(w-y)*.07-.02),A.rotation.x=-R,n.add(A),a=new Ot,A.add(a);let E=qt(a,.4,.02,.025,tn,-.2,.01,0);E.castShadow=!1,qt(a,.05,.035,.05,tn,0,.015,0)}}let l=new ee({color:"#fff7dc",emissive:"#000000"});n.userData.headMat=l;let h=Zd(e),u=new ee({color:"#a3121b",emissive:"#3a0003"});for(let g of[-1,1])qt(n,.32,.12,.05,l,g*(e.W/2-.28),c+h.head,e.L/2+.01),qt(n,.09,.1,.05,Av,g*(e.W/2-.07),c+h.head,e.L/2-.005),qt(n,.24,.14,.05,u,g*(e.W/2-.22),c+h.tail,-e.L/2-.01);qt(n,.52,.11,.03,ct("#f4f4f0"),0,c+h.plate,e.L/2+h.plateOut),qt(n,.52,.11,.03,ct("#f2c81e"),0,c+.3,-e.L/2-h.plateOut);let d=e.L*.31;for(let g of[d,-d])for(let m of[-1,1])Ai(n,e.r,.24,m*(e.W/2-.13),e.r,g,r);let p=null,x=0;return n.userData.animate=(g,m)=>{if(ah(n,g,m),a){o=(o+m)%4;let v=tf&&o<1.2?Math.sin(o/1.2*Math.PI):0;a.rotation.y=v*2.3}if(m>0){let v=p==null?0:(Math.abs(g.v)-Math.abs(p))/m;x+=((v<-1.2?1:0)-x)*Math.min(1,m*8),p=g.v}let f=x>.5?1:sh?.35:.1;u.emissive.setRGB(f,f*.05,f*.03),sh?l.emissive.setRGB(.9,.8,.55):l.emissive.setRGB(0,0,0),g.flashT>0&&Math.floor(g.flashT*6)%2===0&&l.emissive.setRGB(1,.95,.75)},n}function oh(i="#3d7a3a",{trailer:t=!1}={}){let e=new Ot,n=ih(i),s=[];e.userData.wheels=s,e.userData.wheelR=.6;let r=new Ot;e.add(r),qt(r,.8,.45,3,tn,0,.75,.2),Gt(In(.95,.85,1.9,.12),n,0,1.25,1.05,r),qt(r,.98,.18,.12,ct("#cfcfcf"),0,1.3,2.02),qt(r,.7,.35,.3,tn,0,.55,2.15);let a=1.65;for(let l of[-.68,.68])for(let h of[-.2,-1.45])qt(r,.07,1.35,.07,tn,l,a+.65,h);Gt(In(1.45,.1,1.35,.04),ct("#efefef"),0,a+1.36,-.82,r),qt(r,1.3,1.2,1.2,Tv,0,a+.6,-.82),Gt(In(1.5,.3,1.4,.08),n,0,a-.12,-.82,r),qt(r,.45,.5,.45,tn,.1,a+.4,-1),Gt(se("headS",()=>new ce(.13,10,8)),ct("#e0b48f"),.1,a+.85,-.95,r),Gt(se("exh",()=>new re(.05,.05,1.3,8)),ct("#555555"),.36,2.05,1.6,r);let o=new ee({color:"#ffae00",emissive:"#000000"});Gt(se("beacon",()=>new re(.09,.11,.16,10)),o,-.5,a+1.48,-.3,r),e.userData.beacon=o,Ai(r,.85,.55,-.98,.85,-.85,s),Ai(r,.85,.55,.98,.85,-.85,s),Ai(r,.5,.34,-.85,.5,1.3,s),Ai(r,.5,.34,.85,.5,1.3,s);let c=se("guard",()=>new re(.97,.97,.62,16,1,!0,.3,Math.PI-.75).rotateZ(Math.PI/2));for(let l of[-.98,.98])Gt(c,ih(i,Qe),l,.85,-.85,r);if(qt(r,.4,.12,.05,ct("#f2c81e"),0,1.2,-1.55),t){r.position.z=9.4/2-2.35;let l=new Ot;l.position.z=r.position.z-2.4-2.6,e.add(l),qt(l,2.3,.25,4.6,ct("#7a5b3a"),0,1.05,0),qt(l,.12,.12,1.4,tn,0,.95,2.9);for(let u of[-1.15,1.15])qt(l,.06,.55,4.6,ct("#6b4e30"),u,1.42,0);Ai(l,.5,.35,-1.05,.5,-.4,s),Ai(l,.5,.35,1.05,.5,-.4,s);let h=se("bale",()=>new re(.6,.6,1.1,14).rotateZ(Math.PI/2));for(let u of[-1.5,0,1.5])Gt(h,ct("#d8b860"),0,1.78,u,l);Gt(h,ct("#d8b860"),0,2.95,-.75,l)}return e.userData.animate=(l,h,u)=>{ah(e,l,h);let d=Math.sin(u*9)>.3;o.emissive.setRGB(d?1:.15,d?.6:.08,0)},e}function Lv(){let i=new Ot,t=[];i.userData.wheels=t,i.userData.wheelR=.3,qt(i,.85,.35,1.5,ct("#b5281f"),0,.62,0),qt(i,.9,.06,.5,ct("#333333"),0,.85,-.6),qt(i,.8,.06,.4,ct("#333333"),0,.85,.65);for(let s of[.55,-.55])for(let r of[-.5,.5])Ai(i,.3,.26,r,.3,s,t);let e=js({style:"farmer",seated:!0});e.position.set(0,-.02,-.1),i.add(e);let n=To();return n.scale.setScalar(.8),n.position.set(0,.88,-.65),i.add(n),i.userData.animate=(s,r,a)=>{ah(i,s,r),e.userData.animate({v:0,waveT:s.waveT,sitting:!0},r,a)},i}function Iv(i="white",t=!1){let e=new Ot,n=ct(t?"#f4f1e8":"#e6e1d3"),s=ct(i==="black"?"#1d1a18":"#efe4d0"),r=ct(i==="black"?"#1d1a18":"#3a332c"),a=se("wool",()=>new Si(.27,1));for(let[l,h,u,d]of[[0,.62,.22,1],[0,.66,-.12,1.08],[.14,.6,.02,.85],[-.14,.6,.02,.85],[0,.6,-.36,.8]])Gt(a,n,l,h,u,e).scale.setScalar(d);let o=new Ot;o.position.set(0,.7,.5),e.add(o),Vn(o,.17,.2,.3,s,0,0,.06),qt(o,.2,.05,.08,s,0,.06,-.04);let c=[];for(let[l,h]of[[.11,.25],[-.11,.25],[.11,-.3],[-.11,-.3]]){let u=new Ot;u.position.set(l,.42,h),Gt(se("sleg",()=>new re(.035,.03,.42,6)),r,0,-.21,0,u),e.add(u),c.push(u)}return t&&e.scale.setScalar(.62),e.userData.animate=(l,h)=>{l.anim+=h*(2+Math.abs(l.vmag||0)*6);let u=Math.min(1,(l.vmag||0)*1.5)*.6;c.forEach((p,x)=>p.rotation.x=Math.sin(l.anim*2+(x%2?Math.PI:0)+(x>1?Math.PI:0))*u);let d=(l.vmag||0)<.08&&l.grazing;o.position.y+=((d?.42:.7)-o.position.y)*Math.min(1,h*3),o.rotation.x+=((d?.7:0)-o.rotation.x)*Math.min(1,h*3)},e}var nh=new Map;function Dv(i="friesian"){let t=new Ot,e=[],n;if(i==="friesian"){let o=Math.floor(Math.random()*4)+1;if(!nh.has(o)){let c=zd(o).clone();c.wrapS=c.wrapT=ii,c.repeat.set(2,1.5),c.needsUpdate=!0,nh.set(o,new ee({map:c}))}n=nh.get(o)}else i==="highland"?n=ct("#a5582b"):n=ct("#1f1b19");let s=ct(i==="highland"?"#7e3f1d":"#1b1817");if(i==="highland"){let o=se("shag",()=>new Si(.5,1));for(let[c,l]of[[.55,1],[0,1.08],[-.55,1]])Gt(o,n,0,.95,c,t).scale.set(.95*l,.85*l,.9*l)}else{let o=Gt(es(.41,1.03,!0),n,0,1,0,t);o.scale.y=.98}let r=new Ot;if(r.position.set(0,1.15,1.05),t.add(r),Vn(r,.42,.42,.55,i==="friesian"?ct("#1a1a1a"):s,0,0,.12),Vn(r,.36,.2,.16,ct("#d9a2a0"),0,-.12,.42),i==="highland"){qt(r,.48,.2,.3,n,0,.2,.25);let o=se("horn",()=>new re(.03,.07,.75,6));for(let c of[-1,1]){let l=Gt(o,ct("#e9dfc4"),c*.42,.22,.05,r);l.rotation.z=c*-1.1,l.rotation.x=.3}}else for(let o of[-1,1])qt(r,.18,.06,.08,ct("#e9dfc4"),o*.26,.22,.02);for(let[o,c]of[[.28,.65],[-.28,.65],[.28,-.7],[-.28,-.7]]){let l=new Ot;l.position.set(o,.62,c),Gt(se("cleg",()=>In(.16,.64,.16,.05)),i==="friesian"?ct("#efece4"):s,0,-.32,0,l),t.add(l),e.push(l)}i==="friesian"&&qt(t,.3,.16,.3,ct("#e8aaa8"),0,.55,-.45);let a=qt(t,.06,.7,.06,s,0,.95,-.95);return a.rotation.x=.15,i==="highland"&&t.scale.set(.92,.88,.92),t.userData.animate=(o,c)=>{o.anim+=c*(1+(o.vmag||0)*4);let l=Math.min(1,(o.vmag||0)*1.3)*.45;e.forEach((u,d)=>u.rotation.x=Math.sin(o.anim*2.4+(d===0||d===3?0:Math.PI))*l),a.rotation.z=Math.sin(o.anim*1.7)*.25;let h=(o.vmag||0)<.08&&o.grazing;r.position.y+=((h?.6:1.15)-r.position.y)*Math.min(1,c*2),r.rotation.x+=((h?.8:0)-r.rotation.x)*Math.min(1,c*2)},t}function To(){let i=new Ot,t=ct("#141414"),e=ct("#f2f0ea");Gt(es(.12,.38,!0),t,0,.42,0,i),qt(i,.2,.18,.18,e,0,.38,.28);let n=new Ot;n.position.set(0,.58,.36),i.add(n),Vn(n,.18,.18,.2,t,0,0,0),Vn(n,.1,.09,.14,e,0,-.04,.14);for(let a of[-.06,.06])qt(n,.05,.09,.03,t,a,.12,-.03);let s=qt(i,.06,.06,.32,t,0,.5,-.42);s.rotation.x=-.6;let r=[];for(let[a,o]of[[.08,.22],[-.08,.22],[.08,-.22],[-.08,-.22]]){let c=new Ot;c.position.set(a,.32,o),Gt(se("dleg",()=>new Yt(.06,.32,.06)),o>0?e:t,0,-.16,0,c),i.add(c),r.push(c)}return i.userData.animate=(a,o)=>{a.anim=(a.anim||0)+o*(3+(a.vmag||0)*6);let c=Math.min(1,a.vmag||0)*.7;r.forEach((l,h)=>l.rotation.x=Math.sin(a.anim*2+(h%2?Math.PI:0))*c),s.rotation.y=Math.sin(a.anim*4)*.5},i}var jd=["#f1c9a5","#e0ac85","#c68863","#8d5a3b","#f6d7bd"],Jd=["#d6402f","#2f6db5","#f0b323","#3e8a4a","#7a3d8f","#e86b1c","#1f9aa0"];function js({style:i="rambler",seed:t=Math.random(),seated:e=!1}={}){let n=new Ot,s=(d,p)=>d[Math.floor((t*9301+p*49297)%1*d.length)%d.length],r=ct(s(jd,1)),a=ct(s(Jd,2)),o=ct(i==="rambler"?"#3d3f45":"#4a4237");i==="farmer"&&(a=ct("#4b5a33")),i==="rider"&&(a=ct("#d7f22b",{emissive:"#3a4400"}),o=ct("#e9e3d2"));let c=.9,l=[];for(let d of[-.1,.1]){let p=new Ot;p.position.set(d,c,0);let x=ct(i==="farmer"?"#25331f":"#3b2a1e");if(e===!0){Gt(es(.08,.3),o,0,-.22,0,p);let g=new Ot;g.position.y=-.44,g.rotation.x=1.45,Gt(es(.075,.36),o,0,-.23,0,g),Gt(se("boot",()=>In(.16,.12,.26,.04)),x,0,-.48,.04,g),p.add(g)}else Gt(es(.08,.7),o,0,-.43,0,p),Gt(se("boot",()=>In(.16,.12,.26,.04)),x,0,-.84,.04,p);n.add(p),l.push(p)}Vn(n,.44,.62,.26,a,0,c+.31,0);let h=Gt(se("head",()=>new ce(.13,12,10)),r,0,c+.78,0,n);if(i==="farmer")qt(n,.3,.07,.34,ct("#6b5a3e"),0,c+.9,.03);else if(i==="rider"){let d=Gt(se("helm",()=>new ce(.15,12,8,0,Math.PI*2,0,Math.PI/2)),ct("#1d1d1d"),0,c+.82,0,n);d.castShadow=!0}else s([0,1,1],4)&&Gt(se("beanie",()=>new ce(.14,10,6,0,Math.PI*2,0,Math.PI/2)),ct(s(Jd,5)),0,c+.84,0,n);i==="rambler"&&Vn(n,.34,.42,.18,ct(s(["#334455","#7b2a2a","#3b5d2e"],6)),0,c+.36,-.22);let u=[];for(let d of[-.28,.28]){let p=new Ot;p.position.set(d,c+.58,0),Gt(es(.06,.48),a,0,-.28,0,p),Gt(se("hand",()=>new ce(.06,6,5)),r,0,-.6,0,p),n.add(p),u.push(p)}return e==="astride"?l.forEach((d,p)=>{d.rotation.x=-.35,d.rotation.z=(p?1:-1)*.5}):e&&l.forEach((d,p)=>{d.rotation.x=-1.4,d.rotation.z=(p?-1:1)*.3}),n.userData.head=h,n.userData.animate=(d,p,x)=>{let g=d.vmag||0;if(!d.sitting&&!e){d.anim=(d.anim||0)+p*(1.5+g*4.5);let m=Math.min(1,g)*.55;l[0].rotation.x=Math.sin(d.anim)*m,l[1].rotation.x=-Math.sin(d.anim)*m,u[0].rotation.x=-Math.sin(d.anim)*m*.8,u[1].rotation.x=Math.sin(d.anim)*m*.8}u[1].rotation.z=0,d.armUp?u[1].rotation.x=-2.7:d.waveT>0?(u[1].rotation.x=-2.9,u[1].rotation.z=Math.sin(x*14)*.35):d.shout>0&&(u[0].rotation.x=-2.5,u[1].rotation.x=-2.5)},n}function Uv(i=Math.random()){let t=new Ot,e=ct(["#6b3f23","#3b2416","#a07850","#d9d2c4"][Math.floor(i*4)]),n=ct("#2a1a10"),s=new Ot;t.add(s);let r=Gt(es(.34,.92,!0),e,0,1.3,0,s);r.scale.x=.82;let a=Vn(s,.3,.75,.38,e,0,1.75,.82);a.rotation.x=.55;let o=Vn(s,.24,.26,.6,e,0,2.05,1.15);o.rotation.x=.5,qt(s,.08,.5,.36,n,0,1.92,.7);let c=qt(s,.12,.7,.12,n,0,1.25,-.88);c.rotation.x=.25;let l=[];for(let[u,d]of[[.18,.62],[-.18,.62],[.18,-.62],[-.18,-.62]]){let p=new Ot;p.position.set(u,1,d),Gt(se("hleg",()=>In(.13,1,.14,.04)),e,0,-.5,0,p),Gt(se("hoof",()=>new Yt(.15,.08,.16)),n,0,-.98,0,p),s.add(p),l.push(p)}qt(s,.62,.06,.5,ct("#3b2a1c"),0,1.66,.05);let h=js({style:"rider",seed:i,seated:"astride"});return h.position.set(0,.84,-.05),s.add(h),t.userData.animate=(u,d,p)=>{let x=Math.abs(u.v);u.anim=(u.anim||0)+d*(1+x*3.2);let g=Math.min(1,x*.9)*.45;l.forEach((f,v)=>f.rotation.x=Math.sin(u.anim*2+(v===0||v===3?0:Math.PI))*g),c.rotation.z=Math.sin(u.anim)*.2;let m=u.spookT>0?Math.min(1,u.spookT)*.55:0;s.rotation.x+=(-m-s.rotation.x)*Math.min(1,d*6),s.position.y=m*.5,h.userData.animate({v:0,waveT:u.waveT,sitting:!0},d,p)},t}function Nv(i=Math.random(),t=!1){let e=new Ot,n=ct(["#c0392b","#2c3e50","#16a085","#8e44ad"][Math.floor(i*4)]),s=[],r=se("bw",()=>new Ws(.34,.035,6,18).rotateY(Math.PI/2));for(let D of[.52,-.52]){let G=new Ot;G.position.set(0,.36,D),Gt(r,rh,0,0,0,G),e.add(G),s.push(G)}let a=se("bar",()=>new re(.025,.025,1,6)),o=(D,G,nt,U,B,Y)=>{let rt=Gt(a,n,(D+U)/2,(G+B)/2,(nt+Y)/2,e),at=Math.hypot(U-D,B-G,Y-nt);rt.scale.y=at,rt.lookAt(new I(U,B,Y).add(e.position)),rt.rotateX(Math.PI/2)};if(o(0,.36,-.52,0,.85,-.1),o(0,.85,-.1,0,.92,.42),o(0,.36,.52,0,.92,.42),o(0,.85,-.1,0,.4,.05),t)for(let D of[-.18,.18])qt(e,.14,.32,.38,ct("#d4541b"),D,.62,-.5);o(0,.85,-.1,0,.93,-.12),qt(e,.12,.05,.25,tn,0,.95,-.13),o(0,.92,.42,0,.99,.5),qt(e,.48,.035,.035,tn,0,.99,.5);let c=(D,G)=>D[Math.floor((i*9301+G*49297)%1*D.length)%D.length],l=ct(c(jd,1)),h=ct(c(["#e8452c","#1c5fd0","#f6c400","#0f9e72"],3)),u=ct("#151515"),d=t?.55:.75,p=.97,x=-.14,g=new Ot;g.position.set(0,p,x),g.rotation.x=d,Vn(g,.36,.58,.22,h,0,.29,0);let m=new Ot;m.position.set(0,.72,.02),m.rotation.x=-d*.8,Gt(se("head",()=>new ce(.13,12,10)),l,0,0,0,m),Gt(se("helm",()=>new ce(.15,12,8,0,Math.PI*2,0,Math.PI/2)),ct("#ffffff"),0,.04,0,m),g.add(m),e.add(g);let f=se("limb",()=>new re(.5,.5,1,8)),v=(D,G)=>{let nt=Gt(f,D,0,0,0,e);return nt.userData.w=G,nt},y=new I(0,1,0),w=new I,R=(D,G,nt)=>{w.subVectors(nt,G);let U=w.length()||.001;D.position.addVectors(G,nt).multiplyScalar(.5),D.quaternion.setFromUnitVectors(y,w.divideScalar(U)),D.scale.set(D.userData.w,U,D.userData.w)},A=new I,E=(D,G,nt,U)=>{w.subVectors(G,D);let B=Math.min(w.length(),2*nt-.001),Y=Math.sqrt(nt*nt-B*B/4);return A.set(0,-w.z,w.y).normalize(),A.z<0&&A.negate(),U.copy(D).addScaledVector(w,.5).addScaledVector(A,Y)},L=[-1,1].map(D=>({sx:D,hip:new I(D*.1,p,x),knee:new I,foot:new I,thigh:v(u,.14),shin:v(l,.11),shoe:qt(e,.1,.08,.24,tn,0,0,0),crank:v(Kd,.03),shoulder:new I(D*.19,p+.52*Math.cos(d),x+.52*Math.sin(d)),hand:new I,arm:v(h,.1),palm:Gt(se("hand",()=>new ce(.06,6,5)),l,0,0,0,e)})),M=new I(0,.4,.05),S=(D,G,nt)=>{for(let[U,B]of L.entries()){let Y=D+U*Math.PI;B.foot.set(B.sx*.13,M.y-.17*Math.sin(Y),M.z+.17*Math.cos(Y)),E(B.hip,B.foot,.44,B.knee),R(B.thigh,B.hip,B.knee),R(B.shin,B.knee,B.foot),B.shoe.position.set(B.foot.x,B.foot.y+.02,B.foot.z+.04),R(B.crank,M.clone().setX(B.sx*.08),B.foot),G&&B.sx<0?B.hand.set(B.shoulder.x-.3,B.shoulder.y+.18+Math.sin(nt*12)*.04,B.shoulder.z+.2):B.hand.set(B.sx*.21,.99,.5),R(B.arm,B.shoulder,B.hand),B.palm.position.copy(B.hand)}};return S(i*6,!1,0),e.userData.wheels=s,e.userData.wheelR=.34,e.userData.animate=(D,G,nt)=>{for(let U of s)U.rotation.x+=D.v*G/.34;D.pedal=(D.pedal??i*6)+G*D.v*1.6,S(D.pedal,D.waveT>0,nt)},e}function ci(i){let t=[],e=[],n=[],s=[],r=i.some(o=>o[4]!==void 0);for(let[o,c,l,h,u=1]of i){let d=new Yt(o,c,l).applyMatrix4(h),p=t.length/3;if(t.push(...d.attributes.position.array),e.push(...d.attributes.normal.array),r)for(let x=0;x<d.attributes.position.count;x++)n.push(u,u,u);for(let x of d.index.array)s.push(x+p);d.dispose()}let a=new oe;return a.setAttribute("position",new Bt(t,3)),a.setAttribute("normal",new Bt(e,3)),r&&a.setAttribute("color",new Bt(n,3)),a.setIndex(s),a}function ch(i=!1){let t=se("gate"+i,()=>{let n=(o,c,l,h=0)=>new zt().makeRotationZ(h).setPosition(o,c,l),s=[];for(let o=0;o<5;o++)s.push([3.4,.09,.06,n(1.7,.3+o*.25,0)]);s.push([3.6,.09,.06,n(1.7,.8,0,Math.atan2(1,3.4))]),s.push([.1,1.2,.08,n(.05,.8,0)]),s.push([.1,1.2,.08,n(3.35,.8,0)]);let r=new zt().makeRotationY(i?-1.45:0).setPosition(-1.7,0,0),a=s.map(([o,c,l,h])=>[o,c,l,r.clone().multiply(h)]);return a.push([.2,1.5,.2,n(-1.8,.75,0)],[.2,1.5,.2,n(1.8,.75,0)]),a.push([.26,.07,.26,n(-1.8,1.53,0)],[.26,.07,.26,n(1.8,1.53,0)],[.16,.06,.1,n(1.66,1.05,0)]),ci(a)}),e=new mt(t,ct("#8f7e63"));return e.castShadow=!0,e}var sh=!1,Qd=i=>sh=i,tf=!1,ef=i=>tf=i;function nf(i,t){switch(i.kind){case"sheep":return Iv(t.sheepFace,i.lamb);case"cow":return Dv(i.breed||t.cowBreed);case"dog":return To();case"person":return js({style:i.style,seed:i.seed});case"npc":return i.type==="tractor"||i.type==="tractorTrailer"?oh(i.color,{trailer:i.type==="tractorTrailer"}):i.type==="quad"?Lv():i.type==="bike"?Nv(i.seed,i.touring):i.type==="horse"?Uv(i.seed):Ks(i.type,i.color);default:return new Ot}}var sf={},en=(i,t)=>sf[i]||(sf[i]=t());function rf(i,t=1){let e=new Ot,n=ct(i),s=new mt(en("bBody",()=>new ce(.08,8,6).scale(1,.85,1.6)),n);s.position.y=.1;let r=new mt(en("bHead",()=>new ce(.05,8,6)),n);r.position.set(0,.16,.11);let a=new mt(en("bBeak",()=>new Wi(.016,.06,5).rotateX(Math.PI/2)),ct("#3a3020"));a.position.set(0,.155,.17);let o=new mt(en("bTail",()=>new Yt(.06,.01,.11)),n);o.position.set(0,.12,-.15),o.rotation.x=-.3,e.add(s,r,a,o);let c=[];for(let l of[-1,1]){let h=new Ot;h.position.set(l*.06,.13,0);let u=new mt(en("bWing",()=>new Yt(.16,.01,.1).translate(.08,0,0)),n);u.scale.x=l,h.add(u),h.rotation.z=l*-1.2,e.add(h),c.push(h)}return e.scale.setScalar(t),{g:e,wings:c,head:r}}function Ov(){let i=new Ot,t=ct("#8a7158"),e=new mt(en("rBody",()=>new ce(.13,10,8).scale(1,.95,1.35)),t);e.position.y=.13;let n=new mt(en("rHead",()=>new ce(.075,8,6).scale(1,1,1.2)),t);n.position.set(0,.24,.15);let s=new mt(en("rTail",()=>new ce(.04,6,4)),ct("#f2efe6"));s.position.set(0,.16,-.18),i.add(e,n,s);for(let r of[-.03,.03]){let a=new mt(en("rEar",()=>new zs(.018,.12,3,6)),t);a.position.set(r,.35,.12),a.rotation.x=-.35,i.add(a)}return{g:i,head:n}}function Fv(){let i=new Ot,t=ct("#a5552a"),e=new mt(en("pBody",()=>new ce(.16,10,8).scale(.85,.85,1.45)),t);e.position.y=.32;let n=new mt(en("pNeck",()=>new re(.045,.06,.18,6)),ct("#1f4a3a"));n.position.set(0,.45,.17),n.rotation.x=.5;let s=new mt(en("pHead",()=>new ce(.055,8,6)),ct("#1f4a3a"));s.position.set(0,.54,.23);let r=new mt(en("pWattle",()=>new ce(.03,6,4)),ct("#c42020"));r.position.set(0,.54,.26);let a=new mt(en("pCollar",()=>new Ws(.05,.012,4,10).rotateX(Math.PI/2)),ct("#f0f0f0"));a.position.set(0,.43,.15);let o=new mt(en("pTail",()=>new Yt(.05,.02,.5).translate(0,0,-.25)),ct("#8a6a40"));o.position.set(0,.36,-.18),o.rotation.x=-.25,i.add(e,n,s,r,a,o);let c=[];for(let l of[-.05,.05]){let h=new Ot;h.position.set(l,.24,.02);let u=new mt(en("pLeg",()=>new re(.01,.01,.24,4).translate(0,-.12,0)),ct("#8a7a60"));h.add(u),i.add(h),c.push(h)}return{g:i,legs:c,head:s}}function af(i,t,e,n,s){let r=new fe(i.seed+4242),a={},o=[],c=[],l=i.village?i.village.s0-20:i.length-60,h=(f,v,y)=>{i.toWorld(f,v,a);let w=new I(a.x,0,a.z);return i.toWorld(f,y,a),new I(a.x,0,a.z).sub(w).normalize()},u=(f,v,y,w,R)=>{f.g.position.set(v,y,w),f.g.rotation.y=R,f.home=new I(v,y,w),f.yaw=R,f.state=0,f.t=r.range(0,10),e.add(f.g),o.push(f)},d=f=>Math.atan2(f.x,f.z),p=t.id==="scotland"?["#6a5a48","#5a5048"]:["#7a5a3a","#6b5440","#8a6a48","#59606a"];for(let f=40;f<l;f+=r.range(70,140)){let v=Math.round(f),y=r.chance(.5)?1:-1,w=y>0?i.wL[v]:i.wR[v],R=y>0?i.bL[v]:i.bR[v];if(r.chance(.6)){let A=r.int(3,6),E=r.pick(p),L=h(f,0,y);for(let M=0;M<A;M++){let S=f+r.range(-2,2),D=y*r.range(Math.max(w,R-.9),R+.2);i.toWorld(S,D,a);let G=rf(E,r.range(.9,1.1));G.kind="bird",G.trigger=13,G.dir=L.clone().applyAxisAngle(new I(0,1,0),r.range(-.8,.8)),G.speed=r.range(.8,1.2),u(G,a.x,a.y+.02,a.z,r.range(0,Math.PI*2))}}if(r.chance(t.id==="scotland"?.2:.4)){let A=r.chance(.3)?2:1,E=h(f,0,y);for(let L=0;L<A;L++){let M=f+r.range(8,14)+L*1.5,S=Math.round(M),D=y>0?i.bL[S]:i.bR[S],G=y>0?i.wL[S]:i.wR[S];i.toWorld(M,y*r.range(Math.min(G+.3,D),D),a);let nt=Ov();nt.kind="rabbit",nt.trigger=11,nt.dir=E.clone().applyAxisAngle(new I(0,1,0),r.range(-.5,.5)),u(nt,a.x,a.y,a.z,d(nt.dir)+Math.PI+r.range(-1,1))}}}let x=t.id==="england"?4:t.id==="wales"?2:1;for(let f=0;f<x;f++){let v=r.range(120,l-40),y=Math.round(v),w=r.chance(.5)?1:-1,R=w>0?i.bL[y]:i.bR[y],A=w>0?i.bR[y]:i.bL[y];i.toWorld(v,w*(R-.2),a);let E=Fv();E.kind="pheasant",E.trigger=26,E.dir=h(v,w,-w),E.run=R+A+.6,u(E,a.x,a.y,a.z,d(E.dir))}for(let[f,v,y]of n){if(!r.chance(.4))continue;let w=r.int(1,3);for(let R=0;R<w;R++){let A=rf("#18181c",1.6);A.kind="crow",A.trigger=20,A.dir=new I(r.range(-1,1),0,r.range(-1,1)).normalize(),A.speed=r.range(.8,1.1),u(A,f+R*.35,v-.02,y,r.range(0,Math.PI*2))}}let g=new I;return{update:(f,v)=>{for(let y of o){y.t+=f;let w=v.position.distanceTo(y.g.position);if(y.state===0){y.head&&(y.head.position.y+=Math.sin(y.t*(y.kind==="rabbit"?2:6))*8e-4),w<y.trigger&&(y.state=1,y.t=0,c.includes(y.kind)||c.push(y.kind));continue}if(y.state===1){let R=y.t;if(y.kind==="bird"||y.kind==="crow"){let A=y.speed*(y.kind==="crow"?.8:1);g.copy(y.dir).multiplyScalar((4*R+2*R*R)*A),g.y=(2.4*R+1.1*R*R)*A,y.g.position.copy(y.home).add(g),y.g.rotation.y=d(y.dir);let E=Math.sin(R*(y.kind==="crow"?22:40))*.9;y.wings[0].rotation.z=E,y.wings[1].rotation.z=-E,R>4&&(y.g.visible=!1,y.state=2)}else if(y.kind==="rabbit"){let A=Math.min(R,1.4),E=y.home.clone().addScaledVector(y.dir,A*3.2);E.y=s(E.x,E.z)+(R<1.4?Math.abs(Math.sin(R*9))*.22:0),y.g.position.copy(E),y.g.rotation.y=d(y.dir),R>1.4&&(y.state=2)}else{let A=Math.min(R,y.run/3.4),E=y.home.clone().addScaledVector(y.dir,A*3.4);E.y=y.home.y,y.g.position.copy(E);let L=R<y.run/3.4?Math.sin(R*24)*.6:0;y.legs[0].rotation.x=L,y.legs[1].rotation.x=-L,R>y.run/3.4+.5&&(y.state=2)}continue}w>90&&y.t>20&&(y.state=0,y.t=0,y.g.visible=!0,y.g.position.copy(y.home),y.g.rotation.y=y.yaw,y.wings&&y.wings.forEach((R,A)=>R.rotation.z=A?-1.2:1.2))}},events:c,count:o.length}}var zr;function kv(){if(zr)return zr;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=new fe(9407);function n(a,o,c,l,h,u){t.save(),t.translate(a,o),t.rotate(c),t.fillStyle=u,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-h*.53,0,-h),t.quadraticCurveTo(-l,-h*.47,0,0),t.fill(),t.restore()}function s(a,o,c,l,h,u){t.beginPath(),t.strokeStyle=u,t.lineWidth=h,t.moveTo(a,o),t.quadraticCurveTo(a,l+(o-l)*.5,c,l),t.stroke()}function r(a,o,c,l){t.fillStyle=l,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512+256,Math.floor(a/2)*512+500),a===0)for(let o=0;o<13;o++){let c=e.range(-.96,.96),l=e.range(220,400),h=Math.sin(c)*l*.6,u=-Math.cos(c)*l;s(0,0,h,u,6,"#796541");for(let d=0;d<15;d++){let p=.24+.05*d;n(h*p*p,u*p,c+e.range(.45,1.3)*(d%2?1:-1),e.range(25,55),e.range(45,83),e.pick(["#638839","#809d40","#456932","#a7b957","#477533","#77963e"]))}}else{for(let o=0;o<135;o++){let c=e.range(-175,175);n(c,0,e.range(-.5,.5),e.range(4,14),e.range(60,a===1?425:156),e.pick(["#a9b74c","#91a63d","#5b7930","#667c30","#d7c871"]))}if(a===2)for(let o=0;o<5;o++){let c=o*67-140,l=e.range(-455,-250),h=e.range(-33,33);s(c,0,c+h,l,6,"#889e43");for(let u=0;u<14;u++){let d=l+u*10,p=c+h*(d/l)**2+(u%2?-1:1)*(6+u*.75),x=6+u*.85;r(p,d,x,e.pick(["#de75ac","#ea8bcd","#bf579d","#f7afd7"])),r(p,d+x*.55,x*.48,"#943c7e")}}else if(a===3)for(let o=0;o<8;o++){let c=e.range(-160,160),l=e.range(-385,-180);s(c*.7,0,c,l,4,"#98a54e");for(let h=-3;h<=3;h++){let u=l-53+Math.abs(h)*6;s(c,l,c+h*17,u,2,"#c4c77b");for(let d=0;d<6;d++)r(c+h*17+e.range(-9,9),u+e.range(-6,6),e.range(4,8),"#fff9d8")}}}t.restore()}return zr=new Bs(i),zr.colorSpace=Ee,zr}function of(i,t,e,n){let s=new fe(i.seed+841),r=Bn(i.seed+53),a={value:0},o=new ee({map:kv(),alphaTest:.47,side:Qe,vertexColors:!0});o.onBeforeCompile=g=>{g.uniforms.breeze=a,g.vertexShader=`uniform float breeze;
`+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float tip = fract(uv.y * 2.0);
      transformed.x += tip * tip * (.028*sin(breeze*2.3+position.z*1.3) + .043*sin(breeze*1.7+position.x*.71+position.z*.45));
    `)};let c=new Gs(1,0),l=new ee({map:bo("devon"),flatShading:!0}),h=new It(16777215),u=new It,d=new Ae,p=[],x=48;for(let g=0;g<i.village.s0;g+=x){let R=function(E,L,M,S,D,G,nt,U){let B=Math.sign(M),Y=ut=>B>0?i.leftBound(ut):i.rightBound(ut),rt=Math.abs(M)-Y(L);function at(ut){let Et=ut*D*.5;if(Math.abs(M)<1)return i.toWorld(L-Et*Math.sin(nt),M+Et*Math.cos(nt));let At=L+Et*Math.cos(nt*.56),Pt=Math.max(-.12,rt+Et*Math.sin(nt)*.42);return i.toWorld(At,B*(Y(At)+Pt))}let et=at(-1),dt=at(1),ht=f.length/3,wt=E%2*.5,j=E>1?0:.5;f.push(et.x,et.y+S,et.z,dt.x,dt.y+S,dt.z,dt.x,dt.y+S+G,dt.z,et.x,et.y+S+G,et.z),v.push(wt+.004,j+.004,wt+.496,j+.004,wt+.496,j+.496,wt+.004,j+.496),w.push(ht,ht+1,ht+2,ht,ht+2,ht+3);for(let ut of[.38,.38,1,1])y.push(U*ut,U*ut,U*ut)},m=[],f=[],v=[],y=[],w=[];for(let E=g;E<Math.min(g+x,i.village.s0);E++){for(let L of[-1,1]){let M=L>0?i.tL:i.tR,S=L>0?i.gapL:i.gapR;if(M[E]!==Ye||M[E+1]!==Ye||S[E]||S[E+1])continue;let D=Y=>L>0?i.leftBound(Y):i.rightBound(Y),G=Y=>L>0?i.leftEdge(Y):i.rightEdge(Y),nt=n(L,E),U=D(E),B=r(E/5+L*63);if(s.chance(e?.54:.86)){let Y=Math.max(0,D(E-1)-U,D(E+1)-U),rt=i.toWorld(E,L*(U+s.range(.94,1.25)+.5*Y));m.push({p:rt,y:nt*s.range(.79,1.01),size:s.range(.44,.82),tint:s.pick(["#648037","#56783a","#77933d","#466636","#718c3c"])})}for(let Y=0;Y<(e?2:4);Y++){let rt=E+s.next(),at=s.range(-1.25,1.25),et=.65*G(rt)+.35*D(rt),dt=s.range(.23,.51);if(R(1,rt,L*et,-.014,dt*1.55,dt,at,1.25),B>-.13&&s.chance(.48)){let wt=B>.47;R(wt?2:3,rt,L*(et+.05),.01,s.range(.38,.63),wt?s.range(.76,1.37):s.range(.47,.87),at,1.65)}let ht=Y===0;R(0,rt,L*(D(rt)+(ht?.41:.055)),ht?nt-.38:s.range(.05,nt*.79),s.range(.54,1.05),s.range(.59,1.14),at,ht?1.12:.84)}}i.grass[E]&&i.grass[E+1]&&s.chance(.8)&&R(1,E+.45,s.range(-.09,.09),.044,.32,s.range(.075,.16),s.range(-1,1),1)}let A={mid:g+x/2};if(m.length){let E=new Ue(c,l,m.length);m.forEach(({p:L,y:M,size:S,tint:D},G)=>{d.position.set(L.x,L.y+M,L.z),d.rotation.set(s.next(),s.next(),s.next()),d.scale.set(S,S*.86,S*1.25),d.updateMatrix(),E.setMatrixAt(G,d.matrix),E.setColorAt(G,u.set(D).lerp(h,.86).multiplyScalar(s.range(1.07,1.75)))}),E.receiveShadow=E.castShadow=!0,A.crown=E,t.add(E)}if(f.length){let E=new oe;E.setAttribute("position",new Bt(f,3)),E.setAttribute("uv",new Bt(v,2)),E.setAttribute("color",new Bt(y,3)),E.setIndex(w),E.computeVertexNormals();let L=new mt(E,o);L.receiveShadow=!0,A.near=L,t.add(L)}p.push(A)}return(g,m,f)=>{a.value+=g;for(let v of p){let y=Math.abs(f-v.mid);v.near&&(v.near.visible=y<(e?61:98)),v.crown&&(v.crown.visible=y<210)}}}var cf=120;function ns(i,t,e,n,{flip:s=!1,include:r=null,colors:a=!1,caps:o=!1}={}){let c=[],l=[],h=[],u=[],d={},p=0,x=[];for(let m=t;m<=e;m++){let f=n(m);p=f.length,x.push(m);let v=m*i.step;for(let y of f)i.toWorld(v,y.d,d),c.push(d.x,d.y+y.h,d.z),l.push(y.u,y.v),a&&h.push(y.c[0],y.c[1],y.c[2])}for(let m=0;m<x.length-1;m++)if(!(r&&!(r(x[m])&&r(x[m+1]))))for(let f=0;f<p-1;f++){let v=m*p+f,y=(m+1)*p+f,w=m*p+f+1,R=(m+1)*p+f+1;s?u.push(v,w,y,w,R,y):u.push(v,y,w,w,y,R)}if(o&&r){let m=f=>f>=0&&f<x.length-1&&r(x[f])&&r(x[f+1]);for(let f=0;f<x.length;f++){let v=m(f)&&!m(f-1),y=m(f-1)&&!m(f);if(!(!v&&!y))for(let w of[!1,!0]){let R=c.length/3;for(let A=0;A<p;A++){let E=f*p+A;c.push(c[E*3],c[E*3+1],c[E*3+2]),l.push((c[E*3]+c[E*3+2])*.6,c[E*3+1]*.6),a&&h.push(h[E*3]*.8,h[E*3+1]*.8,h[E*3+2]*.8)}for(let A=1;A<p-1;A++)w?u.push(R,R+A+1,R+A):u.push(R,R+A,R+A+1)}}}if(!u.length)return null;let g=new oe;return g.setAttribute("position",new Bt(c,3)),g.setAttribute("uv",new Bt(l,2)),a&&g.setAttribute("color",new Bt(h,3)),g.setIndex(u),g.computeVertexNormals(),g}function Ao(i,t){for(let e=0;e<i.n-1;e+=cf)t(e,Math.min(i.n-1,e+cf))}var Ne=i=>{let t=new It(i);return[t.r,t.g,t.b]},li=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Wn=(i,t,e)=>[pe(i[0],t[0],e),pe(i[1],t[1],e),pe(i[2],t[2],e)];function lf(i,t,e){let n=new Ot;e.add(n);let s=new fe(i.seed+5),r=Bn(i.seed+3),a=t.terrain,o=[],c=(F,q,{cast:W=!1,receive:X=!0}={})=>{if(!F)return null;let T=F.isObject3D?F:new mt(F,q);return T.castShadow=W,T.receiveShadow=X,n.add(T),T},l=new ee({map:Mo(t.id==="scotland"?-6:0),vertexColors:!0}),h=Ne(t.id==="england"?"#8a8270":"#7f8073"),u=Ne("#ffffff"),d=F=>{let q=F*i.step,W=i.wL[F],X=i.wR[F],T=i.hw[F],k=i.grass[F]?.86:1,H=[-X,-X+.35,-T*.45,0,T*.45,W-.35,W],z=[-.03,0,.012,.018,.012,0,-.03],P=li(h,.92+.16*r(q/2.3+40)),V=li(h,.92+.16*r(q/2.3+90)),$=[V,Wn(V,u,.7),u,li(u,k),u,Wn(P,u,.7),P];if(r(q/13+300)>.45){let b=r(q/41+700)>0;for(let _=0;_<7;_++)(b?_>=2:_<=4)&&($[_]=li($[_],.78))}return H.map((b,_)=>({d:b,h:z[_],u:b/3.2,v:q/3.2,c:$[_]}))};Ao(i,(F,q)=>c(ns(i,F,q,d,{colors:!0}),l));let p=new ee({map:Br(88,34,32)});Ao(i,(F,q)=>c(ns(i,F,q,W=>{let X=W*i.step,T=.22+.06*r(X/7);return[{d:-T-.08,h:.019,u:0,v:X/2},{d:-T*.4,h:.05,u:.4,v:X/2},{d:T*.4,h:.05,u:.6,v:X/2},{d:T+.08,h:.019,u:1,v:X/2}]},{include:W=>i.grass[W]===1}),p));let x=t.id==="scotland"?Br(70,30,30):t.id==="wales"?Br(95,34,30):Br(92,40,33),g=new ee({map:x,vertexColors:!0}),m=F=>q=>{let W=q*i.step,X=F>0?i.wL[q]:i.wR[q],T=F>0?i.bL[q]:i.bR[q],k=F>0?i.tL[q]:i.tR[q],H;if(k===ji)H=[[X,-.03],[X+.2,0],[T-.3,-.06],[T+.5,-.6],[T+1.3,-.55],[T+3.5,-.42]];else{let $=k===Ye?.18:.06;H=[[X,-.03],[X+.15,.02],[(X+T)/2+.05,.05],[T-.08,$],[T+.5,$],[T+2.6,-.42]]}let z=t.id==="scotland"||t.id==="wales"&&k===ji,P=Ne(z?t.id==="scotland"?"#c2b98a":"#d6dcb0":"#ffffff"),V=Ne(z?t.id==="scotland"?"#9e8c64":"#b3b48a":k===Ye?"#9a9a8a":"#d8d8d0");return H.map(([$,b],_)=>({d:$*F,h:b,u:$*F/2,v:W/2,c:_>=3?V:P}))};for(let F of[1,-1])Ao(i,(q,W)=>c(ns(i,q,W,m(F),{flip:F<0,colors:!0}),g));Bv(i,t,n,s);let f=new ee({map:bo(t.id==="england"?"devon":t.id==="wales"?"gorse":"heather"),vertexColors:!0}),v=Bn(i.seed+71),y=(F,q)=>{let W=F*1e3,X=v(q/19+W+200);return(F>0?i.hL[q]:i.hR[q])*(.92+.16*v(q/3+W)+.14*X+.12*Math.max(0,v(q/6+W+400)-.4))};if(t.id==="england"){let F=window.matchMedia?.("(pointer: coarse)").matches||new URLSearchParams(location.search).get("quality")==="low";o.push(of(i,n,F,y))}let w=F=>q=>{let W=q*i.step,X=F>0?i.bL[q]:i.bR[q],T=F*1e3,k=y(F,q),H=v(W/2.1+T+50),z=v(W/1.7+T+90),P=.85+.25*(.5+.5*v(W/23+T+7)),V=t.id==="england"?[P*1.24,P*1.11,P*.95]:[P,P*(1+.06*H),P*.95],$=li(V,.75),b=W/1.7;return[{d:X-.12,h:-.12,u:b,v:0,c:$},{d:X+.04+H*.1,h:k*.3,u:b,v:.5,c:$},{d:X+.08+z*.16,h:k*.72,u:b,v:1.2,c:V},{d:X+.32+H*.1,h:k*.97,u:b,v:1.65,c:V},{d:X+.95,h:k*(1.03+z*.06+.04*v(W/19+T+200)),u:b,v:1.95,c:li(V,1.08)},{d:X+1.7,h:k*.92,u:b,v:1.7,c:V},{d:X+2.3,h:-.45,u:b,v:.4,c:$}].map(O=>({...O,d:O.d*F}))},R=new ee({map:Jl(t.id==="england"?"grey":"slate"),vertexColors:!0}),A=F=>q=>{let W=q*i.step,X=F>0?i.bL[q]:i.bR[q],T=(F>0?i.hL[q]:i.hR[q])*(.95+.06*v(W/1.3+F*300)+.1*v(W/23+F*500)),k=W/2.2,H=.9+.14*v(W/31+F*800),z=[H,H,H*.98],P=.13+.07*Math.abs(v(W/.45+F*60)),V=.04*v(W/5+F*150);return[{d:X-.02,h:-.15,u:k,v:0},{d:X+.03+V,h:T*.5,u:k,v:.45},{d:X+.07,h:T,u:k,v:.9},{d:X+.1,h:T+P,u:k,v:1},{d:X+.5,h:T+P,u:k,v:1},{d:X+.53,h:T,u:k,v:.9},{d:X+.62,h:-.15,u:k,v:0}].map(b=>({...b,d:b.d*F,c:z}))};for(let F of[1,-1]){let q=F>0?i.tL:i.tR,W=F>0?i.gapL:i.gapR;Ao(i,(X,T)=>{c(ns(i,X,T,w(F),{flip:F<0,colors:!0,caps:!0,include:k=>q[k]===Ye&&!W[k]}),f,{cast:!0}),c(ns(i,X,T,A(F),{flip:F<0,colors:!0,caps:!0,include:k=>q[k]===zn&&!W[k]}),R,{cast:!0})})}{let F=[],q=[],W={};for(let X of[1,-1]){let T=X>0?i.tL:i.tR,k=null;for(let H=0;H<i.n;H+=3){if(T[H]!==Ki){k=null;continue}let z=X>0?i.bL[H]:i.bR[H];i.toWorld(H,X*(z+.05),W);let P=new I(W.x,W.y,W.z);if(F.push(P),k)for(let V of[.45,.8,1.1])q.push(k.x,k.y+V,k.z,P.x,P.y+V,P.z);k=P}}if(F.length){let X=new Ue(new Yt(.1,1.25,.1),ct("#7a6a52"),F.length),T=new zt;F.forEach((H,z)=>{T.makeTranslation(H.x,H.y+.55,H.z),X.setMatrixAt(z,T)}),n.add(X);let k=new oe;k.setAttribute("position",new Bt(q,3)),n.add(new Hs(k,new Vi({color:"#5d5d58"})))}}let E=Ad(i.seed+99),L=i.bounds,M=(L.minY+L.maxY)/2,S=(F,q)=>{let W=Ul(E,F/a.scale,q/a.scale,4)*a.amp;return a.style!=="patchwork"&&(W+=Math.abs(Ul(E,F/(a.scale*.45)+40,q/(a.scale*.45)-20,3))*a.amp*.55),M+W},D=(F,q)=>{let W=S(F,q),X=i.nearest(F,q,3);if(!X)return W;let T=X.i,k=(X.d>0?i.bL[T]:i.bR[T])+2.5+20*Ie(i.village.s0-60,i.village.s0,T*i.step),H=Ie(k,k+55,X.dist);return pe(i.y[T]-.45,W,H)},G=a.waterLevel!=null?L.minY-2.5:null,nt=zv(t,E,M,G),U=D;{let W=Math.floor((L.minX-520)/10)*10,X=L.maxX+520,T=Math.floor((L.minZ-520)/10)*10,k=L.maxZ+520,H=Math.ceil((X-W)/10)+1,z=Math.ceil((k-T)/10)+1,P=new Float32Array(H*z*3),V=new Float32Array(H*z*3),$=new Float32Array(H*z*2),b=new Float32Array(H*z),_=0;for(let gt=0;gt<z;gt++)for(let ft=0;ft<H;ft++){let yt=W+ft*10,Ct=T+gt*10,Ut=D(yt,Ct);P[_*3]=yt,P[_*3+1]=Ut,P[_*3+2]=Ct;let lt=nt(yt,Ct,Ut);V[_*3]=lt[0],V[_*3+1]=lt[1],V[_*3+2]=lt[2],b[_]=nt.crop||0,$[_*2]=yt/9,$[_*2+1]=Ct/9,_++}U=(gt,ft)=>{let yt=(gt-W)/10,Ct=(ft-T)/10,Ut=Wt(Math.floor(yt),0,H-2),lt=Wt(Math.floor(Ct),0,z-2),$t=yt-Ut,Rt=Ct-lt,pt=(xt,Tt)=>P[((lt+Tt)*H+Ut+xt)*3+1];return $t+Rt<1?pt(0,0)+(pt(1,0)-pt(0,0))*$t+(pt(0,1)-pt(0,0))*Rt:pt(1,1)+(pt(0,1)-pt(1,1))*(1-$t)+(pt(1,0)-pt(1,1))*(1-Rt)};let O=new Uint32Array((H-1)*(z-1)*6),J=0;for(let gt=0;gt<z-1;gt++)for(let ft=0;ft<H-1;ft++){let yt=gt*H+ft,Ct=yt+1,Ut=yt+H,lt=Ut+1;O[J++]=yt,O[J++]=Ut,O[J++]=Ct,O[J++]=Ct,O[J++]=Ut,O[J++]=lt}let K=new oe;K.setAttribute("position",new ve(P,3)),K.setAttribute("color",new ve(V,3)),K.setAttribute("uv",new ve($,2)),K.setIndex(new ve(O,1)),K.setAttribute("crop",new ve(b,1)),K.computeVertexNormals();let Q=new ee({vertexColors:!0,map:Bd()});if(Q.onBeforeCompile=gt=>{gt.vertexShader=gt.vertexShader.replace("#include <common>",`#include <common>
attribute float crop;
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrop = crop;
vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),gt.fragmentShader=gt.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <map_fragment>",`#include <map_fragment>
float row = 0.5 + 0.5 * sin(dot(vWXZ, vec2(0.9394, -0.3429)) * 2.4);
diffuseColor.rgb *= 1.0 - smoothstep(0.5, 1.0, vCrop) * 0.2 * smoothstep(0.35, 0.75, row);`)},c(K,Q),G!=null){let gt=new qe(X-W,k-T).rotateX(-Math.PI/2);c(gt,new kn({color:t.id==="scotland"?"#2f4b60":"#3c565c",roughness:.08,metalness:0,transparent:!0,opacity:.93}),{receive:!1}).position.set((W+X)/2,G,(T+k)/2)}}let B=[],Y=[];if(a.hedgerowTrees>0){let F={};for(let q=30;q<i.n-30;q++){if(!s.chance(a.hedgerowTrees))continue;let W=s.sign();if((W>0?i.tL[q]:i.tR[q])!==Ye)continue;let T=W>0?i.bL[q]:i.bR[q];i.toWorld(q,W*(T+2.2+s.range(0,1.2)),F),B.push({x:F.x,y:F.y,z:F.z,h:s.range(8.5,11.5),r:s.range(2.4,3.4),near:!0})}}let rt=Vv(i),at=(F,q,W)=>{let X=i.nearest(F,q,2);if(X&&X.dist<=W)return!1;let T=(Math.min(W,12)+Dn)**2;return F<rt.minX-40||F>rt.maxX+40||q<rt.minZ-40||q>rt.maxZ+40?!0:!rt.pts.some(k=>(k.x-F)**2+(k.z-q)**2<T)},et=(F,q,W,X=1,T=0)=>{let k=L.minX-420,H=L.maxX+420,z=L.minZ-300,P=L.maxZ+300,V=0;for(let $=0;$<F*6&&V<F;$++){let b=s.range(k,H),_=s.range(z,P);for(let O=0;O<X&&V<F;O++){let J=b+s.range(-T,T),K=_+s.range(-T,T);if(!at(J,K,q))continue;let Q=D(J,K);G!=null&&Q<G+.6||(W(J,Q,K),V++)}}};et(a.fieldTrees*.6,16,(F,q,W)=>B.push({x:F,y:q,z:W,h:s.range(5,9),r:s.range(2.4,4.4)})),et(a.fieldTrees*.4,16,(F,q,W)=>B.push({x:F,y:q,z:W,h:s.range(6,10),r:s.range(2.5,4)}),12,30),et(a.conifers,18,(F,q,W)=>Y.push({x:F,y:q,z:W,h:s.range(9,15),r:s.range(1.6,2.4)}),30,45);let dt=new re(.22,.34,1,6).translate(0,.5,0),ht=new Si(1,1),wt=new ee({color:"#ffffff"});for(let F of[B.filter(q=>q.near),B.filter(q=>!q.near)]){if(!F.length)continue;let q=F[0].near,W=new Ue(dt,ct("#5a4632"),F.length),X=new Ue(ht,wt,F.length*4),T=new zt,k=new pn,H=new It,z=t.id==="scotland"?["#56703a","#6d7f3b","#4a6233"]:["#3f6a2a","#4f7a30","#36592a","#5d8236"];F.forEach((P,V)=>{T.compose(new I(P.x,P.y-.3,P.z),k,new I(1,P.h*.75,1)),W.setMatrixAt(V,T);for(let b=0;b<3;b++){let _=(b-1)*P.r*.45+s.range(-.4,.4),O=s.range(-.8,.8),J=P.r*(b===1?1:.78);T.compose(new I(P.x+_,P.y+P.h*.72+(b===1?P.r*.35:0),P.z+O),k,new I(J,J*.85,J)),X.setMatrixAt(V*4+b,T),H.set(s.pick(z)).multiplyScalar(s.range(.85,1.15)),X.setColorAt(V*4+b,H)}let $=P.r*s.range(.5,.65);T.compose(new I(P.x+s.range(-.6,.6)*P.r,P.y+P.h*.72+P.r*.8,P.z+s.range(-.6,.6)*P.r),k,new I($,$*.85,$)),X.setMatrixAt(V*4+3,T),H.set(s.pick(z)).multiplyScalar(s.range(.95,1.2)),X.setColorAt(V*4+3,H)}),W.castShadow=q,X.castShadow=q,n.add(W,X)}if(Y.length){let F=new Wi(1,1,7).translate(0,.5,0),q=new Ue(F,new ee({color:"#ffffff",flatShading:!0}),Y.length),W=new zt,X=new pn,T=new It;Y.forEach((k,H)=>{W.compose(new I(k.x,k.y-.5,k.z),X,new I(k.r,k.h,k.r)),q.setMatrixAt(H,W),T.set(s.pick(["#24402a","#2c4a30","#1f3a26"])).multiplyScalar(s.range(.85,1.15)),q.setColorAt(H,T)}),n.add(q)}if(a.bales){let F=[];et(a.bales,25,(T,k,H)=>F.push([T,k,H]),8,40);let q=new Ue(new re(.75,.75,1.2,14).rotateZ(Math.PI/2),new ee({color:"#ffffff"}),F.length),W=new zt,X=new It;F.forEach(([T,k,H],z)=>{W.makeRotationY(s.range(0,Math.PI)),W.setPosition(T,k+.7,H),q.setMatrixAt(z,W),X.set(s.chance(.3)?"#202020":"#d4b866"),q.setColorAt(z,X)}),n.add(q)}if(t.id!=="england"){let F=[];et(t.id==="scotland"?260:160,6,(P,V,$)=>F.push([P,V,$,s.range(.4,1.8)]),5,20);let q=new Ue(new Gs(1,0),new ee({color:"#8a877d",flatShading:!0}),F.length),W=new zt,X=new pn;F.forEach(([P,V,$,b],_)=>{X.setFromEuler(new Us(s.range(0,3),s.range(0,3),0)),W.compose(new I(P,V,$),X,new I(b,b*.6,b*.9)),q.setMatrixAt(_,W)}),n.add(q);let T=[];et(t.id==="scotland"?380:300,5,(P,V,$)=>T.push([P,V,$]),10,18);let k=new Ue(new Si(.8,0),new ee({color:"#ffffff",flatShading:!0}),T.length),H=new It,z=t.id==="scotland"?["#6b4e6e","#7a5b3c","#5e6b33"]:["#6f7d2c","#c9a227","#8a6a35"];T.forEach(([P,V,$],b)=>{let _=s.range(.6,1.3);W.compose(new I(P,V+.2,$),X.identity(),new I(_,_*.6,_)),k.setMatrixAt(b,W),k.setColorAt(b,H.set(s.pick(z)))}),n.add(k)}{let F=a.fieldAnimals,q=[],W=[];et(F.sheep,30,(z,P,V)=>q.push([z,P,V]),12,26),et(F.cow,30,(z,P,V)=>W.push([z,P,V]),8,20);let X=(z,P,V)=>new zt().makeTranslation(z,P,V),T=(z,P,V,$,b,_,O)=>{let J=$+P/2,K=[[z,P,V,X(0,J,0)],[_,_*1.1,_*1.4,X(0,J+P*.2,V/2+_*.5),O]];for(let Q of[-z*.32,z*.32])for(let gt of[-V*.36,V*.36])K.push([b,$,b,X(Q,$/2,gt),O]);return ci(K)},k=(z,P,V)=>{if(!z.length)return;let $=new Ue(P,new ee({color:"#ffffff",vertexColors:!0}),z.length),b=new zt,_=new It;z.forEach(([O,J,K],Q)=>{b.makeRotationY(s.range(0,Math.PI*2)),b.setPosition(O,J-.05,K),$.setMatrixAt(Q,b),$.setColorAt(Q,_.set(s.pick(V)))}),n.add($)};k(q,T(.55,.48,.95,.38,.08,.22,t.sheepFace==="black"?.15:.45),["#e9e4d6","#efeadf","#dcd5c4"]);let H=t.cowBreed==="highland"?["#9c5228","#b0652f","#8a4a24"]:t.cowBreed==="welshblack"?["#1e1b1a"]:["#1f1f1f","#f0eee8","#2a2a2a","#e6e2d8"];k(W,T(.8,.8,1.8,.62,.15,.38,.6),H)}let j=[];if(t.features.telegraph){let F={},q=[],W=1;for(let V=20;V<i.length-30;V+=48){s.chance(.08)&&(W=-W);let $=Math.round(V),b=W>0?i.bL[$]:i.bR[$];(W>0?i.gapL[$]:i.gapR[$])||i.ppAt(V)||(i.toWorld(V,W*(b+2.2),F),q.push([F.x,F.y,F.z,F.theta]))}let X=new re(.12,.16,8.5,6).translate(0,4.25,0),T=new Ue(X,ct("#5c4a36"),q.length),k=new Ue(new Yt(1.4,.1,.1),ct("#5c4a36"),q.length),H=new zt,z=[];q.forEach(([V,$,b,_],O)=>{if(H.makeTranslation(V,$,b),T.setMatrixAt(O,H),H.makeRotationY(_),H.setPosition(V,$+8.1,b),k.setMatrixAt(O,H),O>0){let[J,K,Q,gt]=q[O-1];for(let ft of[-.6,0,.6]){let yt=J+Math.cos(gt)*ft,Ct=Q-Math.sin(gt)*ft,Ut=V+Math.cos(_)*ft,lt=b-Math.sin(_)*ft,$t=yt,Rt=K+8.15,pt=Ct;for(let xt=1;xt<=4;xt++){let Tt=xt/4,Dt=pe(yt,Ut,Tt),Ht=pe(K,$,Tt)+8.15-Math.sin(Tt*Math.PI)*.6,ae=pe(Ct,lt,Tt);z.push($t,Rt,pt,Dt,Ht,ae),ft===0&&(xt===1||xt===3)&&j.push([Dt,Ht,ae]),$t=Dt,Rt=Ht,pt=ae}}}}),n.add(T,k);let P=new oe;P.setAttribute("position",new Bt(z,3)),n.add(new Hs(P,new Vi({color:"#2a2a2a"})))}{let F={};for(let W of i.gates){let X=Math.round(W.s),T=W.side>0?i.bL[X]:i.bR[X];i.toWorld(W.s,W.side*(T+.15),F);let k=ch(W.open);k.position.set(F.x,F.y,F.z),k.rotation.y=F.theta+Math.PI/2+(W.side>0?0:Math.PI),n.add(k)}i.toWorld(1.2,0,F);let q=ch(!1);q.position.set(F.x,F.y,F.z),q.rotation.y=F.theta,n.add(q)}{let F={};for(let X of i.fords){let T=new kn({color:"#4a5c4d",roughness:.08,metalness:0,transparent:!0,opacity:.78}),k=Math.round(X.s),H=k;for(;k>0&&i.y[k-1]<X.waterY;)k--;for(;H<i.n-1&&i.y[H+1]<X.waterY;)H++;let z=ns(i,k-1,H+1,_=>[-(i.bR[_]-.05),0,i.bL[_]-.05].map(O=>({d:O,h:0,u:O/4,v:_/4}))),P=z.attributes.position;for(let _=0;_<P.count;_++)P.setY(_,X.waterY);z.computeVertexNormals();let V=c(z,T,{receive:!1});V.renderOrder=2;let $=X.s0-1;i.toWorld($,i.leftBound($)-.2,F);let b=new Ot;b.position.set(F.x,F.y-.4,F.z);for(let _=0;_<8;_++){let O=new mt(new Yt(.16,.25,.05),ct(_%2?"#111111":"#f2f2f2"));O.position.y=.125+_*.25,b.add(O)}b.rotation.y=F.theta+Math.PI,n.add(b)}for(let X of i.grids){let T=ns(i,Math.floor(X.s-1.6),Math.ceil(X.s+1.6),V=>{let $=i.hw[V]+.1;return[-$,$].map(b=>({d:b,h:.025,u:0,v:0}))});c(T,ct("#141414"));let k=[];for(let V=X.s-1.5;V<=X.s+1.5;V+=.2)i.toWorld(V,0,F),k.push([F.x,F.y+.05,F.z,F.theta]);let H=i.hw[Math.round(X.s)]+.1,z=new Ue(new re(.035,.035,H*2,6).rotateZ(Math.PI/2),ct("#8a8f93"),k.length),P=new zt;k.forEach(([V,$,b,_],O)=>{P.makeRotationY(_),P.setPosition(V,$,b),z.setMatrixAt(O,P)}),n.add(z)}let q=new ee({color:"#2e2d2b",polygonOffset:!0,polygonOffsetFactor:-2}),W=new eo(1,10).rotateX(-Math.PI/2);for(let X of i.potholes){i.toWorld(X.s,X.d,F);let T=new mt(W,q);T.position.set(F.x,F.y+.03,F.z),T.scale.set(X.r*1.3,1,X.r),T.rotation.y=F.theta+s.range(-.5,.5),T.receiveShadow=!0,n.add(T)}for(let X of i.markings){let T=Math.round(X.s);i.toWorld(X.s,i.hw[T]*.48,F);let k=new mt(new qe(1.15,2.6).rotateX(-Math.PI/2),new ee({map:Gd(X.text),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3}));k.position.set(F.x,F.y+.035,F.z),k.rotation.y=F.theta+Math.PI,k.receiveShadow=!0,n.add(k)}}{let F={},q=ct("#9a9a9a");for(let W of i.signs){let X=Wt(Math.round(W.s),0,i.n-1),{rect:T,w:k,h:H}=po(W.kind),z=W.side>0?i.wL[X]:i.wR[X];i.toWorld(W.s,W.side*(z+Ol+k/2),F);let P=new Ot;P.position.set(F.x,F.y,F.z),P.rotation.y=F.theta+Math.PI;let V=Wd(W.kind,t),$=T?2.3:2.4,b=new ee({map:V,transparent:!T,alphaTest:.3}),_=new mt(new qe(k,H),b);if(_.position.y=$-H/2,_.castShadow=!0,P.add(_),W.kind==="pp"){let J=_.clone();J.rotation.y=Math.PI,J.position.z=-.03,P.add(J)}else{let J=T?ct("#7c7f82"):new ee({map:V,color:"#000000",emissive:"#5d6064",transparent:!0,alphaTest:.3}),K=new mt(new qe(k,H),J);K.rotation.y=Math.PI,K.position.set(0,$-H/2,-.02),P.add(K)}let O=T?[-k*.35,k*.35]:[0];for(let J of O){let K=new mt(new re(.04,.04,$-.1,6),q);K.position.set(J,($-.1)/2,-.05),K.castShadow=!0,P.add(K)}n.add(P)}}let ut=Wv(i,t,n,s,U,rt,G);if(o.push(ut.update),Hv(i,t,n),a.mountains){let F=a.mountains,q=(L.minX+L.maxX)/2,W=(L.minZ+L.maxZ)/2,X=Math.hypot(L.maxX-L.minX,L.maxZ-L.minZ)/2+700,T=new It(t.sky.fog);for(let k=0;k<F.count;k++){let H=k/F.count*Math.PI*2+s.range(-.15,.15),z=s.range(F.h[0],F.h[1]),P=z*s.range(1.3,1.9),V=new Wi(P,z,11,6),$=V.attributes.position;for(let J=0;J<$.count;J++){let K=$.getX(J),Q=$.getY(J),gt=$.getZ(J),ft=E(K/120+k*10,gt/120)*.22+E(K/40,gt/40+k)*.08,yt=(Q+z/2)/z;$.setXYZ(J,K*(1+ft),Q+ft*z*.25*(1-yt),gt*(1+ft))}V.computeVertexNormals();let b=new It(F.color).lerp(T,.45+s.range(0,.2)),_=new mt(V,new ee({color:b,flatShading:!0,fog:!1})),O=X+P*1.25+s.range(0,500);_.position.set(q+Math.cos(H)*O,M+z/2-60,W+Math.sin(H)*O),n.add(_)}}let Et=Gv(t);e.add(Et),o.push((F,q)=>Et.position.copy(q.position));let At=new Ot;{let F=t.weather==="drizzle"?26:16;for(let q=0;q<F;q++){let W=wo(q%3),X=new Fn({map:W,fog:!1,transparent:!0,opacity:t.weather==="drizzle"?.9:.75,depthWrite:!1,color:t.sky.cloud||(t.weather==="mist"?"#ffe9d0":"#ffffff")}),T=new oi(X),k=s.range(0,Math.PI*2),H=s.range(700,1700);T.position.set(Math.cos(k)*H,s.range(220,420),Math.sin(k)*H),T.scale.set(s.range(380,650),s.range(140,220),1),At.add(T)}for(let q=0;q<10;q++){let W=new Fn({map:wo(3),fog:!1,transparent:!0,opacity:.3,depthWrite:!1,color:t.sky.cloud||"#ffffff"}),X=new oi(W),T=s.range(0,Math.PI*2),k=s.range(900,1900);X.position.set(Math.cos(T)*k,s.range(520,680),Math.sin(T)*k),X.scale.set(s.range(700,1100),s.range(70,120),1),At.add(X)}e.add(At),o.push((q,W)=>{At.position.set(W.position.x,0,W.position.z),At.rotation.y+=q*.002})}if(t.weather==="drizzle"){let q=new Float32Array(8400),W=[];for(let H=0;H<1400;H++)W.push([s.range(-25,25),s.range(-8,18),s.range(-25,25)]);let X=new oe;X.setAttribute("position",new ve(q,3));let T=new Float32Array(1400*6);for(let H=0;H<1400;H++){let z=s.range(.55,1);T.set([z,z,z,z*.6,z*.6,z*.6],H*6)}X.setAttribute("color",new ve(T,3));let k=new Hs(X,new Vi({color:"#d4dde2",vertexColors:!0,transparent:!0,opacity:.38}));k.frustumCulled=!1,e.add(k),o.push((H,z)=>{k.position.copy(z.position);for(let P=0;P<1400;P++){let V=W[P];V[1]-=H*11,V[0]-=H*2.2,V[1]<-8&&(V[1]=18,V[0]=s.range(-25,25),V[2]=s.range(-25,25)),q.set([V[0],V[1],V[2],V[0]+.14,V[1]+.7,V[2]],P*6)}X.attributes.position.needsUpdate=!0})}if(t.weather==="mist"){let F=new Ot,q=[];for(let W=0;W<14;W++){let X=new oi(new Fn({map:wo(3),transparent:!0,opacity:.22,depthWrite:!1,color:t.sky.cloud||"#f1ece4"})),T=W/14*Math.PI*2+s.range(-.2,.2);q.push({sp:X,a:T,r:s.range(60,170),y:s.range(1,6)}),X.scale.set(s.range(90,160),s.range(10,18),1),F.add(X)}e.add(F),o.push((W,X)=>{for(let T of q){T.a+=W*.004;let k=X.position.x+Math.cos(T.a)*T.r,H=X.position.z+Math.sin(T.a)*T.r;T.sp.position.set(k,D(k,H)+T.y,H)}})}let Pt=af(i,t,n,j,D);return o.push(Pt.update),{root:n,terrainHeight:D,waterY:G,critterEvents:Pt.events,village:ut.state,update(F,q,W){for(let X of o)X(F,q,W)}}}function Hv(i,t,e){let n=new fe(i.seed+7171),s={},r=new zt,a=[],o=i.village?i.village.s0-10:i.length;for(let l=30;l<o;l+=36){let h=Math.round(l);for(let u of[1,-1]){let d=u>0?i.tL[h]:i.tR[h];if(d!==ji&&d!==Ki)continue;let p=u>0?i.wL[h]:i.wR[h];(u>0?i.bL[h]:i.bR[h])-p<.5||i.ppAt(l)||(i.toWorld(l,u*(p+.4),s),a.push([s.x,s.y,s.z,s.theta,u]))}}if(a.length){let l=new Ue(new Yt(.1,1,.1).translate(0,.5,0),ct("#f2f2ee"),a.length),h=new Ue(new Yt(.11,.16,.11).translate(0,.86,0),ct("#1a1a1a"),a.length),u=new Ue(new Yt(.06,.12,.02).translate(0,.86,.06),new ee({emissive:"#331111"}),a.length*2),d=new It;a.forEach(([p,x,g,m,f],v)=>{r.makeRotationY(m),r.setPosition(p,x,g),l.setMatrixAt(v,r),h.setMatrixAt(v,r);for(let y of[0,1]){r.makeRotationY(m+(y?0:Math.PI)),r.setPosition(p,x,g),u.setMatrixAt(v*2+y,r);let w=f>0?y===0:y===1;u.setColorAt(v*2+y,d.set(w?"#d01818":"#f4f4f4"))}});for(let p of[l,h,u])p.castShadow=!0,e.add(p)}let c=t.village;for(let l=1;;l++){let h=i.length-l*1609;if(h<40)break;let u=Math.round(h),d=1,p=i.wL[u],x=i.bL[u];i.toWorld(h,d*Math.min(p+.45,x-.1),s);let g=new Ot;g.position.set(s.x,s.y-.1,s.z),g.rotation.y=s.theta-Math.PI/2+.5;let m=new mt(new Yt(.42,.75,.24),ct("#b9b3a6"));m.position.y=.37;let f=new mt(new re(.21,.21,.24,12,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2),ct("#b9b3a6"));f.position.y=.75;let v=new mt(new qe(.36,.45),new ee({map:Yd(c.name,l)}));v.position.set(0,.5,.125),g.add(m,f,v),g.traverse(y=>y.castShadow=!0),e.add(g)}for(let l of i.grids)for(let h of[-1.7,1.7]){let u=Math.round(l.s+h);for(let d of[1,-1]){i.toWorld(l.s+h,d*((d>0?i.wL[u]:i.wR[u])+.25),s);let p=new mt(new Yt(.22,1.1,.22),ct("#f0efe8"));p.position.set(s.x,s.y+.55,s.z),p.rotation.y=s.theta,p.castShadow=!0;let x=new mt(new Yt(.23,.18,.23),ct("#151515"));x.position.y=.4,p.add(x),e.add(p)}}}function Bv(i,t,e,n){let s={},r=t.id==="scotland",a=r?["#a69a5c","#8f8a50","#b5a86a"]:t.id==="wales"?["#5f8a38","#6e9640","#7a9a48"]:["#5c8a34","#6f9a3c","#86a548"],o=r?["#8a5a8c","#a06a9a","#f0e8d0"]:t.id==="wales"?["#f2c01e","#f2c01e","#f4f1e6","#d0507a"]:["#f4f1e6","#f4f1e6","#f2d22a","#d0507a","#9a6ad0"],c=[],l=[];for(let f=4;f<i.length-4;f+=.5){let v=Math.min(i.n-1,Math.round(f/i.step));if(i.village&&f>i.village.s0)break;for(let y of[1,-1]){let w=y>0?i.wL[v]:i.wR[v],R=y>0?i.bL[v]:i.bR[v];if(!(R-w<.12)){for(let A=0;A<2;A++)n.chance(.85)&&(i.toWorld(f,y*(n.chance(.7)?n.range(R-.15,R+.05):n.range(w+.08,R)),s),c.push([s.x,s.y,s.z,n.range(.6,1.5),n.pick(a)]));n.chance(r?.15:.45)&&(i.toWorld(f,y*n.range(R-.2,R+.05),s),l.push([s.x,s.y,s.z,n.range(.7,1.3),n.pick(o)]))}}}let h=new oe,u=[];for(let f=0;f<3;f++){let v=f*Math.PI/3,y=Math.cos(v)*.07,w=Math.sin(v)*.07,R=.06*(f-1);u.push(-y,0,-w,y,0,w,R,.42,R*.5)}h.setAttribute("position",new Bt(u,3)),h.setAttribute("normal",new Bt(new Array(u.length/3).fill([0,1,0]).flat(),3));let d=new no(.06,0).translate(0,.38,0),p=new zt,x=new pn,g=new It,m=new I(0,1,0);for(let[f,v,y]of[[c,h,new ee({side:Qe})],[l,d,new ee({emissive:"#222222"})]]){if(!f.length)continue;let w=new Ue(v,y,f.length);f.forEach(([R,A,E,L,M],S)=>{x.setFromAxisAngle(m,n.range(0,Math.PI*2)),p.compose(new I(R,A,E),x,new I(L,L,L)),w.setMatrixAt(S,p),w.setColorAt(S,g.set(M).multiplyScalar(n.range(.85,1.1)))}),w.receiveShadow=!0,e.add(w)}}function zv(i,t,e,n){let s=i.terrain,r=u=>u.map(d=>Ne(d));if(s.style==="patchwork"){let u=r(["#5c9140","#6ea24a","#4d7e33","#87ab4b","#c8b25c","#5f8f3c","#679a41","#d9c95a","#557f38","#73a34a"]),d=Ne("#2e4a22"),p=new Set([3,4,7]),x=(g,m)=>{let v=g*Math.cos(.35)-m*Math.sin(.35),y=g*Math.sin(.35)+m*Math.cos(.35),w=v+t(g/70,m/70)*16,R=y+t(g/70+30,m/70)*16,A=Math.floor(w/130),E=Math.floor(R/90),L=Math.floor(Nl(A,E)*u.length),M=u[L],S=w/130-A,D=R/90-E,G=Math.min(Math.min(S,1-S)*130,Math.min(D,1-D)*90);return G<4&&(M=Wn(d,M,G/4)),x.crop=p.has(L)&&G>6?1:0,li(M,.9+.18*t(g/13,m/13))};return x}if(s.style==="hills"){let u=r(["#5c8a3c","#6b9844","#55803a","#76a04a"]),d=Ne("#8b7a3c"),p=Ne("#6f773d"),x=Ne("#85847a"),g=Ne("#8f8d84");return(m,f,v)=>{let y=(v-e)/s.amp,w=Math.floor((m+t(m/60,f/60)*12)/110),R=Math.floor((f+t(m/60+9,f/60)*12)/80),A=u[Math.floor(Nl(w,R)*u.length)],E=(m+t(m/60,f/60)*12)/110-w,L=(f+t(m/60+9,f/60)*12)/80-R;y<.25&&Math.min(E,1-E,L,1-L)<.025&&(A=g);let M=Ie(.15,.45,y+t(m/40,f/40)*.12);return A=Wn(A,t(m/90,f/90)>0?d:p,M),A=Wn(A,x,Ie(.7,.95,y)),n!=null&&v<n+1.2&&(A=Wn(A,Ne("#7a7a62"),.6)),li(A,.9+.18*t(m/11,f/11))}}let a=Ne("#6f6f3c"),o=Ne("#7b6040"),c=Ne("#74506c"),l=Ne("#5f7d3b"),h=Ne("#8a877c");return(u,d,p)=>{let x=(p-e)/s.amp,g=t(u/70,d/70),m=t(u/25+50,d/25),f=g>.15?c:g<-.2?o:a;return f=Wn(f,a,.5+.5*m*.5),f=Wn(f,l,Ie(.1,-.3,x)),f=Wn(f,h,Ie(.55,.9,x+m*.1)),n!=null&&p<n+1.2&&(f=Wn(f,Ne("#8c8466"),.7)),li(f,.92+.16*t(u/9,d/9))}}function Gv(i){let t=i.sky,e=new I(...t.sunDir).normalize(),n=new Cn({side:Ge,depthWrite:!1,fog:!1,uniforms:{top:{value:new It(t.top)},bottom:{value:new It(t.fog)},sunDir:{value:e},sunColor:{value:new It(t.sun)}},vertexShader:`varying vec3 vDir;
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
      }`}),s=new mt(new ce(4e3,24,12),n);return s.renderOrder=-10,s.frustumCulled=!1,s}var Dn=2.9;function Vv(i){let t={},e=[];for(let r=-110;r<=110;r+=2){let a=Math.max(0,Math.abs(r)-30)**2*.012;i.toWorld(i.length+Dn+a,r,t),e.push({x:t.x,z:t.z,d:r,bend:a})}let n=e.map(r=>r.x),s=e.map(r=>r.z);return{pts:e,minX:Math.min(...n),maxX:Math.max(...n),minZ:Math.min(...s),maxZ:Math.max(...s)}}function Wv(i,t,e,n,s,r,a=null){let o=t.village,c={},l=ct(o.walls),h=ct(o.thatch?"#a07d48":o.roof,{flatShading:!0}),u=ct("#2a3340"),d=new ee({color:"#3a2a14",emissive:"#ffb04a",emissiveIntensity:.85}),p=new Yt(.9,.9,.02),x=ct("#f1eee6"),g=ct(o.thatch?"#8a6a3a":"#5a4a42"),m=new re(.1,.12,.3,8),f=ct("#b0603c"),v=["#2d4f7c","#7c2d2d","#2d6b3f","#1e1e1e","#c9a33a"],y=new fe(i.seed+909),w=[],R=["hatch","estate","suv"],A=["#8c1c1c","#1f3d6b","#d9d6cf","#2f4a30","#565a5e","#6b5a3a"],E=(z,P,V,$)=>{let b=new Ot;b.position.set(P,V,$);let _=new mt(new ce(.3,10,5,0,Math.PI*2,Math.PI/2,Math.PI/2),ct("#5a4330")),O=new mt(new ce(.33,10,6).scale(1,.6,1),ct("#3f7a2c"));O.position.y=.02,b.add(_,O);for(let Q=0;Q<9;Q++){let gt=new mt(new ce(.06,5,4),ct(y.pick(["#e8326e","#f4f1e6","#a050d0","#f2a020"]))),ft=Q/9*Math.PI*2;gt.position.set(Math.cos(ft)*.3,y.range(-.12,.1),Math.sin(ft)*.3),b.add(gt)}let J=new mt(new re(.01,.01,.5,4),ct("#222222"));J.position.y=.4;let K=new mt(new Yt(.06,.06,.6),ct("#222222"));K.position.set(0,.66,-.25),b.add(J,K),z.add(b)},L=(z,P,V,$,b,_=!1,O=0)=>{let J=Wt(Math.round(z),0,i.n-1),K=P>0?i.bL[J]:i.bR[J],Q=new Ot;i.toWorld(z,P?P*(K+3+$/2):O,c),Q.position.set(c.x,c.y-.1,c.z),Q.rotation.y=c.theta+(P>0?-Math.PI/2:P<0?Math.PI/2:Math.PI);let gt=new mt(new Yt(V+.2,2.6,$+.2),ct("#6f6a60"));gt.position.y=-1.2,Q.add(gt);let ft=new mt(new Yt(V,b,$),l);ft.position.y=b/2,ft.castShadow=!0,ft.receiveShadow=!0,Q.add(ft);let yt=o.thatch?2.6:2.2,Ct=($+.7)/1.732,Ut=new re(Ct,Ct,V+.5,3).rotateZ(Math.PI/2).rotateX(-Math.PI/2),lt=new mt(Ut,h),$t=yt/(1.5*Ct);lt.scale.set(1,$t,1),lt.position.y=b+.5*Ct*$t,lt.castShadow=!0,Q.add(lt);let Rt=new mt(new Yt(V+.6,.2,.3),g);Rt.position.y=b+yt-.02,Q.add(Rt);let pt=new mt(new Yt(.6,1.6,.6),ct("#8a5a44"));pt.position.set(V*.35,b+yt*.7,0),pt.castShadow=!0,Q.add(pt);for(let N of[-.14,.14]){let vt=new mt(m,f);vt.position.set(V*.35+N,b+yt*.7+.95,0),Q.add(vt)}(_||y.chance(.7))&&w.push({g:Q,local:new I(V*.35,b+yt*.7+1.15,0)});let xt=$/2,Tt=y.chance(.7)&&t.atDusk?!0:_&&t.atDusk,Dt=[],Ht=(N,vt,bt)=>new zt().makeTranslation(N,vt,bt);for(let N of[-V*.3,V*.3])for(let vt of[b*.3,b*.72]){let bt=new mt(p,Tt?d:u);bt.position.set(N,vt,xt+.01),Q.add(bt),Dt.push([1.1,.1,.1,Ht(N,vt+.5,xt+.05)],[1.1,.1,.1,Ht(N,vt-.5,xt+.05)]),Dt.push([.1,.9,.1,Ht(N-.5,vt,xt+.05)],[.1,.9,.1,Ht(N+.5,vt,xt+.05)]),Dt.push([.05,.9,.06,Ht(N,vt,xt+.04)],[.9,.05,.06,Ht(N,vt+.08,xt+.04)]),Dt.push([1.25,.08,.2,Ht(N,vt-.58,xt+.1)])}Dt.push([1.3,.16,.12,Ht(0,2.08,xt+.06)],[.12,2,.12,Ht(-.54,1,xt+.06)],[.12,2,.12,Ht(.54,1,xt+.06)]);let ae=new mt(ci(Dt),x);ae.castShadow=!0,Q.add(ae);let Jt=new mt(new Yt(.95,2,.04),ct(n.pick(v)));Jt.position.set(0,1,xt+.02),Q.add(Jt);let Mt=new mt(new Yt(1.4,.16,.45),ct("#8d877b"));if(Mt.position.set(0,.08,xt+.22),Q.add(Mt),!_&&y.chance(.35)&&E(Q,y.chance(.5)?-1.1:1.1,2.3,xt+.6),!_&&P&&y.chance(.45)){let N=Ks(y.pick(R),y.pick(A));N.position.set(V/2+1.7,.1,xt-1.2),N.traverse(vt=>vt.castShadow=!0),Q.add(N)}return e.add(Q),Q},M=i.village.s0+18,S=1;for(;M<i.length-55;)n.chance(.8)&&L(M,S,n.range(7,10),n.range(5,6),n.range(4.6,5.6)),S=-S,S>0&&(M+=n.range(16,24));let D=8,G=L(i.length-21,1,15,D,6.4,!0);{let z=Math.round(i.length-21),P=i.bL[z]+3-i.wL[z]+.4,V=new mt(new qe(17,P).rotateX(-Math.PI/2),new ee({map:Mo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-2}));V.position.set(0,.19,D/2+P/2),V.receiveShadow=!0,G.add(V)}for(let z of[-3.2,3.2])E(G,z,3.3,D/2+.6);let nt=new mt(new qe(7.5,1.1),new ee({map:qd(o.pub)}));nt.position.set(0,4.9,D/2+.05),G.add(nt);let U=ci([[1.8,.06,.42,new zt().makeTranslation(0,.45,0)],[1.8,.32,.05,new zt().makeRotationX(-.12).setPosition(0,.72,-.2)],...[-.8,.8].flatMap(z=>[[.07,.45,.07,new zt().makeTranslation(z,.22,.16)],[.07,.88,.07,new zt().makeTranslation(z,.44,-.2)]])]);for(let z of[-5.2,5.2]){let P=new mt(U,ct("#6b4e30"));P.position.set(z,.1,D/2+.45),P.castShadow=!0,G.add(P)}let B=[],Y=(z,P,V,$,b,_,O=!0)=>{let J=js({seed:y.next(),..._});J.position.set(P,V,$),J.rotation.y=b,J.traverse(K=>K.castShadow=!0),z.add(J),B.push({m:J,e:{vmag:0},waves:O})};Y(G,-1.9,.1,D/2+1.1,.5,{style:"local"}),Y(G,-2.8,.1,D/2+1.5,2.2,{style:"local"}),Y(G,5.2,-.25,D/2+.5,0,{style:"local",seated:!0});let rt=i.length-7;i.toWorld(rt,i.leftEdge(rt)+.4,c);let at=new Ot;at.position.set(c.x,c.y,c.z),at.rotation.y=c.theta+Math.PI;let et=new mt(new Yt(.16,3.6,.16),ct("#3a2d22"));et.position.y=1.8;let dt=new mt(new Yt(1.4,.12,.12),ct("#3a2d22"));dt.position.set(.6,3.4,0);let ht=new mt(new qe(1.1,1.38),new ee({map:Xd(o.pub,t.id==="wales"?"lion":t.id==="scotland"?"ship":"plough"),side:Qe})),wt=new Ot;wt.position.set(.8,3.34,0),ht.position.set(0,-.69,0),ht.rotation.y=Math.PI/2,wt.add(ht),at.add(et,dt,wt),at.traverse(z=>z.castShadow=!0),e.add(at);{let z=i.length-3;i.toWorld(z,-(i.rightEdge(z)+.9),c);let P=new Ot;P.position.set(c.x,c.y,c.z),P.rotation.y=c.theta-Math.PI/2;let V=ct("#c41d1d"),$=[],b=(pt,xt,Tt)=>new zt().makeTranslation(pt,xt,Tt);for(let pt of[-1,1])for(let xt of[-1,1])$.push([.12,2.3,.12,b(pt*.44,1.15,xt*.44)]);$.push([1,.12,1,b(0,.06,0)],[1,.3,1,b(0,2.2,0)]);for(let pt of[0,Math.PI/2,Math.PI,-Math.PI/2]){for(let xt of[.7,1.1,1.5,1.9])$.push([.8,.04,.05,new zt().makeRotationY(pt).multiply(b(0,xt,.44))]);for(let xt of[-.14,.14])$.push([.04,1.6,.05,new zt().makeRotationY(pt).multiply(b(xt,1.3,.44))])}let _=new mt(ci($),V),O=new mt(new Yt(.84,1.75,.84),new kn({color:"#40505a",roughness:.1,transparent:!0,opacity:.5}));O.position.y=1.25;let J=new mt(new re(.42,.55,.2,4,1).rotateY(Math.PI/4),V);J.position.y=2.45;let K=new mt(new ce(.08,8,6),ct("#e0b030"));K.position.y=2.58;let Q=new mt(new Yt(1.02,.14,1.02),ct("#f1eee6",{emissive:"#3a3a30"}));Q.position.y=2.17,P.add(_,O,J,K,Q),P.traverse(pt=>pt.castShadow=!0),e.add(P),Y(P,0,0,.95,Math.PI,{style:"local"},!1);let gt=i.village.s0+26,ft=Math.round(gt);i.toWorld(gt,i.wL[ft]+.5,c);let yt=new Ot;yt.position.set(c.x,c.y,c.z),yt.rotation.y=c.theta+Math.PI/2;let Ct=new mt(new re(.24,.26,1.25,14),V);Ct.position.y=.62;let Ut=new mt(new ce(.27,14,6,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1),V);Ut.position.y=1.25;let lt=new mt(new re(.28,.28,.12,14),ct("#151515"));lt.position.y=.06;let $t=new mt(new Yt(.22,.04,.05),ct("#151515"));$t.position.set(0,1,.24);let Rt=new mt(new Yt(.16,.12,.03),ct("#f1eee6"));Rt.position.set(0,.8,.25),yt.add(Ct,Ut,lt,$t,Rt),yt.traverse(pt=>pt.castShadow=!0),e.add(yt)}let j=null;{let z=i.y[i.n-1],P=[],V=[],$=[],b=r.pts.findIndex(Rt=>Rt.d===0),_=Rt=>(i.toWorld(i.length+Dn+Rt.bend,Rt.d,c),a==null||s(c.x,c.z)>a+.3),O=b,J=b;for(;O>0&&_(r.pts[O-1]);)O--;for(;J<r.pts.length-1&&_(r.pts[J+1]);)J++;r.pts.slice(O,J+1).forEach((Rt,pt)=>{let xt=Ie(8,30,Math.abs(Rt.d));for(let Tt of[-1,1]){i.toWorld(i.length+Dn+Rt.bend+Tt*Dn,Rt.d,c);let Dt=s(c.x,c.z)+.08;P.push(c.x,Math.max(Dt,pe(z+.01,Dt,xt)),c.z),V.push(Rt.d/3.2,Tt*Dn/3.2)}pt&&$.push(pt*2-2,pt*2-1,pt*2,pt*2-1,pt*2+1,pt*2)});let K=new oe;K.setAttribute("position",new Bt(P,3)),K.setAttribute("uv",new Bt(V,2)),K.setIndex($),K.computeVertexNormals(),K.attributes.normal.getY(0)<0&&K.setIndex($.map((Rt,pt)=>$[pt-pt%3+2-pt%3])),K.computeVertexNormals();let Q=new mt(K,new ee({map:Mo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-1}));Q.receiveShadow=!0,e.add(Q);let gt=O>0,ft=J<r.pts.length-1;if(t.id==="scotland"&&a!=null&&(gt||ft)){let Rt=gt&&(!ft||b-O<=J-b),[pt,xt]=Rt?[r.pts[O+1],r.pts[O]]:[r.pts[J-1],r.pts[J]],Tt=i.toWorld(i.length+Dn+pt.bend,pt.d),Dt=i.toWorld(i.length+Dn+xt.bend,xt.d),Ht=new I(Dt.x-Tt.x,0,Dt.z-Tt.z).normalize(),ae=Math.atan2(Ht.x,Ht.z),Jt=s(Dt.x,Dt.z)+.08,Mt=14,N=new mt(new Yt(Dn*2,.3,Mt),ct("#9a968c")),vt=Jt-(a-1.2);N.position.set(Dt.x+Ht.x*Mt*.45,(Jt+a-1.2)/2-.1,Dt.z+Ht.z*Mt*.45),N.rotation.order="YXZ",N.rotation.y=ae,N.rotation.x=Math.atan2(vt,Mt),N.receiveShadow=!0,e.add(N),j=new Ot;let bt=26,Vt=Mt*.8+bt/2;j.position.set(Dt.x+Ht.x*Vt,a,Dt.z+Ht.z*Vt),j.rotation.y=ae;let kt=(fi,$r,Zr)=>new zt().makeTranslation(fi,$r,Zr),ue=new mt(ci([[8,2.4,bt,kt(0,-.2,0)],[6.6,1.2,2,kt(0,.4,bt/2+.6)]]),ct("#1f3f6b")),le=new mt(new Yt(8.05,.25,bt+.05),ct("#f2f2ee"));le.position.y=.85;let Pe=new mt(new Yt(7.6,.1,bt-1),ct("#4a4d52"));Pe.position.y=1.02;let Ve=new mt(ci([[.25,1.1,bt-2,kt(-3.85,1.55,0)],[.25,1.1,bt-2,kt(3.85,1.55,0)]]),ct("#f2f2ee")),he=new mt(new Yt(2.4,2.6,13),ct("#f2f2ee"));he.position.set(2.6,2.4,2);let ke=new mt(new Yt(2.6,1.6,4),ct("#f2f2ee"));ke.position.set(2.6,4.5,3);let hn=new mt(new Yt(2.65,.5,4.05),ct("#22303c"));hn.position.set(2.6,4.7,3);let nr=new mt(new re(.6,.7,2.2,12),ct("#e8b020"));nr.position.set(2.6,5.4,-1.5);let Yr=new mt(new re(.62,.62,.4,12),ct("#151515"));Yr.position.set(2.6,6.6,-1.5);let di=new mt(new Yt(5,.2,4.5),ct("#5a5d62"));di.position.set(-.6,.6,-bt/2-2),di.rotation.x=-.25,j.add(ue,le,Pe,Ve,he,ke,hn,nr,Yr,di);let ir=Ks("estate","#7a7f86");ir.position.set(-1.6,1.07,4),j.add(ir),j.traverse(fi=>fi.castShadow=!0),j.userData.y0=a-.25,e.add(j)}let yt=[],Ct=(Rt,pt,xt)=>new zt().makeTranslation(Rt,pt,xt);for(let Rt of[-.45,-1.05])for(let pt=-i.wR[i.n-1]+.3;pt<i.wL[i.n-1]-.3;pt+=.9)yt.push([.6,.02,.15,Ct(pt,0,Rt)]);i.toWorld(i.length,0,c);let Ut=new mt(ci(yt),ct("#f2f2ee",{emissive:"#222222"}));Ut.position.set(c.x,c.y+.025,c.z),Ut.rotation.y=c.theta,e.add(Ut);let lt=i.length+Dn*2,$t=new ee({map:Jl(t.id==="england"?"grey":"slate")});for(let Rt of[-11.5,0,11]){let pt=y.range(7.5,9),xt=y.range(5,6);L(lt+4+xt/2,0,pt,xt,y.range(4.6,5.4),!1,Rt)}for(let Rt=-17;Rt<17;Rt+=1){if([-11.5,0,11].some(xt=>Math.abs(Rt+.5-xt)<.8))continue;i.toWorld(lt+.6,Rt+.5,c);let pt=new mt(new Yt(1.02,.95,.45),$t);pt.position.set(c.x,c.y+.4,c.z),pt.rotation.y=c.theta,pt.castShadow=pt.receiveShadow=!0,e.add(pt)}}let ut=js({seed:y.next(),style:"rambler"}),Et=To();ut.traverse(z=>z.castShadow=!0),e.add(ut,Et);let At={d:-6,dir:1,e:{vmag:1},de:{vmag:1}},Pt=(z,P)=>{i.toWorld(i.length+Dn*2-.7,z,P);let V=s(P.x,P.z)+.08;return P.y=Math.max(V,pe(i.y[i.n-1]+.01,V,Ie(8,30,Math.abs(z)))),P},F=[],q=Eo();for(let z of w){z.g.updateMatrixWorld(!0);let P=z.g.localToWorld(z.local.clone());for(let V=0;V<6;V++){let $=new oi(new Fn({map:q,color:"#a4a6a6",transparent:!0,depthWrite:!1}));e.add($),F.push({sp:$,p0:P,phase:V/6+y.range(0,.05)})}}let W=new I(.6,0,.35),X=0,T={arrived:!1},k={};return{update:z=>{X+=z,j&&(j.position.y=j.userData.y0+Math.sin(X*.7)*.08,j.rotation.z=Math.sin(X*.5)*.012);for(let P of B)P.e.waveT=T.arrived&&P.waves?1:0,P.m.userData.animate(P.e,z,X+P.m.position.x);At.d+=At.dir*z*1.1,Math.abs(At.d)>22&&(At.dir=-At.dir),Pt(At.d,k),ut.position.set(k.x,k.y,k.z),ut.rotation.y=k.theta+(At.dir>0?Math.PI/2:-Math.PI/2),ut.userData.animate(At.e,z,X),Pt(At.d+At.dir*1.3,k),Et.position.set(k.x,k.y,k.z),Et.rotation.y=ut.rotation.y,Et.userData.animate(At.de,z,X),wt.rotation.z=Math.sin(X*1.4)*.1+Math.sin(X*.37)*.06;for(let P of F){let V=(X*.12+P.phase)%1;P.sp.position.copy(P.p0).addScaledVector(W,V*4.5),P.sp.position.y+=V*4,P.sp.scale.setScalar(.5+V*2.2),P.sp.material.opacity=.7*Math.min(1,V*6)*(1-V)}},state:T}}var lh=1/60,Ri=["chase","cab","high"];var hh=class{constructor(t,e=500){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.grav=new Float32Array(e),this.next=0;for(let s=0;s<e;s++)this.pos[s*3+1]=-1e5;let n=new oe;n.setAttribute("position",new ve(this.pos,3)),n.setAttribute("color",new ve(this.col,3)),this.geo=n,this.points=new Ja(n,new Er({size:.3,map:Eo(),vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1})),this.points.frustumCulled=!1,t.add(this.points),this.c=new It}emit(t,e,n,{spread:s=1,up:r=2,life:a=1,gravity:o=9.8,size:c=1}={}){this.c.set(n);for(let l=0;l<e;l++){let h=this.next;this.next=(this.next+1)%this.max,this.pos[h*3]=t.x+(Math.random()-.5)*c,this.pos[h*3+1]=t.y+Math.random()*.4,this.pos[h*3+2]=t.z+(Math.random()-.5)*c,this.vel[h*3]=(Math.random()-.5)*s*2,this.vel[h*3+1]=r*(.5+Math.random()),this.vel[h*3+2]=(Math.random()-.5)*s*2;let u=.8+Math.random()*.4;this.col[h*3]=this.c.r*u,this.col[h*3+1]=this.c.g*u,this.col[h*3+2]=this.c.b*u,this.life[h]=a*(.6+Math.random()*.6),this.grav[h]=o}}update(t){for(let e=0;e<this.max;e++)if(!(this.life[e]<=0)){if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-1e5;continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Xv=new qe(1,1).rotateX(-Math.PI/2),hf;function uf(i,t,e){hf??=new Rn({map:Hd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});let n=new mt(Xv,hf);n.scale.set(e+.5,1,t+.5),n.position.y=.04,i.add(n)}function qv(i,t){let e=new ks,n=new ce(1,32,16),s=new It(t.top),r=new It(t.bottom),a=new It(t.hemiGround),o=n.attributes.position,c=new It,l=[];for(let m=0;m<o.count;m++){let f=o.getY(m);f>=0?c.copy(r).lerp(s,Math.sqrt(f)):c.copy(a),l.push(c.r*.25,c.g*.25,c.b*.25)}n.setAttribute("color",new Bt(l,3));let h=new Rn({vertexColors:!0,side:Ge}),u=new ce(.1,12,8),d=new Rn({color:new It(t.sun).multiplyScalar(8)}),p=new mt(u,d);p.position.set(...t.sunDir).normalize().multiplyScalar(.85),e.add(new mt(n,h),p);let x=new Fs(i),g=x.fromScene(e,.03);x.dispose();for(let m of[n,h,u,d])m.dispose();return g}var Gr=class{constructor({renderer:t,regionId:e,vehicleId:n,colour:s,audio:r=null,hud:a=null,attract:o=!1,autopilot:c=!1,seed:l,onOver:h,forceEncounter:u=null,dusk:d=!1}){this.renderer=t,this.audio=r,this.hud=a,this.attract=o,this.arrived=!1,this.auto=c||o,this.onOver=h,this.sim=new _o({regionId:e,vehicleId:n,seed:l,forceEncounter:u});let p=this.sim.region;this.region=d?{...p,sky:{...p.sky,...p.dusk},atDusk:!0}:p,Qd(d),ef(this.region.weather==="drizzle"),this.blobs=!t.shadowMap.enabled,this.road=this.sim.road,this.time=0,this.acc=0,this.shake=0,this.camIndex=0,this.mirrorOn=!o,this.labels=new Map;let x=this.region.sky,g=this.scene=new ks;g.fog=new Ya(x.fog,x.fogNear,x.fogFar),g.background=new It(x.fog),this.envRT=qv(t,x),g.environment=this.envRT.texture,this.hemi=new io(x.hemiSky,x.hemiGround,x.hemiI),g.add(this.hemi),this.sun=new ao(x.sun,x.sunI),this.sunDir=new I(...x.sunDir).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let m=this.sun.shadow.camera;m.left=-42,m.right=42,m.top=42,m.bottom=-42,m.near=1,m.far=320,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,g.add(this.sun,this.sun.target),this.world=lf(this.road,this.region,g);let f=this.sim.vehicle;if(this.playerMesh=f.model==="tractor"?oh(s||f.colors[0]):Ks(f.model,s||f.colors[0]),this.playerMesh.rotation.order="YXZ",this.colour=s||f.colors[0],this.blobs&&uf(this.playerMesh,this.player.len,this.player.wid),d){let R=new ro("#fff1d6",120,70,.5,.6,1.5);R.position.set(0,.8,this.player.len/2),R.target.position.set(0,0,this.player.len/2+20),this.playerMesh.add(R,R.target)}g.add(this.playerMesh),this.meshes=new Map,this.particles=new hh(g),this.camera=new Xe(60,1,.1,9e3),this.cam={s:this.sim.player.s-8,d:this.sim.player.d,look:new I,pos:new I},this.attractT=0,this.mirrorRT=new Tn(640,160),this.mirrorRT.texture.colorSpace=Ee,this.mirrorCam=new Xe(42,4,.3,600),this.hudScene=new ks,this.hudCam=new Os(0,1,1,0,-1,1);let v=this.mirrorRT.texture;v.wrapS=ii,v.repeat.x=-1,this.mirrorFrame=new mt(new qe(1,1),new Rn({color:"#141414"})),this.mirrorGlass=new mt(new qe(1,1),new Rn({map:v})),this.mirrorGlass.position.z=.1,this.hudScene.add(this.mirrorFrame,this.mirrorGlass);let y=new qe(1,1),w=y.attributes.uv;for(let R=0;R<w.count;R++)w.setX(R,.65+.35*w.getX(R));this.doorGlass=new mt(y,new Rn({map:v})),this.doorGlass.visible=!1,this.hudScene.add(this.doorGlass),this.sim.on((R,A)=>this.onEvent(R,A)),this.resize(),this.syncAll(0),this.snapCamera()}get player(){return this.sim.player}resize(){let t=this.renderer,e=t.domElement.clientWidth||window.innerWidth,n=t.domElement.clientHeight||window.innerHeight;this.camera.aspect=e/n,this.camera.fov=e<n?75:60;let s=!this.attract&&!this.arrived&&Ri[this.camIndex]==="cab"&&this.sim.vehicle.id!=="tractor";this.driverX=s?.5+Math.min(.13,n/e*.2):.5,s?this.camera.setViewOffset(e,n,(.5-this.driverX)*e,0,e,n):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.hudCam.left=0,this.hudCam.right=e,this.hudCam.top=n,this.hudCam.bottom=0,this.hudCam.updateProjectionMatrix();let r=n<500&&e>n,a=r?e*.28:Math.min(380,e*.42),o=a/4,c=!r&&e<700?82:10;this.mirrorFrame.scale.set(a+10,o+10,1),this.mirrorFrame.position.set(e/2,n-c-o/2,0),this.mirrorGlass.scale.set(a,o,1),this.mirrorGlass.position.set(e/2,n-c-o/2,.1),this.mirrorRect={w:a,h:o,top:c};let l=Math.min(170,e*.14),h=l/1.4;this.doorMirrorRect={x:e-l-22,y:n*.62-h/2,w:l,h},this.doorGlass.scale.set(l,h,1),this.doorGlass.position.set(e-l/2-22,n*.38,.1),this.doorGlass.visible=s}onEvent(t,e){let n=this.hud,s=this.audio,r=a=>Math.max(0,1-Math.abs(a.s-this.player.s)/40);switch(t){case"spawn":this.addMesh(e);break;case"despawn":this.removeMesh(e);break;case"points":n?.points(e.pts,e.label,e.detail),s?.chime(e.pts>0);break;case"toast":n?.toast(e.text,e.kind);break;case"horn":s?.horn(this.sim.vehicle.id);break;case"baa":s?.baa(r(e));break;case"moo":s?.moo(r(e));break;case"neigh":s?.neigh(r(e));break;case"crash":s?.crash(Math.min(1,e.closing/6)),this.shake=Math.max(this.shake,Math.min(1,e.closing/4));break;case"impact":s?.thud(Math.min(1,e.strength/5)),this.shake=Math.max(this.shake,Math.min(.8,e.strength/5));break;case"scrape":{let a=e.side==="left"?1:-1,o=this.road.toWorld(this.player.s,this.player.d+a*this.player.wid*.5);this.particles.emit(o,10,e.type===0?"#3f6b2a":"#8a8478",{spread:1.2,up:1.5,life:.9});break}case"bump":s?.bump(e.strength),this.shake=Math.max(this.shake,e.strength*.5);break;case"splash":{s?.splash(Math.min(1,e.speed/8));let a=this.road.toWorld(this.player.s,this.player.d);this.particles.emit(a,40+e.speed*12,"#cfe3ea",{spread:1+e.speed*.4,up:2+e.speed*.5,life:1.2,size:2});break}case"rattle":s?.rattle(e.speed),this.shake=Math.max(this.shake,.25);break;case"waveRequest":n?.prompt(e.prompt);break;case"waveDone":case"waveExpired":n?.prompt(null);break;case"playerWave":n?.wave(),s?.whoosh();break;case"npcYield":n?.toast(`The ${e.name} pulls into a passing place for you`,"info");break;case"npcHold":n?.toast(`The ${e.name} stops and waits for you`,"info");break;case"npcPullOver":n?.toast(`The ${e.name} pulls over to let you by`,"info");break;case"npcReverse":n?.toast(`The ${e.name} backs up to a passing place for you`,"info");break;case"standoff":n?.toast("Stand-off! Someone has to give way\u2026","warn"),s?.chime(!1);break;case"finish":this.arrived=!0,this.arriveT=0,this.arriveDecel=Math.max(4,this.player.v*this.player.v/20),this.world.village.arrived=!0,this.resize(),this.onOver?.(t,e,this.sim);break;case"fail":this.onOver?.(t,e,this.sim);break}}addMesh(t){let e=nf(t,this.region);e.rotation.order="YXZ",this.blobs&&uf(e,t.len,t.wid),this.scene.add(e),this.meshes.set(t,e),this.syncEntity(t,e,0)}removeMesh(t){let e=this.meshes.get(t);e&&this.scene.remove(e),this.meshes.delete(t)}badge(t,e){let n=e.userData.badge,s=t.waveT>0?"\u{1F44B}":t.shout>0?"\u{1F4A2}":null;if(!s){n&&(n.visible=!1);return}n||(n=new oi(new Fn({map:Kl(s),fog:!1})),n.scale.setScalar(.9),n.renderOrder=10,e.add(n),e.userData.badge=n),n.userData.emoji!==s&&(n.material.map=Kl(s),n.userData.emoji=s);let r=t.kind==="npc"?t.type==="tractor"||t.type==="tractorTrailer"||t.type==="motorhome"?3.8:t.type==="horse"?3.2:2.6:t.kind==="cow"?2.3:2.4;n.position.set(0,r+Math.sin(this.time*6)*.08,0),n.visible=!0}syncEntity(t,e,n){let s=this.road,r=s.toWorld(t.s,t.d),a=r.y,o=t.d-s.leftEdge(t.s),c=-s.rightEdge(t.s)-t.d;(o>.1||c>.1)&&(a=Math.max(t.d-s.leftBound(t.s),-s.rightBound(t.s)-t.d)>.6?Math.max(this.world.terrainHeight(r.x,r.z),a-.6):a+.05),e.position.set(r.x,a,r.z),e.rotation.y=r.theta+t.ang,t.kind==="npc"&&(e.rotation.x=-Math.atan(s.grade(t.s)*Math.cos(t.ang))),e.userData.animate?.(t,n,this.time),this.badge(t,e)}syncPlayer(t){let e=this.player,n=this.road.toWorld(e.s,e.d),s=this.playerMesh,r=0;e.onVerge&&(r+=Math.sin(this.time*31)*.012*Math.min(1,Math.abs(e.v)/4)),s.position.set(n.x,n.y+r,n.z),s.rotation.y=n.theta+e.ang;let a=-Math.atan(this.road.grade(e.s)*Math.cos(e.ang))+Wt(e.longAcc*.006,-.04,.04);s.rotation.x+=(a-s.rotation.x)*Math.min(1,t*8);let o=Wt(-e.latAcc*.01,-.06,.06);s.rotation.z+=(o-s.rotation.z)*Math.min(1,t*6),s.userData.animate?.({v:e.v,flashT:0,anim:0},t,this.time),this.playerWorld=n}syncAll(t){this.syncPlayer(t);for(let[e,n]of this.meshes)this.syncEntity(e,n,t)}cycleCamera(){return this.camIndex=(this.camIndex+1)%Ri.length,this.resize(),this.snapCamera(),Ri[this.camIndex]}snapCamera(){this.cam.s=this.player.s-8,this.cam.d=this.player.d,this.updateCamera(1,!0)}updateCamera(t,e=!1){let n=this.player,s=this.road,r=this.sim.vehicle,a=s.toWorld(n.s,n.d),o=a.theta+n.ang,c=Math.sin(o),l=Math.cos(o),h=this.attract?this.attractMode():Ri[this.camIndex],u=e?1:1-Math.exp(-t*5),d=new I,p=new I;if(h==="cab"){let g=-l,m=c,f=r.id==="tractor"?2.55:r.height*.82;d.set(a.x+g*r.width*.22+c*(r.id==="tractor"?-.6:.05),a.y+f,a.z+m*r.width*.22+l*(r.id==="tractor"?-.6:.05));let v=Math.min(1,Math.abs(n.v)/15),y=(Math.sin(n.s*1.1)+Math.sin(n.s*1.9+1.3)+.5*Math.sin(n.s*4.3))/2.5;this.headBob=e?0:pe(this.headBob||0,y*.05*v,1-Math.exp(-t*10)),this.headLean=e?0:pe(this.headLean||0,Wt(n.latAcc*.012,-.09,.09),1-Math.exp(-t*4)),d.x+=g*this.headLean,d.z+=m*this.headLean,d.y+=this.headBob,p.set(d.x+c*20,d.y-1.2,d.z+l*20),this.cam.pos.copy(d),this.cam.look.copy(p)}else{let g=h==="high"?13:5+r.length*.5,m=h==="high"?11:r.height+1.55+(r.id==="tractor"?.6:0),f=n.s-g*Math.cos(n.ang);this.cam.s=e?f:pe(this.cam.s,f,1-Math.exp(-t*6));let v=.4,y=Wt(n.d-Math.sin(n.ang)*g*.6,-s.rightBound(this.cam.s)+v,s.leftBound(this.cam.s)-v);this.cam.d=e?y:pe(this.cam.d,y,1-Math.exp(-t*4));let w=s.toWorld(this.cam.s,this.cam.d);d.set(w.x,Math.max(w.y,a.y)+m,w.z);let R=h==="high"?6:7;if(p.set(a.x+c*R,a.y+(h==="high"?0:r.height*.55),a.z+l*R),h==="orbit"){let A=this.time*.12;d.set(a.x+Math.cos(A)*11,a.y+4.5,a.z+Math.sin(A)*11),p.set(a.x,a.y+1,a.z)}this.cam.pos.lerp(d,e?1:u),this.cam.look.lerp(p,e?1:1-Math.exp(-t*8))}if(this.arrived){this.arriveT+=t;let g=Ie(0,3,this.arriveT),m=g*2.9,f=pe(5+r.length*.5,9.3,g),v=s.toWorld(n.s-f*Math.cos(m),n.d-f*Math.sin(m)),y=s.toWorld(n.s+2*g,n.d+4*g);this.cam.pos.set(v.x,Math.max(v.y,a.y)+pe(r.height+1.55,2.4,g),v.z),this.cam.look.set(y.x,y.y+pe(r.height*.55,1.6,g),y.z)}if(this.camera.position.copy(this.cam.pos),this.shake>.01){let g=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*g,this.camera.position.y+=(Math.random()-.5)*g,this.camera.position.z+=(Math.random()-.5)*g}if(this.camera.lookAt(this.cam.look),h==="cab"&&!this.arrived&&this.camera.rotateZ(Wt(-n.latAcc*.003,-.025,.025)),h==="chase"){let g=Math.min(1,Math.abs(n.v)/r.maxSpeed),m=e?0:Wt(-n.latAcc*.004,-.03,.03)+Math.sin(this.time*1.7)*.004*g;this.camRoll=pe(this.camRoll||0,m,e?1:1-Math.exp(-t*3)),this.camera.rotateZ(this.camRoll)}this.sun.position.set(a.x+this.sunDir.x*150,a.y+this.sunDir.y*150,a.z+this.sunDir.z*150),this.sun.target.position.set(a.x+c*12,a.y,a.z+l*12);let x=r.height+.25;this.mirrorCam.position.set(a.x-c*(r.length*.2),a.y+x,a.z-l*(r.length*.2)),this.mirrorCam.lookAt(a.x-c*30,a.y+x-1.2,a.z-l*30)}attractMode(){return Math.floor(this.time/14)%3===2?"orbit":"chase"}update(t,e){t=Math.min(t,.1),this.time+=t;let n=this.sim;if(!n.over){this.acc+=t;let r=!0;for(;this.acc>=lh;){let a=this.auto?Fd(n):{...e};if(r||(a.horn=!1,a.wave=!1),n.step(lh,a),r=!1,this.acc-=lh,n.over)break}}if(this.arrived&&this.player.v>0){let r=this.player;r.v=Math.max(0,r.v-this.arriveDecel*t),r.s=Math.min(r.s+r.v*t,this.road.length-8)}if(this.syncAll(t),this.shake=Math.max(0,this.shake-t*2.5),this.updateCamera(t),this.world.update(t,this.camera,this.player.s),n.health<35&&Math.random()<t*(40-n.health)*.15){let r=this.road.toWorld(this.player.s+this.player.len*.35,this.player.d);r.y+=1,this.particles.emit(r,1,n.health<15?"#333333":"#9a9a9a",{spread:.3,up:.8,life:2.2,gravity:-.6,size:.4})}let s=Math.abs(this.player.v);if(s>5){let r=this.region.weather!=="sunny";for(this.sprayAcc=(this.sprayAcc||0)+t*(s-5)*(r?3:.5);this.sprayAcc>=1;){this.sprayAcc-=1;let a=Math.random()<.5?1:-1,o=this.road.toWorld(this.player.s-Math.sign(this.player.v)*this.player.len*.45,this.player.d+a*this.player.wid*.4);this.particles.emit(o,1,r?"#c9d3d8":"#b8ad92",{spread:.5,up:r?1.2:.5,life:r?.6:1,gravity:r?6:-.2,size:.3})}}if(this.particles.update(t),this.audio&&!this.attract){let r=this.player;this.audio.engine(Math.abs(r.v)/n.vehicle.maxSpeed,(e?.throttle||0)+(e?.brake&&r.v<.2?e.brake:0),n.vehicle.id,n.over),this.audio.scrape(n.over?0:n.scrapeLevel,n.scrapeType);let a={sheep:1/0,cow:1/0,horse:1/0,inCab:Ri[this.camIndex]==="cab"};for(let o of this.sim.entities){let c=o.kind==="npc"&&o.type==="horse"?"horse":o.kind;c in a&&(a[c]=Math.min(a[c],Math.abs(o.s-r.s)))}this.audio.ambience(t,this.region.id,a);for(let o of this.world.critterEvents.splice(0))this.audio.critter(o)}this.hud&&!this.attract&&this.hud.update(n,this)}render(){let t=this.renderer;this.frame=(this.frame||0)+1,this.mirrorOn&&!this.attract&&Ri[this.camIndex]!=="high"&&this.frame%2===0&&(this.playerMesh.visible=!1,t.setRenderTarget(this.mirrorRT),t.render(this.scene,this.mirrorCam),t.setRenderTarget(null),this.playerMesh.visible=!0),this.playerMesh.visible=Ri[this.camIndex]!=="cab"||this.attract||this.arrived,t.autoClear=!0,t.render(this.scene,this.camera),this.mirrorOn&&!this.attract&&Ri[this.camIndex]!=="high"&&(t.autoClear=!1,t.clearDepth(),t.render(this.hudScene,this.hudCam),t.autoClear=!0),this.playerMesh.visible=!0}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.mirrorRT.dispose(),this.envRT.dispose(),this.renderer.renderLists.dispose()}};var is=!1;function on(i,t,e,n,s,r,a=1){i.beginPath(),i.arc(t,e,n,0,2*Math.PI),s&&(i.fillStyle=s,i.fill()),r&&(i.lineWidth=a,i.strokeStyle=r,i.stroke())}function Re(i,t,e,n,s,r,a){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.lineWidth=a,i.strokeStyle=r,i.stroke()}function df(i,t,e,n,s,r){i.save(),i.translate(t,e),on(i,0,0,74,null,"#c3c8cb",4),on(i,0,0,70,"#0b1215","#6e797a",4),on(i,0,0,65,null,"#32393a",2),i.fillStyle=is?"#ffcf86":"#f4efd6",i.textAlign="center",i.font="bold 10px Arial";let a=l=>(.78+1.44*l)*Math.PI,o=s===100?40:32;for(let l=0;l<=o;l++){let h=a(l/o),u=Math.cos(h),d=Math.sin(h),p=l%4===0?49:54;Re(i,u*p,d*p,u*59,d*59,l>o-4&&s===80?"#ea9953":is?"#ffcf86":"#ecf2dc",l%4===0?2.5:1),l%4===0&&i.fillText(Math.round(l*s/o),u*39,d*39+3)}let c=a(Math.min(n/s,1));Re(i,0,0,Math.cos(c)*54,Math.sin(c)*54,"#ff6f3b",3),on(i,0,0,7,"#676c70"),i.fillText(r,0,31),i.restore()}function uh(i,t,e,n){i.beginPath(),i.roundRect(t-n/2,e,n,40,6),i.fillStyle="#0a1012",i.fill(),i.strokeStyle="#52595a",i.lineWidth=2,i.stroke();for(let s=0;s<5;s++)Re(i,t-n/2+5,e+6+s*7,t+n/2-5,e+6+s*7,"#393f40",3);Re(i,t-10,e+20,t+10,e+20,"#9a9b91",4)}function Yv(i,t,e,n,s,r){let a=e-t,o=i.createLinearGradient(0,-174,0,-143);o.addColorStop(0,"#d7e0de"),o.addColorStop(.22,r),o.addColorStop(1,"#13191a"),i.fillStyle=o,i.beginPath(),i.moveTo(t,-125),i.quadraticCurveTo(s-a*.32,-173,s,-171),i.quadraticCurveTo(s+a*.37,-171,e,-119),i.lineTo(e,0),i.lineTo(t,0),i.fill();for(let c of[-1,1]){let l=c>0,h=l?e:t,u=Math.min(a*(l?.15:.04),l?185:54),d=l?60:28,p=h-c*u,x=h+c*18,g=i.createLinearGradient(p,n,p+c*d,n-10);g.addColorStop(0,"#363c3f"),g.addColorStop(1,"#181d20"),Re(i,p,n,x,-113,"#090e10",d+12),Re(i,p,n,x,-113,g,d),Re(i,p-c*(d/2-2),n,x-c*(d/2-2),-113,"#52595b",3)}}function $v(i,t,e,n,s){let r=e-t,a=n.region.weather==="drizzle"?n.time%2.5:9,o=a<1.1?Math.sin(a/1.1*Math.PI):0,c=Math.min(r*.3,330),l=Math.PI+.05+o*1.45,h=[t+r*.3,t+r*.66].map(u=>s(u,-184));n.wipe={sweep:o,angle:l,pivots:h,len:c*s.scale};for(let u of[t+r*.3,t+r*.66]){let d=Math.PI+.05+o*1.45,p=u+Math.cos(d)*c,x=-184+Math.sin(d)*c*.75;Re(i,u,-184,p,x,"#121517",7),Re(i,u,-184,p,x,"#3a3f42",2),on(i,u,-184,7,"#121517")}}function Zv(i,t,e,n,s){let r=n.drops||=[];if(n.region.weather==="drizzle"&&n.player.v>-1){let o=Math.min(4,Math.round(s*(14+Math.abs(n.player.v)*1.2)+Math.random()*.6));for(let c=0;c<o&&r.length<260;c++)r.push({x:Math.random()*t,y:Math.random()*e*.8,r:1.5+Math.random()*3})}let a=n.wipe;if(a&&a.sweep>0)for(let o=r.length-1;o>=0;o--){let c=r[o];for(let l of a.pivots){let h=c.x-l.x,u=(c.y-l.y)/.75;if(h*h+u*u>a.len*a.len)continue;let d=Math.atan2(u,h);if(d<0&&(d+=Math.PI*2),d>=Math.PI&&d<=a.angle){r.splice(o,1);break}}}for(let o of r)i.fillStyle="rgba(225,235,245,0.32)",i.beginPath(),i.arc(o.x,o.y,o.r,0,Math.PI*2),i.fill(),i.fillStyle="rgba(40,50,60,0.25)",i.beginPath(),i.arc(o.x,o.y+o.r*.35,o.r*.7,0,Math.PI),i.fill()}function Jv(i,t,e,n){let s=n.mirrorRect,r=Math.max(4,s.top-2),a=Math.max(r+30,e*.14),o=i.createLinearGradient(0,0,0,a);o.addColorStop(0,"#4b4741"),o.addColorStop(1,"#2c2a27"),i.fillStyle=o,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.closePath(),i.fill(),is&&(i.fillStyle="rgba(6,8,18,0.55)",i.fill()),i.strokeStyle="#1b1a18",i.lineWidth=3,i.beginPath(),i.moveTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.stroke();for(let[c,l]of[[.06,.36],[.64,.94]])i.fillStyle="#3a3733",i.beginPath(),i.roundRect(t*c,r+2,t*(l-c),Math.max(8,(a-r)*.35),6),i.fill();i.fillStyle="#1c1d1e",i.beginPath(),i.roundRect(t/2-14,0,28,s.top+2,4),i.fill()}var Ci=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.round(Math.min(255,s*t));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`};function Kv(i,t){let e=t.length,n=r=>[(t[r][0]+t[(r+1)%e][0])/2,(t[r][1]+t[(r+1)%e][1])/2],s=n(e-1);i.beginPath(),i.moveTo(s[0],s[1]);for(let r=0;r<e;r++){let a=n(r);i.quadraticCurveTo(t[r][0],t[r][1],a[0],a[1])}i.closePath()}function Ro(i,t,e){i.fillStyle=e,i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()}function jv(i,t){let e=-t*3.6,n=is?.5:1,s=Ci("#6b4a35",n),r=Ci("#8d654b",n),a=Ci("#47301f",n),o=Ci("#2c1d13",n),c=Ci("#2f3f55",n),l=Ci("#43597a",n),h=Ci("#1c2634",n);for(let u of[-1,1]){let d=u*.72+e,p=Math.sin(d)*Xn,x=pf-Math.cos(d)*Xn,g=Math.cos(d),m=Math.sin(d),f=(nt,U)=>[p+nt*g-U*m,x+nt*m+U*g],[v,y]=f(u*36,26),w=u*250,R=330-y,A=Math.hypot(w,R),E=-R/A,L=w/A,M=(nt,U,B,Y,rt=0)=>{let at=(et,dt,ht)=>[v+w*et+E*(ht*dt+rt),y+R*et+L*(ht*dt+rt)];return[at(B,nt,1),at(Y,U,1),at(Y,U,-1),at(B,nt,-1)]};Ro(i,M(25,32,-.06,.16),a),Ro(i,M(36,60,.12,1.05),c),Ro(i,M(9,15,.22,1.05,-u*20),l),Ro(i,M(38,40,.11,.2),h),i.strokeStyle=Ci("#121820",n),i.lineWidth=2,i.beginPath();let[S,D]=M(38,40,.2,.2);i.moveTo(S[0],S[1]),i.lineTo(D[0],D[1]),i.stroke(),i.save(),i.translate(p,x),i.rotate(d),i.lineCap="round",Re(i,u*24,20,u*62,25,o,18),Re(i,u*24,20,u*62,25,a,14),Re(i,u*36,19,u*58,22,s,5),Kv(i,[[u*52,40],[u*10,46],[-u*30,14],[-u*42,-6],[-u*36,-14],[u*32,-14],[u*42,-6],[u*56,18]]),i.fillStyle=s,i.fill(),i.strokeStyle=o,i.lineWidth=2,i.stroke();let G=i.createLinearGradient(0,-8,0,-27);G.addColorStop(0,s),G.addColorStop(1,a);for(let nt=0;nt<4;nt++){let U=-u*29+u*nt*19;i.fillStyle=G,i.beginPath(),i.roundRect(U-8.5,-27,17,22,[3,3,8,8]),i.fill(),i.strokeStyle=o,i.lineWidth=1.5,i.stroke(),i.fillStyle=r,i.beginPath(),i.ellipse(U,-9,8,4.5,0,0,Math.PI*2),i.fill()}i.fillStyle=r,i.globalAlpha=.7,i.beginPath(),i.ellipse(u*2,10,26,10,u*.5,0,Math.PI*2),i.fill(),i.globalAlpha=1,i.setLineDash([4,4]),Re(i,u*34,36,u*4,-4,o,1.5),i.setLineDash([]),i.lineCap="butt",i.restore()}}function Qv(i,t){i.fillStyle="#1d2022",i.beginPath(),i.moveTo(t-120,10),i.lineTo(t-70,-250),i.lineTo(t+30,-290),i.lineTo(t+30,10),i.fill(),Re(i,t-70,-250,t+30,-290,"#55595b",6),i.fillStyle="#2c3033",i.beginPath(),i.moveTo(t-100,10),i.lineTo(t-62,-200),i.lineTo(t+30,-232),i.lineTo(t+30,10),i.fill(),Re(i,t-80,-120,t-20,-136,"#7d8285",10)}function ff(i,t,e,n,s,r){i.save(),i.translate(t,e),on(i,0,0,29,"#0b1215","#c3c8cb",3),i.fillStyle="#f4efd6",i.font="bold 8px Arial",i.textAlign="center";for(let o=0;o<=4;o++){let c=(.8+.4*(o/4))*Math.PI;Re(i,Math.cos(c)*20,Math.sin(c)*20,Math.cos(c)*25,Math.sin(c)*25,o===r?"#ea9953":"#ecf2dc",1.5)}i.fillText(s,0,14);let a=(.8+.4*Math.min(1,Math.max(0,n)))*Math.PI;Re(i,0,0,Math.cos(a)*22,Math.sin(a)*22,"#ff6f3b",2.5),on(i,0,0,4,"#676c70"),i.restore()}function t_(i,t,e){i.fillStyle="#0d1214",i.beginPath(),i.roundRect(t-92,e,184,30,5),i.fill(),i.strokeStyle="#4c5254",i.lineWidth=2,i.stroke(),i.fillStyle="#2a1d0c",i.fillRect(t-40,e+6,80,18),i.fillStyle="#ffb347",i.font="bold 13px monospace",i.textAlign="center",i.fillText("FM 93.5",t,e+20);for(let n of[-1,1])on(i,t+n*66,e+15,10,"#272d30","#8a9092",2)}function e_(i,t,e,n){for(let s=0;s<n;s++)i.fillStyle="#0f1416",i.beginPath(),i.roundRect(t+s*30,e,22,30,4),i.fill(),i.fillStyle="#2b3235",i.beginPath(),i.roundRect(t+s*30+3,e+3+s%2*10,16,14,3),i.fill()}function dh(i,t){is&&(i.shadowColor="rgba(255,170,80,0.85)",i.shadowBlur=14),t(),i.shadowBlur=0}var Xn=250,pf=62;function n_(i,t,e,n){let s=n.sim,r=s.player,a=Math.abs(r.v)*2.23694,o=Math.min(e/740,t/1160),c=-t*n.driverX/o,l=c+t/o,h=s.vehicle.id!=="tractor";is=!!n.region.atDusk;let u=h?Math.max(c+165,-403):0;i.save(),i.translate(t*n.driverX,e+Math.min(5,r.longAcc)*o*.8-(n.headBob||0)*600*o),i.scale(o,o),h&&Yv(i,c,l,-e/o-24,u,n.colour);let d=t*n.driverX,p=e+Math.min(5,r.longAcc)*o*.8-(n.headBob||0)*600*o,x=Object.assign((f,v)=>({x:d+f*o,y:p+v*o}),{scale:o});h&&$v(i,c,l,n,x);let g=i.createLinearGradient(0,-173,0,-10);if(g.addColorStop(0,"#414749"),g.addColorStop(.36,"#202427"),g.addColorStop(1,"#0a0f10"),i.fillStyle=g,i.beginPath(),i.moveTo(c,10),i.lineTo(c,-124),i.quadraticCurveTo(u,-178,l,-124),i.lineTo(l,10),i.fill(),is&&(i.fillStyle="rgba(6,8,18,0.5)",i.fill()),Re(i,c,-70,l,-70,"#898678",4),h&&(i.beginPath(),i.moveTo(c,-124),i.quadraticCurveTo(u,-178,l,-124),i.lineWidth=9,i.strokeStyle=n.colour,i.stroke(),Qv(i,l)),h){for(let f of[-1,1])uh(i,u+f*81,-127,109);i.fillStyle="#12181a",i.beginPath(),i.roundRect(u-17,-125,34,36,6),i.fill(),i.beginPath(),i.moveTo(u,-118),i.lineTo(u+11,-99),i.lineTo(u-11,-99),i.closePath(),i.strokeStyle="#e65846",i.lineWidth=3,i.stroke(),dh(i,()=>t_(i,u,-86)),i.fillStyle="#080e10",i.beginPath(),i.roundRect(u-130,-57,260,60,8),i.fill();for(let f of[-1,1]){let v=u+f*100;on(i,v,-26,18,"#262d30","#707572",3),Re(i,v,-41,v,-33,"#efcf8e",2)}i.fillStyle="#182824",i.fillRect(u-66,-43,132,34),i.fillStyle="#ffc879",i.font="bold 18px monospace",i.textAlign="center",i.fillText(Math.floor(s.time/60)+":"+String(Math.floor(s.time%60)).padStart(2,"0"),u,-20)}else uh(i,-319,-124,110);uh(i,Math.min(360,l-60),-124,96),i.fillStyle="#14191a",i.beginPath(),i.roundRect(-206,-187,412,240,69),i.fill(),dh(i,()=>{df(i,-88,-100,a,80,"MPH"),df(i,88,-100,s.health,100,"CAR %")});let m=Math.min(1,r.s/s.road.length);dh(i,()=>{ff(i,-252,-112,.85-.5*m,"FUEL",0),ff(i,252,-112,Math.min(.5,s.time/60),"TEMP",4)}),h&&e_(i,Math.min(300,l-150),-66,4),i.textAlign="center",i.fillStyle="#ffcf70",i.font="bold 18px monospace",i.fillText(r.v<-.2?"R":r.v>.2?"D":"N",0,-118),i.save(),i.translate(0,pf),i.rotate(-r.steer*3.6),on(i,0,0,Xn,null,"#0c0b0a",50),on(i,0,0,Xn,null,"#2b2420",40),on(i,0,0,Xn+8,null,"#3d342e",10),i.setLineDash([9,7]),on(i,0,0,Xn-6,null,"#6b5a4c",2),i.setLineDash([]),Re(i,0,-Xn-18,0,-Xn+16,"#e4b968",8);for(let f of[-1,1])Re(i,f*(Xn-4),-34,0,0,"#0b0f10",46),Re(i,f*(Xn-20),-36,0,0,"#72787a",5);on(i,0,0,76,"#202526","#101617",6),on(i,0,-17,21,"#15191a","#888f91",2),i.restore(),jv(i,r.steer),i.restore()}function mf(i,t){let e=t.camIndex===1&&!t.arrived&&!t.attract;if(i.hidden=!e,!e)return;let n=innerWidth,s=innerHeight,r=Math.min(1.5,devicePixelRatio);(i.width!==Math.round(n*r)||i.height!==Math.round(s*r))&&(i.width=Math.round(n*r),i.height=Math.round(s*r));let a=i.getContext("2d");a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,s);let o=performance.now(),c=Math.min(.1,(o-(t.dropT||o))/1e3);t.dropT=o,t.sim.vehicle.id!=="tractor"&&Zv(a,n,s,t,c),t.sim.vehicle.id!=="tractor"&&Jv(a,n,s,t),n_(a,n,s,t),t.doorGlass.visible&&t.mirrorOn&&i_(a,n,t.doorMirrorRect,t.colour)}function i_(i,t,e,n){i.fillStyle="#1b1f21",i.beginPath(),i.moveTo(e.x+e.w,e.y+e.h*.55),i.lineTo(t,e.y+e.h*.4),i.lineTo(t,e.y+e.h*.95),i.lineTo(e.x+e.w,e.y+e.h*.85),i.fill(),i.fillStyle=n,i.beginPath(),i.roundRect(e.x-9,e.y-9,e.w+18,e.h+18,14),i.fill(),i.globalCompositeOperation="destination-out",i.beginPath(),i.roundRect(e.x,e.y,e.w,e.h,8),i.fill(),i.globalCompositeOperation="source-over"}var Me=i=>document.getElementById(i),Qs=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Po=class{constructor(){this.root=Me("hud"),this.instruments=Me("instruments"),this.el={score:Me("hud-score"),streak:Me("hud-streak"),speed:Me("hud-speed"),gear:Me("hud-gear"),advisory:Me("hud-advisory"),health:Me("hud-health"),healthPct:Me("hud-health-pct"),dest:Me("hud-dest"),bar:Me("hud-progress-fill"),car:Me("hud-progress-car"),dist:Me("hud-dist"),time:Me("hud-time"),toasts:Me("toasts"),hint:Me("hint"),hintIcon:Me("hint-icon"),hintText:Me("hint-text"),prompt:Me("prompt"),promptText:Me("prompt-text"),promptBar:Me("prompt-bar"),hand:Me("wave-hand"),banner:Me("banner"),map:Me("minimap"),cam:Me("hud-cam")},this.ctx=this.el.map.getContext("2d"),this.hintsOn=!0,this.last={},this.frame=0}show(t){this.root.hidden=!t}reset(t){this.el.toasts.innerHTML="",this.prompt(null),this.el.dest.textContent=t.region.destination,this.last={},this.banner(t.region.title,t.region.goal)}set(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}banner(t,e){let n=this.el.banner;n.innerHTML='<div class="banner-title"></div><div class="banner-sub"></div>',n.firstChild.textContent=t,n.lastChild.textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}update(t,e){this.frame++,mf(this.instruments,e);let n=t.player,s=Math.round(Math.abs(n.v)*2.23694);this.set("score",this.el.score,t.score.total.toLocaleString("en-GB")),this.set("streak",this.el.streak,`Courtesy \xD7${(t.score.mult*t.score.streakMult).toFixed(2)}`),this.set("speed",this.el.speed,String(s)),this.set("gear",this.el.gear,n.v<-.2?"R":Math.abs(n.v)<.2?"N":"D");let r=Math.round(t.advisory*2.23694/5)*5;this.set("adv",this.el.advisory,`Sensible: ${r} mph`);let a=Math.abs(n.v)>t.advisory*1.12+1.5;this.last.over!==a&&(this.last.over=a,this.el.speed.parentElement.classList.toggle("over",a));let o=Math.round(t.health);this.last.hp!==o&&(this.last.hp=o,this.el.health.style.width=`${o}%`,this.el.health.style.background=o>60?"var(--good)":o>30?"var(--warn)":"var(--bad)",this.el.healthPct.textContent=`${o}%`);let c=Math.min(1,n.s/t.road.finishS);this.el.bar.style.width=`${c*100}%`,this.el.car.style.left=`${c*100}%`;let l=Math.max(0,t.road.finishS-n.s);this.set("dist",this.el.dist,l>400?`${(l/1609).toFixed(1)} mi to go`:`${Math.round(l/.9144)} yds to go`),this.set("time",this.el.time,`${Qs(t.time)} / ${Qs(t.region.targetTime)}`),this.last.late!==t.time>t.region.targetTime&&(this.last.late=t.time>t.region.targetTime,this.el.time.classList.toggle("late",this.last.late));let h=this.hintsOn?t.currentHint():null,u=h?h.text:"";if(this.last.hint!==u&&(this.last.hint=u,this.el.hint.classList.toggle("show",!!h),this.el.hint.classList.toggle("urgent",!!h?.urgent),h&&(this.el.hintIcon.textContent=h.icon||"\u2139\uFE0F",this.el.hintText.textContent=h.text)),t.waveWindow){let d=Math.max(0,t.waveWindow.until-t.time)/4.5;this.el.promptBar.style.transform=`scaleX(${d})`}this.drawMap(t,e)}points(t,e,n){this.toast(`${e}${n?" "+n:""}`,t>=0?"good":"bad",t)}toast(t,e="info",n=null){let s=this.el.toasts,r=document.createElement("div");if(r.className=`toast ${e}`,n!==null){let o=document.createElement("b");o.textContent=(n>0?"+":"")+n,r.appendChild(o)}let a=document.createElement("span");for(a.textContent=t,r.appendChild(a),s.prepend(r);s.children.length>5;)s.lastChild.remove();setTimeout(()=>r.classList.add("out"),e==="info"?3600:2600),setTimeout(()=>r.remove(),e==="info"?4200:3200)}prompt(t){let e=this.el.prompt;if(!t){e.classList.remove("show");return}this.el.promptText.textContent=t,this.el.promptBar.style.transform="scaleX(1)",e.classList.add("show")}wave(){let t=this.el.hand;t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}camLabel(t){let e=this.el.cam;e.textContent={chase:"Chase cam",cab:"Driver\u2019s seat",high:"High cam"}[t]||t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}drawMap(t,e){if(this.frame%2)return;let n=this.el.map,s=Math.min(2,window.devicePixelRatio||1),r=n.clientWidth,a=n.clientHeight;if(!r)return;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));let o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a);let c=t.road,l=t.player,h=c.toWorld(l.s,l.d),u=h.theta+l.ang,d=Math.sin(u),p=Math.cos(u),x=75,g=a*.5/x,m=r/2,f=a*.68,v=(E,L)=>{let M=E-h.x,S=L-h.z,D=M*d+S*p,G=-M*p+S*d;return[m+G*g,f-D*g]},y={},w=E=>{let L=[];for(let M=l.s-x*.6;M<=l.s+x*1.3;M+=2){if(M<0||M>c.length)continue;let S=E>0?c.leftEdge(M):-c.rightEdge(M);c.toWorld(M,S,y),L.push(v(y.x,y.z))}return L},R=w(1),A=w(-1);o.beginPath(),R.forEach(([E,L],M)=>M?o.lineTo(E,L):o.moveTo(E,L));for(let E=A.length-1;E>=0;E--)o.lineTo(A[E][0],A[E][1]);o.closePath(),o.fillStyle="rgba(70,70,74,0.95)",o.strokeStyle="rgba(255,255,255,0.35)",o.lineWidth=3,o.stroke(),o.fill(),o.font="700 9px Overpass, sans-serif",o.textAlign="center",o.textBaseline="middle";for(let E of c.passingPlaces){if(E.mid<l.s-x*.6||E.mid>l.s+x*1.3)continue;c.toWorld(E.mid,E.side*(c.baseHalf(E.mid)+E.extra*1.6),y);let[L,M]=v(y.x,y.z);o.fillStyle="#ffffff",o.beginPath(),o.moveTo(L,M-6),o.lineTo(L+6,M),o.lineTo(L,M+6),o.lineTo(L-6,M),o.closePath(),o.fill(),o.fillStyle="#111",o.fillText("P",L,M+.5)}for(let E of t.entities){if(Math.abs(E.s-l.s)>x*1.3)continue;c.toWorld(E.s,E.d,y);let[L,M]=v(y.x,y.z),S=E.kind==="npc"?E.category==="vehicle"?"#ff6b4a":"#ffd23f":E.kind==="sheep"?"#f4f1e8":E.kind==="cow"?"#c98b5a":E.kind==="person"?"#ffd23f":"#bbbbbb",D=E.kind==="npc"&&E.category==="vehicle"?3.6:2.4;o.fillStyle=S,o.beginPath(),o.arc(L,M,D,0,Math.PI*2),o.fill()}o.save(),o.translate(m,f),o.fillStyle="#4ad66d",o.strokeStyle="#0b2a14",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,6),o.lineTo(0,3),o.lineTo(-5,6),o.closePath(),o.fill(),o.stroke(),o.restore()}};var gf={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"handbrake",KeyH:"horn",KeyT:"wave",KeyC:"camera",KeyV:"mirror",KeyM:"mute",KeyP:"pause",Escape:"pause",KeyJ:"hints"},Lo=["horn","wave","camera","mirror","mute","pause","hints"],Io=class{constructor(){this.held=new Set,this.edges=new Set,this.touch=new Set,this.steerAxis=0,this.enabled=!0,window.addEventListener("keydown",t=>{let e=gf[t.code];e&&(t.target&&/input|textarea|select/i.test(t.target.tagName)||(t.preventDefault(),!this.held.has(e)&&Lo.includes(e)&&this.edges.add(e),this.held.add(e)))}),window.addEventListener("keyup",t=>{let e=gf[t.code];e&&this.held.delete(e)}),window.addEventListener("blur",()=>this.held.clear())}bindTouch(t){let e=new Map,n=()=>{this.touch=new Set(e.values());for(let r of t.querySelectorAll("[data-act]"))r.classList.toggle("down",this.touch.has(r.dataset.act))};t.addEventListener("pointerdown",r=>{let a=r.target.closest?.("[data-act]");if(!a)return;r.preventDefault(),a.setPointerCapture?.(r.pointerId);let o=a.dataset.act;Lo.includes(o)&&this.edges.add(o),e.set(r.pointerId,o),n()}),t.addEventListener("pointermove",r=>{let a=e.get(r.pointerId);if(!a||Lo.includes(a))return;let o=document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")?.dataset.act;o&&o!==a&&!Lo.includes(o)&&(e.set(r.pointerId,o),n())});let s=r=>e.delete(r.pointerId)&&n();for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,s);t.addEventListener("touchstart",r=>r.target.closest?.("[data-act]")&&r.preventDefault(),{passive:!1});for(let r of["contextmenu","selectstart"])t.addEventListener(r,a=>a.preventDefault());window.addEventListener("blur",()=>{e.clear(),n()})}is(t){return this.held.has(t)||this.touch.has(t)}read(){let t=(this.is("left")?1:0)-(this.is("right")?1:0),e=this.is("up")?1:0,n=this.is("down")?1:0,s=this.is("handbrake"),r=[];try{r=navigator.getGamepads?navigator.getGamepads():[]}catch{r=[]}for(let o of r){if(!o)continue;let c=o.axes[0]||0;Math.abs(c)>.15&&(t=-c);let l=o.buttons[7]?.value||0,h=o.buttons[6]?.value||0;l>.05&&(e=l),h>.05&&(n=h),o.buttons[0]?.pressed&&(s=!0);let u={2:"horn",3:"wave",4:"camera",9:"pause"};for(let[d,p]of Object.entries(u)){let x=o.buttons[d]?.pressed,g="gp"+d;x&&!this.held.has(g)&&this.edges.add(p),x?this.held.add(g):this.held.delete(g)}}let a={steer:t,throttle:e,brake:n,handbrake:s,horn:this.edges.has("horn"),wave:this.edges.has("wave"),camera:this.edges.has("camera"),mirror:this.edges.has("mirror"),mute:this.edges.has("mute"),pause:this.edges.has("pause"),hints:this.edges.has("hints")};return this.edges.clear(),a}};var Do=class{constructor(){this.ctx=null,this.muted=!1,this.volume=.7,this.birdT=2,this.callT=6}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;let n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);let s=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,s,e.sampleRate);let r=this.noiseBuf.getChannelData(0),a=0;for(let o=0;o<s;o++){let c=Math.random()*2-1;a=.98*a+.02*c,r[o]=c*.6+a*3}this.engOsc1=e.createOscillator(),this.engOsc2=e.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.chug=e.createGain(),this.chug.gain.value=1,this.chugLfo=e.createOscillator(),this.chugDepth=e.createGain(),this.chugDepth.gain.value=0,this.chugLfo.connect(this.chugDepth).connect(this.chug.gain),this.engOsc1.connect(this.engFilter),this.engOsc2.connect(this.engFilter),this.engFilter.connect(this.chug).connect(this.engGain).connect(this.master),this.engOsc1.start(),this.engOsc2.start(),this.chugLfo.start(),this.scrapeLeaves=this.loopNoise("highpass",2400,.7),this.scrapeStone=this.loopNoise("bandpass",700,1.5),this.windLoop=this.loopNoise("lowpass",380,.5),this.rainLoop=this.loopNoise("highpass",5e3,.4)}loopNoise(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let a=s.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;let o=s.createGain();return o.gain.value=0,r.connect(a).connect(o).connect(this.master),r.start(),{g:o,f:a}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}get t(){return this.ctx.currentTime}engine(t,e,n,s){if(!this.ctx)return;let r=this.t,a;if(n==="tractor")a=32+t*38+e*6,this.chugLfo.frequency.setTargetAtTime(a/2,r,.1),this.chugDepth.gain.setTargetAtTime(.55,r,.1);else{let l=Math.min(4,Math.floor(t*5*1.15));a=46+(t*5*1.15-l)*62+l*7+e*8,this.chugDepth.gain.setTargetAtTime(.08,r,.1),this.chugLfo.frequency.setTargetAtTime(a/2,r,.1)}this.engOsc1.frequency.setTargetAtTime(a,r,.06),this.engOsc2.frequency.setTargetAtTime(a*.501,r,.06),this.engFilter.frequency.setTargetAtTime(260+e*900+t*500,r,.08);let o=s?0:(n==="tractor"?.09:.05)+e*.03+t*.03;this.engGain.gain.setTargetAtTime(o,r,.1)}quiet(){if(!this.ctx)return;let t=this.t;for(let e of[this.engGain,this.scrapeLeaves.g,this.scrapeStone.g,this.windLoop.g,this.rainLoop.g])e.gain.setTargetAtTime(0,t,.05)}scrape(t,e){if(!this.ctx)return;let n=this.t,s=e===1||e===3;this.scrapeLeaves.g.gain.setTargetAtTime(s?0:t*.35,n,.05),this.scrapeStone.g.gain.setTargetAtTime(s?t*.5:0,n,.05)}ambience(t,e,{sheep:n=1/0,cow:s=1/0,horse:r=1/0,inCab:a=!1}={}){if(!this.ctx)return;let o=this.t;this.gust=(this.gust??.5)+(Math.random()-.5)*t*.8,this.gust=Math.min(1,Math.max(0,this.gust+(.5-this.gust)*t*.05));let c=e==="scotland"?.12:e==="wales"?.08:.04;this.windLoop.g.gain.setTargetAtTime(c*(.5+this.gust),o,.4),this.windLoop.f.frequency.setTargetAtTime(260+this.gust*520,o,.4);let l=e==="wales";if(this.rainLoop.g.gain.setTargetAtTime(l?a?.075:.05:0,o,.5),l)for(this.dropT=(this.dropT??0)-t;this.dropT<0;)this.dropT+=(a?.03:.1)*(.3+Math.random()*1.4),this.noise(.018,a?.05:.015,"bandpass",2500+Math.random()*3500,3,Math.random()*.02);if(this.birdT-=t,this.birdT<0&&(this.birdT=e==="england"?.6+Math.random()*2.5:3+Math.random()*6,e==="scotland"?this.curlew():Math.random()<.4?this.song():this.chirp()),this.callT-=t,this.callT<0){let h=Math.min(n,s,r);if(this.callT=1.5+Math.random()*3.5,h<45){let u=1-h/45;h===n?this.baa(.2+.6*u):h===s?this.moo(.2+.6*u):this.neigh(.2+.5*u)}}}song(){let t=1500+Math.random()*700,e=4+Math.floor(Math.random()*4),n=0;for(let s=0;s<e;s++){let r=t*(1+Math.floor(Math.random()*5)*.12),a=s<e-2?.12+Math.random()*.1:.05;this.tone("sine",r,a,.022,{attack:.02,glideTo:r*(.92+Math.random()*.2),vibrato:25,vibRate:30,delay:n}),n+=a+.03}}critter(t){if(this.ctx){if(t==="bird"||t==="crow"||t==="pheasant")for(let e=0;e<6;e++)this.noise(.04,t==="bird"?.025:.04,"bandpass",t==="bird"?1800:900,1.2,e*.06);if(t==="crow")for(let e=0;e<2;e++)this.tone("sawtooth",620,.22,.03,{attack:.01,filter:["bandpass",1100,4],glideTo:470,delay:.15+e*.32});else if(t==="pheasant")for(let e=0;e<2;e++)this.tone("square",900,.12,.03,{attack:.005,filter:["bandpass",1400,5],glideTo:700,delay:e*.18})}}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}tone(t,e,n,s,{attack:r=.01,filter:a=null,glideTo:o=null,vibrato:c=0,vibRate:l=6,delay:h=0}={}){if(!this.ctx)return;let u=this.ctx,d=this.t+h,p=u.createOscillator();p.type=t,p.frequency.setValueAtTime(e,d),o&&p.frequency.exponentialRampToValueAtTime(o,d+n);let x=u.createGain(),g=p;if(a){let m=u.createBiquadFilter();m.type=a[0],m.frequency.value=a[1],m.Q.value=a[2]||1,g.connect(m),g=m}if(c){let m=u.createOscillator(),f=u.createGain();m.frequency.value=l,f.gain.value=c,m.connect(f).connect(p.frequency),m.start(d),m.stop(d+n+.1)}g.connect(x).connect(this.master),this.env(x,d,r,s,n),p.start(d),p.stop(d+r+n+.05)}noise(t,e,n,s,r=1,a=0){if(!this.ctx)return;let o=this.ctx,c=this.t+a,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r;let u=o.createGain();l.connect(h).connect(u).connect(this.master),this.env(u,c,.005,e,t),l.start(c,Math.random()),l.stop(c+t+.05)}horn(t){let e=t==="tractor"?260:t==="suv"?340:400;this.tone("square",e,.35,.09,{filter:["lowpass",1800]}),this.tone("square",e*1.25,.35,.07,{filter:["lowpass",1800]})}baa(t=1){if(t<=.02)return;let e=330+Math.random()*120;this.tone("sawtooth",e,.55,.06*t,{attack:.04,filter:["bandpass",1100,2],vibrato:28,vibRate:9,glideTo:e*.85})}moo(t=1){t<=.02||this.tone("sawtooth",125,1.3,.08*t,{attack:.25,filter:["lowpass",520,3],glideTo:92,vibrato:3,vibRate:5})}neigh(t=1){t<=.02||this.tone("sawtooth",700,.9,.05*t,{attack:.03,filter:["bandpass",1400,3],vibrato:90,vibRate:14,glideTo:380})}chirp(){let t=2600+Math.random()*1800,e=2+Math.floor(Math.random()*4);for(let n=0;n<e;n++)this.tone("sine",t*(1+n%2*.12),.07,.025,{attack:.005,glideTo:t*1.3,delay:n*.11})}curlew(){this.tone("sine",1700,.9,.03,{attack:.2,glideTo:2300}),this.tone("sine",2100,.6,.025,{attack:.1,glideTo:2500,delay:.95})}crash(t){this.noise(.5+t*.4,.25+t*.35,"lowpass",1800),this.tone("sine",70,.4,.3*t+.1,{glideTo:40}),this.noise(.25,.15*t,"highpass",4e3,1,.05)}thud(t){this.tone("sine",85,.3,.2+t*.2,{glideTo:45}),this.noise(.2,.1+t*.1,"lowpass",900)}bump(t){this.tone("sine",60,.15,.08+t*.12,{glideTo:40})}splash(t){this.noise(.7+t*.6,.15+t*.25,"bandpass",1300,.8),this.noise(.4,.1+t*.1,"highpass",3500,1,.1)}rattle(t){let e=6+Math.floor(t);for(let n=0;n<e;n++)this.noise(.03,.12,"bandpass",2200,4,n*.045)}chime(t){t?(this.tone("sine",880,.18,.05),this.tone("sine",1320,.25,.04,{delay:.08})):(this.tone("triangle",330,.22,.05),this.tone("triangle",247,.3,.05,{delay:.12}))}whoosh(){this.noise(.25,.04,"bandpass",1800,1.5)}};function s_(){let i=navigator.userAgent,t=window.matchMedia?.("(pointer: coarse)").matches,e=t?Math.min(screen.width,screen.height)>=600?"Tablet":"Phone":"Computer",n=/iPhone|iPad|iPod/.test(i)||/Macintosh/.test(i)&&t?"iOS":/Android/.test(i)?"Android":/Mac OS X/.test(i)?"macOS":/Windows/.test(i)?"Windows":/CrOS/.test(i)?"ChromeOS":/Linux/.test(i)?"Linux":"other",s=/Edg\//.test(i)?"Edge":/Firefox\//.test(i)?"Firefox":/CriOS|Chrome\//.test(i)?"Chrome":/Safari\//.test(i)?"Safari":`other (${i.slice(-60)})`;return`${e}, ${n}, ${s}, ${innerWidth}\xD7${innerHeight}`}function r_(i,t,e){let n=location.hostname,s=/itch\.zone$|hwcdn\.net$|itch\.io$/.test(n)?"itch.io":n.endsWith("github.io")?"GitHub Pages":n||"local file",r=[`v${uo}`,s,e];if(t){let o=Math.round(Math.min(1,Math.max(0,t.player.s/t.road.length))*100);r.push(`${t.region.title}${i.random?` (random #${i.seed})`:i.daily?` (daily ${i.route?.slice(-8)??"lane"})`:""}${i.dusk?" at dusk":""}`,t.vehicle.name,`${o}% along`,Qs(t.time),`score ${Math.round(t.summary?.final??t.score.total)}`,`condition ${Math.round(t.health)}%`),t.failReason&&r.push(`ended: ${t.failReason}`)}else r.push(Hn[i.region]?.title,Ln[i.vehicle]?.name);r.push(s_());let a=new URL(Zi.url);return Zi.detailsEntry&&(a.searchParams.set("usp","pp_url"),a.searchParams.set(Zi.detailsEntry,r.filter(Boolean).join(" \xB7 "))),a.toString()}function tr(i,t,e){for(let n of document.querySelectorAll("[data-feedback-ask]"))n.hidden=!Zi.url;for(let n of document.querySelectorAll("[data-feedback]"))n.hidden=!Zi.url,Zi.url&&(n.href=r_(i,t,e))}async function yf(i,t,e=1e4){if(!fo.url)return null;let n=new AbortController,s=setTimeout(()=>n.abort(),e);try{let r=await fetch(`${fo.url}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:fo.key,"Content-Type":"application/json"},body:JSON.stringify(t),signal:n.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(s)}}async function fh(i,t=10){let e=await yf("top_scores",{p_route:i,p_limit:t});return Array.isArray(e)?e:null}async function xf({name:i,route:t,vehicle:e,score:n,time:s,condition:r}){let a=await yf("submit_score",{p_name:i,p_route:t,p_vehicle:e,p_score:Math.round(n),p_time_s:Math.round(s),p_condition:Math.round(r),p_version:uo});return a&&typeof a.ok=="boolean"?a:{ok:!1,reason:"offline"}}var a_=/(fuck|shit|cunt|bitch|wank|twat|pussy|nigg|fagg|slut|whore|rapist|nazi|hitler|retard|spastic|kike|bellend|tosser|bollock|asshole|dildo|porn)/,o_=/^[A-Za-z0-9][A-Za-z0-9 _.'-]{0,14}[A-Za-z0-9.]$/;function vf(i){let t=i.trim().replace(/\s+/g," ");if(t.length<2)return"At least 2 characters, please.";if(t.length>16)return"16 characters at most.";if(!o_.test(t))return"Letters, numbers, spaces and . _ ' - only.";let e=t.toLowerCase().replace(/[013457@$]/g,n=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s"})[n]).replace(/[^a-z]/g,"");return a_.test(e)?"Let\u2019s keep it family-friendly.":null}var _f=(i,t=new Date)=>`daily-${i}-${t.toISOString().slice(0,10).replace(/-/g,"")}`,Mf=i=>(Math.imul(+i.slice(-8),2654435761)>>>0)%999983+1;var Nt=i=>document.getElementById(i),Ce=new URLSearchParams(location.search);function No(i){let t=Nt("error");t.hidden=!1,t.textContent=String(i).slice(0,800)}window.addEventListener("error",i=>No(i.error?.stack||i.message));window.addEventListener("unhandledrejection",i=>No(i.reason?.stack||i.reason));var me={get(i,t){try{let e=localStorage.getItem("crs."+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("crs."+i,JSON.stringify(t))}catch{}}},c_=Nt("game"),ln;try{ln=new wr({canvas:c_,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ce.has("shot")})}catch(i){throw No("This browser could not start 3D graphics (WebGL), so the game cannot run here. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is switched on."),i}var Sf=window.matchMedia?.("(pointer: coarse)").matches||Ce.get("quality")==="low";ln.setPixelRatio(Math.min(window.devicePixelRatio||1,Sf?1.25:1.5));ln.setSize(window.innerWidth,window.innerHeight,!1);ln.shadowMap.enabled=!Sf;ln.shadowMap.type=Ml;ln.toneMapping=wl;ln.toneMappingExposure=1.05;var Un=new Po,mh=new Io;mh.bindTouch(Nt("touch"));var ui=new Do;for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>i.touches.length>1&&i.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());{let i=document.querySelector("meta[name=viewport]"),t=i?.content,e=0,n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>{!i||e>0||!(window.visualViewport?.scale>1.01)||(i.content=t.replace("initial-scale=1","initial-scale=1.0"),requestAnimationFrame(()=>i.content=t),window.scrollTo(0,0))},400)};document.addEventListener("touchstart",r=>e=r.touches.length,{passive:!0}),document.addEventListener("touchend",r=>(e=r.touches.length,s()),{passive:!0}),window.visualViewport?.addEventListener("resize",s)}var ot={mode:"menu",region:Hn[me.get("region","england")]?me.get("region","england"):"england",vehicle:Ln[me.get("vehicle","hatch")]?me.get("vehicle","hatch"):"hatch",colour:me.get("colour",0),random:me.get("random",!1),daily:me.get("daily",!1)&&!me.get("random",!1),route:null,dusk:Ce.has("dusk")?Ce.get("dusk")==="1":me.get("dusk",!1),seed:null,game:null,paused:!1,hints:me.get("hints",!0),mirror:me.get("mirror",!0),sound:me.get("sound",!0)};ui.setMuted(!ot.sound);Un.hintsOn=ot.hints;var l_={england:3,wales:2,scotland:2},h_={hatch:'<path d="M8 33 L12 22 L24 15 L42 15 L52 23 L60 25 L60 33 Z"/><path d="M26 18 L40 18 L47 23 L22 23 Z" fill="#cfe3ef"/><circle cx="19" cy="34" r="5.5" fill="#222"/><circle cx="50" cy="34" r="5.5" fill="#222"/>',estate:'<path d="M4 33 L8 22 L20 15 L58 15 L60 24 L62 25 L62 33 Z"/><path d="M22 18 L56 18 L57 23 L18 23 Z" fill="#cfe3ef"/><circle cx="16" cy="34" r="5.5" fill="#222"/><circle cx="51" cy="34" r="5.5" fill="#222"/>',suv:'<path d="M4 33 L6 18 L18 11 L54 11 L59 19 L62 21 L62 33 Z"/><path d="M20 14 L52 14 L56 19 L16 19 Z" fill="#cfe3ef"/><circle cx="16" cy="34" r="6.5" fill="#222"/><circle cx="51" cy="34" r="6.5" fill="#222"/>',tractor:'<rect x="10" y="6" width="18" height="20" rx="2" fill="#cfe3ef" stroke="currentColor" stroke-width="3"/><path d="M26 17 L56 17 L58 28 L26 28 Z"/><rect x="47" y="8" width="3" height="10" fill="#555"/><circle cx="19" cy="31" r="10" fill="#222"/><circle cx="19" cy="31" r="4" fill="#bbb"/><circle cx="52" cy="34" r="5.5" fill="#222"/>'};function bf(i,t){return me.get(`best.${i}.${t}`,0)}function Wr(){queueMicrotask(Pf);let i=Nt("regions");i.innerHTML="";for(let n of Ll){let s=Hn[n],r=Math.max(...Il.map(o=>bf(n,o))),a=document.createElement("button");a.className="card"+(ot.region===n?" sel":""),a.innerHTML=`
      <div class="stripe" style="background:linear-gradient(90deg, ${s.stripe[0]} 50%, ${s.stripe[1]} 50%)"></div>
      <div class="kicker">${s.name}</div>
      <div class="name"></div>
      <p class="blurb"></p>
      <div class="stat"><span>Tightness</span><span class="dots">${Uo(l_[n],3)}</span></div>
      <div class="best">${r?"Best: "+r.toLocaleString("en-GB"):"&nbsp;"}</div>
      <div class="world" data-world="${n}"></div>`,a.querySelector(".name").textContent=s.title,a.querySelector(".blurb").textContent=s.blurb,a.onclick=()=>{ot.region=n,me.set("region",n),Wr(),Oo()},i.appendChild(a)}let t=Nt("vehicles");t.innerHTML="";for(let n of Il){let s=Ln[n],r=s.colors[Math.min(ot.colour,s.colors.length-1)],a=bf(ot.region,n),o=document.createElement("button");o.className="card"+(ot.vehicle===n?" sel":""),o.innerHTML=`
      <svg viewBox="0 0 66 42" style="color:${ot.vehicle===n?r:s.colors[0]}" fill="currentColor" aria-hidden="true">${h_[n]}</svg>
      <div class="name"></div>
      <div class="stat"><span>Width</span><span class="dots">${Uo(s.stats.width,5)}</span></div>
      <div class="stat"><span>Top speed</span><span class="dots">${Uo(s.stats.speed,5)}</span></div>
      <div class="stat"><span>Toughness</span><span class="dots">${Uo(s.stats.toughness,5)}</span></div>
      <span class="mult">Score \xD7${s.mult.toFixed(2)}</span>
      ${a?`<div class="best">Best here: ${a.toLocaleString("en-GB")}</div>`:""}`,o.querySelector(".name").textContent=s.name,o.title=s.blurb,o.onclick=()=>{ot.vehicle=n,ot.colour=Math.min(ot.colour,s.colors.length-1),me.set("vehicle",n),Wr()},t.appendChild(o)}let e=Nt("colours");e.innerHTML='<span class="lbl">Paint:</span>',Ln[ot.vehicle].colors.forEach((n,s)=>{let r=document.createElement("button");r.className="swatch"+(ot.colour===s?" sel":""),r.style.background=n,r.setAttribute("aria-label",`Colour ${s+1}`),r.onclick=()=>{ot.colour=s,me.set("colour",s),Wr()},e.appendChild(r)}),Nt("random-route").checked=ot.random,Nt("daily").checked=ot.daily,Nt("dusk").checked=ot.dusk}function Uo(i,t){let e="";for(let n=0;n<t;n++)e+=`<i class="${n<i?"on":""}"></i>`;return e}Nt("dusk").onchange=i=>{ot.dusk=i.target.checked,me.set("dusk",ot.dusk),Oo()};Nt("random-route").onchange=i=>Tf({random:i.target.checked,daily:!1});Nt("daily").onchange=i=>Tf({random:!1,daily:i.target.checked});function Tf({random:i,daily:t}){Object.assign(ot,{random:i,daily:t}),me.set("random",i),me.set("daily",t),Nt("random-route").checked=i,Nt("daily").checked=t}function Af(){ot.game&&(ot.game.dispose(),ot.game=null)}var wf=0;function Oo(){clearTimeout(wf),wf=setTimeout(()=>{if(ot.mode==="menu"){Af(),ot.game=new Gr({renderer:ln,regionId:ot.region,vehicleId:"estate",colour:"#5b6770",attract:!0,dusk:ot.dusk});for(let i=0;i<40;i++)ot.game.update(.1,null)}},60)}function Xr(i){hi=null;for(let t of["menu","pause","intro","results","loading"])Nt(t).hidden=t!==i}function qr({sameSeed:i=!1}={}){ui.init(),document.activeElement?.blur(),window.focus(),Xr("loading"),ot.mode="loading",setTimeout(()=>{Af(),(!i||!ot.route)&&(ot.route=ot.daily?_f(ot.region):ot.region,ot.seed=ot.random?Math.floor(Math.random()*1e6)+1:ot.daily?Mf(ot.route):void 0);let t=Ln[ot.vehicle];if(ot.game=new Gr({renderer:ln,regionId:ot.region,vehicleId:ot.vehicle,colour:t.colors[Math.min(ot.colour,t.colors.length-1)],audio:ui,hud:Un,seed:ot.seed,autopilot:Ce.get("auto")==="1",forceEncounter:Ce.get("enc"),dusk:ot.dusk,onOver:(n,s,r)=>setTimeout(()=>u_(n,s,r),n==="fail"?1800:3400)}),ot.game.mirrorOn=ot.mirror,Un.reset(ot.game.sim),Un.show(!0),Xr(null),ot.mode="playing",ot.paused=!1,Ce.get("at")){let n=ot.game.sim;n.player.s=Number(Ce.get("at")),n.player.d=Number(Ce.get("d")||n.player.d),n.encounters=n.encounters.filter(s=>s.s>n.player.s+240),ot.game.snapCamera()}!me.get("introSeen",!1)&&(!Ce.has("play")||Ce.get("intro")==="1")&&Df("start");let e=Number(Ce.get("ff")||0);for(let n=0;n<e;n+=.1)ot.game.update(.1,Uf());if(Ce.get("cam"))for(;["chase","cab","high"][ot.game.camIndex]!==Ce.get("cam");)ot.game.cycleCamera()},40)}function u_(i,t,e){if(ot.mode!=="playing")return;ot.mode="results";let n=`best.${ot.region}.${ot.vehicle}`,s=me.get(n,0),r=i==="finish"&&t.final>s,a=ph()&&!ot.daily;r&&a&&me.set(n,t.final),Nt("res-stars").innerHTML=[0,1,2].map(h=>`<span class="${h<t.stars?"":"off"}">\u2605</span>`).join(""),Nt("res-title").textContent=t.title,Nt("res-sub").textContent=i==="finish"?`${e.region.title} in the ${e.vehicle.name.toLowerCase()} \xB7 ${Qs(e.time)} \xB7 ${Math.round(e.health)}% condition`:`${e.failReason} Have another go?`,Nt("res-score").textContent=t.final.toLocaleString("en-GB"),Nt("res-best").textContent=ot.random?"Random route: best scores not recorded":ot.daily?"Daily lane: a new one tomorrow":r&&a?"\u{1F3C6} New personal best!":s?`Your best: ${s.toLocaleString("en-GB")}`:"";let o=Nt("res-good"),c=Nt("res-bad");o.innerHTML="",c.innerHTML="";for(let h of e.score.entries()){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label+(h.count>1?` \xD7${h.count}`:"");let p=document.createElement("b");p.className=h.points>=0?"pos":"neg",p.textContent=(h.points>0?"+":"")+h.points.toLocaleString("en-GB"),u.append(d,p),(h.points>=0?o:c).appendChild(u)}o.children.length||(o.innerHTML="<li><span>Nothing yet. Patience pays!</span></li>"),c.children.length||(c.innerHTML="<li><span>Not a scratch. Impeccable.</span></li>");let l=Nt("res-bonus");l.innerHTML="";for(let h of t.bonuses){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label;let p=document.createElement("b");p.textContent="+"+h.points.toLocaleString("en-GB"),u.append(d,p),l.appendChild(u)}Un.prompt(null),d_(i,t,e),tr(ot,e,i==="finish"?"finished":"run ended"),Xr("results")}var ph=()=>!ot.random&&(ot.seed==null||ot.daily)&&!["auto","ff","enc","at","seed"].some(i=>Ce.has(i)),Rf=i=>i.startsWith("daily-")?`Today\u2019s lane \xB7 ${Hn[i.split("-")[1]].title}`:Hn[i].title,Cf={};async function Fo(i=3){let t=await Promise.all(Ll.map(async e=>{let n=await fh(e,1);return n&&(Cf[e]=n[0]||null),!!n}));Pf(),t.includes(!1)&&i>1&&setTimeout(()=>Fo(i-1),5e3)}function Pf(){for(let i of document.querySelectorAll("[data-world]")){let t=Cf[i.dataset.world];i.textContent=t?`\u{1F30D} World best: ${t.score.toLocaleString("en-GB")} \xB7 ${t.name}`:t===null?"\u{1F30D} No world best yet":""}}var er=null;async function d_(i,t,e){let n=Nt("board");if(n.hidden=!ph(),Nt("board-post").hidden=!0,Nt("board-msg").textContent="",er=null,!ph())return;Nt("board-title").textContent=`World top 10 \xB7 ${Rf(ot.route)}`;let s=i==="finish"?{route:ot.route,vehicle:ot.vehicle,score:t.final,time:e.time,condition:e.health}:null;er=s;let r=await Lf(ot.route);if(er===s){if(!r){n.hidden=!0;return}s&&s.score>0&&(r.length<10||s.score>r[r.length-1].score)&&(Nt("board-post").hidden=!1,Nt("board-name").value=me.get("boardName",""))}}async function Lf(i,t){let e=await fh(i,10),n=Nt("board-list");if(n.innerHTML="",!e)return null;for(let s of e){let r=document.createElement("li"),a=document.createElement("span");a.className="who",a.textContent=s.name;let o=document.createElement("span");o.className="car",o.textContent=Ln[s.vehicle]?.name||"";let c=document.createElement("b");c.textContent=s.score.toLocaleString("en-GB"),r.append(a,o,c),t&&s.name.toLowerCase()===t.name.toLowerCase()&&s.score===t.score&&(r.className="me"),n.appendChild(r)}return Nt("board-empty").hidden=e.length>0,e}Nt("board-post").onsubmit=async i=>{i.preventDefault();let t=er;if(!t)return;let e=Nt("board-name").value.trim().replace(/\s+/g," "),n=vf(e),s=Nt("board-msg");if(n){s.textContent=n;return}let r=Nt("board-post").querySelector("button");r.disabled=!0,s.textContent="Posting\u2026";let a=await xf({name:e,...t});r.disabled=!1,er===t&&(a.ok?(me.set("boardName",e),er=null,Nt("board-post").hidden=!0,await Lf(t.route,{name:e,score:t.score}),Nt("board-title").textContent=`You're #${a.rank} in the world \xB7 ${Rf(t.route)}`,Fo()):s.textContent={name:"That name isn\u2019t allowed. Try another.",invalid:"Sorry, this run couldn\u2019t be posted.",busy:"Lots of scores from here in the last hour. Try again later."}[a.reason]||"Couldn\u2019t reach the leaderboard. Check your connection and try again.")};function If(){ot.mode="menu",ot.paused=!1,Un.show(!1),Xr("menu"),Wr(),Fo(),tr(ot,null,"menu"),Oo(),ui.quiet()}function ko(i){ot.mode!=="playing"||hi||(ot.paused=i,Nt("pause").hidden=!i,i&&(ui.quiet(),tr(ot,ot.game.sim,"paused")))}var hi=null;function Df(i){hi=i,ot.paused=!0,Nt("pause").hidden=!0,Nt("intro").hidden=!1,ui.quiet()}function Ho(){hi&&(Nt("intro").hidden=!0,me.set("introSeen",!0),hi==="pause"?Nt("pause").hidden=!1:ot.paused=!1,hi=null,document.activeElement?.blur())}Nt("intro-go").onclick=Ho;Nt("howto-btn").onclick=()=>Df("pause");window.addEventListener("keydown",i=>hi&&i.key==="Enter"&&(i.preventDefault(),Ho()));Nt("go").onclick=()=>qr();Nt("again").onclick=()=>qr({sameSeed:!0});Nt("menu-btn").onclick=If;Nt("resume").onclick=()=>ko(!1);Nt("restart").onclick=()=>qr({sameSeed:!0});Nt("quit").onclick=If;Nt("pause-btn").onclick=()=>hi?Ho():ko(!ot.paused);Nt("opt-hints").checked=ot.hints;Nt("opt-mirror").checked=ot.mirror;Nt("opt-sound").checked=ot.sound;Nt("opt-hints").onchange=i=>{ot.hints=Un.hintsOn=i.target.checked,me.set("hints",ot.hints)};Nt("opt-mirror").onchange=i=>{ot.mirror=i.target.checked,ot.game&&(ot.game.mirrorOn=ot.mirror),me.set("mirror",ot.mirror)};Nt("opt-sound").onchange=i=>{ot.sound=i.target.checked,ui.setMuted(!ot.sound),me.set("sound",ot.sound)};document.addEventListener("visibilitychange",()=>{document.hidden&&ko(!0)});window.addEventListener("resize",()=>{ln.setSize(window.innerWidth,window.innerHeight,!1),ot.game?.resize()});for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>ui.init(),{passive:!0});var Uf=()=>({steer:0,throttle:0,brake:0,handbrake:!1,horn:!1,wave:!1}),Ef=performance.now(),Vr=0,f_=0;function Nf(i){requestAnimationFrame(Nf);try{p_(i)}catch(t){f_++<3&&No(t.stack||t.message)}}function p_(i){let t=Math.min(.1,(i-Ef)/1e3);Ef=i;let e=mh.read();ot.mode==="playing"&&(e.pause&&(hi?Ho():ko(!ot.paused)),e.mute&&(ot.sound=!ot.sound,ui.setMuted(!ot.sound),Nt("opt-sound").checked=ot.sound,Un.toast(ot.sound?"Sound on":"Sound off","info")),e.hints&&(ot.hints=Un.hintsOn=!ot.hints,Nt("opt-hints").checked=ot.hints,Un.toast(ot.hints?"Hints on":"Hints off","info")),e.camera&&ot.game&&!ot.paused&&Un.camLabel(ot.game.cycleCamera()),e.mirror&&ot.game&&(ot.mirror=ot.game.mirrorOn=!ot.game.mirrorOn,Nt("opt-mirror").checked=ot.mirror));let n=ot.game;n&&((ot.mode==="menu"||ot.mode==="playing"&&!ot.paused||ot.mode==="results")&&n.update(t,ot.mode==="playing"?e:Uf()),Ce.has("stats")&&(ln.info.autoReset=!1,ln.info.reset()),n.render()),Vr++,Vr===30&&(window.__ready=!0),Ce.has("stats")&&Vr%5===0&&Vr<60&&console.log("render stats",Vr,JSON.stringify(ln.info.render),JSON.stringify(ln.info.memory))}async function m_(){window.__crsBooted=!0,Wr(),Fo(),tr(ot,null,"menu");for(let i of["pointerdown","focus"])Nt("menu").querySelector("[data-feedback]").addEventListener(i,()=>tr(ot,null,"menu"));if(requestAnimationFrame(Nf),await Promise.race([document.fonts?.ready,new Promise(i=>setTimeout(i,1500))]),Ce.get("play")){let i=Ce.get("play");Hn[i]&&(ot.region=i);let t=Ce.get("car");Ln[t]&&(ot.vehicle=t),Ce.get("seed")?(ot.seed=Number(Ce.get("seed")),ot.route=ot.region,qr({sameSeed:!0})):qr()}else Xr("menu"),Oo()}m_();window.__crs=ot;window.__crsInput=mh;})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
//# sourceMappingURL=country-road.js.map
