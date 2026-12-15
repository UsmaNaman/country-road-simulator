(()=>{var vl="160";var Hf=0,yh=1,Bf=2;var ed=1,_l=2,jn=3,kn=0,We=1,en=2;var bi=0,Rs=1,xh=2,vh=3,_h=4,zf=5,Fi=100,Gf=101,Vf=102,Mh=103,bh=104,Wf=200,Xf=201,qf=202,Yf=203,Tc=204,Ac=205,$f=206,Zf=207,Jf=208,Kf=209,Qf=210,jf=211,tp=212,ep=213,np=214,ip=0,sp=1,rp=2,Ca=3,ap=4,op=5,cp=6,lp=7,Ml=0,hp=1,up=2,wi=0,dp=1,fp=2,pp=3,bl=4,mp=5,gp=6;var nd=300,Ls=301,Is=302,Rc=303,Cc=304,oo=306,si=1e3,Sn=1001,Pc=1002,on=1003,wh=1004;var Vo=1005;var xn=1006,yp=1007;var vr=1008;var Ei=1009,xp=1010,vp=1011,wl=1012,id=1013,_i=1014,Mi=1015,_r=1016,sd=1017,rd=1018,zi=1020,_p=1021,Tn=1023,Mp=1024,bp=1025,Gi=1026,Ds=1027,wp=1028,ad=1029,Ep=1030,od=1031,cd=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Eh=35840,Sh=35841,Th=35842,Ah=35843,ld=36196,Rh=37492,Ch=37496,Ph=37808,Lh=37809,Ih=37810,Dh=37811,Uh=37812,Nh=37813,Oh=37814,kh=37815,Fh=37816,Hh=37817,Bh=37818,zh=37819,Gh=37820,Vh=37821,$o=36492,Wh=36494,Xh=36495,Sp=36283,qh=36284,Yh=36285,$h=36286;var Pa=2300,La=2301,Zo=2302,Zh=2400,Jh=2401,Kh=2402;var hd=3e3,Vi=3001,Tp=3200,Ap=3201,El=0,Rp=1,vn="",Ee="srgb",ri="srgb-linear",Sl="display-p3",co="display-p3-linear",Ia="linear",xe="srgb",Da="rec709",Ua="p3";var ss=7680;var Qh=519,Cp=512,Pp=513,Lp=514,ud=515,Ip=516,Dp=517,Up=518,Np=519,Lc=35044;var jh="300 es",Ic=1035,ni=2e3,Na=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,Oa=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Op(i,t){return(i%t+t)%t}function Ko(i,t,e){return(1-e)*i+e*t}function tu(i){return(i&i-1)===0&&i!==0}function Dc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],g=s[0],m=s[3],f=s[6],v=s[1],y=s[4],w=s[7],R=s[2],A=s[5],E=s[8];return r[0]=a*g+o*v+c*R,r[3]=a*m+o*y+c*A,r[6]=a*f+o*w+c*E,r[1]=l*g+h*v+u*R,r[4]=l*m+h*y+u*A,r[7]=l*f+h*w+u*E,r[2]=d*g+p*v+x*R,r[5]=d*m+p*y+x*A,r[8]=d*f+p*w+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new ie;function dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=ka("canvas");return i.style.display="block",i}var eu={};function pr(i){i in eu||(eu[i]=!0,console.warn(i))}var nu=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),iu=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[ri]:{transfer:Ia,primaries:Da,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:xe,primaries:Da,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[co]:{transfer:Ia,primaries:Ua,toReference:i=>i.applyMatrix3(iu),fromReference:i=>i.applyMatrix3(nu)},[Sl]:{transfer:xe,primaries:Ua,toReference:i=>i.convertSRGBToLinear().applyMatrix3(iu),fromReference:i=>i.applyMatrix3(nu).convertLinearToSRGB()}},Fp=new Set([ri,co]),de={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Fp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Jr[t].toReference,s=Jr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Jr[i].primaries},getTransfer:function(i){return i===vn?Ia:Jr[i].transfer}};function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=ka("canvas")),rs.width=t.width,rs.height=t.height;let n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,Ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ii(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,_n=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=xn,a=vr,o=Tn,c=Ei,l=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ii(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Vi?Ee:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?Vi:hd}set encoding(t){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Vi?Ee:vn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=nd;_n.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,w=(p+1)/2,R=(f+1)/2,A=(h+d)/4,E=(u+g)/4,L=(x+m)/4;return y>w&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=E/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Vi?Ee:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ba=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nc=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==x){let m=1-o,f=c*d+l*p+h*x+u*g,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,f*v);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let w=o*v;if(c=c*m+d*w,l=l*m+p*w,h=h*m+x*w,u=u*m+g*w,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+c*p-l*d,t[e+1]=c*x+h*d+l*u-o*p,t[e+2]=l*x+h*p+o*d-c*u,t[e+3]=h*x-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new I,su=new mn,ai=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Qr.subVectors(this.max,rr),as.subVectors(t.a,rr),os.subVectors(t.b,rr),cs.subVectors(t.c,rr),mi.subVectors(os,as),gi.subVectors(cs,os),Di.subVectors(as,cs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Di.z,Di.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Di.z,0,-Di.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Di.y,Di.x,0];return!nc(e,as,os,cs,Qr)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,as,os,cs,Qr))?!1:(jr.crossVectors(mi,gi),e=[jr.x,jr.y,jr.z],nc(e,as,os,cs,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,Kr=new ai,as=new I,os=new I,cs=new I,mi=new I,gi=new I,Di=new I,rr=new I,Qr=new I,jr=new I,Ui=new I;function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=t.dot(Ui),l=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var zp=new ai,ar=new I,ic=new I,oi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(ic)),this.expandByPoint(ar.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new I,sc=new I,ta=new I,yi=new I,rc=new I,ea=new I,ac=new I,Mr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=yi.dot(this.direction),c=-yi.dot(ta),l=yi.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(ta,d),p}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){rc.subVectors(e,t),ea.subVectors(n,t),ac.crossVectors(rc,ea);let a=this.direction.dot(ac),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);let c=o*this.direction.dot(ea.crossVectors(yi,ea));if(c<0)return null;let l=o*this.direction.dot(rc.cross(yi));if(l<0||c+l>a)return null;let h=-o*yi.dot(ac);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=x+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=c*h,e[4]=x*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,x=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),xi.crossVectors(n,fn),xi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),xi.crossVectors(n,fn)),xi.normalize(),na.crossVectors(fn,xi),s[0]=xi.x,s[4]=na.x,s[8]=fn.x,s[1]=xi.y,s[5]=na.y,s[9]=fn.y,s[2]=xi.z,s[6]=na.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],g=n[6],m=n[10],f=n[14],v=n[3],y=n[7],w=n[11],R=n[15],A=s[0],E=s[4],L=s[8],M=s[12],S=s[1],D=s[5],G=s[9],st=s[13],U=s[2],F=s[6],Y=s[10],rt=s[14],ot=s[3],tt=s[7],dt=s[11],et=s[15];return r[0]=a*A+o*S+c*U+l*ot,r[4]=a*E+o*D+c*F+l*tt,r[8]=a*L+o*G+c*Y+l*dt,r[12]=a*M+o*st+c*rt+l*et,r[1]=h*A+u*S+d*U+p*ot,r[5]=h*E+u*D+d*F+p*tt,r[9]=h*L+u*G+d*Y+p*dt,r[13]=h*M+u*st+d*rt+p*et,r[2]=x*A+g*S+m*U+f*ot,r[6]=x*E+g*D+m*F+f*tt,r[10]=x*L+g*G+m*Y+f*dt,r[14]=x*M+g*st+m*rt+f*et,r[3]=v*A+y*S+w*U+R*ot,r[7]=v*E+y*D+w*F+R*tt,r[11]=v*L+y*G+w*Y+R*dt,r[15]=v*M+y*st+w*rt+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],v=u*m*l-g*d*l+g*c*p-o*m*p-u*c*f+o*d*f,y=x*d*l-h*m*l-x*c*p+a*m*p+h*c*f-a*d*f,w=h*g*l-x*u*l+x*o*p-a*g*p-h*o*f+a*u*f,R=x*u*c-h*g*c-x*o*d+a*g*d+h*o*m-a*u*m,A=e*v+n*y+s*w+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=v*E,t[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*E,t[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*f+n*c*f)*E,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*E,t[4]=y*E,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(x*c*r-a*m*r-x*s*l+e*m*l+a*s*f-e*c*f)*E,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*E,t[8]=w*E,t[9]=(x*u*r-h*g*r-x*n*p+e*g*p+h*n*f-e*u*f)*E,t[10]=(a*g*r-x*o*r+x*n*l-e*g*l-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*E,t[12]=R*E,t[13]=(h*g*s-x*u*s+x*n*d-e*g*d-h*n*m+e*u*m)*E,t[14]=(x*o*s-a*g*s-x*n*c+e*g*c+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,x=r*u,g=a*h,m=a*u,f=o*u,v=c*l,y=c*h,w=c*u,R=n.x,A=n.y,E=n.z;return s[0]=(1-(g+f))*R,s[1]=(p+w)*R,s[2]=(x-y)*R,s[3]=0,s[4]=(p-w)*A,s[5]=(1-(d+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(x+y)*E,s[9]=(m-v)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let l=1/r,h=1/a,u=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ni){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(o===ni)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Na)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,x,g;if(o===ni)x=(a+r)*u,g=-2*u;else if(o===Na)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new I,wn=new zt,Gp=new I(0,0,0),Vp=new I(1,1,1),xi=new I,na=new I,fn=new I,ru=new zt,au=new mn,Us=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Us.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,ou=new I,hs=new mn,Jn=new zt,ia=new I,or=new I,Xp=new I,qp=new mn,cu=new I(1,0,0),lu=new I(0,1,0),hu=new I(0,0,1),Yp={type:"added"},$p={type:"removed"},Ae=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Us,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ie}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(or,ia,this.up):Jn.lookAt(ia,or,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Jn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Yp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new I(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new I,Kn=new I,oc=new I,Qn=new I,us=new I,ds=new I,uu=new I,cc=new I,lc=new I,hc=new I,sa=!1,Bi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Kn.subVectors(n,e),oc.subVectors(t,e);let a=En.dot(En),o=En.dot(Kn),c=En.dot(oc),l=Kn.dot(Kn),h=Kn.dot(oc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(t,e,n,s,r,a,o,c){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Kn.subVectors(t,e),En.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),cc.subVectors(t,n);let c=us.dot(cc),l=ds.dot(cc);if(c<=0&&l<=0)return e.copy(n);lc.subVectors(t,s);let h=us.dot(lc),u=ds.dot(lc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(us,a);hc.subVectors(t,r);let p=us.dot(hc),x=ds.dot(hc);if(x>=0&&p<=x)return e.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(ds,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return uu.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(uu,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Op(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return de.fromWorkingColorSpace(tn.copy(this),t),Math.round(qe(tn.r*255,0,255))*65536+Math.round(qe(tn.g*255,0,255))*256+Math.round(qe(tn.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ee){de.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ra);let n=Ko(vi.h,ra.h,e),s=Ko(vi.s,ra.s,e),r=Ko(vi.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new It;It.NAMES=fd;var Zp=0,Rn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Rs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cn=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new I,aa=new Mt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}};var Ga=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Jp=0,yn=new zt,dc=new Ae,fs=new I,pn=new ai,cr=new ai,Ge=new I,oe=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?Va:Ga)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(pn.min,cr.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,cr.max),pn.expandByPoint(Ge)):(pn.expandByPoint(cr.min),pn.expandByPoint(cr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(t,l),Ge.add(fs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<o;S++)l[S]=new I,h[S]=new I;let u=new I,d=new I,p=new I,x=new Mt,g=new Mt,m=new Mt,f=new I,v=new I;function y(S,D,G){u.fromArray(s,S*3),d.fromArray(s,D*3),p.fromArray(s,G*3),x.fromArray(a,S*2),g.fromArray(a,D*2),m.fromArray(a,G*2),d.sub(u),p.sub(u),g.sub(x),m.sub(x);let st=1/(g.x*m.y-m.x*g.y);isFinite(st)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(st),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(st),l[S].add(f),l[D].add(f),l[G].add(f),h[S].add(v),h[D].add(v),h[G].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let S=0,D=w.length;S<D;++S){let G=w[S],st=G.start,U=G.count;for(let F=st,Y=st+U;F<Y;F+=3)y(n[F+0],n[F+1],n[F+2])}let R=new I,A=new I,E=new I,L=new I;function M(S){E.fromArray(r,S*3),L.copy(E);let D=l[S];R.copy(D),R.sub(E.multiplyScalar(E.dot(D))).normalize(),A.crossVectors(L,D);let st=A.dot(h[S])<0?-1:1;c[S*4]=R.x,c[S*4+1]=R.y,c[S*4+2]=R.z,c[S*4+3]=st}for(let S=0,D=w.length;S<D;++S){let G=w[S],st=G.start,U=G.count;for(let F=st,Y=st+U;F<Y;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let f=0;f<h;f++)d[x++]=l[p++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new zt,Ni=new Mr,oa=new oi,fu=new I,ps=new I,ms=new I,gs=new I,fc=new I,ca=new I,la=new Mt,ha=new Mt,ua=new Mt,pu=new I,mu=new I,gu=new I,da=new I,fa=new I,gt=class extends Ae{constructor(t=new oe,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(fc.fromBufferAttribute(u,t),a?ca.addScaledVector(fc,h):ca.addScaledVector(fc.sub(e),h))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(oa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(oa,fu)===null||Ni.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=y;w<R;w+=3){let A=o.getX(w),E=o.getX(w+1),L=o.getX(w+2);s=pa(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=o.getX(m),y=o.getX(m+1),w=o.getX(m+2);s=pa(this,a,t,n,l,h,u,v,y,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=v,R=y;w<R;w+=3){let A=w,E=w+1,L=w+2;s=pa(this,f,t,n,l,h,u,A,E,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=m,y=m+1,w=m+2;s=pa(this,a,t,n,l,h,u,v,y,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Kp(i,t,e,n,s,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===kn,o),c===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fa);return l<e.near||l>e.far?null:{distance:l,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let h=Kp(i,t,e,n,ps,ms,gs,da);if(h){s&&(la.fromBufferAttribute(s,o),ha.fromBufferAttribute(s,c),ua.fromBufferAttribute(s,l),h.uv=Bi.getInterpolation(da,ps,ms,gs,la,ha,ua,new Mt)),r&&(la.fromBufferAttribute(r,o),ha.fromBufferAttribute(r,c),ua.fromBufferAttribute(r,l),h.uv1=Bi.getInterpolation(da,ps,ms,gs,la,ha,ua,new Mt),h.uv2=h.uv1),a&&(pu.fromBufferAttribute(a,o),mu.fromBufferAttribute(a,c),gu.fromBufferAttribute(a,l),h.normal=Bi.getInterpolation(da,ps,ms,gs,pu,mu,gu,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Bi.getNormal(ps,ms,gs,u.normal),h.face=u}return h}var Yt=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function x(g,m,f,v,y,w,R,A,E,L,M){let S=w/E,D=R/L,G=w/2,st=R/2,U=A/2,F=E+1,Y=L+1,rt=0,ot=0,tt=new I;for(let dt=0;dt<Y;dt++){let et=dt*D-st;for(let pt=0;pt<F;pt++){let K=pt*S-G;tt[g]=K*v,tt[m]=et*y,tt[f]=U,l.push(tt.x,tt.y,tt.z),tt[g]=0,tt[m]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(pt/E),u.push(1-dt/L),rt+=1}}for(let dt=0;dt<L;dt++)for(let et=0;et<E;et++){let pt=d+et+F*dt,K=d+et+F*(dt+1),ht=d+(et+1)+F*(dt+1),bt=d+(et+1)+F*dt;c.push(pt,K,bt),c.push(K,ht,bt),ot+=6}o.addGroup(p,ot,M),p+=ot,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pd(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var jp={clone:Ns,merge:an},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wa=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ye=class extends Wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,xs=1,Oc=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(ys,xs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(ys,xs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(ys,xs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(ys,xs,t,e);o.layers=this.layers,this.add(o);let c=new Ye(ys,xs,t,e);c.layers=this.layers,this.add(c);let l=new Ye(ys,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Xa=class extends _n{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kc=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Vi?Ee:vn),this.texture=new Xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:bi});r.uniforms.tEquirect.value=e;let a=new gt(s,r),o=e.minFilter;return e.minFilter===vr&&(e.minFilter=xn),new Oc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new I,n0=new I,i0=new ie,ti=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new oi,ma=new I,br=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],v=s[13],y=s[14],w=s[15];if(n[0].setComponents(c-r,d-l,m-p,w-f).normalize(),n[1].setComponents(c+r,d+l,m+p,w+f).normalize(),n[2].setComponents(c+a,d+h,m+x,w+v).normalize(),n[3].setComponents(c-a,d-h,m-x,w-v).normalize(),n[4].setComponents(c-o,d-u,m-g,w-y).normalize(),e===ni)n[5].setComponents(c+o,d+u,m+g,w+y).normalize();else if(e===Na)n[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&x.length===0&&i.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let f=x[g];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var $e=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let y=0;y<l;y++){let w=y*u-r;x.push(w,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let y=v+l*f,w=v+l*(f+1),R=v+1+l*(f+1),A=v+1+l*f;p.push(y,w,A),p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`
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
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`struct PhysicalMaterial {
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,jt={alphahash_fragment:r0,alphahash_pars_fragment:a0,alphamap_fragment:o0,alphamap_pars_fragment:c0,alphatest_fragment:l0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:y0,iridescence_fragment:x0,bumpmap_pars_fragment:v0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:E0,color_pars_fragment:S0,color_pars_vertex:T0,color_vertex:A0,common:R0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:I0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:O0,envmap_fragment:k0,envmap_common_pars_fragment:F0,envmap_pars_fragment:H0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Q0,envmap_vertex:z0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_fragment:Y0,lightmap_pars_fragment:$0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:j0,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:ym,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:_m,morphtarget_vertex:Mm,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Em,normal_pars_vertex:Sm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Im,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Om,dithering_pars_fragment:km,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:$m,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:cg,cube_frag:lg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:yg,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:_g,meshlambert_frag:Mg,meshmatcap_vert:bg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Sg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Ig,points_frag:Dg,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Og,sprite_frag:kg},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},On={basic:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:an([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:an([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ga={r:0,b:0,g:0};function Fg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(m,f){let v=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?e:t).get(y)),y===null?g(o,c):y&&y.isColor&&(g(y,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===oo)?(h===void 0&&(h=new gt(new Yt(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ns(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new $e(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ns(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,f){m.getRGB(ga,pd(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),c=f,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:x}}function Hg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(U,F,Y,rt,ot){let tt=!1;if(a){let dt=g(rt,Y,F);l!==dt&&(l=dt,p(l.object)),tt=f(U,rt,Y,ot),tt&&v(U,rt,Y,ot)}else{let dt=F.wireframe===!0;(l.geometry!==rt.id||l.program!==Y.id||l.wireframe!==dt)&&(l.geometry=rt.id,l.program=Y.id,l.wireframe=dt,tt=!0)}ot!==null&&e.update(ot,i.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,L(U,F,Y,rt),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,F,Y){let rt=Y.wireframe===!0,ot=o[U.id];ot===void 0&&(ot={},o[U.id]=ot);let tt=ot[F.id];tt===void 0&&(tt={},ot[F.id]=tt);let dt=tt[rt];return dt===void 0&&(dt=m(d()),tt[rt]=dt),dt}function m(U){let F=[],Y=[],rt=[];for(let ot=0;ot<s;ot++)F[ot]=0,Y[ot]=0,rt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:rt,object:U,attributes:{},index:null}}function f(U,F,Y,rt){let ot=l.attributes,tt=F.attributes,dt=0,et=Y.getAttributes();for(let pt in et)if(et[pt].location>=0){let ht=ot[pt],bt=tt[pt];if(bt===void 0&&(pt==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),pt==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;dt++}return l.attributesNum!==dt||l.index!==rt}function v(U,F,Y,rt){let ot={},tt=F.attributes,dt=0,et=Y.getAttributes();for(let pt in et)if(et[pt].location>=0){let ht=tt[pt];ht===void 0&&(pt==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),pt==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),ot[pt]=bt,dt++}l.attributes=ot,l.attributesNum=dt,l.index=rt}function y(){let U=l.newAttributes;for(let F=0,Y=U.length;F<Y;F++)U[F]=0}function w(U){R(U,0)}function R(U,F){let Y=l.newAttributes,rt=l.enabledAttributes,ot=l.attributeDivisors;Y[U]=1,rt[U]===0&&(i.enableVertexAttribArray(U),rt[U]=1),ot[U]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),ot[U]=F)}function A(){let U=l.newAttributes,F=l.enabledAttributes;for(let Y=0,rt=F.length;Y<rt;Y++)F[Y]!==U[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function E(U,F,Y,rt,ot,tt,dt){dt===!0?i.vertexAttribIPointer(U,F,Y,ot,tt):i.vertexAttribPointer(U,F,Y,rt,ot,tt)}function L(U,F,Y,rt){if(n.isWebGL2===!1&&(U.isInstancedMesh||rt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let ot=rt.attributes,tt=Y.getAttributes(),dt=F.defaultAttributeValues;for(let et in tt){let pt=tt[et];if(pt.location>=0){let K=ot[et];if(K===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let ht=K.normalized,bt=K.itemSize,St=e.get(K);if(St===void 0)continue;let Rt=St.buffer,k=St.type,q=St.bytesPerElement,W=n.isWebGL2===!0&&(k===i.INT||k===i.UNSIGNED_INT||K.gpuType===id);if(K.isInterleavedBufferAttribute){let X=K.data,T=X.stride,H=K.offset;if(X.isInstancedInterleavedBuffer){for(let B=0;B<pt.locationSize;B++)R(pt.location+B,X.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let B=0;B<pt.locationSize;B++)w(pt.location+B);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let B=0;B<pt.locationSize;B++)E(pt.location+B,bt/pt.locationSize,k,ht,T*q,(H+bt/pt.locationSize*B)*q,W)}else{if(K.isInstancedBufferAttribute){for(let X=0;X<pt.locationSize;X++)R(pt.location+X,K.meshPerAttribute);U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let X=0;X<pt.locationSize;X++)w(pt.location+X);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let X=0;X<pt.locationSize;X++)E(pt.location+X,bt/pt.locationSize,k,ht,bt*q,bt/pt.locationSize*X*q,W)}}else if(dt!==void 0){let ht=dt[et];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(pt.location,ht);break;case 3:i.vertexAttrib3fv(pt.location,ht);break;case 4:i.vertexAttrib4fv(pt.location,ht);break;default:i.vertexAttrib1fv(pt.location,ht)}}}}A()}function M(){G();for(let U in o){let F=o[U];for(let Y in F){let rt=F[Y];for(let ot in rt)x(rt[ot].object),delete rt[ot];delete F[Y]}delete o[U]}}function S(U){if(o[U.id]===void 0)return;let F=o[U.id];for(let Y in F){let rt=F[Y];for(let ot in rt)x(rt[ot].object),delete rt[ot];delete F[Y]}delete o[U.id]}function D(U){for(let F in o){let Y=o[F];if(Y[U.id]===void 0)continue;let rt=Y[U.id];for(let ot in rt)x(rt[ot].object),delete rt[ot];delete Y[U.id]}}function G(){st(),h=!0,l!==c&&(l=c,p(l.object))}function st(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:G,resetDefaultState:st,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:w,disableUnusedAttributes:A}}function Bg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,x;if(s)p=i,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function zg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,w=a||t.has("OES_texture_float"),R=y&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:w,floatVertexTextures:R,maxSamples:A}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,w=f.clippingState||null;c.value=w,w=h(x,d,y,p);for(let R=0;R!==y;++R)w[R]=e[R];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let f=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,w=p;y!==g;++y,w+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Vg(i){let t=new WeakMap;function e(a,o){return o===Rc?a.mapping=Ls:o===Cc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rc||o===Cc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new kc(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends Wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,yu=[.125,.215,.35,.446,.526,.582],Hi=20,mc=new Os,xu=new It,gc=null,yc=0,xc=0,ki=(1+Math.sqrt(5))/2,vs=1/ki,vu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ki,vs),new I(0,ki,-vs),new I(vs,0,ki),new I(-vs,0,ki),new I(ki,vs,0),new I(-ki,vs,0)],ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,yc,xc),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:_r,format:Tn,colorSpace:ri,depthBuffer:!1},s=_u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(r)),this._blurMaterial=Xg(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let o=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xu),h.toneMapping=wi,h.autoClear=!1;let p=new Cn({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),x=new gt(new Yt,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(xu),g=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;ya(s,v*y,f>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vu[(s-1)%vu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let f=[],v=0;for(let E=0;E<Hi;++E){let L=E/g,M=Math.exp(-L*L/2);f.push(M),E===0?v+=M:E<m&&(v+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let w=this._sizeLods[s],R=3*w*(s>y-Ss?s-y+Ss:0),A=4*(this._cubeSize-w);ya(e,R,A,3*w,2*w),c.setRenderTarget(e),c.render(u,mc)}};function Wg(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ss?c=yu[a-i+Ss-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,v=new Float32Array(g*x*p),y=new Float32Array(m*x*p),w=new Float32Array(f*x*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,L=A>2?0:-1,M=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(M,g*x*A),y.set(d,m*x*A);let S=[A,A,A,A,A,A];w.set(S,f*x*A)}let R=new oe;R.setAttribute("position",new ve(v,g)),R.setAttribute("uv",new ve(y,m)),R.setAttribute("faceIndex",new ve(w,f)),t.push(R),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _u(i,t,e){let n=new An(i,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xg(i,t,e){let n=new Float32Array(Hi),s=new I(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Mu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function bu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function qg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Rc||c===Cc,h=c===Ls||c===Is;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ks(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ks(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let y=0,w=v.length;y<w;y+=3){let R=v[y+0],A=v[y+1],E=v[y+2];d.push(R,A,A,E,E,R)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,w=v.length/3-1;y<w;y+=3){let R=y+0,A=y+1,E=y+2;d.push(R,A,A,E,E,R)}}else return;let m=new(dd(d)?Va:Ga)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Zg(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,x){i.drawElements(r,x,o,p*c),e.update(x,r,1)}function u(p,x,g){if(g===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,x,o,p*c,g),e.update(x,r,g)}function d(p,x,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/c,x[f]);else{m.multiDrawElementsWEBGL(r,x,0,o,p,0,g);let f=0;for(let v=0;v<g;v++)f+=x[v];e.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t){return i[0]-t[0]}function Qg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function jg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ve,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==x){let U=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],L=0;v===!0&&(L=1),y===!0&&(L=2),w===!0&&(L=3);let M=h.attributes.position.count*L,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*S*4*x),G=new Ba(D,M,S,x);G.type=Mi,G.needsUpdate=!0;let st=L*4;for(let F=0;F<x;F++){let Y=R[F],rt=A[F],ot=E[F],tt=M*S*4*F;for(let dt=0;dt<Y.count;dt++){let et=dt*st;v===!0&&(a.fromBufferAttribute(Y,dt),D[tt+et+0]=a.x,D[tt+et+1]=a.y,D[tt+et+2]=a.z,D[tt+et+3]=0),y===!0&&(a.fromBufferAttribute(rt,dt),D[tt+et+4]=a.x,D[tt+et+5]=a.y,D[tt+et+6]=a.z,D[tt+et+7]=0),w===!0&&(a.fromBufferAttribute(ot,dt),D[tt+et+8]=a.x,D[tt+et+9]=a.y,D[tt+et+10]=a.z,D[tt+et+11]=ot.itemSize===4?a.w:1)}}g={count:x,texture:G,size:new Mt(M,S)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==p){x=[];for(let y=0;y<p;y++)x[y]=[y,0];n[h.id]=x}for(let y=0;y<p;y++){let w=x[y];w[0]=y,w[1]=d[y]}x.sort(Qg);for(let y=0;y<8;y++)y<p&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Kg);let g=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let w=o[y],R=w[0],A=w[1];R!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+y)!==g[R]&&h.setAttribute("morphTarget"+y,g[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),s[y]=A,f+=A):(g&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function ty(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var qa=class extends _n{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Gi,h!==Gi&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=_i),n===void 0&&h===Ds&&(n=zi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gd=new _n,yd=new qa(1,1);yd.compareFunction=ud;var xd=new Ba,vd=new Nc,_d=new Xa,wu=[],Eu=[],Su=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),He(e,n)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),He(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Fe(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),He(e,n)}}function cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?yd:gd;e.setTexture2D(t||r,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vd,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function _y(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return cy;case 35667:case 35671:return ly;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}function My(i,t){i.uniform1fv(this.addr,t)}function by(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function wy(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ey(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Sy(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ty(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ay(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ry(i,t){i.uniform1iv(this.addr,t)}function Cy(i,t){i.uniform2iv(this.addr,t)}function Py(i,t){i.uniform3iv(this.addr,t)}function Ly(i,t){i.uniform4iv(this.addr,t)}function Iy(i,t){i.uniform1uiv(this.addr,t)}function Dy(i,t){i.uniform2uiv(this.addr,t)}function Uy(i,t){i.uniform3uiv(this.addr,t)}function Ny(i,t){i.uniform4uiv(this.addr,t)}function Oy(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||gd,r[a])}function ky(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vd,r[a])}function Fy(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_d,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function By(i){switch(i){case 5126:return My;case 35664:return by;case 35665:return wy;case 35666:return Ey;case 35674:return Sy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Iy;case 36294:return Dy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Hy}}var Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=By(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function zy(i,t,e){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ru(e,l===void 0?new Fc(o,i,t):new Hc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Bc(o),Ru(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);zy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gy=37297,Vy=0;function Wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Xy(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===Ua&&e===Da?n="LinearDisplayP3ToLinearSRGB":t===Da&&e===Ua&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case co:return[n,"LinearTransferOETF"];case Ee:case Sl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wy(i.getShaderSource(t),a)}else return s}function qy(i,t){let e=Xy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Yy(i,t){let e;switch(t){case dp:e="Linear";break;case fp:e="Reinhard";break;case pp:e="OptimizedCineon";break;case bl:e="ACESFilmic";break;case gp:e="AgX";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $y(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ts).join(`
`)}function Zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ts).join(`
`)}function Jy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ky(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(Qy,tx)}var jy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tx(i,t){let e=jt[t];if(e===void 0){let n=jy.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ix(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function ox(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ix(e),l=sx(e),h=rx(e),u=ax(e),d=ox(e),p=e.isWebGL2?"":$y(e),x=Zy(e),g=Jy(r),m=s.createProgram(),f,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),f.length>0&&(f+=`
`),v=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),v.length>0&&(v+=`
`)):(f=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),v=[p,Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?jt.tonemapping_pars_fragment:"",e.toneMapping!==wi?Yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=zc(a),a=Lu(a,e),a=Iu(a,e),o=zc(o),o=Lu(o,e),o=Iu(o,e),a=Du(a),o=Du(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=y+f+a,R=y+v+o,A=Cu(s,s.VERTEX_SHADER,w),E=Cu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,A),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(G){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),F=s.getShaderInfoLog(E).trim(),Y=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,E);else{let ot=Pu(s,A,"vertex"),tt=Pu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+st+`
`+ot+`
`+tt)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(U===""||F==="")&&(rt=!1);rt&&(G.diagnostics={runnable:Y,programLog:st,vertexShader:{log:U,prefix:f},fragmentShader:{log:F,prefix:v}})}s.deleteShader(A),s.deleteShader(E),M=new Ps(s,m),S=Ky(s,m)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Gy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=E,this}var lx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vc(t),e.set(t,n)),n}},Vc=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};function hx(i,t,e,n,s,r,a){let o=new za,c=new Gc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function m(M,S,D,G,st){let U=G.fog,F=st.geometry,Y=M.isMeshStandardMaterial?G.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),ot=rt&&rt.mapping===oo?rt.image.height:null,tt=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let dt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,et=dt!==void 0?dt.length:0,pt=0;F.morphAttributes.position!==void 0&&(pt=1),F.morphAttributes.normal!==void 0&&(pt=2),F.morphAttributes.color!==void 0&&(pt=3);let K,ht,bt,St;if(tt){let Xe=On[tt];K=Xe.vertexShader,ht=Xe.fragmentShader}else K=M.vertexShader,ht=M.fragmentShader,c.update(M),bt=c.getVertexShaderID(M),St=c.getFragmentShaderID(M);let Rt=i.getRenderTarget(),k=st.isInstancedMesh===!0,q=st.isBatchedMesh===!0,W=!!M.map,X=!!M.matcap,T=!!rt,H=!!M.aoMap,B=!!M.lightMap,z=!!M.bumpMap,P=!!M.normalMap,V=!!M.displacementMap,$=!!M.emissiveMap,b=!!M.metalnessMap,_=!!M.roughnessMap,O=M.anisotropy>0,J=M.clearcoat>0,Q=M.iridescence>0,j=M.sheen>0,yt=M.transmission>0,ft=O&&!!M.anisotropyMap,xt=J&&!!M.clearcoatMap,Pt=J&&!!M.clearcoatNormalMap,Ut=J&&!!M.clearcoatRoughnessMap,ut=Q&&!!M.iridescenceMap,$t=Q&&!!M.iridescenceThicknessMap,Ct=j&&!!M.sheenColorMap,mt=j&&!!M.sheenRoughnessMap,vt=!!M.specularMap,At=!!M.specularColorMap,Dt=!!M.specularIntensityMap,Ht=yt&&!!M.transmissionMap,ae=yt&&!!M.thicknessMap,Jt=!!M.gradientMap,wt=!!M.alphaMap,N=M.alphaTest>0,_t=!!M.alphaHash,Et=!!M.extensions,Vt=!!F.attributes.uv1,Ft=!!F.attributes.uv2,ue=!!F.attributes.uv3,le=wi;return M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(le=i.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:ht,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:q,instancing:k,instancingColor:k&&st.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ri,map:W,matcap:X,envMap:T,envMapMode:T&&rt.mapping,envMapCubeUVHeight:ot,aoMap:H,lightMap:B,bumpMap:z,normalMap:P,displacementMap:d&&V,emissiveMap:$,normalMapObjectSpace:P&&M.normalMapType===Rp,normalMapTangentSpace:P&&M.normalMapType===El,metalnessMap:b,roughnessMap:_,anisotropy:O,anisotropyMap:ft,clearcoat:J,clearcoatMap:xt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Ut,iridescence:Q,iridescenceMap:ut,iridescenceThicknessMap:$t,sheen:j,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:vt,specularColorMap:At,specularIntensityMap:Dt,transmission:yt,transmissionMap:Ht,thicknessMap:ae,gradientMap:Jt,opaque:M.transparent===!1&&M.blending===Rs,alphaMap:wt,alphaTest:N,alphaHash:_t,combine:M.combine,mapUv:W&&g(M.map.channel),aoMapUv:H&&g(M.aoMap.channel),lightMapUv:B&&g(M.lightMap.channel),bumpMapUv:z&&g(M.bumpMap.channel),normalMapUv:P&&g(M.normalMap.channel),displacementMapUv:V&&g(M.displacementMap.channel),emissiveMapUv:$&&g(M.emissiveMap.channel),metalnessMapUv:b&&g(M.metalnessMap.channel),roughnessMapUv:_&&g(M.roughnessMap.channel),anisotropyMapUv:ft&&g(M.anisotropyMap.channel),clearcoatMapUv:xt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(M.sheenRoughnessMap.channel),specularMapUv:vt&&g(M.specularMap.channel),specularColorMapUv:At&&g(M.specularColorMap.channel),specularIntensityMapUv:Dt&&g(M.specularIntensityMap.channel),transmissionMapUv:Ht&&g(M.transmissionMap.channel),thicknessMapUv:ae&&g(M.thicknessMap.channel),alphaMapUv:wt&&g(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(P||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:Ft,vertexUv3s:ue,pointsUvs:st.isPoints===!0&&!!F.attributes.uv&&(W||wt),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:st.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,useLegacyLights:i._useLegacyLights,decodeVideoTexture:W&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Et&&M.extensions.derivatives===!0,extensionFragDepth:Et&&M.extensions.fragDepth===!0,extensionDrawBuffers:Et&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Et&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Et&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function w(M){let S=x[M.type],D;if(S){let G=On[S];D=jp.clone(G.uniforms)}else D=M.uniforms;return D}function R(M,S){let D;for(let G=0,st=l.length;G<st;G++){let U=l[G];if(U.cacheKey===S){D=U,++D.usedTimes;break}}return D===void 0&&(D=new cx(i,S,M,r),l.push(D)),D}function A(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function E(M){c.remove(M)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:l,dispose:L}}function ux(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,x,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||dx),n.length>1&&n.sort(d||Nu),s.length>1&&s.sort(d||Nu)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xx(i,t){let e=new px,n=mx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new zt,o=new zt;function c(h,u){let d=0,p=0,x=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,m=0,f=0,v=0,y=0,w=0,R=0,A=0,E=0,L=0,M=0;h.sort(yx);let S=u===!0?Math.PI:1;for(let G=0,st=h.length;G<st;G++){let U=h[G],F=U.color,Y=U.intensity,rt=U.distance,ot=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*Y*S,p+=F.g*Y*S,x+=F.b*Y*S;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(U.sh.coefficients[tt],Y);M++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let dt=U.shadow,et=n.get(U);et.shadowBias=dt.bias,et.shadowNormalBias=dt.normalBias,et.shadowRadius=dt.radius,et.shadowMapSize=dt.mapSize,s.directionalShadow[g]=et,s.directionalShadowMap[g]=ot,s.directionalShadowMatrix[g]=U.shadow.matrix,w++}s.directional[g]=tt,g++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(F).multiplyScalar(Y*S),tt.distance=rt,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,s.spot[f]=tt;let dt=U.shadow;if(U.map&&(s.spotLightMap[E]=U.map,E++,dt.updateMatrices(U),U.castShadow&&L++),s.spotLightMatrix[f]=dt.matrix,U.castShadow){let et=n.get(U);et.shadowBias=dt.bias,et.shadowNormalBias=dt.normalBias,et.shadowRadius=dt.radius,et.shadowMapSize=dt.mapSize,s.spotShadow[f]=et,s.spotShadowMap[f]=ot,A++}f++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(F).multiplyScalar(Y),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=tt,v++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*S),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let dt=U.shadow,et=n.get(U);et.shadowBias=dt.bias,et.shadowNormalBias=dt.normalBias,et.shadowRadius=dt.radius,et.shadowMapSize=dt.mapSize,et.shadowCameraNear=dt.camera.near,et.shadowCameraFar=dt.camera.far,s.pointShadow[m]=et,s.pointShadowMap[m]=ot,s.pointShadowMatrix[m]=U.shadow.matrix,R++}s.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(Y*S),tt.groundColor.copy(U.groundColor).multiplyScalar(Y*S),s.hemi[y]=tt,y++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let D=s.hash;(D.directionalLength!==g||D.pointLength!==m||D.spotLength!==f||D.rectAreaLength!==v||D.hemiLength!==y||D.numDirectionalShadows!==w||D.numPointShadows!==R||D.numSpotShadows!==A||D.numSpotMaps!==E||D.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+E-L,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,D.directionalLength=g,D.pointLength=m,D.spotLength=f,D.rectAreaLength=v,D.hemiLength=y,D.numDirectionalShadows=w,D.numPointShadows=R,D.numSpotShadows=A,D.numSpotMaps=E,D.numLightProbes=M,s.version=gx++)}function l(h,u){let d=0,p=0,x=0,g=0,m=0,f=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let w=h[v];if(w.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(w.isSpotLight){let R=s.spot[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),x++}else if(w.isRectAreaLight){let R=s.rectArea[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(w.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function ku(i,t){let e=new xx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function vx(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new ku(i,t),e.set(r,[c])):a>=o.length?(c=new ku(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Wc=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function bx(i,t,e){let n=new br,s=new Mt,r=new Mt,a=new Ve,o=new Wc({depthPacking:Ap}),c=new Xc,l={},h=e.maxTextureSize,u={[kn]:We,[We]:kn,[en]:en},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:_x,fragmentShader:Mx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new oe;x.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let f=this.type;this.render=function(A,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(bi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let st=f!==jn&&this.type===jn,U=f===jn&&this.type!==jn;for(let F=0,Y=A.length;F<Y;F++){let rt=A[F],ot=rt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let tt=ot.getFrameExtents();if(s.multiply(tt),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,ot.mapSize.y=r.y)),ot.map===null||st===!0||U===!0){let et=this.type!==jn?{minFilter:on,magFilter:on}:{};ot.map!==null&&ot.map.dispose(),ot.map=new An(s.x,s.y,et),ot.map.texture.name=rt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let dt=ot.getViewportCount();for(let et=0;et<dt;et++){let pt=ot.getViewport(et);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),G.viewport(a),ot.updateMatrices(rt,et),n=ot.getFrustum(),w(E,L,ot.camera,rt,this.type)}ot.isPointLightShadow!==!0&&this.type===jn&&v(ot,L),ot.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,D)};function v(A,E){let L=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,L,p,g,null)}function y(A,E,L,M){let S=null,D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=S.uuid,st=E.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let F=U[st];F===void 0&&(F=S.clone(),U[st]=F,E.addEventListener("dispose",R)),S=F}if(S.visible=E.visible,S.wireframe=E.wireframe,M===jn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=L}return S}function w(A,E,L,M,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let st=t.update(A),U=A.material;if(Array.isArray(U)){let F=st.groups;for(let Y=0,rt=F.length;Y<rt;Y++){let ot=F[Y],tt=U[ot.materialIndex];if(tt&&tt.visible){let dt=y(A,tt,M,S);A.onBeforeShadow(i,A,E,L,st,dt,ot),i.renderBufferDirect(L,null,st,dt,A,ot),A.onAfterShadow(i,A,E,L,st,dt,ot)}}}else if(U.visible){let F=y(A,U,M,S);A.onBeforeShadow(i,A,E,L,st,F,null),i.renderBufferDirect(L,null,st,F,A,null),A.onAfterShadow(i,A,E,L,st,F,null)}}let G=A.children;for(let st=0,U=G.length;st<U;st++)w(G[st],E,L,M,S)}function R(A){A.target.removeEventListener("dispose",R);for(let L in l){let M=l[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function wx(i,t,e){let n=e.isWebGL2;function s(){let N=!1,_t=new Ve,Et=null,Vt=new Ve(0,0,0,0);return{setMask:function(Ft){Et!==Ft&&!N&&(i.colorMask(Ft,Ft,Ft,Ft),Et=Ft)},setLocked:function(Ft){N=Ft},setClear:function(Ft,ue,le,Le,Xe){Xe===!0&&(Ft*=Le,ue*=Le,le*=Le),_t.set(Ft,ue,le,Le),Vt.equals(_t)===!1&&(i.clearColor(Ft,ue,le,Le),Vt.copy(_t))},reset:function(){N=!1,Et=null,Vt.set(-1,0,0,0)}}}function r(){let N=!1,_t=null,Et=null,Vt=null;return{setTest:function(Ft){Ft?q(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!N&&(i.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(Et!==Ft){switch(Ft){case ip:i.depthFunc(i.NEVER);break;case sp:i.depthFunc(i.ALWAYS);break;case rp:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case ap:i.depthFunc(i.EQUAL);break;case op:i.depthFunc(i.GEQUAL);break;case cp:i.depthFunc(i.GREATER);break;case lp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ft}},setLocked:function(Ft){N=Ft},setClear:function(Ft){Vt!==Ft&&(i.clearDepth(Ft),Vt=Ft)},reset:function(){N=!1,_t=null,Et=null,Vt=null}}}function a(){let N=!1,_t=null,Et=null,Vt=null,Ft=null,ue=null,le=null,Le=null,Xe=null;return{setTest:function(he){N||(he?q(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(he){_t!==he&&!N&&(i.stencilMask(he),_t=he)},setFunc:function(he,Be,un){(Et!==he||Vt!==Be||Ft!==un)&&(i.stencilFunc(he,Be,un),Et=he,Vt=Be,Ft=un)},setOp:function(he,Be,un){(ue!==he||le!==Be||Le!==un)&&(i.stencilOp(he,Be,un),ue=he,le=Be,Le=un)},setLocked:function(he){N=he},setClear:function(he){Xe!==he&&(i.clearStencil(he),Xe=he)},reset:function(){N=!1,_t=null,Et=null,Vt=null,Ft=null,ue=null,le=null,Le=null,Xe=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},p={},x=new WeakMap,g=[],m=null,f=!1,v=null,y=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,st=null,U=null,F=null,Y=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,tt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ot=tt>=1):dt.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ot=tt>=2);let et=null,pt={},K=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),bt=new Ve().fromArray(K),St=new Ve().fromArray(ht);function Rt(N,_t,Et,Vt){let Ft=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<Et;le++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(_t+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return ue}let k={};k[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(k[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),q(i.DEPTH_TEST),c.setFunc(Ca),$(!1),b(yh),q(i.CULL_FACE),P(bi);function q(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function W(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function X(N,_t){return p[N]!==_t?(i.bindFramebuffer(N,_t),p[N]=_t,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=_t),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function T(N,_t){let Et=g,Vt=!1;if(N)if(Et=x.get(_t),Et===void 0&&(Et=[],x.set(_t,Et)),N.isWebGLMultipleRenderTargets){let Ft=N.texture;if(Et.length!==Ft.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,le=Ft.length;ue<le;ue++)Et[ue]=i.COLOR_ATTACHMENT0+ue;Et.length=Ft.length,Vt=!0}}else Et[0]!==i.COLOR_ATTACHMENT0&&(Et[0]=i.COLOR_ATTACHMENT0,Vt=!0);else Et[0]!==i.BACK&&(Et[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(Et):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Et))}function H(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let B={[Fi]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};if(n)B[Mh]=i.MIN,B[bh]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(B[Mh]=N.MIN_EXT,B[bh]=N.MAX_EXT)}let z={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,_t,Et,Vt,Ft,ue,le,Le,Xe,he){if(N===bi){f===!0&&(W(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),N!==zf){if(N!==v||he!==D){if((y!==Fi||A!==Fi)&&(i.blendEquation(i.FUNC_ADD),y=Fi,A=Fi),he)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,R=null,E=null,L=null,M.set(0,0,0),S=0,v=N,D=he}return}Ft=Ft||_t,ue=ue||Et,le=le||Vt,(_t!==y||Ft!==A)&&(i.blendEquationSeparate(B[_t],B[Ft]),y=_t,A=Ft),(Et!==w||Vt!==R||ue!==E||le!==L)&&(i.blendFuncSeparate(z[Et],z[Vt],z[ue],z[le]),w=Et,R=Vt,E=ue,L=le),(Le.equals(M)===!1||Xe!==S)&&(i.blendColor(Le.r,Le.g,Le.b,Xe),M.copy(Le),S=Xe),v=N,D=!1}function V(N,_t){N.side===en?W(i.CULL_FACE):q(i.CULL_FACE);let Et=N.side===We;_t&&(Et=!Et),$(Et),N.blending===Rs&&N.transparent===!1?P(bi):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let Vt=N.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),O(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function b(N){N!==Hf?(q(i.CULL_FACE),N!==st&&(N===yh?i.cullFace(i.BACK):N===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),st=N}function _(N){N!==U&&(ot&&i.lineWidth(N),U=N)}function O(N,_t,Et){N?(q(i.POLYGON_OFFSET_FILL),(F!==_t||Y!==Et)&&(i.polygonOffset(_t,Et),F=_t,Y=Et)):W(i.POLYGON_OFFSET_FILL)}function J(N){N?q(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Q(N){N===void 0&&(N=i.TEXTURE0+rt-1),et!==N&&(i.activeTexture(N),et=N)}function j(N,_t,Et){Et===void 0&&(et===null?Et=i.TEXTURE0+rt-1:Et=et);let Vt=pt[Et];Vt===void 0&&(Vt={type:void 0,texture:void 0},pt[Et]=Vt),(Vt.type!==N||Vt.texture!==_t)&&(et!==Et&&(i.activeTexture(Et),et=Et),i.bindTexture(N,_t||k[N]),Vt.type=N,Vt.texture=_t)}function yt(){let N=pt[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){bt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),bt.copy(N))}function Ht(N){St.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function ae(N,_t){let Et=u.get(_t);Et===void 0&&(Et=new WeakMap,u.set(_t,Et));let Vt=Et.get(N);Vt===void 0&&(Vt=i.getUniformBlockIndex(_t,N.name),Et.set(N,Vt))}function Jt(N,_t){let Vt=u.get(_t).get(N);h.get(_t)!==Vt&&(i.uniformBlockBinding(_t,Vt,N.__bindingPointIndex),h.set(_t,Vt))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},et=null,pt={},p={},x=new WeakMap,g=[],m=null,f=!1,v=null,y=null,w=null,R=null,A=null,E=null,L=null,M=new It(0,0,0),S=0,D=!1,G=null,st=null,U=null,F=null,Y=null,bt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:q,disable:W,bindFramebuffer:X,drawBuffers:T,useProgram:H,setBlending:P,setMaterial:V,setFlipSided:$,setCullFace:b,setLineWidth:_,setPolygonOffset:O,setScissorTest:J,activeTexture:Q,bindTexture:j,unbindTexture:yt,compressedTexImage2D:ft,compressedTexImage3D:xt,texImage2D:vt,texImage3D:At,updateUBOMapping:ae,uniformBlockBinding:Jt,texStorage2D:Ct,texStorage3D:mt,texSubImage2D:Pt,texSubImage3D:Ut,compressedTexSubImage2D:ut,compressedTexSubImage3D:$t,scissor:Dt,viewport:Ht,reset:wt}}function Ex(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,_){return p?new OffscreenCanvas(b,_):ka("canvas")}function g(b,_,O,J){let Q=1;if((b.width>J||b.height>J)&&(Q=J/Math.max(b.width,b.height)),Q<1||_===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let j=_?Dc:Math.floor,yt=j(Q*b.width),ft=j(Q*b.height);u===void 0&&(u=x(yt,ft));let xt=O?x(yt,ft):u;return xt.width=yt,xt.height=ft,xt.getContext("2d").drawImage(b,0,0,yt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+yt+"x"+ft+")."),xt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return tu(b.width)&&tu(b.height)}function f(b){return o?!1:b.wrapS!==Sn||b.wrapT!==Sn||b.minFilter!==on&&b.minFilter!==xn}function v(b,_){return b.generateMipmaps&&_&&b.minFilter!==on&&b.minFilter!==xn}function y(b){i.generateMipmap(b)}function w(b,_,O,J,Q=!1){if(o===!1)return _;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=_;if(_===i.RED&&(O===i.FLOAT&&(j=i.R32F),O===i.HALF_FLOAT&&(j=i.R16F),O===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.R8UI),O===i.UNSIGNED_SHORT&&(j=i.R16UI),O===i.UNSIGNED_INT&&(j=i.R32UI),O===i.BYTE&&(j=i.R8I),O===i.SHORT&&(j=i.R16I),O===i.INT&&(j=i.R32I)),_===i.RG&&(O===i.FLOAT&&(j=i.RG32F),O===i.HALF_FLOAT&&(j=i.RG16F),O===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RGBA){let yt=Q?Ia:de.getTransfer(J);O===i.FLOAT&&(j=i.RGBA32F),O===i.HALF_FLOAT&&(j=i.RGBA16F),O===i.UNSIGNED_BYTE&&(j=yt===xe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function R(b,_,O){return v(b,O)===!0||b.isFramebufferTexture&&b.minFilter!==on&&b.minFilter!==xn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function A(b){return b===on||b===wh||b===Vo?i.NEAREST:i.LINEAR}function E(b){let _=b.target;_.removeEventListener("dispose",E),M(_),_.isVideoTexture&&h.delete(_)}function L(b){let _=b.target;_.removeEventListener("dispose",L),D(_)}function M(b){let _=n.get(b);if(_.__webglInit===void 0)return;let O=b.source,J=d.get(O);if(J){let Q=J[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(J).length===0&&d.delete(O)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let O=b.source,J=d.get(O);delete J[_.__cacheKey],a.memory.textures--}function D(b){let _=b.texture,O=n.get(b),J=n.get(_);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(O.__webglFramebuffer[Q]))for(let j=0;j<O.__webglFramebuffer[Q].length;j++)i.deleteFramebuffer(O.__webglFramebuffer[Q][j]);else i.deleteFramebuffer(O.__webglFramebuffer[Q]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[Q])}else{if(Array.isArray(O.__webglFramebuffer))for(let Q=0;Q<O.__webglFramebuffer.length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[Q]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let Q=0;Q<O.__webglColorRenderbuffer.length;Q++)O.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[Q]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Q=0,j=_.length;Q<j;Q++){let yt=n.get(_[Q]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(_[Q])}n.remove(_),n.remove(b)}let G=0;function st(){G=0}function U(){let b=G;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function F(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Y(b,_){let O=n.get(b);if(b.isVideoTexture&&V(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(O,b,_);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function rt(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){bt(O,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function ot(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){bt(O,b,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function tt(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){St(O,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let dt={[si]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},et={[on]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[yp]:i.LINEAR_MIPMAP_NEAREST,[vr]:i.LINEAR_MIPMAP_LINEAR},pt={[Cp]:i.NEVER,[Np]:i.ALWAYS,[Pp]:i.LESS,[ud]:i.LEQUAL,[Lp]:i.EQUAL,[Up]:i.GEQUAL,[Ip]:i.GREATER,[Dp]:i.NOTEQUAL};function K(b,_,O){if(O?(i.texParameteri(b,i.TEXTURE_WRAP_S,dt[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,dt[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,dt[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,et[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,et[_.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==Sn||_.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,A(_.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,A(_.minFilter)),_.minFilter!==on&&_.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let J=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===on||_.minFilter!==Vo&&_.minFilter!==vr||_.type===Mi&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===_r&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function ht(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let j=F(_);if(j!==b.__cacheKey){Q[j]===void 0&&(Q[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[j].usedTimes++;let yt=Q[b.__cacheKey];yt!==void 0&&(Q[b.__cacheKey].usedTimes--,yt.usedTimes===0&&S(_)),b.__cacheKey=j,b.__webglTexture=Q[j].texture}return O}function bt(b,_,O){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let Q=ht(b,_),j=_.source;e.bindTexture(J,b.__webglTexture,i.TEXTURE0+O);let yt=n.get(j);if(j.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);let ft=de.getPrimaries(de.workingColorSpace),xt=_.colorSpace===vn?null:de.getPrimaries(_.colorSpace),Pt=_.colorSpace===vn||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ut=f(_)&&m(_.image)===!1,ut=g(_.image,Ut,!1,s.maxTextureSize);ut=$(_,ut);let $t=m(ut)||o,Ct=r.convert(_.format,_.colorSpace),mt=r.convert(_.type),vt=w(_.internalFormat,Ct,mt,_.colorSpace,_.isVideoTexture);K(J,_,$t);let At,Dt=_.mipmaps,Ht=o&&_.isVideoTexture!==!0&&vt!==ld,ae=yt.__version===void 0||Q===!0,Jt=R(_,ut,$t);if(_.isDepthTexture)vt=i.DEPTH_COMPONENT,o?_.type===Mi?vt=i.DEPTH_COMPONENT32F:_.type===_i?vt=i.DEPTH_COMPONENT24:_.type===zi?vt=i.DEPTH24_STENCIL8:vt=i.DEPTH_COMPONENT16:_.type===Mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Gi&&vt===i.DEPTH_COMPONENT&&_.type!==wl&&_.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=_i,mt=r.convert(_.type)),_.format===Ds&&vt===i.DEPTH_COMPONENT&&(vt=i.DEPTH_STENCIL,_.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=zi,mt=r.convert(_.type))),ae&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,vt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,vt,ut.width,ut.height,0,Ct,mt,null));else if(_.isDataTexture)if(Dt.length>0&&$t){Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,mt,At.data):e.texImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,Ct,mt,At.data);_.generateMipmaps=!1}else Ht?(ae&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Ct,mt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,vt,ut.width,ut.height,0,Ct,mt,ut.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,Dt[0].width,Dt[0].height,ut.depth);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],_.format!==Tn?Ct!==null?Ht?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,At.width,At.height,ut.depth,Ct,At.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,vt,At.width,At.height,ut.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,At.width,At.height,ut.depth,Ct,mt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,vt,At.width,At.height,ut.depth,0,Ct,mt,At.data)}else{Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],_.format!==Tn?Ct!==null?Ht?e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,At.width,At.height,Ct,mt,At.data):e.texImage2D(i.TEXTURE_2D,wt,vt,At.width,At.height,0,Ct,mt,At.data)}else if(_.isDataArrayTexture)Ht?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,mt,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,ut.width,ut.height,ut.depth,0,Ct,mt,ut.data);else if(_.isData3DTexture)Ht?(ae&&e.texStorage3D(i.TEXTURE_3D,Jt,vt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,mt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,vt,ut.width,ut.height,ut.depth,0,Ct,mt,ut.data);else if(_.isFramebufferTexture){if(ae)if(Ht)e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height);else{let wt=ut.width,N=ut.height;for(let _t=0;_t<Jt;_t++)e.texImage2D(i.TEXTURE_2D,_t,vt,wt,N,0,Ct,mt,null),wt>>=1,N>>=1}}else if(Dt.length>0&&$t){Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)At=Dt[wt],Ht?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Ct,mt,At):e.texImage2D(i.TEXTURE_2D,wt,vt,Ct,mt,At);_.generateMipmaps=!1}else Ht?(ae&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,mt,ut)):e.texImage2D(i.TEXTURE_2D,0,vt,Ct,mt,ut);v(_,$t)&&y(J),yt.__version=j.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function St(b,_,O){if(_.image.length!==6)return;let J=ht(b,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let j=n.get(Q);if(Q.version!==j.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let yt=de.getPrimaries(de.workingColorSpace),ft=_.colorSpace===vn?null:de.getPrimaries(_.colorSpace),xt=_.colorSpace===vn||yt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Pt=_.isCompressedTexture||_.image[0].isCompressedTexture,Ut=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let wt=0;wt<6;wt++)!Pt&&!Ut?ut[wt]=g(_.image[wt],!1,!0,s.maxCubemapSize):ut[wt]=Ut?_.image[wt].image:_.image[wt],ut[wt]=$(_,ut[wt]);let $t=ut[0],Ct=m($t)||o,mt=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),At=w(_.internalFormat,mt,vt,_.colorSpace),Dt=o&&_.isVideoTexture!==!0,Ht=j.__version===void 0||J===!0,ae=R(_,$t,Ct);K(i.TEXTURE_CUBE_MAP,_,Ct);let Jt;if(Pt){Dt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,$t.width,$t.height);for(let wt=0;wt<6;wt++){Jt=ut[wt].mipmaps;for(let N=0;N<Jt.length;N++){let _t=Jt[N];_.format!==Tn?mt!==null?Dt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,_t.width,_t.height,mt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,At,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,_t.width,_t.height,mt,vt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,At,_t.width,_t.height,0,mt,vt,_t.data)}}}else{Jt=_.mipmaps,Dt&&Ht&&(Jt.length>0&&ae++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,ut[0].width,ut[0].height));for(let wt=0;wt<6;wt++)if(Ut){Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ut[wt].width,ut[wt].height,mt,vt,ut[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,At,ut[wt].width,ut[wt].height,0,mt,vt,ut[wt].data);for(let N=0;N<Jt.length;N++){let Et=Jt[N].image[wt].image;Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,Et.width,Et.height,mt,vt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,At,Et.width,Et.height,0,mt,vt,Et.data)}}else{Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,mt,vt,ut[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,At,mt,vt,ut[wt]);for(let N=0;N<Jt.length;N++){let _t=Jt[N];Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,mt,vt,_t.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,At,mt,vt,_t.image[wt])}}}v(_,Ct)&&y(i.TEXTURE_CUBE_MAP),j.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Rt(b,_,O,J,Q,j){let yt=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),xt=w(O.internalFormat,yt,ft,O.colorSpace);if(!n.get(_).__hasExternalTextures){let Ut=Math.max(1,_.width>>j),ut=Math.max(1,_.height>>j);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,j,xt,Ut,ut,_.depth,0,yt,ft,null):e.texImage2D(Q,j,xt,Ut,ut,0,yt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,n.get(O).__webglTexture,0,z(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,n.get(O).__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(b,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer&&!_.stencilBuffer){let J=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||P(_)){let Q=_.depthTexture;Q&&Q.isDepthTexture&&(Q.type===Mi?J=i.DEPTH_COMPONENT32F:Q.type===_i&&(J=i.DEPTH_COMPONENT24));let j=z(_);P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,J,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,j,J,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(_.depthBuffer&&_.stencilBuffer){let J=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let J=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let Q=0;Q<J.length;Q++){let j=J[Q],yt=r.convert(j.format,j.colorSpace),ft=r.convert(j.type),xt=w(j.internalFormat,yt,ft,j.colorSpace),Pt=z(_);O&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,_.width,_.height):P(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,xt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let J=n.get(_.depthTexture).__webglTexture,Q=z(_);if(_.depthTexture.format===Gi)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Ds)P(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function W(b){let _=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");q(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]=i.createRenderbuffer(),k(_.__webglDepthbuffer[J],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),k(_.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(b,_,O){let J=n.get(b);_!==void 0&&Rt(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&W(b)}function T(b){let _=b.texture,O=n.get(b),J=n.get(_);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++);let Q=b.isWebGLCubeRenderTarget===!0,j=b.isWebGLMultipleRenderTargets===!0,yt=m(b)||o;if(Q){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let xt=0;xt<_.mipmaps.length;xt++)O.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(j)if(s.drawBuffers){let ft=b.texture;for(let xt=0,Pt=ft.length;xt<Pt;xt++){let Ut=n.get(ft[xt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&P(b)===!1){let ft=j?_:[_];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<ft.length;xt++){let Pt=ft[xt];O.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);let Ut=r.convert(Pt.format,Pt.colorSpace),ut=r.convert(Pt.type),$t=w(Pt.internalFormat,Ut,ut,Pt.colorSpace,b.isXRRenderTarget===!0),Ct=z(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,$t,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),k(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),K(i.TEXTURE_CUBE_MAP,_,yt);for(let ft=0;ft<6;ft++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)Rt(O.__webglFramebuffer[ft][xt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else Rt(O.__webglFramebuffer[ft],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);v(_,yt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){let ft=b.texture;for(let xt=0,Pt=ft.length;xt<Pt;xt++){let Ut=ft[xt],ut=n.get(Ut);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),K(i.TEXTURE_2D,Ut,yt),Rt(O.__webglFramebuffer,b,Ut,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),v(Ut,yt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,J.__webglTexture),K(ft,_,yt),o&&_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)Rt(O.__webglFramebuffer[xt],b,_,i.COLOR_ATTACHMENT0,ft,xt);else Rt(O.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ft,0);v(_,yt)&&y(ft),e.unbindTexture()}b.depthBuffer&&W(b)}function H(b){let _=m(b)||o,O=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let J=0,Q=O.length;J<Q;J++){let j=O[J];if(v(j,_)){let yt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ft=n.get(j).__webglTexture;e.bindTexture(yt,ft),y(yt),e.unbindTexture()}}}function B(b){if(o&&b.samples>0&&P(b)===!1){let _=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],O=b.width,J=b.height,Q=i.COLOR_BUFFER_BIT,j=[],yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(b),xt=b.isWebGLMultipleRenderTargets===!0;if(xt)for(let Pt=0;Pt<_.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Pt=0;Pt<_.length;Pt++){j.push(i.COLOR_ATTACHMENT0+Pt),b.depthBuffer&&j.push(yt);let Ut=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Ut===!1&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),xt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]),Ut===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[yt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[yt])),xt){let ut=n.get(_[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<_.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]);let Ut=n.get(_[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function z(b){return Math.min(s.maxSamples,b.samples)}function P(b){let _=n.get(b);return o&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function V(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function $(b,_){let O=b.colorSpace,J=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Ic||O!==ri&&O!==vn&&(de.getTransfer(O)===xe?o===!1?t.has("EXT_sRGB")===!0&&J===Tn?(b.format=Ic,b.minFilter=xn,b.generateMipmaps=!1):_=Fa.sRGBToLinear(_):(J!==Tn||Q!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}this.allocateTextureUnit=U,this.resetTextureUnits=st,this.setTexture2D=Y,this.setTexture2DArray=rt,this.setTexture3D=ot,this.setTextureCube=tt,this.rebindTextures=X,this.setupRenderTarget=T,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=P}function Sx(i,t,e){let n=e.isWebGL2;function s(r,a=vn){let o,c=de.getTransfer(a);if(r===Ei)return i.UNSIGNED_BYTE;if(r===sd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===rd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===xp)return i.BYTE;if(r===vp)return i.SHORT;if(r===wl)return i.UNSIGNED_SHORT;if(r===id)return i.INT;if(r===_i)return i.UNSIGNED_INT;if(r===Mi)return i.FLOAT;if(r===_r)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===_p)return i.ALPHA;if(r===Tn)return i.RGBA;if(r===Mp)return i.LUMINANCE;if(r===bp)return i.LUMINANCE_ALPHA;if(r===Gi)return i.DEPTH_COMPONENT;if(r===Ds)return i.DEPTH_STENCIL;if(r===Ic)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wp)return i.RED;if(r===ad)return i.RED_INTEGER;if(r===Ep)return i.RG;if(r===od)return i.RG_INTEGER;if(r===cd)return i.RGBA_INTEGER;if(r===Wo||r===Xo||r===qo||r===Yo)if(c===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Eh||r===Sh||r===Th||r===Ah)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Eh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Th)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ah)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ld)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rh||r===Ch)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Rh)return c===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ch)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ph||r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===Oh||r===kh||r===Fh||r===Hh||r===Bh||r===zh||r===Gh||r===Vh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ph)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Lh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ih)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vh)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$o||r===Wh||r===Xh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===$o)return c===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Wh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Xh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sp||r===qh||r===Yh||r===$h)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===$o)return o.COMPRESSED_RED_RGTC1_EXT;if(r===qh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$h)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var qc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ot=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tx={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yc=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,g=e.getContextAttributes(),m=null,f=null,v=[],y=[],w=new Mt,R=null,A=new Ye;A.layers.enable(1),A.viewport=new Ve;let E=new Ye;E.layers.enable(2),E.viewport=new Ve;let L=[A,E],M=new qc;M.layers.enable(1),M.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=v[K];return ht===void 0&&(ht=new mr,v[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=v[K];return ht===void 0&&(ht=new mr,v[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=v[K];return ht===void 0&&(ht=new mr,v[K]=ht),ht.getHandSpace()};function G(K){let ht=y.indexOf(K.inputSource);if(ht===-1)return;let bt=v[ht];bt!==void 0&&(bt.update(K.inputSource,K.frame,l||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function st(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",U);for(let K=0;K<v.length;K++){let ht=y[K];ht!==null&&(y[K]=null,v[K].disconnect(ht))}S=null,D=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",st),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ht={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new An(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,bt=null,St=null;g.depth&&(St=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Ds:Gi,bt=g.stencil?zi:_i);let Rt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new An(d.textureWidth,d.textureHeight,{format:Tn,type:Ei,depthTexture:new qa(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let k=t.properties.get(f);k.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(K){for(let ht=0;ht<K.removed.length;ht++){let bt=K.removed[ht],St=y.indexOf(bt);St>=0&&(y[St]=null,v[St].disconnect(bt))}for(let ht=0;ht<K.added.length;ht++){let bt=K.added[ht],St=y.indexOf(bt);if(St===-1){for(let k=0;k<v.length;k++)if(k>=y.length){y.push(bt),St=k;break}else if(y[k]===null){y[k]=bt,St=k;break}if(St===-1)break}let Rt=v[St];Rt&&Rt.connect(bt)}}let F=new I,Y=new I;function rt(K,ht,bt){F.setFromMatrixPosition(ht.matrixWorld),Y.setFromMatrixPosition(bt.matrixWorld);let St=F.distanceTo(Y),Rt=ht.projectionMatrix.elements,k=bt.projectionMatrix.elements,q=Rt[14]/(Rt[10]-1),W=Rt[14]/(Rt[10]+1),X=(Rt[9]+1)/Rt[5],T=(Rt[9]-1)/Rt[5],H=(Rt[8]-1)/Rt[0],B=(k[8]+1)/k[0],z=q*H,P=q*B,V=St/(-H+B),$=V*-H;ht.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($),K.translateZ(V),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let b=q+V,_=W+V,O=z-$,J=P+(St-$),Q=X*W/_*b,j=T*W/_*b;K.projectionMatrix.makePerspective(O,J,Q,j,b,_),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function ot(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;M.near=E.near=A.near=K.near,M.far=E.far=A.far=K.far,(S!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,D=M.far);let ht=K.parent,bt=M.cameras;ot(M,ht);for(let St=0;St<bt.length;St++)ot(bt[St],ht);bt.length===2?rt(M,A,E):M.projectionMatrix.copy(A.projectionMatrix),tt(K,M,ht)};function tt(K,ht,bt){bt===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Oa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let dt=null;function et(K,ht){if(h=ht.getViewerPose(l||a),x=ht,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let St=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,St=!0);for(let Rt=0;Rt<bt.length;Rt++){let k=bt[Rt],q=null;if(p!==null)q=p.getViewport(k);else{let X=u.getViewSubImage(d,k);q=X.viewport,Rt===0&&(t.setRenderTargetTextures(f,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(f))}let W=L[Rt];W===void 0&&(W=new Ye,W.layers.enable(Rt),W.viewport=new Ve,L[Rt]=W),W.matrix.fromArray(k.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(k.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(q.x,q.y,q.width,q.height),Rt===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),St===!0&&M.cameras.push(W)}}for(let bt=0;bt<v.length;bt++){let St=y[bt],Rt=v[bt];St!==null&&Rt!==void 0&&Rt.update(St,ht,l||a)}dt&&dt(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),x=null}let pt=new md;pt.setAnimationLoop(et),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}};function Ax(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,pd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,y,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===We&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===We&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*y,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===We&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,y){let w=y.program;n.uniformBlockBinding(v,w)}function l(v,y){let w=s[v.id];w===void 0&&(x(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let y=u();v.__bindingPointIndex=y;let w=i.createBuffer(),R=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,w),w}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],w=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,E=w.length;A<E;A++){let L=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,S=L.length;M<S;M++){let D=L[M];if(p(D,A,M,R)===!0){let G=D.__offset,st=Array.isArray(D.value)?D.value:[D.value],U=0;for(let F=0;F<st.length;F++){let Y=st[F],rt=g(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+U,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,U),U+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,w,R){let A=v.value,E=y+"_"+w;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let L=R[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function x(v){let y=v.uniforms,w=0,R=16;for(let E=0,L=y.length;E<L;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,D=M.length;S<D;S++){let G=M[S],st=Array.isArray(G.value)?G.value:[G.value];for(let U=0,F=st.length;U<F;U++){let Y=st[U],rt=g(Y),ot=w%R;ot!==0&&R-ot<rt.boundary&&(w+=R-ot),G.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=rt.storage}}}let A=w%R;return A>0&&(w+=R-A),v.__size=w,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wr=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,f=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,w=!1,R=0,A=0,E=null,L=-1,M=null,S=new Ve,D=new Ve,G=null,st=new It(0),U=0,F=e.width,Y=e.height,rt=1,ot=null,tt=null,dt=new Ve(0,0,F,Y),et=new Ve(0,0,F,Y),pt=!1,K=new br,ht=!1,bt=!1,St=null,Rt=new zt,k=new Mt,q=new I,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function X(){return E===null?rt:1}let T=n;function H(C,Z){for(let it=0;it<C.length;it++){let at=C[it],nt=e.getContext(at,Z);if(nt!==null)return nt}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",_t,!1),T===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),T=H(Z,C),T===null)throw H(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),T.getShaderPrecisionFormat===void 0&&(T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let B,z,P,V,$,b,_,O,J,Q,j,yt,ft,xt,Pt,Ut,ut,$t,Ct,mt,vt,At,Dt,Ht;function ae(){B=new Yg(T),z=new zg(T,B,t),B.init(z),At=new Sx(T,B,z),P=new wx(T,B,z),V=new Jg(T),$=new ux,b=new Ex(T,B,P,$,z,At,V),_=new Vg(y),O=new qg(y),J=new s0(T,z),Dt=new Hg(T,B,J,z),Q=new $g(T,J,V,Dt),j=new ty(T,Q,J,V),Ct=new jg(T,z,b),Ut=new Gg($),yt=new hx(y,_,O,B,z,Dt,Ut),ft=new Ax(y,$),xt=new fx,Pt=new vx(B,z),$t=new Fg(y,_,O,P,j,d,c),ut=new bx(y,j,z),Ht=new Rx(T,V,z,P),mt=new Bg(T,B,V,z),vt=new Zg(T,B,V,z),V.programs=yt.programs,y.capabilities=z,y.extensions=B,y.properties=$,y.renderLists=xt,y.shadowMap=ut,y.state=P,y.info=V}ae();let Jt=new Yc(y,T);this.xr=Jt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=B.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=B.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(C){C!==void 0&&(rt=C,this.setSize(F,Y,!1))},this.getSize=function(C){return C.set(F,Y)},this.setSize=function(C,Z,it=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,Y=Z,e.width=Math.floor(C*rt),e.height=Math.floor(Z*rt),it===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(F*rt,Y*rt).floor()},this.setDrawingBufferSize=function(C,Z,it){F=C,Y=Z,rt=it,e.width=Math.floor(C*it),e.height=Math.floor(Z*it),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,Z,it,at){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,Z,it,at),P.viewport(S.copy(dt).multiplyScalar(rt).floor())},this.getScissor=function(C){return C.copy(et)},this.setScissor=function(C,Z,it,at){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,Z,it,at),P.scissor(D.copy(et).multiplyScalar(rt).floor())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){P.setScissorTest(pt=C)},this.setOpaqueSort=function(C){ot=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(C=!0,Z=!0,it=!0){let at=0;if(C){let nt=!1;if(E!==null){let Lt=E.texture.format;nt=Lt===cd||Lt===od||Lt===ad}if(nt){let Lt=E.texture.type,kt=Lt===Ei||Lt===_i||Lt===wl||Lt===zi||Lt===sd||Lt===rd,Xt=$t.getClearColor(),Zt=$t.getClearAlpha(),te=Xt.r,Kt=Xt.g,Qt=Xt.b;kt?(p[0]=te,p[1]=Kt,p[2]=Qt,p[3]=Zt,T.clearBufferuiv(T.COLOR,0,p)):(x[0]=te,x[1]=Kt,x[2]=Qt,x[3]=Zt,T.clearBufferiv(T.COLOR,0,x))}else at|=T.COLOR_BUFFER_BIT}Z&&(at|=T.DEPTH_BUFFER_BIT),it&&(at|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),xt.dispose(),Pt.dispose(),$.dispose(),_.dispose(),O.dispose(),j.dispose(),Dt.dispose(),Ht.dispose(),yt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Xe),Jt.removeEventListener("sessionend",he),St&&(St.dispose(),St=null),Be.stop()};function wt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=V.autoReset,Z=ut.enabled,it=ut.autoUpdate,at=ut.needsUpdate,nt=ut.type;ae(),V.autoReset=C,ut.enabled=Z,ut.autoUpdate=it,ut.needsUpdate=at,ut.type=nt}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Et(C){let Z=C.target;Z.removeEventListener("dispose",Et),Vt(Z)}function Vt(C){Ft(C),$.remove(C)}function Ft(C){let Z=$.get(C).programs;Z!==void 0&&(Z.forEach(function(it){yt.releaseProgram(it)}),C.isShaderMaterial&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,it,at,nt,Lt){Z===null&&(Z=W);let kt=nt.isMesh&&nt.matrixWorld.determinant()<0,Xt=Nf(C,Z,it,at,nt);P.setMaterial(at,kt);let Zt=it.index,te=1;if(at.wireframe===!0){if(Zt=Q.getWireframeAttribute(it),Zt===void 0)return;te=2}let Kt=it.drawRange,Qt=it.attributes.position,Ie=Kt.start*te,dn=(Kt.start+Kt.count)*te;Lt!==null&&(Ie=Math.max(Ie,Lt.start*te),dn=Math.min(dn,(Lt.start+Lt.count)*te)),Zt!==null?(Ie=Math.max(Ie,0),dn=Math.min(dn,Zt.count)):Qt!=null&&(Ie=Math.max(Ie,0),dn=Math.min(dn,Qt.count));let ze=dn-Ie;if(ze<0||ze===1/0)return;Dt.setup(nt,at,Xt,it,Zt);let Yn,we=mt;if(Zt!==null&&(Yn=J.get(Zt),we=vt,we.setIndex(Yn)),nt.isMesh)at.wireframe===!0?(P.setLineWidth(at.wireframeLinewidth*X()),we.setMode(T.LINES)):we.setMode(T.TRIANGLES);else if(nt.isLine){let ne=at.linewidth;ne===void 0&&(ne=1),P.setLineWidth(ne*X()),nt.isLineSegments?we.setMode(T.LINES):nt.isLineLoop?we.setMode(T.LINE_LOOP):we.setMode(T.LINE_STRIP)}else nt.isPoints?we.setMode(T.POINTS):nt.isSprite&&we.setMode(T.TRIANGLES);if(nt.isBatchedMesh)we.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else if(nt.isInstancedMesh)we.renderInstances(Ie,ze,nt.count);else if(it.isInstancedBufferGeometry){let ne=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ho=Math.min(it.instanceCount,ne);we.renderInstances(Ie,ze,Ho)}else we.render(Ie,ze)};function ue(C,Z,it){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,pi(C,Z,it),C.side=kn,C.needsUpdate=!0,pi(C,Z,it),C.side=en):pi(C,Z,it)}this.compile=function(C,Z,it=null){it===null&&(it=C),m=Pt.get(it),m.init(),v.push(m),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),C!==it&&C.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),m.setupLights(y._useLegacyLights);let at=new Set;return C.traverse(function(nt){let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){let Xt=Lt[kt];ue(Xt,it,nt),at.add(Xt)}else ue(Lt,it,nt),at.add(Lt)}),v.pop(),m=null,at},this.compileAsync=function(C,Z,it=null){let at=this.compile(C,Z,it);return new Promise(nt=>{function Lt(){if(at.forEach(function(kt){$.get(kt).currentProgram.isReady()&&at.delete(kt)}),at.size===0){nt(C);return}setTimeout(Lt,10)}B.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let le=null;function Le(C){le&&le(C)}function Xe(){Be.stop()}function he(){Be.start()}let Be=new md;Be.setAnimationLoop(Le),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){le=C,Jt.setAnimationLoop(C),C===null?Be.stop():Be.start()},Jt.addEventListener("sessionstart",Xe),Jt.addEventListener("sessionend",he),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(Z),Z=Jt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Z,E),m=Pt.get(C,v.length),m.init(),v.push(m),Rt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K.setFromProjectionMatrix(Rt),bt=this.localClippingEnabled,ht=Ut.init(this.clippingPlanes,bt),g=xt.get(C,f.length),g.init(),f.push(g),un(C,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ot,tt),this.info.render.frame++,ht===!0&&Ut.beginShadows();let it=m.state.shadowsArray;if(ut.render(it,C,Z),ht===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),$t.render(g,C),m.setupLights(y._useLegacyLights),Z.isArrayCamera){let at=Z.cameras;for(let nt=0,Lt=at.length;nt<Lt;nt++){let kt=at[nt];nr(g,C,kt,kt.viewport)}}else nr(g,C,Z);E!==null&&(b.updateMultisampleRenderTarget(E),b.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,Z),Dt.resetDefaultState(),L=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function un(C,Z,it,at){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){at&&q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Rt);let kt=j.update(C),Xt=C.material;Xt.visible&&g.push(C,kt,Xt,it,q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let kt=j.update(C),Xt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),q.copy(C.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),q.copy(kt.boundingSphere.center)),q.applyMatrix4(C.matrixWorld).applyMatrix4(Rt)),Array.isArray(Xt)){let Zt=kt.groups;for(let te=0,Kt=Zt.length;te<Kt;te++){let Qt=Zt[te],Ie=Xt[Qt.materialIndex];Ie&&Ie.visible&&g.push(C,kt,Ie,it,q.z,Qt)}}else Xt.visible&&g.push(C,kt,Xt,it,q.z,null)}}let Lt=C.children;for(let kt=0,Xt=Lt.length;kt<Xt;kt++)un(Lt[kt],Z,it,at)}function nr(C,Z,it,at){let nt=C.opaque,Lt=C.transmissive,kt=C.transparent;m.setupLightsView(it),ht===!0&&Ut.setGlobalState(y.clippingPlanes,it),Lt.length>0&&Yr(nt,Lt,Z,it),at&&P.viewport(S.copy(at)),nt.length>0&&fi(nt,Z,it),Lt.length>0&&fi(Lt,Z,it),kt.length>0&&fi(kt,Z,it),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Yr(C,Z,it,at){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Lt=z.isWebGL2;St===null&&(St=new An(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")?_r:Ei,minFilter:vr,samples:Lt?4:0})),y.getDrawingBufferSize(k),Lt?St.setSize(k.x,k.y):St.setSize(Dc(k.x),Dc(k.y));let kt=y.getRenderTarget();y.setRenderTarget(St),y.getClearColor(st),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let Xt=y.toneMapping;y.toneMapping=wi,fi(C,it,at),b.updateMultisampleRenderTarget(St),b.updateRenderTargetMipmap(St);let Zt=!1;for(let te=0,Kt=Z.length;te<Kt;te++){let Qt=Z[te],Ie=Qt.object,dn=Qt.geometry,ze=Qt.material,Yn=Qt.group;if(ze.side===en&&Ie.layers.test(at.layers)){let we=ze.side;ze.side=We,ze.needsUpdate=!0,ir(Ie,it,at,dn,ze,Yn),ze.side=we,ze.needsUpdate=!0,Zt=!0}}Zt===!0&&(b.updateMultisampleRenderTarget(St),b.updateRenderTargetMipmap(St)),y.setRenderTarget(kt),y.setClearColor(st,U),y.toneMapping=Xt}function fi(C,Z,it){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let nt=0,Lt=C.length;nt<Lt;nt++){let kt=C[nt],Xt=kt.object,Zt=kt.geometry,te=at===null?kt.material:at,Kt=kt.group;Xt.layers.test(it.layers)&&ir(Xt,Z,it,Zt,te,Kt)}}function ir(C,Z,it,at,nt,Lt){C.onBeforeRender(y,Z,it,at,nt,Lt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),nt.onBeforeRender(y,Z,it,at,C,Lt),nt.transparent===!0&&nt.side===en&&nt.forceSinglePass===!1?(nt.side=We,nt.needsUpdate=!0,y.renderBufferDirect(it,Z,at,nt,C,Lt),nt.side=kn,nt.needsUpdate=!0,y.renderBufferDirect(it,Z,at,nt,C,Lt),nt.side=en):y.renderBufferDirect(it,Z,at,nt,C,Lt),C.onAfterRender(y,Z,it,at,nt,Lt)}function pi(C,Z,it){Z.isScene!==!0&&(Z=W);let at=$.get(C),nt=m.state.lights,Lt=m.state.shadowsArray,kt=nt.state.version,Xt=yt.getParameters(C,nt.state,Lt,Z,it),Zt=yt.getProgramCacheKey(Xt),te=at.programs;at.environment=C.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(C.isMeshStandardMaterial?O:_).get(C.envMap||at.environment),te===void 0&&(C.addEventListener("dispose",Et),te=new Map,at.programs=te);let Kt=te.get(Zt);if(Kt!==void 0){if(at.currentProgram===Kt&&at.lightsStateVersion===kt)return Zr(C,Xt),Kt}else Xt.uniforms=yt.getUniforms(C),C.onBuild(it,Xt,y),C.onBeforeCompile(Xt,y),Kt=yt.acquireProgram(Xt,Zt),te.set(Zt,Kt),at.uniforms=Xt.uniforms;let Qt=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=Ut.uniform),Zr(C,Xt),at.needsLights=kf(C),at.lightsStateVersion=kt,at.needsLights&&(Qt.ambientLightColor.value=nt.state.ambient,Qt.lightProbe.value=nt.state.probe,Qt.directionalLights.value=nt.state.directional,Qt.directionalLightShadows.value=nt.state.directionalShadow,Qt.spotLights.value=nt.state.spot,Qt.spotLightShadows.value=nt.state.spotShadow,Qt.rectAreaLights.value=nt.state.rectArea,Qt.ltc_1.value=nt.state.rectAreaLTC1,Qt.ltc_2.value=nt.state.rectAreaLTC2,Qt.pointLights.value=nt.state.point,Qt.pointLightShadows.value=nt.state.pointShadow,Qt.hemisphereLights.value=nt.state.hemi,Qt.directionalShadowMap.value=nt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Qt.spotShadowMap.value=nt.state.spotShadowMap,Qt.spotLightMatrix.value=nt.state.spotLightMatrix,Qt.spotLightMap.value=nt.state.spotLightMap,Qt.pointShadowMap.value=nt.state.pointShadowMap,Qt.pointShadowMatrix.value=nt.state.pointShadowMatrix),at.currentProgram=Kt,at.uniformsList=null,Kt}function $r(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Ps.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Zr(C,Z){let it=$.get(C);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function Nf(C,Z,it,at,nt){Z.isScene!==!0&&(Z=W),b.resetTextureUnits();let Lt=Z.fog,kt=at.isMeshStandardMaterial?Z.environment:null,Xt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ri,Zt=(at.isMeshStandardMaterial?O:_).get(at.envMap||kt),te=at.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Qt=!!it.morphAttributes.position,Ie=!!it.morphAttributes.normal,dn=!!it.morphAttributes.color,ze=wi;at.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=y.toneMapping);let Yn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,we=Yn!==void 0?Yn.length:0,ne=$.get(at),Ho=m.state.lights;if(ht===!0&&(bt===!0||C!==M)){let gn=C===M&&at.id===L;Ut.setState(at,C,gn)}let Te=!1;at.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ho.state.version||ne.outputColorSpace!==Xt||nt.isBatchedMesh&&ne.batching===!1||!nt.isBatchedMesh&&ne.batching===!0||nt.isInstancedMesh&&ne.instancing===!1||!nt.isInstancedMesh&&ne.instancing===!0||nt.isSkinnedMesh&&ne.skinning===!1||!nt.isSkinnedMesh&&ne.skinning===!0||nt.isInstancedMesh&&ne.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ne.instancingColor===!1&&nt.instanceColor!==null||ne.envMap!==Zt||at.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ut.numPlanes||ne.numIntersection!==Ut.numIntersection)||ne.vertexAlphas!==te||ne.vertexTangents!==Kt||ne.morphTargets!==Qt||ne.morphNormals!==Ie||ne.morphColors!==dn||ne.toneMapping!==ze||z.isWebGL2===!0&&ne.morphTargetsCount!==we)&&(Te=!0):(Te=!0,ne.__version=at.version);let Li=ne.currentProgram;Te===!0&&(Li=pi(at,Z,nt));let mh=!1,sr=!1,Bo=!1,Qe=Li.getUniforms(),Ii=ne.uniforms;if(P.useProgram(Li.program)&&(mh=!0,sr=!0,Bo=!0),at.id!==L&&(L=at.id,sr=!0),mh||M!==C){Qe.setValue(T,"projectionMatrix",C.projectionMatrix),Qe.setValue(T,"viewMatrix",C.matrixWorldInverse);let gn=Qe.map.cameraPosition;gn!==void 0&&gn.setValue(T,q.setFromMatrixPosition(C.matrixWorld)),z.logarithmicDepthBuffer&&Qe.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Qe.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,sr=!0,Bo=!0)}if(nt.isSkinnedMesh){Qe.setOptional(T,nt,"bindMatrix"),Qe.setOptional(T,nt,"bindMatrixInverse");let gn=nt.skeleton;gn&&(z.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Qe.setValue(T,"boneTexture",gn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}nt.isBatchedMesh&&(Qe.setOptional(T,nt,"batchingTexture"),Qe.setValue(T,"batchingTexture",nt._matricesTexture,b));let zo=it.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0&&z.isWebGL2===!0)&&Ct.update(nt,it,Li),(sr||ne.receiveShadow!==nt.receiveShadow)&&(ne.receiveShadow=nt.receiveShadow,Qe.setValue(T,"receiveShadow",nt.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Ii.envMap.value=Zt,Ii.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),sr&&(Qe.setValue(T,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&Of(Ii,Bo),Lt&&at.fog===!0&&ft.refreshFogUniforms(Ii,Lt),ft.refreshMaterialUniforms(Ii,at,rt,Y,St),Ps.upload(T,$r(ne),Ii,b)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ps.upload(T,$r(ne),Ii,b),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Qe.setValue(T,"center",nt.center),Qe.setValue(T,"modelViewMatrix",nt.modelViewMatrix),Qe.setValue(T,"normalMatrix",nt.normalMatrix),Qe.setValue(T,"modelMatrix",nt.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let gn=at.uniformsGroups;for(let Go=0,Ff=gn.length;Go<Ff;Go++)if(z.isWebGL2){let gh=gn[Go];Ht.update(gh,Li),Ht.bind(gh,Li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Li}function Of(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,Z,it){$.get(C.texture).__webglTexture=Z,$.get(C.depthTexture).__webglTexture=it;let at=$.get(C);at.__hasExternalTextures=!0,at.__hasExternalTextures&&(at.__autoAllocateDepthBuffer=it===void 0,at.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){let it=$.get(C);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,it=0){E=C,R=Z,A=it;let at=!0,nt=null,Lt=!1,kt=!1;if(C){let Zt=$.get(C);Zt.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(T.FRAMEBUFFER,null),at=!1):Zt.__webglFramebuffer===void 0?b.setupRenderTarget(C):Zt.__hasExternalTextures&&b.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);let te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(kt=!0);let Kt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?nt=Kt[Z][it]:nt=Kt[Z],Lt=!0):z.isWebGL2&&C.samples>0&&b.useMultisampledRTT(C)===!1?nt=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?nt=Kt[it]:nt=Kt,S.copy(C.viewport),D.copy(C.scissor),G=C.scissorTest}else S.copy(dt).multiplyScalar(rt).floor(),D.copy(et).multiplyScalar(rt).floor(),G=pt;if(P.bindFramebuffer(T.FRAMEBUFFER,nt)&&z.drawBuffers&&at&&P.drawBuffers(C,nt),P.viewport(S),P.scissor(D),P.setScissorTest(G),Lt){let Zt=$.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt.__webglTexture,it)}else if(kt){let Zt=$.get(C.texture),te=Z||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,it||0,te)}L=-1},this.readRenderTargetPixels=function(C,Z,it,at,nt,Lt,kt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){P.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let Zt=C.texture,te=Zt.format,Kt=Zt.type;if(te!==Tn&&At.convert(te)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=Kt===_r&&(B.has("EXT_color_buffer_half_float")||z.isWebGL2&&B.has("EXT_color_buffer_float"));if(Kt!==Ei&&At.convert(Kt)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===Mi&&(z.isWebGL2||B.has("OES_texture_float")||B.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-at&&it>=0&&it<=C.height-nt&&T.readPixels(Z,it,at,nt,At.convert(te),At.convert(Kt),Lt)}finally{let Zt=E!==null?$.get(E).__webglFramebuffer:null;P.bindFramebuffer(T.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(C,Z,it=0){let at=Math.pow(2,-it),nt=Math.floor(Z.image.width*at),Lt=Math.floor(Z.image.height*at);b.setTexture2D(Z,0),T.copyTexSubImage2D(T.TEXTURE_2D,it,0,0,C.x,C.y,nt,Lt),P.unbindTexture()},this.copyTextureToTexture=function(C,Z,it,at=0){let nt=Z.image.width,Lt=Z.image.height,kt=At.convert(it.format),Xt=At.convert(it.type);b.setTexture2D(it,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,it.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,it.unpackAlignment),Z.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,at,C.x,C.y,nt,Lt,kt,Xt,Z.image.data):Z.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,at,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,kt,Z.mipmaps[0].data):T.texSubImage2D(T.TEXTURE_2D,at,C.x,C.y,kt,Xt,Z.image),at===0&&it.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,it,at,nt=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Lt=C.max.x-C.min.x+1,kt=C.max.y-C.min.y+1,Xt=C.max.z-C.min.z+1,Zt=At.convert(at.format),te=At.convert(at.type),Kt;if(at.isData3DTexture)b.setTexture3D(at,0),Kt=T.TEXTURE_3D;else if(at.isDataArrayTexture||at.isCompressedArrayTexture)b.setTexture2DArray(at,0),Kt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,at.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,at.unpackAlignment);let Qt=T.getParameter(T.UNPACK_ROW_LENGTH),Ie=T.getParameter(T.UNPACK_IMAGE_HEIGHT),dn=T.getParameter(T.UNPACK_SKIP_PIXELS),ze=T.getParameter(T.UNPACK_SKIP_ROWS),Yn=T.getParameter(T.UNPACK_SKIP_IMAGES),we=it.isCompressedTexture?it.mipmaps[nt]:it.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,we.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,C.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,C.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,C.min.z),it.isDataTexture||it.isData3DTexture?T.texSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,te,we.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),T.compressedTexSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,we.data)):T.texSubImage3D(Kt,nt,Z.x,Z.y,Z.z,Lt,kt,Xt,Zt,te,we),T.pixelStorei(T.UNPACK_ROW_LENGTH,Qt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ie),T.pixelStorei(T.UNPACK_SKIP_PIXELS,dn),T.pixelStorei(T.UNPACK_SKIP_ROWS,ze),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Yn),nt===0&&at.generateMipmaps&&T.generateMipmap(Kt),P.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?b.setTextureCube(C,0):C.isData3DTexture?b.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?b.setTexture2DArray(C,0):b.setTexture2D(C,0),P.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,P.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sl?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?Vi:hd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Vi?Ee:ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$c=class extends wr{};$c.prototype.isWebGL1Renderer=!0;var Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Zc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new I,$a=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fn=class extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,lr=new I,Ms=new I,bs=new I,ws=new Mt,hr=new Mt,Md=new zt,xa=new I,ur=new I,va=new I,Fu=new Mt,_c=new Mt,Hu=new Mt,ci=class extends Ae{constructor(t=new Fn){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zc(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new $a(n,3,0,!1)),_s.setAttribute("uv",new $a(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_a(xa.set(-.5,-.5,0),bs,a,Ms,s,r),_a(ur.set(.5,-.5,0),bs,a,Ms,s,r),_a(va.set(.5,.5,0),bs,a,Ms,s,r),Fu.set(0,0),_c.set(1,0),Hu.set(1,1);let o=t.ray.intersectTriangle(xa,ur,va,!1,lr);if(o===null&&(_a(ur.set(-.5,.5,0),bs,a,Ms,s,r),_c.set(0,1),o=t.ray.intersectTriangle(xa,va,ur,!1,lr),o===null))return;let c=t.ray.origin.distanceTo(lr);c<t.near||c>t.far||e.push({distance:c,point:lr.clone(),uv:Bi.getInterpolation(lr,xa,ur,va,Fu,_c,Hu,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _a(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*ws.x-s*ws.y,hr.y=s*ws.x+r*ws.y):hr.copy(ws),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(Md)}var Za=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new zt,Bu=new zt,Ma=[],zu=new ai,Cx=new zt,dr=new gt,fr=new oi,Ne=class extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),zu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),fr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Bu.multiplyMatrices(n,Es),dr.matrixWorld=Bu,dr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){let c=Ma[a];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Wi=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gu=new I,Vu=new I,Wu=new zt,Mc=new Mr,ba=new oi,Jc=class extends Ae{constructor(t=new oe,e=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gu.fromBufferAttribute(e,s-1),Vu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gu.distanceTo(Vu);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Wu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,d=new I,p=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){let f=Math.max(0,a.start),v=Math.min(x.count,a.start+a.count);for(let y=f,w=v-1;y<w;y+=p){let R=x.getX(y),A=x.getX(y+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,A),Mc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=f,w=v-1;y<w;y+=p){if(l.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),Mc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Xu=new I,qu=new I,Hs=class extends Jc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Er=class extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new zt,Kc=new Mr,wa=new oi,Ea=new I,Ja=class extends Ae{constructor(t=new oe,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Yu.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(Yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let m=l.getX(x);Ea.fromBufferAttribute(u,m),$u(Ea,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p;x<g;x++)Ea.fromBufferAttribute(u,x),$u(Ea,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $u(i,t,e,n,s,r,a){let o=Kc.distanceSqToPoint(i);if(o<e){let c=new I;Kc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var Bs=class extends _n{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new zt;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new Mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Al(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Sa=new I,bc=new Al,wc=new Al,Ec=new Al,jc=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),bc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),wc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),wc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(bc.calc(c),wc.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Px(i,t){let e=1-i;return e*e*t}function Lx(i,t){return 2*(1-i)*i*t}function Ix(i,t){return i*i*t}function gr(i,t,e,n){return Px(i,t)+Lx(i,e)+Ix(i,n)}function Dx(i,t){let e=1-i;return e*e*e*t}function Ux(i,t){let e=1-i;return 3*e*e*i*t}function Nx(i,t){return 3*(1-i)*i*i*t}function Ox(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Dx(i,t)+Ux(i,e)+Nx(i,n)+Ox(i,s)}var Ka=class extends Mn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Mn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Mn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Mn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Mn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Mn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Zu(o,c.x,l.x,h.x,u.x),Zu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:jc,CubicBezierCurve:Ka,CubicBezierCurve3:tl,EllipseCurve:Sr,LineCurve:Qa,LineCurve3:el,QuadraticBezierCurve:ja,QuadraticBezierCurve3:nl,SplineCurve:to}),sl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new il[s.type]().fromJSON(s))}return this}},Tr=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qa(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ar=class i extends oe{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new I,d=new Mt,p=new I,x=new I,g=new I,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(x)}for(let v=0;v<=e;v++){let y=n+v*h*s,w=Math.sin(y),R=Math.cos(y);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),o.push(d.x,d.y);let E=c[3*A+0]*w,L=c[3*A+1],M=c[3*A+0]*R;l.push(E,L,M)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let w=y+v*t.length,R=w,A=w+t.length,E=w+t.length+1,L=w+1;r.push(R,A,L),r.push(E,L,A)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},zs=class i extends Ar{constructor(t=1,e=1,n=4,s=8){let r=new Tr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},eo=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new Mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=n/2,f=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function v(){let w=new I,R=new I,A=0,E=(e-t)/n;for(let L=0;L<=r;L++){let M=[],S=L/r,D=S*(e-t)+t;for(let G=0;G<=s;G++){let st=G/s,U=st*c+o,F=Math.sin(U),Y=Math.cos(U);R.x=D*F,R.y=-S*n+m,R.z=D*Y,u.push(R.x,R.y,R.z),w.set(F,E,Y).normalize(),d.push(w.x,w.y,w.z),p.push(st,1-S),M.push(x++)}g.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let S=g[M][L],D=g[M+1][L],G=g[M+1][L+1],st=g[M][L+1];h.push(S,D,st),h.push(D,G,st),A+=6}l.addGroup(f,A,0),f+=A}function y(w){let R=x,A=new Mt,E=new I,L=0,M=w===!0?t:e,S=w===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),x++;let D=x;for(let G=0;G<=s;G++){let U=G/s*c+o,F=Math.cos(U),Y=Math.sin(U);E.x=M*Y,E.y=m*S,E.z=M*F,u.push(E.x,E.y,E.z),d.push(0,S,0),A.x=F*.5+.5,A.y=Y*.5*S+.5,p.push(A.x,A.y),x++}for(let G=0;G<s;G++){let st=R+G,U=D+G;w===!0?h.push(U,U+1,st):h.push(U+1,U,st),L+=3}l.addGroup(f,L,w===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class i extends re{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,w=new I,R=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],w),p(e[A+2],R),c(y,w,R,v)}function c(v,y,w,R){let A=R+1,E=[];for(let L=0;L<=A;L++){E[L]=[];let M=v.clone().lerp(w,L/A),S=y.clone().lerp(w,L/A),D=A-L;for(let G=0;G<=D;G++)G===0&&L===A?E[L][G]=M:E[L][G]=M.clone().lerp(S,G/D)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){let S=Math.floor(M/2);M%2===0?(d(E[L][S+1]),d(E[L+1][S]),d(E[L][S])):(d(E[L][S+1]),d(E[L+1][S+1]),d(E[L+1][S]))}}function l(v){let y=new I;for(let w=0;w<r.length;w+=3)y.x=r[w+0],y.y=r[w+1],y.z=r[w+2],y.normalize().multiplyScalar(v),r[w+0]=y.x,r[w+1]=y.y,r[w+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let w=m(v)/2/Math.PI+.5,R=f(v)/Math.PI+.5;a.push(w,1-R)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],w=a[v+2],R=a[v+4],A=Math.max(y,w,R),E=Math.min(y,w,R);A>.9&&E<.1&&(y<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let w=v*3;y.x=t[w+0],y.y=t[w+1],y.z=t[w+2]}function x(){let v=new I,y=new I,w=new I,R=new I,A=new Mt,E=new Mt,L=new Mt;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),R.copy(v).add(y).add(w).divideScalar(3);let D=m(R);g(A,S+0,v,D),g(E,S+2,y,D),g(L,S+4,w,D)}}function g(v,y,w,R){R<0&&v.x===1&&(a[y]=v.x-1),w.x===0&&w.z===0&&(a[y]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Gs=class i extends Rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vs=class extends Tr{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}},kx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Gx(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)u=i[x],d=i[x+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Cr(r,a,e,o,c,p,0),a}};function bd(i,t,e,n,s){let r,a;if(s===jx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ju(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ju(r,i[r],i[r+1],a);return a&&ho(a,a.next)&&(Lr(a),a=a.next),a}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||Se(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Yx(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Hx(i,n,s,r):Fx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Lr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Bx(qi(i),t,e),Cr(i,t,e,n,s,r,2)):a===2&&zx(i,t,e,n,s,r):Cr(qi(i),t,e,n,s,r,1);break}}}function Fx(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&As(s,o,r,c,a,l,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Hx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,g=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=rl(p,x,t,e,n),v=rl(g,m,t,e,n),y=i.prevZ,w=i.nextZ;for(;y&&y.z>=f&&w&&w.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&As(o,h,c,u,l,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=g&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&As(o,h,c,u,l,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&As(o,h,c,u,l,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=g&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&As(o,h,c,u,l,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Bx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ho(s,r)&&wd(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Lr(n),Lr(n.next),n=i=r),n=n.next}while(n!==i);return qi(n)}function zx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jx(a,o)){let c=Ed(a,o);a=qi(a,a.next),c=qi(c,c.next),Cr(a,t,e,n,s,r,0),Cr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gx(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=bd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Zx(l));for(s.sort(Vx),r=0;r<s.length;r++)e=Wx(s[r],e);return e}function Vx(i,t){return i.x-t.x}function Wx(i,t){let e=Xx(i,t);if(!e)return t;let n=Ed(e,i);return qi(n,n.next),qi(e,e.next)}function Xx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&As(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&qx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function qx(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Yx(i,t,e,n){let s=i;do s.z===0&&(s.z=rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$x(s)}function $x(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Jx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kx(i,t)&&(Pr(i,t)&&Pr(t,i)&&Qx(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||ho(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){let s=Aa(Se(i,t,e)),r=Aa(Se(i,t,n)),a=Aa(Se(e,n,i)),o=Aa(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&Ta(i,e,t)||r===0&&Ta(i,n,t)||a===0&&Ta(e,i,n)||o===0&&Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Aa(i){return i>0?1:i<0?-1:0}function Kx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Qx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ed(i,t){let e=new al(i.i,i.x,i.y),n=new al(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=new al(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function al(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),Qu(n,t);let a=t.length;e.forEach(Ku);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Qu(n,e[c]);let o=kx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends oe{constructor(t=new Vs([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:tv,y,w=!1,R,A,E,L;f&&(y=f.getSpacedPoints(h),w=!0,d=!1,R=f.computeFrenetFrames(h,!1),A=new I,E=new I,L=new I),d||(m=0,p=0,x=0,g=0);let M=o.extractPoints(l),S=M.shape,D=M.holes;if(!xr.isClockWise(S)){S=S.reverse();for(let T=0,H=D.length;T<H;T++){let B=D[T];xr.isClockWise(B)&&(D[T]=B.reverse())}}let st=xr.triangulateShape(S,D),U=S;for(let T=0,H=D.length;T<H;T++){let B=D[T];S=S.concat(B)}function F(T,H,B){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(H,B)}let Y=S.length,rt=st.length;function ot(T,H,B){let z,P,V,$=T.x-H.x,b=T.y-H.y,_=B.x-T.x,O=B.y-T.y,J=$*$+b*b,Q=$*O-b*_;if(Math.abs(Q)>Number.EPSILON){let j=Math.sqrt(J),yt=Math.sqrt(_*_+O*O),ft=H.x-b/j,xt=H.y+$/j,Pt=B.x-O/yt,Ut=B.y+_/yt,ut=((Pt-ft)*O-(Ut-xt)*_)/($*O-b*_);z=ft+$*ut-T.x,P=xt+b*ut-T.y;let $t=z*z+P*P;if($t<=2)return new Mt(z,P);V=Math.sqrt($t/2)}else{let j=!1;$>Number.EPSILON?_>Number.EPSILON&&(j=!0):$<-Number.EPSILON?_<-Number.EPSILON&&(j=!0):Math.sign(b)===Math.sign(O)&&(j=!0),j?(z=-b,P=$,V=Math.sqrt(J)):(z=$,P=b,V=Math.sqrt(J/2))}return new Mt(z/V,P/V)}let tt=[];for(let T=0,H=U.length,B=H-1,z=T+1;T<H;T++,B++,z++)B===H&&(B=0),z===H&&(z=0),tt[T]=ot(U[T],U[B],U[z]);let dt=[],et,pt=tt.concat();for(let T=0,H=D.length;T<H;T++){let B=D[T];et=[];for(let z=0,P=B.length,V=P-1,$=z+1;z<P;z++,V++,$++)V===P&&(V=0),$===P&&($=0),et[z]=ot(B[z],B[V],B[$]);dt.push(et),pt=pt.concat(et)}for(let T=0;T<m;T++){let H=T/m,B=p*Math.cos(H*Math.PI/2),z=x*Math.sin(H*Math.PI/2)+g;for(let P=0,V=U.length;P<V;P++){let $=F(U[P],tt[P],z);Rt($.x,$.y,-B)}for(let P=0,V=D.length;P<V;P++){let $=D[P];et=dt[P];for(let b=0,_=$.length;b<_;b++){let O=F($[b],et[b],z);Rt(O.x,O.y,-B)}}}let K=x+g;for(let T=0;T<Y;T++){let H=d?F(S[T],pt[T],K):S[T];w?(E.copy(R.normals[0]).multiplyScalar(H.x),A.copy(R.binormals[0]).multiplyScalar(H.y),L.copy(y[0]).add(E).add(A),Rt(L.x,L.y,L.z)):Rt(H.x,H.y,0)}for(let T=1;T<=h;T++)for(let H=0;H<Y;H++){let B=d?F(S[H],pt[H],K):S[H];w?(E.copy(R.normals[T]).multiplyScalar(B.x),A.copy(R.binormals[T]).multiplyScalar(B.y),L.copy(y[T]).add(E).add(A),Rt(L.x,L.y,L.z)):Rt(B.x,B.y,u/h*T)}for(let T=m-1;T>=0;T--){let H=T/m,B=p*Math.cos(H*Math.PI/2),z=x*Math.sin(H*Math.PI/2)+g;for(let P=0,V=U.length;P<V;P++){let $=F(U[P],tt[P],z);Rt($.x,$.y,u+B)}for(let P=0,V=D.length;P<V;P++){let $=D[P];et=dt[P];for(let b=0,_=$.length;b<_;b++){let O=F($[b],et[b],z);w?Rt(O.x,O.y+y[h-1].y,y[h-1].x+B):Rt(O.x,O.y,u+B)}}}ht(),bt();function ht(){let T=s.length/3;if(d){let H=0,B=Y*H;for(let z=0;z<rt;z++){let P=st[z];k(P[2]+B,P[1]+B,P[0]+B)}H=h+m*2,B=Y*H;for(let z=0;z<rt;z++){let P=st[z];k(P[0]+B,P[1]+B,P[2]+B)}}else{for(let H=0;H<rt;H++){let B=st[H];k(B[2],B[1],B[0])}for(let H=0;H<rt;H++){let B=st[H];k(B[0]+Y*h,B[1]+Y*h,B[2]+Y*h)}}n.addGroup(T,s.length/3-T,0)}function bt(){let T=s.length/3,H=0;St(U,H),H+=U.length;for(let B=0,z=D.length;B<z;B++){let P=D[B];St(P,H),H+=P.length}n.addGroup(T,s.length/3-T,1)}function St(T,H){let B=T.length;for(;--B>=0;){let z=B,P=B-1;P<0&&(P=T.length-1);for(let V=0,$=h+m*2;V<$;V++){let b=Y*V,_=Y*(V+1),O=H+z+b,J=H+P+b,Q=H+P+_,j=H+z+_;q(O,J,Q,j)}}}function Rt(T,H,B){c.push(T),c.push(H),c.push(B)}function k(T,H,B){W(T),W(H),W(B);let z=s.length/3,P=v.generateTopUV(n,s,z-3,z-2,z-1);X(P[0]),X(P[1]),X(P[2])}function q(T,H,B,z){W(T),W(H),W(z),W(H),W(B),W(z);let P=s.length/3,V=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);X(V[0]),X(V[1]),X(V[3]),X(V[1]),X(V[2]),X(V[3])}function W(T){s.push(c[T*3+0]),s.push(c[T*3+1]),s.push(c[T*3+2])}function X(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ev(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,t.options)}},tv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Mt(a,1-c),new Mt(l,1-u),new Mt(d,1-x),new Mt(g,1-f)]:[new Mt(o,1-c),new Mt(h,1-u),new Mt(p,1-x),new Mt(m,1-f)]}};function ev(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ti=class i extends Rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},no=class i extends Rr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ce=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,p=[],x=[],g=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,w=0;f===0&&a===0?w=.5/e:f===n&&c===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+w,1-y),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],w=h[f][v],R=h[f+1][v],A=h[f+1][v+1];(f!==0||a>0)&&p.push(y,w,A),(f!==n-1||c<Math.PI)&&p.push(w,R,A)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,v=(s+1)*p+x;a.push(g,m,v),a.push(m,f,v)}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hn=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ee=class extends Rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,o=2*e-n;break;case Kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:a=t,c=2*n-e;break;case Kh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-p)*m+(1.5+p)*g+.5*x,w=p*m-p*g;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+v*a[l+R]+y*a[c+R]+w*a[u+R];return r}},cl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ll=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&nv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=La;var Yi=class extends Ln{};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pa;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Ln{};hl.prototype.ValueTypeName="color";var ul=class extends Ln{};ul.prototype.ValueTypeName="number";var dl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends Ln{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=La;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Ln{};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Pa;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Ln{};fl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},iv=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:iv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},io=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sc=new zt,ju=new I,td=new I,so=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=class extends so{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Oa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ro=class extends Ur{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yl=class extends so{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rl="\\[\\]\\.:\\/",sv=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",rv="[^"+Rl.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",Cl),ov=/(WCOD+)?/.source.replace("WCOD",rv),cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),hv=new RegExp("^"+av+ov+cv+lv+"$"),uv=["material","materials","bones","map"],xl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(t){let e=hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=xl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);var In={hatch:{id:"hatch",name:"Hatchback",blurb:"Nippy and narrow. Slips past almost anything, but crumples if it so much as looks at a stone wall.",width:1.74,length:4,height:1.45,wheelbase:2.5,maxSpeed:26,accel:3.7,brake:8.5,reverseMax:4.8,engineBrake:.9,maxSteer:.62,durability:.85,mult:1,model:"hatch",colors:["#c8352b","#2f6fb5","#f2f0ea","#2f8a4c","#e5b83a"],stats:{width:1,speed:4,toughness:1}},estate:{id:"estate",name:"Family Estate",blurb:"Dog in the boot, kids in the back. Long, so reversing into passing places takes a steady hand.",width:1.84,length:4.75,height:1.5,wheelbase:2.8,maxSpeed:27,accel:3.3,brake:8,reverseMax:4.5,engineBrake:.9,maxSteer:.58,durability:.65,mult:1.15,model:"estate",colors:["#5b6770","#1f3b5c","#7a1f2b","#d9d6cf","#3b5b3a"],stats:{width:2,speed:4,toughness:2}},suv:{id:"suv",name:"Chelsea Tractor",blurb:"A big shiny SUV. Tough, but nearly as wide as the lane. Every wing mirror is a liability.",width:2.02,length:4.9,height:1.8,wheelbase:2.95,maxSpeed:28,accel:3.5,brake:8,reverseMax:4.5,engineBrake:1,maxSteer:.56,durability:.5,mult:1.35,model:"suv",colors:["#1c1c1e","#e8e8e6","#2b4a6b","#6b6f73","#7b2d26"],stats:{width:3,speed:5,toughness:3}},tractor:{id:"tractor",name:"Tractor",blurb:"Wider than everything and slower than everyone. Hedges barely bother you, but everyone ends up behind you.",width:2.45,length:4.3,height:2.9,wheelbase:2.6,maxSpeed:12,accel:2.7,brake:6,reverseMax:3.5,engineBrake:1.4,maxSteer:.72,durability:.2,mult:1.5,model:"tractor",colors:["#3d7a3a","#c23b22","#2c5aa0","#e0b42a"],stats:{width:5,speed:1,toughness:5}}},dv={id:"england",name:"England",title:"Devon Lanes",stripe:["#ffffff","#ce1124"],blurb:"Sunken lanes between towering hedgebanks. Blind bends, tractors, ramblers and a herd of Friesians heading for milking.",destination:"The Plough Inn",goal:"Get to The Plough before last orders",targetTime:470,length:2600,seed:1847,road:{halfWidth:[1.55,1.85],minR:24,maxR:110,straightProb:.28,straight:[20,70],maxDev:1.2,hills:14,maxGrade:.1},pp:{spacing:[150,250],len:[20,26],extra:2.6,signed:!1,gateways:!0},zones:[{to:1,weights:{hedge:.93,wall:.07}}],boundary:{hedgeHeight:[2.4,3.7],wallHeight:[1,1.4],verge:{hedge:[.15,.45],wall:[.3,.7],open:[1.2,2],fence:[.9,1.5]}},grassStrip:.6,encounters:{weights:{oncoming:6,tractorAhead:2,tractorOncoming:1.5,walkers:2.5,horseAhead:1.5,horseOncoming:1,cyclistAhead:1,cyclistOncoming:1},mandatory:["cattleCrossing","tractorAhead","walkers"],spacing:[150,220]},features:{fords:1,potholes:18,telegraph:!0},terrain:{amp:26,scale:380,style:"patchwork",waterLevel:null,mountains:null,hedgerowTrees:.04,fieldTrees:520,conifers:0,bales:40,fieldAnimals:{cow:40,sheep:30}},sky:{top:"#4f9be0",bottom:"#cfe5f4",fog:"#c6dbe9",fogNear:70,fogFar:460,sun:"#fff1d0",sunI:2.6,hemiSky:"#d6ecff",hemiGround:"#5f7a3c",hemiI:1.25,sunDir:[-.45,.8,.35]},dusk:{top:"#2e3d6b",bottom:"#f0a868",fog:"#d39a78",fogNear:55,fogFar:400,sun:"#ff9d5c",sunI:2,hemiSky:"#a9a8d0",hemiGround:"#4a3d2a",hemiI:1.25,cloud:"#f4b892",sunDir:[-.6,.14,.35]},weather:"sunny",advisoryMph:40,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"white",cowBreed:"friesian",lang:"en",village:{name:"Little Wendlecombe",pub:"The Plough Inn",walls:"#efe9dc",roof:"#6b4e2e",thatch:!0}},fv={id:"wales",name:"Wales",title:"Welsh Hills",stripe:["#ffffff","#00b140"],blurb:"Over the cattle grid onto open mountain. Sheep everywhere, a farmer moving the whole flock, and drizzle. Araf!",destination:"Tafarn y Llew Coch",goal:"Reach the chapel for choir practice",targetTime:520,length:2800,seed:2026,road:{halfWidth:[1.65,1.95],minR:26,maxR:130,straightProb:.32,straight:[25,90],maxDev:1.15,hills:34,maxGrade:.13},pp:{spacing:[160,260],len:[22,28],extra:2.6,signed:!0,gateways:!1},zones:[{to:.3,weights:{hedge:.55,wall:.45}},{to:.74,weights:{open:.6,wall:.4},grid:!0,sheepy:!0},{to:1,weights:{wall:.55,hedge:.45},grid:!0}],boundary:{hedgeHeight:[1.9,2.8],wallHeight:[1,1.35],verge:{hedge:[.25,.6],wall:[.4,.9],open:[1.4,2.4],fence:[1,1.6]}},grassStrip:.35,encounters:{weights:{sheep:4,oncoming:4.5,landroverOncoming:1.5,walkers:1.5,tractorAhead:1,cyclistOncoming:1,tractorOncoming:.8},mandatory:["flock","sheep","sheep"],spacing:[150,220]},features:{fords:1,potholes:14,telegraph:!0},terrain:{amp:70,scale:520,style:"hills",waterLevel:-30,mountains:{count:14,h:[180,420],color:"#5d6f4c"},hedgerowTrees:.015,fieldTrees:260,conifers:220,bales:0,fieldAnimals:{cow:0,sheep:160}},sky:{top:"#8c9caa",bottom:"#cdd3d6",fog:"#b9c2c6",fogNear:45,fogFar:330,sun:"#e9eef0",sunI:1.6,hemiSky:"#dfe7ea",hemiGround:"#4d6038",hemiI:1.5,sunDir:[.3,.9,.25]},dusk:{top:"#4b5368",bottom:"#b99c8c",fog:"#9f918d",fogNear:40,fogFar:290,sun:"#ffb27c",sunI:1.3,hemiSky:"#b8b6cc",hemiGround:"#3f4a32",hemiI:1.35,cloud:"#c8aaa2",sunDir:[.45,.16,.25]},weather:"drizzle",advisoryMph:40,npcCars:["hatch","estate","landrover","landrover","van","suv"],sheepFace:"white",cowBreed:"welshblack",lang:"cy",village:{name:"Cwm Mawr",pub:"Tafarn y Llew Coch",walls:"#d9d4c7",roof:"#3c4249",thatch:!1}},pv={id:"scotland",name:"Scotland",title:"Highland Single Track",stripe:["#0065bd","#ffffff"],blurb:"Single-track road with passing places, lochs and mountains. Motorhomes, touring cyclists and Highland coos that will not be hurried.",destination:"Ardnacraig Ferry",goal:"Catch the last ferry to the isles",targetTime:510,length:3100,seed:1314,road:{halfWidth:[1.75,1.95],minR:35,maxR:180,straightProb:.4,straight:[30,120],maxDev:1.1,hills:26,maxGrade:.1},pp:{spacing:[120,200],len:[24,30],extra:2.7,signed:!0,gateways:!1},zones:[{to:.16,weights:{fence:.5,wall:.5}},{to:.86,weights:{open:.82,fence:.18},grid:!0,sheepy:!0},{to:1,weights:{wall:.6,fence:.4},grid:!0}],boundary:{hedgeHeight:[1.8,2.4],wallHeight:[.9,1.25],verge:{hedge:[.3,.6],wall:[.5,1],open:[1.5,2.6],fence:[1.2,1.8]}},grassStrip:0,encounters:{weights:{oncoming:5,motorhome:2.5,sheep:2,cyclistOncoming:1.5,cyclistAhead:1.2,walkers:1},mandatory:["highlandCow","highlandCow","motorhome"],spacing:[160,230]},features:{fords:0,potholes:14,telegraph:!0},terrain:{amp:60,scale:600,style:"moor",waterLevel:-14,mountains:{count:16,h:[380,820],color:"#5a5a6b"},hedgerowTrees:0,fieldTrees:160,conifers:260,bales:0,fieldAnimals:{cow:14,sheep:60}},sky:{top:"#6f8fb8",bottom:"#f3d9b4",fog:"#d9d2c6",fogNear:80,fogFar:520,sun:"#ffd9a0",sunI:2.2,hemiSky:"#e8e2f0",hemiGround:"#5a5233",hemiI:1.3,sunDir:[.75,.38,-.3]},dusk:{top:"#363d74",bottom:"#f4a46c",fog:"#cf9d82",fogNear:65,fogFar:460,sun:"#ff914c",sunI:2,hemiSky:"#b0a4cc",hemiGround:"#4a4030",hemiI:1.25,cloud:"#f2ad8c",sunDir:[.8,.11,-.3]},weather:"mist",advisoryMph:45,npcCars:["hatch","estate","suv","landrover","van","postvan"],sheepFace:"black",cowBreed:"highland",lang:"en",village:{name:"Ardnacraig",pub:"Ferry Inn",walls:"#f2f0ea",roof:"#2f3439",thatch:!1}},Nr={hatch:{len:4,wid:1.74,name:"hatchback"},estate:{len:4.75,wid:1.84,name:"estate car"},suv:{len:4.9,wid:2.02,name:"SUV"},landrover:{len:4.6,wid:1.95,name:"farm 4x4"},van:{len:5.2,wid:2,name:"delivery van"},postvan:{len:5.2,wid:2,name:"post van"},motorhome:{len:6.6,wid:2.3,name:"motorhome"},tractor:{len:4.3,wid:2.4,name:"tractor"},tractorTrailer:{len:9.4,wid:2.4,name:"tractor and trailer"},quad:{len:2.1,wid:1.2,name:"quad bike"},bike:{len:1.8,wid:.65,name:"cyclist"},horse:{len:2.5,wid:.9,name:"horse rider"}},Sd=["#c8352b","#2f6fb5","#e8e6df","#3a3a3c","#7d8a90","#2f6b45","#b8902f","#5a2a4a","#9fb3c8"],Bn={england:dv,wales:fv,scotland:pv},Pl=["england","wales","scotland"],Ll=["hatch","estate","suv","tractor"],uo="0.9",Ji={url:"https://docs.google.com/forms/d/e/1FAIpQLSfOYL87_qVdiY4cWI9cIi-6SNo2ORyUzIXHuVCVsewzGAaMgA/viewform",detailsEntry:"entry.1854141009"},fo={url:"https://dxvxcvxylpclpalfekyh.supabase.co",key:"sb_publishable_nchgAzPKr9w_p6s0uc8FEA_kl24AESY"};function mv(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fe=class{constructor(t){this.f=mv(t)}next(){return this.f()}range(t,e){return t+(e-t)*this.f()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.f()<t}sign(){return this.f()<.5?-1:1}pick(t){return t[Math.floor(this.f()*t.length)]}weighted(t){let e=0;for(let s in t)e+=t[s];let n=this.f()*e;for(let s in t)if(n-=t[s],n<=0)return s;return Object.keys(t)[0]}shuffle(t){for(let e=t.length-1;e>0;e--){let n=Math.floor(this.f()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}},Il=i=>i*i*(3-2*i);function zn(i){let t=new fe(i),e=1024,n=new Float32Array(e);for(let s=0;s<e;s++)n[s]=t.next()*2-1;return s=>{let r=Math.floor(s),a=Il(s-r),o=n[r&e-1],c=n[r+1&e-1];return o+(c-o)*a}}function Td(i){let t=new fe(i),e=new Uint16Array(512),n=[];for(let a=0;a<256;a++)n.push(a);t.shuffle(n);for(let a=0;a<512;a++)e[a]=n[a&255];let s=new Float32Array(256);for(let a=0;a<256;a++)s[a]=t.next()*2-1;let r=(a,o)=>s[e[e[a&255]+o&511]&255];return(a,o)=>{let c=Math.floor(a),l=Math.floor(o),h=Il(a-c),u=Il(o-l),d=r(c,l),p=r(c+1,l),x=r(c,l+1),g=r(c+1,l+1),m=d+(p-d)*h,f=x+(g-x)*h;return m+(f-m)*u}}function Dl(i,t,e,n=4){let s=0,r=1,a=0,o=1;for(let c=0;c<n;c++)s+=i(t*o,e*o)*r,a+=r,r*=.5,o*=2.03;return s/a}function Ul(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var Wt=(i,t,e)=>i<t?t:i>e?e:i,pe=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ki=(i,t,e)=>i<t?Math.min(t,i+e):Math.max(t,i-e);var Ze=0,Gn=1,ji=2,Qi=3,Cd={[Ze]:{name:"hedge",damage:.45,label:"Scraped the hedge"},[Gn]:{name:"wall",damage:1.3,label:"Scraped a stone wall"},[ji]:{name:"ditch",damage:.6,label:"Dropped a wheel in the ditch"},[Qi]:{name:"fence",damage:.8,label:"Clipped the fence"}},Ad={hedge:Ze,wall:Gn,open:ji,fence:Qi},_e=1;function po(i){let t=!["pp","sheep","cattle","horse","ford","grid"].includes(i),e=t?1.6:i==="pp"?1:.95;return{rect:t,w:e,h:t?e/2:e}}var Nl=.2,mo=class{constructor(t,e=t.seed){this.region=t,this.seed=e,this.rng=new fe(e),this.step=_e,this.length=t.length,this.n=Math.floor(this.length/_e)+1;let n=this.n,s=()=>new Float32Array(n),r=()=>new Uint8Array(n);Object.assign(this,{x:s(),z:s(),y:s(),th:s(),k:s(),hw:s(),wL:s(),wR:s(),vL:s(),vR:s(),bL:s(),bR:s(),hL:s(),hR:s(),tL:r(),tR:r(),gapL:r(),gapR:r(),grass:r(),zone:r()}),this.passingPlaces=[],this.gates=[],this.fords=[],this.grids=[],this.potholes=[],this.markings=[],this.signs=[],this.encounters=[],this.village={s0:this.length-190,s1:this.length},this.finishS=this.length-32,this._genPlan(),this._genElevation(),this._genWidths(),this._genZones(),this._genPassingPlaces(),this._genBoundaryTypes(),this._genEncounters(),this._genFeatures(),this._genGates(),this._finalizeBoundaries(),this._genSigns(),this._buildIndex()}_genPlan(){let{rng:t,n:e}=this,n=this.region.road,s=new Float32Array(e),r=0,a=0,o=1.3;for(;r<e;){let h,u;if(r<60||r>e-200||t.chance(n.straightProb))h=t.range(n.straight[0],n.straight[1]),u=t.range(-.002,.002);else{let d=t.range(n.minR,n.maxR),p=Wt(a/n.maxDev,-1,1),x=t.next()<.5-.42*p?1:-1,g=t.range(.3,1.35);h=Wt(g*d,14,120),Math.abs(a+x*h/d)>o&&(x=-x),u=x/d}h=Math.max(4,Math.round(h));for(let d=0;d<h&&r<e;d++)s[r++]=u,a+=u*_e}let c=this.k;Ys(s,c,9),Ys(c,s,9),c.set(s);let l=0;for(let h=0;h<e;h++)(l>o&&c[h]>0||l<-o&&c[h]<0)&&(c[h]*=.2),this.th[h]=l,l+=c[h]*_e;this.x[0]=0,this.z[0]=0;for(let h=1;h<e;h++){let u=(this.th[h-1]+this.th[h])*.5;this.x[h]=this.x[h-1]+Math.sin(u)*_e,this.z[h]=this.z[h-1]+Math.cos(u)*_e}}_genElevation(){let{n:t}=this,e=this.region.road,n=zn(this.seed+11),s=zn(this.seed+23),r=new Float32Array(t);for(let a=0;a<t;a++){let o=a*_e;r[a]=e.hills*(.75*n(o/260)+.25*s(o/85+40))}for(let a=0;a<t;a++){let o=a*_e,c=De(0,60,o),l=1-De(this.length-200,this.length-120,o),h=r[0];r[a]=pe(h,r[a],c),l<1&&(r[a]=pe(r[Math.max(0,a-1)],r[a],l))}for(let a=1;a<t;a++){let o=r[a]-r[a-1];r[a]=r[a-1]+Wt(o,-e.maxGrade*_e,e.maxGrade*_e)}Ys(r,this.y,12),Ys(this.y,r,12),this.y.set(r)}_genWidths(){let t=this.region.road,e=zn(this.seed+37);for(let n=0;n<this.n;n++){let s=n*_e,r=.5+.5*e(s/140),a=pe(t.halfWidth[0],t.halfWidth[1],r);a=pe(a,2.7,De(this.village.s0-30,this.village.s0+10,s));let o=De(this.length-45,this.length-25,s)*2.8;this.hw[n]=a,this.wL[n]=a+o,this.wR[n]=a}}_genZones(){let t=this.region.zones,e=0;for(let n=0;n<this.n;n++){let s=n*_e/this.length;for(;e<t.length-1&&s>t[e].to;)e++;this.zone[n]=e}}_genPassingPlaces(){let{rng:t}=this,e=this.region.pp,n=80+t.range(0,60),s=0;for(;n<this.village.s0-40;){let r=t.range(e.len[0],e.len[1]),a=t.sign(),o={id:s++,s0:n,s1:n+r,mid:n+r/2,side:a,extra:e.extra,gate:e.gateways&&t.chance(.6)};this.passingPlaces.push(o),this._widen(o),n+=t.range(e.spacing[0],e.spacing[1])}}_widen(t){let n=Math.max(0,Math.floor(t.s0)),s=Math.min(this.n-1,Math.ceil(t.s1));for(let r=n;r<=s;r++){let a=r*_e,o=De(t.s0,t.s0+7,a)*(1-De(t.s1-7,t.s1,a)),c=t.extra*o;t.side>0?this.wL[r]=Math.max(this.wL[r],this.hw[r]+c):this.wR[r]=Math.max(this.wR[r],this.hw[r]+c)}}_genBoundaryTypes(){let{rng:t}=this,e=this.region,n=zn(this.seed+51),s=0;for(;s<this.n;){let a=e.zones[this.zone[s]],o=Math.round(t.range(60,220)),c=Ad[t.weighted(a.weights)],l=t.chance(.65)?c:Ad[t.weighted(a.weights)],h=t.range(...e.boundary.verge[Rd(c)]),u=t.range(...e.boundary.verge[Rd(l)]);for(let d=0;d<o&&s<this.n&&!(this.zone[s]!==this.zone[Math.max(0,s-1)]&&d>0);d++,s++)this.tL[s]=c,this.tR[s]=l,this.vL[s]=h,this.vR[s]=u}for(let a=0;a<this.n;a++){let o=a*_e;o>this.village.s0&&(this.tL[a]=Gn,this.tR[a]=Gn,this.vL[a]=1.2,this.vR[a]=1.2),o>this.length-38&&(this.gapL[a]=1)}Ys(this.vL,this.bL,6),this.vL.set(this.bL),Ys(this.vR,this.bR,6),this.vR.set(this.bR);let r=e.boundary;for(let a=0;a<this.n;a++){let o=a*_e,c=.5+.5*n(o/35),l=.5+.5*n(o/35+300);this.hL[a]=this.tL[a]===Ze?pe(r.hedgeHeight[0],r.hedgeHeight[1],c):this.tL[a]===Gn?pe(r.wallHeight[0],r.wallHeight[1],c):1.1,this.hR[a]=this.tR[a]===Ze?pe(r.hedgeHeight[0],r.hedgeHeight[1],l):this.tR[a]===Gn?pe(r.wallHeight[0],r.wallHeight[1],l):1.1,o>this.village.s0&&(this.hL[a]=.95,this.hR[a]=.95);let h=e.zones[this.zone[a]];if(this.grass[a]=0,!h.sheepy&&e.grassStrip>0){let u=.5+.5*n(o/60+900);this.grass[a]=u<e.grassStrip?1:0}}}_genEncounters(){let{rng:t}=this,e=this.region.encounters,n=[],s=230+t.range(0,40);for(;s<this.village.s0-110;)n.push(s),s+=t.range(e.spacing[0],e.spacing[1]);let r=[...e.mandatory];for(;r.length<n.length;)r.push(t.weighted(e.weights));r.length=n.length,t.shuffle(r);let a=this.region.zones,o=h=>h==="sheep"||h==="flock"||h==="highlandCow",c=h=>!!a[this.zone[Math.floor(h)]].sheepy;if(a.some(h=>h.sheepy)){for(let h=0;h<r.length;h++)if(!(!o(r[h])||c(n[h]))){for(let u=0;u<r.length;u++)if(!o(r[u])&&c(n[u])){[r[h],r[u]]=[r[u],r[h]];break}}}for(let h=0;h<r.length;h++){let u=n[h];if(r[h]==="cattleCrossing")for(let d of this.passingPlaces)u>d.s0-14&&u<d.s1+14&&(u=d.s1+16);this.encounters.push({type:r[h],s:u,id:h})}}_genFeatures(){let{rng:t}=this,e=this.region.features,n=(a,o)=>this.encounters.every(c=>Math.abs(c.s-a)>o)&&this.passingPlaces.every(c=>a<c.s0-o*.5||a>c.s1+o*.5)&&a>150&&a<this.village.s0-40,s=this.region.zones;for(let a=1;a<s.length;a++){if(!s[a].grid)continue;let o=s[a-1].to*this.length,c=0;for(;!n(o,25)&&c++<40;)o+=6;c<40&&this.grids.push({s:o})}for(let a=0;a<e.fords;a++)for(let o=0;o<80;o++){let c=t.range(400,this.village.s0-150);if(!n(c,45)||this.grids.some(u=>Math.abs(u.s-c)<60))continue;let l={s:c,s0:c-7,s1:c+7},h=.42;for(let u=Math.floor(c-22);u<=Math.ceil(c+22);u++){let d=Math.abs(u*_e-c);this.y[u]-=h*(1-De(4,22,d))}l.waterY=this.y[Math.round(c)]+.24,this.fords.push(l);break}for(let a=0;a<e.potholes;a++){let o=t.range(120,this.village.s0-20);if(this.fords.some(l=>Math.abs(l.s-o)<25)||this.grids.some(l=>Math.abs(l.s-o)<10))continue;let c=this.hw[Math.floor(o)];this.potholes.push({s:o,d:t.range(-c+.4,c-.4),r:t.range(.22,.42)})}let r=-1e9;for(let a=80;a<this.village.s0;a+=2)if(Math.abs(this.k[a])>1/38&&a-r>160){let o=a-28;if(this.fords.some(c=>Math.abs(c.s-o)<20)||this.grids.some(c=>Math.abs(c.s-o)<12))continue;this.markings.push({s:o,text:this.region.lang==="cy"?"ARAF":"SLOW"}),r=a}}_genGates(){let{rng:t}=this;for(let n of this.encounters)n.type==="cattleCrossing"&&this.gates.push({s:n.s,side:1,open:!0},{s:n.s,side:-1,open:!0});for(let n of this.passingPlaces)n.gate&&this.gates.push({s:n.mid,side:n.side,open:!1,bay:!0});let e=60+t.range(0,80);for(;e<this.village.s0-20;){let n=t.sign(),s=n>0?this.tL[Math.floor(e)]:this.tR[Math.floor(e)],r=this.passingPlaces.every(a=>e<a.s0-6||e>a.s1+6)&&this.gates.every(a=>Math.abs(a.s-e)>15)&&this.fords.every(a=>Math.abs(a.s-e)>25)&&this.grids.every(a=>Math.abs(a.s-e)>12);(s===Ze||s===Gn)&&r&&this.gates.push({s:e,side:n,open:!1}),e+=t.range(90,210)}}_finalizeBoundaries(){for(let t=0;t<this.n;t++)this.bL[t]=this.wL[t]+this.vL[t],this.bR[t]=this.wR[t]+this.vR[t];for(let t of this.gates){let e=Math.max(0,Math.floor(t.s-2)),n=Math.min(this.n-1,Math.ceil(t.s+2));for(let s=e;s<=n;s++)t.side>0?(this.gapL[s]=1,this.bL[s]+=.9):(this.gapR[s]=1,this.bR[s]+=.9)}for(let t of this.grids)for(let e=Math.floor(t.s-4);e<=Math.ceil(t.s+4);e++)this.tL[e]=Qi,this.tR[e]=Qi}_genSigns(){let t=this.region;if(t.pp.signed&&this.signs.push({s:22,side:1,kind:"singletrack"}),t.pp.signed)for(let e of this.passingPlaces)this.signs.push({s:e.mid,side:e.side,kind:"pp",pp:e});for(let e of this.grids)this.signs.push({s:e.s-45,side:1,kind:"grid"});for(let e of this.fords)this.signs.push({s:e.s-50,side:1,kind:"ford"});for(let e of this.encounters)e.type==="cattleCrossing"&&this.signs.push({s:e.s-70,side:1,kind:"cattle"}),(e.type==="horseAhead"||e.type==="horseOncoming")&&this.signs.push({s:e.s-90,side:1,kind:"horse"});t.zones.forEach((e,n)=>{e.sheepy&&n>0&&this.signs.push({s:t.zones[n-1].to*this.length+25,side:1,kind:"sheep"})}),this.signs.push({s:this.village.s0-20,side:1,kind:"village"}),this.signs=this.signs.filter(e=>e.s>5&&e.s<this.length-5);for(let e of this.signs){let n=Nl+po(e.kind).w+.45,s=po(e.kind).w/2+1.2,r=4,a=Math.max(0,Math.floor(e.s-s-r)),o=Math.min(this.n-1,Math.ceil(e.s+s+r));for(let c=a;c<=o;c++){let l=c*_e,h=De(e.s-s-r,e.s-s,l)*(1-De(e.s+s,e.s+s+r,l)),u=e.side>0?this.wL:this.wR,d=e.side>0?this.bL:this.bR;d[c]+=Math.max(0,u[c]+n-d[c])*h}}}_buildIndex(){this.cell=25,this.buckets=new Map;for(let o=0;o<this.n;o+=2){let c=this._key(Math.floor(this.x[o]/this.cell),Math.floor(this.z[o]/this.cell)),l=this.buckets.get(c);l||this.buckets.set(c,l=[]),l.push(o)}let t=1/0,e=-1/0,n=1/0,s=-1/0,r=1/0,a=-1/0;for(let o=0;o<this.n;o++)t=Math.min(t,this.x[o]),e=Math.max(e,this.x[o]),n=Math.min(n,this.z[o]),s=Math.max(s,this.z[o]),r=Math.min(r,this.y[o]),a=Math.max(a,this.y[o]);this.bounds={minX:t,maxX:e,minZ:n,maxZ:s,minY:r,maxY:a}}_key(t,e){return(t+5e3)*1e4+(e+5e3)}_lerp(t,e){let n=Wt(e/_e,0,this.n-1.0001),s=Math.floor(n),r=n-s;return t[s]+(t[s+1]-t[s])*r}_near(t,e){return t[Wt(Math.round(e/_e),0,this.n-1)]}theta(t){return this._lerp(this.th,t)}curvature(t){return this._lerp(this.k,t)}height(t){return this._lerp(this.y,t)}leftEdge(t){return this._lerp(this.wL,t)}rightEdge(t){return this._lerp(this.wR,t)}leftBound(t){return this._lerp(this.bL,t)}rightBound(t){return this._lerp(this.bR,t)}baseHalf(t){return this._lerp(this.hw,t)}typeLeft(t){return this._near(this.tL,t)}typeRight(t){return this._near(this.tR,t)}grade(t){return(this.height(t+1.5)-this.height(t-1.5))/3}toWorld(t,e,n={}){let s=Wt(t/_e,0,this.n-1.0001),r=Math.floor(s),a=s-r,o=this.th[r]+(this.th[r+1]-this.th[r])*a,c=this.x[r]+(this.x[r+1]-this.x[r])*a,l=this.z[r]+(this.z[r+1]-this.z[r])*a,h=0;t<0?h=t:t>(this.n-1)*_e&&(h=t-(this.n-1)*_e);let u=Math.sin(o),d=Math.cos(o);return n.x=c+u*h+d*e,n.z=l+d*h-u*e,n.y=this.y[r]+(this.y[r+1]-this.y[r])*a,n.theta=o,n}nearest(t,e,n=3){let s=Math.floor(t/this.cell),r=Math.floor(e/this.cell),a=-1,o=1/0;for(let d=0;d<=n;d++){for(let p=-d;p<=d;p++)for(let x=-d;x<=d;x++){if(Math.max(Math.abs(p),Math.abs(x))!==d)continue;let g=this.buckets.get(this._key(s+p,r+x));if(g)for(let m of g){let f=this.x[m]-t,v=this.z[m]-e,y=f*f+v*v;y<o&&(o=y,a=m)}}if(a>=0&&Math.sqrt(o)<d*this.cell)break}if(a<0)return null;for(let d=0;d<3;d++)for(let p of[a-1,a+1]){if(p<0||p>=this.n)continue;let x=this.x[p]-t,g=this.z[p]-e,m=x*x+g*g;m<o&&(o=m,a=p)}let c=this.th[a],l=t-this.x[a],h=e-this.z[a],u=l*Math.cos(c)-h*Math.sin(c);return{i:a,s:a*_e,d:u,dist:Math.sqrt(o)}}maxCurvatureAhead(t,e){let n=0,s=Wt(Math.floor(t/_e),0,this.n-1),r=Wt(Math.floor((t+e)/_e),0,this.n-1);for(let a=s;a<=r;a+=2)n=Math.max(n,Math.abs(this.k[a]));return n}advisorySpeed(t,e=2.4){let n=this.maxCurvatureAhead(t,40),s=this.region.advisoryMph/2.23694;return Wt(Math.sqrt(e/Math.max(n,1e-4)),6.5,s)}ppAt(t){for(let e of this.passingPlaces)if(t>=e.s0&&t<=e.s1)return e;return null}ppsBetween(t,e){let n=Math.min(t,e),s=Math.max(t,e);return this.passingPlaces.filter(r=>r.s0>=n&&r.s1<=s)}fordAt(t){for(let e of this.fords)if(t>=e.s0&&t<=e.s1)return e;return null}};function Rd(i){return i===Ze?"hedge":i===Gn?"wall":i===ji?"open":"fence"}function Ys(i,t,e){let n=i.length,s=0,r=0;for(let a=-e;a<=e;a++){let o=Wt(a,0,n-1);s+=i[o],r++}for(let a=0;a<n;a++){t[a]=s/r;let o=Wt(a-e,0,n-1),c=Wt(a+e+1,0,n-1);s+=i[c]-i[o]}}function Pd(i){return{s:i.s,d:i.d,a:i.ang,hl:i.len/2,hw:i.wid/2}}function gv(i){return i.hl*Math.abs(Math.sin(i.a))+i.hw*Math.abs(Math.cos(i.a))}function ln(i){return i.hl*Math.abs(Math.cos(i.a))+i.hw*Math.abs(Math.sin(i.a))}function Ai(i){let t=gv(i);return[i.d-t,i.d+t]}function Ld(i,t){let e=[[Math.cos(i.a),Math.sin(i.a)],[-Math.sin(i.a),Math.cos(i.a)],[Math.cos(t.a),Math.sin(t.a)],[-Math.sin(t.a),Math.cos(t.a)]],n=i.s-t.s,s=i.d-t.d,r=null;for(let[a,o]of e){let c=i.hl*Math.abs(Math.cos(i.a)*a+Math.sin(i.a)*o)+i.hw*Math.abs(-Math.sin(i.a)*a+Math.cos(i.a)*o),l=t.hl*Math.abs(Math.cos(t.a)*a+Math.sin(t.a)*o)+t.hw*Math.abs(-Math.sin(t.a)*a+Math.cos(t.a)*o),h=n*a+s*o,u=c+l-Math.abs(h);if(u<=0)return null;if(!r||u<r.depth){let d=h>=0?1:-1;r={ns:a*d,nd:o*d,depth:u}}}return r}function Or(i,t){let[e,n]=Ai(i),[s,r]=Ai(t);return Math.max(s-n,e-r)}function Ol(i,t,e=0){return Math.abs(i.s-t.s)<ln(i)+ln(t)+e}var go=class{constructor(t,e=12,n=.4){this.def=t,this.kind="player",this.category="player",this.len=t.length,this.wid=t.width,this.s=e,this.d=n,this.ang=0,this.v=0,this.steer=0,this.solid=!0,this.odometer=0,this.reverseDist=0,this.contactL=!1,this.contactR=!1,this.onVerge=!1,this.inWater=!1,this.latAcc=0,this.longAcc=0}get speed(){return Math.abs(this.v)}box(){return{s:this.s,d:this.d,a:this.ang,hl:this.len/2,hw:this.wid/2}}local(t,e){let n=Math.cos(this.ang),s=Math.sin(this.ang);return{s:this.s+t*n-e*s,d:this.d+t*s+e*n}}wheels(){let t=this.def.wheelbase/2,e=this.wid/2-.22;return[this.local(t,e),this.local(t,-e),this.local(-t,e),this.local(-t,-e)]}step(t,e,n){let s=this.def,r=Math.abs(this.v),a=s.maxSteer/(1+r/11),o=Wt(e.steer,-1,1)*a,c=1.4+1.6*(1-Math.min(1,r/15));this.steer+=Wt(o-this.steer,-c*t,c*t);let l=this.wheels(),h=0;for(let M of l)(M.d>n.leftEdge(M.s)+.05||M.d<-n.rightEdge(M.s)-.05)&&h++;this.onVerge=h>0,this.inWater=!!n.fordAt(this.s);let u=0,d=e.throttle||0,p=e.brake||0;d>0&&(this.v<-.25?u+=s.brake*d:u+=s.accel*d*Math.max(0,1-Math.max(0,this.v)/s.maxSpeed)),p>0&&(this.v>.25?u-=s.brake*p:u-=s.accel*.75*p*Math.max(0,1-Math.max(0,-this.v)/s.reverseMax));let x=n.grade(this.s)*Math.cos(this.ang);u-=9.81*x*.55;let g=.3+.0018*this.v*this.v+h*.35;this.inWater&&(g+=.35+.14*this.v*this.v),d===0&&p===0&&(g+=s.engineBrake),e.handbrake&&(g+=9);let m=this.v,f=this.v+u*t,v=g*t;f>0?f=Math.max(0,f-v):f<0&&(f=Math.min(0,f+v)),p>0&&m>.25&&f<0&&(f=0),d>0&&m<-.25&&f>0&&(f=0),this.v=Wt(f,-s.reverseMax,s.maxSpeed),this.longAcc=(this.v-m)/t;let y=n.curvature(this.s),w=Math.max(.2,1-y*this.d),R=this.v*Math.cos(this.ang)/w,A=this.v*Math.sin(this.ang),E=this.v*Math.tan(this.steer)/s.wheelbase;this.latAcc=E*this.v,this.ang+=(E-y*R)*t,this.ang=Math.atan2(Math.sin(this.ang),Math.cos(this.ang));let L=R*t;return this.s+=L,this.d+=A*t,this.odometer+=Math.max(0,L),L<0&&(this.reverseDist+=-L),this._collideBoundaries(n,t)}_collideBoundaries(t,e){let n=this.len/2,s=this.wid/2,r=0,a=0,o=0,c=0;for(let d of[-n,0,n])for(let p of[-s,s]){let x=this.local(d,p),g=t.leftBound(x.s),m=t.rightBound(x.s);x.d-g>r&&(r=x.d-g,o=x.s),-m-x.d>a&&(a=-m-x.d,c=x.s)}let l={left:null,right:null,end:!1},h=this.v*Math.sin(this.ang);if(r>0){this.d-=r;let d=this.contactL?0:Math.max(0,h);l.left={type:t.typeLeft(o),impact:d,slide:Math.abs(this.v)},h>0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}if(a>0){this.d+=a;let d=this.contactR?0:Math.max(0,-h);l.right={type:t.typeRight(c),impact:d,slide:Math.abs(this.v)},h<0&&(this.ang*=Math.max(0,1-7*e)),this.v*=Math.max(0,1-(.5+3*Math.abs(Math.sin(this.ang)))*e)}this.contactL=r>0,this.contactR=a>0;let u=ln(this.box());return this.s-u<1.5&&(this.s=1.5+u,this.v<0&&(l.end=Math.abs(this.v),this.v=0)),this.s+u>t.length-1&&(this.s=t.length-1-u,this.v>0&&(l.end=Math.abs(this.v),this.v=0)),l}};var yv=1,ye=new fe(4242);function Id(i){ye=new fe(i)}var yo=i=>Math.atan2(Math.sin(i),Math.cos(i)),xo=class{constructor(t){this.id=yv++,this.kind=t.kind,this.category=t.category,this.name=t.name||t.kind,this.s=t.s,this.d=t.d??0,this.dir=t.dir??1,this.ang=t.ang??(this.dir>0?0:Math.PI),this.v=t.v??0,this.len=t.len,this.wid=t.wid,this.solid=!0,this.removed=!1,this.vulnerable=!!t.vulnerable,this.anim=ye.range(0,10),this.seed=ye.next(),this.waveT=0,this.flashT=0,this.shout=0,this.spookT=0,this.vmag=0,this.prevS=this.s,this.prevD=this.d}box(){return Pd(this)}tickTimers(t){this.waveT=Math.max(0,this.waveT-t),this.flashT=Math.max(0,this.flashT-t),this.shout=Math.max(0,this.shout-t),this.spookT=Math.max(0,this.spookT-t)}update(){}},$s=class extends xo{constructor(t){super(t),this.vs=0,this.vd=0,this.accel=t.accel??3,this.turnRate=t.turnRate??4,this.free=!1}move(t,e,n,s){[e,n]=this.avoidPlayer(s.player,e,n),this.vs=Ki(this.vs,e,this.accel*t),this.vd=Ki(this.vd,n,this.accel*t),this.s+=this.vs*t,this.d+=this.vd*t;let r=Math.hypot(this.vs,this.vd);if(this.vmag=r,this.v=r,r>.06){let a=Math.atan2(this.vd,this.vs),o=yo(a-this.ang);this.ang=yo(this.ang+Wt(o,-this.turnRate*t,this.turnRate*t))}this.free||this.clampToLane(s.road)}clampToLane(t){let e=this.wid/2+.05-(this.squeeze?.35:0),n=t.leftBound(this.s)-e,s=-t.rightBound(this.s)+e;this.d>n&&(this.d=n,this.vd=Math.min(0,this.vd)),this.d<s&&(this.d=s,this.vd=Math.max(0,this.vd))}avoidPlayer(t,e,n){let s=Math.cos(t.ang),r=Math.sin(t.ang),a=this.s-t.s,o=this.d-t.d,c=a*s+o*r,l=-a*r+o*s,h=t.len/2+this.len/2,u=t.wid/2+this.wid/2,d=Math.max(0,Math.abs(c)-h),p=Math.max(0,Math.abs(l)-u),x=Math.hypot(d,p),g=1;if(x>g)return[e,n];let m=0,f=0;p>0?f=Math.sign(l):d>0?m=Math.sign(c):h-Math.abs(c)<u-Math.abs(l)?m=Math.sign(c)||1:f=Math.sign(l)||1;let v=m*s-f*r,y=m*r+f*s,w=e*v+n*y;w<0&&(e-=w*v,n-=w*y);let R=(g-x)*1.6,A=m!==0?Math.sign(this.d-t.d||1)*R*.8:0;return[e+v*R*.4,n+y*R+A]}playerInfo(t){let e=this.s-t.s,n=Math.hypot(e,this.d-t.d),s=t.v>.3&&e>-2||t.v<-.3&&e<2,r=Math.abs(t.v)<.5&&Math.abs(e)<12;return{rs:e,dist:n,approaching:s,near:s||r,pSpeed:Math.abs(t.v)}}},Zs=class extends $s{constructor(t){let e=t.lamb?.62:1;super({kind:"sheep",category:"animal",name:"sheep",len:1.15*e,wid:.55*e,vulnerable:!0,accel:4,turnRate:5,...t}),this.lamb=!!t.lamb,this.state=t.state||"graze",this.timer=ye.range(.5,4),this.stubborn=!!t.stubborn,this.stubbornT=0,this.grazing=!0,this.target=null,this.fleeVs=0,this.fleeVd=0,this.startled=!1,this.flockVs=0,this.flockVd=0,this.ang=ye.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=e.road,r=this.playerInfo(n);this.timer-=t;let a=0,o=0;if(this.state!=="flee"&&this.state!=="flock"&&r.approaching&&r.dist<22&&r.pSpeed>9.5){this.state="flee",this.timer=ye.range(2.5,4);let l=Math.sign(this.d-n.d)||ye.sign();this.fleeVd=l*ye.range(1.2,2.6),this.fleeVs=Math.sign(r.rs||1)*ye.range(1.5,3.2),this.startled||(this.startled=!0,e.emit("startle",this))}let c=this.d<s.leftEdge(this.s)+.1&&this.d>-s.rightEdge(this.s)-.1;switch(this.state){case"graze":this.grazing=!0,this.timer<0&&(this.state="wander",this.timer=ye.range(1.2,3),this.target={s:this.s+ye.range(-2,2),d:this.d+ye.range(-1.2,1.2)}),c&&r.near&&r.dist<18&&(!this.stubborn||(this.stubbornT+=r.dist<9&&r.pSpeed<2.5?t:0)>2.5)&&this.startYield(n,s);break;case"wander":{this.grazing=!1;let l=this.target.s-this.s,h=this.target.d-this.d,u=Math.hypot(l,h);u<.2||this.timer<0?(this.state="graze",this.timer=ye.range(2,6)):(a=l/u*.35,o=h/u*.35),c&&r.near&&r.dist<18&&!this.stubborn&&this.startYield(n,s);break}case"yield":{this.grazing=!1;let l=this.target.d-this.d;Math.abs(l)<.15?(this.state="graze",this.timer=ye.range(3,7),this.ang=ye.chance(.5)?0:Math.PI):(o=Math.sign(l)*1,a=.15*Math.sign(r.rs||1));break}case"flee":this.grazing=!1,a=this.fleeVs,o=this.fleeVd,this.timer<0&&(this.state="graze",this.timer=ye.range(2,5));break;case"flock":this.grazing=!1,a=this.flockVs,o=this.flockVd;break}this.move(t,a,o,e),r.dist<25&&ye.chance(t*.12)&&e.emit("baa",this)}startYield(t,e){let n=Math.sign(this.d-t.d)||ye.sign(),s=a=>(a>0?e.leftBound(this.s):e.rightBound(this.s))-(a>0?e.leftEdge(this.s):e.rightEdge(this.s));s(n)<.3&&s(-n)>s(n)+.4&&(n=-n);let r=n>0?e.leftBound(this.s):e.rightBound(this.s);this.target={s:this.s,d:n*(r-this.wid/2-.1)},this.state="yield"}},kr=class extends $s{constructor(t){super({kind:"cow",category:"animal",name:"cow",len:2.3,wid:.9,vulnerable:!1,accel:1.5,turnRate:1.8,...t}),this.breed=t.breed,this.path=t.path||null,this.pi=0,this.speed=t.speed??ye.range(.85,1.1),this.state=this.path?"path":t.state||"block",this.grazing=this.state!=="path",this.waitNeeded=ye.range(4,7),this.waitT=0,this.pauseT=0,this.free=!!this.path,this.path?this.ang=Math.atan2(this.path[1].d-this.path[0].d,this.path[1].s-this.path[0].s):this.ang=ye.range(-Math.PI,Math.PI)}update(t,e){this.tickTimers(t);let n=e.player,s=this.playerInfo(n),r=0,a=0;if(this.pauseT=Math.max(0,this.pauseT-t),this.state==="path"){let o=this.path[this.pi],c=o.s-this.s,l=o.d-this.d,h=Math.hypot(c,l);if(h<.4)this.pi++,this.pi>=this.path.length&&(this.state="gone",this.removed=!0);else if(this.pauseT<=0){let d=s.dist<this.len+n.len*.6&&this.headingAt(n)?0:this.speed;r=c/h*d,a=l/h*d}this.grazing=!1}else if(this.state==="block"){if(ye.chance(t*.25)&&(this.grazing=!this.grazing),s.dist<30&&s.pSpeed<2.2&&(this.waitT+=t),this.waitT>this.waitNeeded){this.state="moving";let c=ye.sign(),l=c>0?e.road.leftBound(this.s):e.road.rightBound(this.s);this.target={s:this.s+ye.range(-2,3),d:c*(l-this.wid/2-.15)}}}else if(this.state==="moving"){let o=this.target.s-this.s,c=this.target.d-this.d,l=Math.hypot(o,c);l<.3?(this.state="graze",this.grazing=!0,this.ang=ye.chance(.5)?0:Math.PI):(r=o/l*.6,a=c/l*.6)}this.move(t,r,a,e)}headingAt(t){let e=Math.cos(this.ang),n=Math.sin(this.ang);return(t.s-this.s)*e+(t.d-this.d)*n>0}},Fr=class extends $s{constructor(t){super({kind:"person",category:"person",name:t.name||"walker",len:.5,wid:.6,vulnerable:!0,accel:2.5,turnRate:6,...t}),this.style=t.style||"rambler",this.targetD=this.d,this.targetSpeed=0,this.armUp=!1,this.lookAt=null,this.ang=this.dir>0?0:Math.PI}update(t,e){this.tickTimers(t);let n=this.dir*this.targetSpeed,s=Wt((this.targetD-this.d)*1.6,-1.1,1.1);if(this.move(t,n,s,e),this.vmag<.05&&this.lookAt){let r=Math.atan2(this.lookAt.d-this.d,this.lookAt.s-this.s);this.ang=yo(this.ang+Wt(yo(r-this.ang),-3*t,3*t))}}},Js=class extends $s{constructor(t){super({kind:"dog",category:"animal",name:"dog",len:.75,wid:.3,vulnerable:!0,accel:8,turnRate:8,...t}),this.owner=t.owner||null,this.mode=t.mode||"heel",this.offS=t.offS??.6,this.offD=t.offD??.5,this.phase=ye.range(0,6)}update(t,e){if(this.tickTimers(t),!this.owner||this.owner.removed){this.move(t,0,0,e);return}let n,s;this.mode==="herd"?(this.phase+=t*.9,n=this.owner.s+this.offS,s=Math.sin(this.phase)*(e.road.baseHalf(this.s)+.4)):(n=this.owner.s+this.owner.dir*this.offS,s=this.owner.d+this.offD);let r=n-this.s,a=s-this.d,o=this.mode==="herd"?1.2:2.2;this.move(t,Wt(r*o,-4,4),Wt(a*o,-3,3),e)}},ts=class extends xo{constructor(t){super({kind:"npc",category:t.category||"vehicle",...t}),this.type=t.type,this.role=t.role||"free",this.color=t.color,this.cruise=t.cruise??9,this.canReverse=t.canReverse??!0,this.edgeHugger=!!t.edgeHugger,this.patience=t.patience??5,this.touring=!!t.touring,this.state="cruise",this.stateT=0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.targetPP=null,this.holdPoint=null,this.yielded=!1,this.reversed=!1,this.resolved=!1,this.engaged=!1,this.followT=0,this.waitT=0,this.blockT=0,this.ghostT=0,this.planT=0,this.playerStillT=0,this.revTarget=null,this.afterReverse=null,this.blockedBy=null,this.yaw=0,this.history=[],this.v=t.v??this.cruise,this.d=t.d??0}setState(t){this.state!==t&&(this.history.push(t),this.state=t,this.stateT=0)}ownLeftEdge(t,e=this.s){return this.dir>0?t.leftEdge(e):t.rightEdge(e)}laneLimits(t,e,n=.2){let s=this.wid/2;return this.edgeHugger?[-(t.rightBound(e)-.2)+s,t.leftBound(e)-.2-s]:[-(t.rightEdge(e)+n)+s,t.leftEdge(e)+n-s]}defaultD(t){let e=t.baseHalf(this.s);return this.edgeHugger?this.dir*Math.max(0,e-this.wid/2-.35):2*e>2*this.wid+1.6?this.dir*Math.max(0,e-this.wid/2-.5):this.dir*Math.min(.25,Math.max(0,e-this.wid/2-.3))}playerPassed(t){let e=ln(t.box());return this.dir<0?this.s+this.len/2<t.s-e-.5:t.s-e>this.s+this.len/2+1.5}passFit(t,e){let n=t.box(),[s,r]=Ai(n),a=this.wid/2,o=ln(n),c=this.edgeHugger?.15:.3,l=s-c,h=r+c,u=1/0,d=1/0;for(let p of[t.s-o,t.s,t.s+o]){let[x,g]=this.laneLimits(e,p,.25);u=Math.min(u,l-a-x),d=Math.min(d,g-(h+a))}return u<0&&d<0?null:u>=d?{side:-1,room:u,roomy:u>.7}:{side:1,room:d,roomy:d>.7}}update(t,e){this.tickTimers(t),this.stateT+=t,this.ghostT>0&&(this.ghostT-=t);let n=e.player;this.playerStillT=Math.abs(n.v)<.4?this.playerStillT+t:0,this.role==="oncoming"?this.thinkOncoming(t,e):this.role==="ahead"?this.thinkAhead(t,e):(this.role==="oncomingSimple"||this.role==="quad")&&this.thinkSimple(t,e),this.spookT>0?(this.v=Ki(this.v,0,6*t),this.s+=this.dir*this.v*t):this.state==="reverse"?this.reverseDrive(t,e)&&(this.setState(this.afterReverse),this.v=0):this.drive(t,e);let s=["waitPP","holdOpp","standoff"].includes(this.state);this.v<.05&&this.blockedBy&&this.blockedBy!==n&&!s?(this.blockT+=t,this.blockT>6&&(this.ghostT=8,this.blockT=0)):this.blockT=0,this.vmag=Math.abs(this.v)}resolve(){this.resolved=!0,this.holdAt=null,this.prefD=null,this.speedCap=1/0,this.setState("cruise")}thinkOncoming(t,e){let n=e.player,s=e.road;if(this.resolved)return;let r=n.s-this.s;if(this.engaged&&this.playerPassed(n)){this.resolve();return}if(this.engaged&&["toPP","holdOpp","standoff"].includes(this.state)){let a=this.passFit(n,s);a&&(this.playerStillT>.6||a.roomy)&&this.setState("passing")}switch(this.state){case"cruise":this.holdAt=null,this.prefD=null,this.speedCap=1/0,r<0&&r>-(e.sightDistance??85)&&!this.engaged&&(this.engaged=!0,this.plan(e));break;case"toPP":{let a=this.targetPP;if(n.s-ln(n.box())>a.s1-1){this.plan(e);break}this.holdAt=Math.max(a.s0+this.len/2+1,Math.min(a.mid,this.s)),this.speedCap=7,this.s-this.len/2<a.s1+3&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2)),Math.abs(this.s-this.holdAt)<1.2&&this.v<.15&&Math.abs(this.prefD-this.d)<.2&&(this.setState("waitPP"),this.yielded=!0,this.flashT=1.4,e.emit("npcYield",this));break}case"waitPP":this.holdAt=this.s,this.playerStillT>4&&this.flashT<=0&&this.stateT>4&&(this.flashT=1.4);break;case"holdOpp":{let a=this.targetPP;if(n.s-ln(n.box())>a.s1+1||this.s-this.len/2<a.s1-3){this.plan(e);break}this.holdAt=this.holdPoint,this.prefD=-(s.rightEdge(this.s)-this.wid/2-.15),this.speedCap=6,this.v<.1&&Math.abs(this.s-this.holdPoint)<1.5&&!this.yielded&&(this.yielded=!0,this.flashT=1.4,e.emit("npcHold",this)),this.playerStillT>8&&this.stateT>8&&this.canReverse&&this.v<.1&&(this.revTarget=this.s-this.dir*8,this.holdPoint=this.revTarget,this.afterReverse="holdOpp",this.setState("reverse"));break}case"standoff":{if(this.holdAt=n.s+ln(n.box())+this.len/2+6,this.prefD=null,this.speedCap=4,this.planT-=t,this.planT<=0&&(this.planT=.8,this.plan(e,!0),this.state!=="standoff"))break;this.playerStillT>7&&this.canReverse&&this.v<.1&&this.startReverse(e);break}case"reverse":{let a=this.targetPP;this.afterReverse==="waitPP"&&this.s+this.len/2>a.s0+1&&(this.prefD=-(s.rightEdge(a.mid)-this.wid/2-.2));break}case"passing":this.holdAt=null,this.prefD=null,this.speedCap=4.5,this.blockedBy===n&&this.v<.1&&this.stateT>2&&this.plan(e);break}}plan(t,e=!1){let n=t.player,s=t.road,r=ln(n.box()),a=this.passFit(n,s);if(a&&(Math.abs(n.v)<1.2||a.roomy)){this.setState("passing");return}let o=n.s+r,c=this.s-this.len/2,l=s.passingPlaces.filter(u=>u.s0>o-3&&(u.side<0?u.s0<this.s+this.len/2-1:u.s1<c+1));if(!l.length){this.state!=="standoff"&&(this.setState("standoff"),this.planT=.8,e||t.emit("standoff",this));return}l.sort((u,d)=>d.s0-u.s0);let h=l[0];this.targetPP=h,h.side<0?this.setState("toPP"):(this.holdPoint=Math.min(this.s,h.s1+this.len/2+2),this.setState("holdOpp"))}startReverse(t){let n=t.road.passingPlaces.filter(r=>r.s0>this.s-2&&r.s0<this.s+170).sort((r,a)=>r.s0-a.s0);if(!n.length){this.noBayBehind=!0;return}let s=n[0];this.targetPP=s,this.reversed=!0,this.yielded=!0,s.side<0?(this.revTarget=s.mid,this.afterReverse="waitPP"):(this.revTarget=s.s1+this.len/2+2,this.holdPoint=this.revTarget,this.afterReverse="holdOpp"),this.setState("reverse"),t.emit("npcReverse",this)}thinkAhead(t,e){let n=e.player,s=e.road,r=this.s-this.len/2-(n.s+ln(n.box()));if(this.followGap=r,this.resolved){this.state==="waitPP"?(this.holdAt=this.s,n.s-this.s>60&&(this.removed=!0)):(this.prefD=null,this.holdAt=null,n.s-this.s>70&&(this.removed=!0));return}if(this.playerPassed(n)){this.resolved=!0;return}switch(this.state){case"cruise":if(this.holdAt=null,this.prefD=null,this.speedCap=1/0,r>-1&&r<35?this.followT+=t:this.followT=Math.max(0,this.followT-t*.5),this.followT>this.patience){let a=c=>e.obstacles.some(l=>l!==this&&l.targetPP===c&&(l.state==="toPP"||l.state==="waitPP")),o=s.passingPlaces.find(c=>c.side>0&&c.s0>this.s+4&&c.s0<this.s+220&&!a(c));if(this.vulnerable){let c=s.gates.find(l=>l.side>0&&l.s>this.s+6&&l.s<this.s+220&&(!o||l.s<o.mid));c&&(o={s0:c.s-3,s1:c.s+3,mid:c.s,side:1,gateway:!0})}o&&(this.targetPP=o,this.setState("toPP"))}this.s>s.village.s0-25&&(this.removed=!0);break;case"toPP":{let a=this.targetPP;this.holdAt=a.mid,this.s+this.len/2>a.s0+1&&(this.prefD=(a.gateway?s.leftBound(a.mid):s.leftEdge(a.mid))-this.wid/2-.2),Math.abs(this.s-a.mid)<1.2&&this.v<.15&&(this.setState("waitPP"),this.yielded=!0,this.waitT=0,e.emit("npcPullOver",this));break}case"waitPP":{this.holdAt=this.s,this.waitT+=t;let a=this.d-this.wid/2+s.rightEdge(this.s);(this.waitT>20&&r>20||this.waitT>5&&a<n.wid+.3)&&(this.setState("cruise"),this.followT=-15);break}}}thinkSimple(t,e){!this.resolved&&this.playerPassed(e.player)&&this.engaged&&this.resolve();let n=this.dir*(e.player.s-this.s);n>0&&n<80&&(this.engaged=!0)}drive(t,e){let n=e.road,s=this.prefD??this.defaultD(n),r=1/0;this.holdAt!=null&&(r=this.dir*(this.holdAt-this.s));let a=this.dir>0?this.s:this.s-40,o=Math.min(this.cruise,this.speedCap,n.advisorySpeed(a,2.2)),c=14+this.v*this.v/5,l=this.wid/2,h=this.len/2;this.blockedBy=null;let u=[];for(let g of e.obstacles){if(g===this||g.removed||!g.solid||this.ghostT>0&&g!==e.player||g.riderOf===this)continue;let m=g.box(),f=ln(m),v=this.dir*(g.s-this.s),y=v-f-h;y>c||v<-(f+h)+.3||u.push({o:g,ob:m,near:y})}u.sort((g,m)=>g.near-m.near);for(let g of u){let[m,f]=Ai(g.ob),v=g.o.category,y=v==="player"&&this.edgeHugger?.15:v==="vehicle"||v==="player"?.3:v==="animal"?.4:.8,w=m-y,R=f+y,[A,E]=this.laneLimits(n,g.o.s),L=[A,Math.min(E,w-l)],M=[Math.max(A,R+l),E],S=L[1]>=L[0],D=M[1]>=M[0],G=null;if(S&&D){let U=Math.abs(Wt(s,L[0],L[1])-s),F=Math.abs(Wt(s,M[0],M[1])-s);G=Math.abs(U-F)<.05?this.dir>0?M:L:U<F?L:M}else G=S?L:D?M:null;if(!G){r=Math.min(r,g.near-(v==="player"?5:2.5)),this.blockedBy=g.o;break}s=Wt(s,G[0],G[1]),Math.abs(s-this.d)>.12&&(o=Math.min(o,1.2+Math.max(0,g.near)*.35)),g.o.vulnerable&&g.near<12&&(o=Math.min(o,3.5))}r<1/0&&(o=Math.min(o,Math.sqrt(2*2.6*Math.max(0,r-.2))),r<.3&&(o=0)),this.v=Ki(this.v,Math.max(0,o),(o>this.v?2.2:6.5)*t);let d=this.prefD!=null&&this.v<.5?.6:.12,p=.32*Math.abs(this.v)+d,x=Wt(s-this.d,-p*t,p*t);this.d+=x,this.s+=this.dir*this.v*t,this.updateYaw(x/t,t)}reverseDrive(t,e){let n=(this.revTarget-this.s)*-this.dir,s=-Math.min(2.6,Math.sqrt(2*1.2*Math.max(0,n)));n<.3&&(s=0),this.v=Ki(this.v,s,2.5*t);let r=this.prefD??this.defaultD(e.road),a=.4*Math.abs(this.v)+.1,o=Wt(r-this.d,-a*t,a*t);return this.d+=o,this.s+=this.dir*this.v*t,this.updateYaw(o/t,t),n<.3&&Math.abs(this.v)<.05&&Math.abs(r-this.d)<.15}updateYaw(t,e){let n=t*this.dir,s=this.yaw;Math.abs(this.v)>.3?s=Wt(Math.atan(n/this.v),-.5,.5):s=this.yaw*.98,this.yaw=Ki(this.yaw,s,1.5*e),this.ang=(this.dir>0?0:Math.PI)+this.yaw}};var es=class{constructor(t){this.e=t,this.active=!1,this.minGap=1/0,this.maxSpeed=0,this.done=!1,this.startSide=0,this.result=null}update(t){if(this.done||this.e.removed)return null;let e=t.box(),n=this.e.box(),s=Math.sign(t.s-this.e.s)||1;if(this.startSide||(this.startSide=s),Ol(e,n,1.2))this.active=!0,this.minGap=Math.min(this.minGap,Or(e,n)),this.maxSpeed=Math.max(this.maxSpeed,Math.abs(t.v));else if(this.active){if(this.active=!1,s!==this.startSide)return this.done=!0,this.result={gap:this.minGap,speed:this.maxSpeed},this.result;this.minGap=1/0,this.maxSpeed=0}else if(s!==this.startSide&&Math.abs(t.s-this.e.s)>6)return this.done=!0,this.result={gap:9,speed:Math.abs(t.v)},this.result;return null}};function Dd(i,t){return!i.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.role!=="quad"&&e.s>i.player.s-5&&e.s<t)}var Vn=class{constructor(t,e){this.def=t,this.type=t.type,this.s=t.s,this.game=e,this.rng=new fe(t.id*977+e.road.seed),this.spawned=!1,this.done=!1,this.crashed=!1,this.entities=[]}get spawnAt(){return this.s-200}canSpawn(){return!0}add(t){return t.enc=this,this.entities.push(t),this.game.addEntity(t),t}focusS(){let t=this.entities.filter(e=>!e.removed);return t.length?t[0].s:this.s}distTo(t){return Math.abs(this.focusS()-t.s)}update(){}hint(){return null}onHorn(){return!1}};function Ud(i,t,e){if(!i||i.resolved||e||!i.engaged)return null;let n=t.player,s=t.road,r=i.name;switch(i.state){case"toPP":return{text:`Oncoming ${r} is heading for a passing place. Hang back and let them tuck in.`,icon:"\u{1F697}"};case"waitPP":return{text:`The ${r} has pulled in for you. Pass slowly, then wave (T).`,icon:"\u{1F44B}"};case"holdOpp":return{text:`The ${r} is waiting for you. Pull into the passing place on your LEFT.`,icon:"\u2B05\uFE0F"};case"passing":return{text:`Hold still and let the ${r} squeeze by.`,icon:"\u270B"};case"reverse":return{text:`The ${r} is reversing to a passing place for you. Follow slowly.`,icon:"\u21A9\uFE0F"};case"standoff":{let a=s.passingPlaces.filter(l=>l.s1<n.s+2),o=a[a.length-1],c="Stand-off! ";if(o&&n.s-o.mid<170){let l=Math.round(n.s-o.mid);c+=o.side>0?`Passing place ${l} m behind you on your left. Reverse into it.`:`Passing place ${l} m behind on the right. Reverse past it so they can pull in.`}else c+="No passing place close behind you.";return c+=i.canReverse&&!i.noBayBehind?" Or sit tight and they may back up.":` The ${r} can't back up. It's down to you.`,{text:c,icon:"\u26A0\uFE0F",urgent:!0}}}return null}var kl=class extends Vn{constructor(t,e){super(t,e);let n=this.rng,s=t.type;this.vtype=s==="tractorOncoming"?n.chance(.5)?"tractorTrailer":"tractor":s==="motorhome"?"motorhome":s==="landroverOncoming"?"landrover":n.pick(e.region.npcCars)}spawnS(){return Math.min(Math.max(this.s+40,this.game.player.s+190),this.game.road.village.s0+60)}canSpawn(){return Dd(this.game,this.spawnS()+10)}spawn(){let t=this.rng,e=Nr[this.vtype],n=this.vtype.startsWith("tractor"),s=n?t.pick(["#3d7a3a","#c23b22","#2c5aa0"]):this.vtype==="postvan"?"#d4202a":this.vtype==="motorhome"?"#f1efe8":this.vtype==="landrover"?t.pick(["#3f5a3a","#7d8a6a","#2b3a4a"]):this.vtype==="van"?t.pick(["#f2f2f2","#2b4a7a","#d8d8d0"]):t.pick(Sd);this.npc=this.add(new ts({type:this.vtype,role:"oncoming",name:e.name,s:this.spawnS(),d:-.2,dir:-1,len:e.len,wid:e.wid,cruise:n?7.5:this.vtype==="motorhome"?9.5:t.range(10.5,13),canReverse:!n&&this.vtype!=="motorhome",color:s})),this.startS=null,this.minPS=1/0,this.maxPassSpeed=0}update(){let t=this.npc,e=this.game.player;!t||this.done||(t.engaged&&!t.resolved&&(this.startS===null&&(this.startS=e.s),this.minPS=Math.min(this.minPS,e.s),Ol(e.box(),t.box(),.5)&&(this.maxPassSpeed=Math.max(this.maxPassSpeed,Math.abs(e.v)))),t.resolved?this.finish():t.removed&&(this.done=!0))}finish(){this.done=!0;let t=this.game,e=this.npc;if(this.crashed)return;let n=e.name,s=(this.startS??0)-this.minPS,r=this.maxPassSpeed;if(r<1){let a=!!t.road.ppAt(t.player.s);t.score.add(a?130:110,a?"Pulled into a passing place":"Waited to let them by"),s>6&&t.score.add(100,"Reversed to a passing place"),t.npcThanks(e,`The ${n} driver waves thanks \u{1F44B}`)}else e.yielded?(r<6.7?t.score.add(60,"Passed with care"):r<9.5?t.score.add(20,"Passed oncoming traffic"):t.score.add(-60,"Barged past too fast"),t.requestWave(e,{points:50,label:"Raised a hand to say thanks",miss:-20,missLabel:"No wave? Tut tut.",prompt:`The ${n} let you through`})):r<9?t.score.add(40,"Passed oncoming traffic safely"):t.score.add(-50,"Too fast past oncoming traffic")}hint(){return Ud(this.npc,this.game,this.done)}onHorn(){let t=this.npc;return!t||t.resolved||this.done||!t.engaged||Math.abs(t.s-this.game.player.s)>70?!1:(this.game.score.add(-30,"Impatient toot"),t.flashT=1,!0)}},xv={tractorAhead:{type:"tractor",who:"tractor",thanks:"tractor driver",cruise:6.5,patience:6,tailgate:4.5,patient:7},horseAhead:{type:"horse",who:"horse rider",thanks:"rider",cruise:1.7,patience:4,tailgate:8,patient:10,cat:"horse"},cyclistAhead:{type:"bike",who:"cyclist",thanks:"cyclist",cruise:5.2,patience:3,tailgate:5,patient:7,cat:"cyclist"}},Fl=class extends Vn{constructor(t,e){super(t,e),this.cfg=xv[t.type]}get spawnAt(){return this.s-210}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&e.dir<0&&!e.resolved&&e.s>t.player.s&&e.s<this.s+20)}spawn(){let t=this.rng,e=this.cfg,n=e.type;n==="tractor"&&t.chance(.45)&&(n="tractorTrailer");let s=Nr[n];this.npc=this.add(new ts({type:n,role:"ahead",name:s.name,category:e.cat||"vehicle",vulnerable:!!e.cat,edgeHugger:!!e.cat,touring:this.game.region.id==="scotland",s:Math.max(this.s,this.game.player.s+120),d:.3,dir:1,len:s.len,wid:s.wid,cruise:e.cruise,patience:e.patience,color:t.pick(["#3d7a3a","#c23b22","#2c5aa0","#3d7a3a"])})),this.tracker=new es(this.npc),this.tailT=0,this.patientT=0,this.spooked=!1}update(t){let e=this.game,n=this.npc,s=e.player;if(!n||this.done)return;let r=n.followGap??99;!n.resolved&&r>-.5&&r<40&&(r<this.cfg.tailgate&&Math.abs(s.v)>1.5?(this.tailT+=t,this.tailT>1.5&&(e.score.add(-15,`Tailgating the ${this.cfg.who}`),this.tailT=0)):r>=this.cfg.patient&&(this.patientT+=t,this.tailT=Math.max(0,this.tailT-t))),this.cfg.cat==="horse"&&!this.spooked&&r>-1&&r<20&&Math.abs(s.v)>7&&this.spook("Rushed up behind the horse");let a=this.tracker.update(s);a&&(this.passResult=a),n.resolved&&!this.done?this.finish():n.removed&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(){this.done=!0;let t=this.game;if(this.crashed)return;let e=this.cfg,n=this.passResult||{gap:2,speed:Math.abs(t.player.v)};this.patientT>3&&t.score.add(Math.min(150,Math.round(this.patientT*4)),`Patient behind the ${e.who}`);let s=!0;e.cat==="horse"?n.speed<4.5&&n.gap>=1.4?t.score.add(150,"Passed the horse dead slow and wide"):n.speed<6.7&&n.gap>=.9?t.score.add(50,"Passed the horse"):(s=!1,this.spooked||this.spook("Too close and fast past a horse!")):e.cat==="cyclist"?n.gap>=1.5?t.score.add(100,"Gave the cyclist 1.5 m"):n.gap>=1&&n.speed<9?t.score.add(40,"Passed the cyclist"):(s=!1,t.score.add(-100,"Close pass on a cyclist!"),this.npc.shout=2):this.npc.yielded?t.score.add(40,`Overtook the ${e.who} safely`):n.speed>9&&(s=!1,t.score.add(-40,"Risky overtake")),s&&this.npc.yielded&&t.requestWave(this.npc,{points:40,label:`Thanked the ${e.thanks}`,miss:-15,missLabel:"They pulled over and got no wave",prompt:`The ${e.who} pulled over for you`})}hint(){let t=this.npc;if(!t||this.done||t.resolved||(t.followGap??99)>70)return null;let n=this.cfg;return t.state==="toPP"?n.cat==="horse"?{text:"The rider is heading for a gateway to let you by. Stay well back until they\u2019re in.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist is making for a wider spot to let you by. Hang back a moment.",icon:"\u{1F6B2}"}:{text:"The tractor is heading for a passing place to let you by. Hang back until it\u2019s in.",icon:"\u{1F69C}"}:t.state==="waitPP"?n.cat==="horse"?{text:"The rider has pulled in. Pass dead slow (under 10 mph) and wide.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"The cyclist has pulled in. Pass slowly with room to spare.",icon:"\u{1F6B2}"}:{text:"The tractor has pulled over. Pass carefully, then wave (T).",icon:"\u{1F69C}"}:n.cat==="horse"?{text:"Horse rider ahead. Hang well back and keep it quiet. They\u2019ll find a gateway.",icon:"\u{1F40E}"}:n.cat==="cyclist"?{text:"Cyclist ahead. No room to give 1.5 m here, so wait for a wider bit.",icon:"\u{1F6B2}"}:{text:"Slow tractor ahead. Hang back. The driver will pull in when they can.",icon:"\u{1F69C}"}}onHorn(){let t=this.npc;return!t||this.done||t.resolved||Math.abs(t.s-this.game.player.s)>50?!1:(this.cfg.cat==="horse"?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-30,"Impatient toot"),!0)}},Hl=class extends Vn{constructor(t,e){super(t,e),this.horse=t.type==="horseOncoming"}get spawnAt(){return this.s-180}canSpawn(){return Dd(this.game,Math.max(this.s+30,this.game.player.s+160)+10)}spawn(){let t=this.game,e=this.horse?"horse":"bike",n=Nr[e],s=Math.max(this.s+30,t.player.s+160);this.npc=this.add(new ts({type:e,role:"oncoming",name:n.name,category:this.horse?"horse":"cyclist",vulnerable:!0,edgeHugger:!0,touring:t.region.id==="scotland",s,d:-(t.road.baseHalf(s)-n.wid/2-.35),dir:-1,len:n.len,wid:n.wid,cruise:this.horse?1.6:this.rng.range(4.8,6.2),canReverse:!1})),this.tracker=new es(this.npc),this.spooked=!1}update(){let e=this.game.player,n=this.npc;if(!n||this.done)return;let s=n.s-e.s;this.horse&&!this.spooked&&s>0&&s<25&&e.v>7&&this.spook("Rushed towards a horse!");let r=this.tracker.update(e);r?this.finish(r):(n.removed||e.s-n.s>60)&&(this.done=!0)}spook(t){this.spooked=!0,this.npc.spookT=2.5,this.npc.shout=2,this.game.score.add(-120,t),this.game.emit("neigh",this.npc)}finish(t){this.done=!0;let e=this.game;this.crashed||(this.horse?t.speed<1?(e.score.add(150,"Stopped for the horse"),e.npcThanks(this.npc,"The rider smiles and nods \u{1F40E}")):t.speed<4.5&&t.gap>=1.2?e.score.add(100,"Passed the horse dead slow"):this.spooked||this.spook("Too close and fast past a horse!"):t.speed<9&&t.gap>=1?(e.score.add(60,"Gave the cyclist room"),e.npcThanks(this.npc,"The cyclist gives a cheery wave \u{1F6B2}")):t.speed>13||t.gap<.5?(e.score.add(-80,"Close pass on a cyclist!"),this.npc.shout=2):e.score.add(15,"Passed the cyclist"))}hint(){return!this.npc||this.done||this.npc.s-this.game.player.s>90?null:["standoff","holdOpp","waitPP","toPP"].includes(this.npc.state)?Ud(this.npc,this.game,this.done):this.horse?{text:"Horse rider coming towards you. Slow right down, or stop and let them pass.",icon:"\u{1F40E}"}:{text:"Cyclist coming. Slow down and keep left to give them room.",icon:"\u{1F6B2}"}}onHorn(){return!this.npc||this.done||Math.abs(this.npc.s-this.game.player.s)>50?!1:(this.horse?this.spooked||this.spook("Sounded your horn at a horse!"):this.game.score.add(-20,"Tooted at a cyclist"),!0)}},Bl=class extends Vn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(2,4);this.dir=e.chance(.6)?-1:1,this.side=this.dir<0?1:e.sign();let r=this.dir<0?Math.max(this.s+25,t.player.s+120):Math.max(this.s,t.player.s+110);this.members=[];for(let a=0;a<s;a++){let o=r-this.dir*1.7*Math.floor(a/2)-this.dir*.4*(a%2),c=n.baseHalf(o),l=this.side*(c-.45-a%2*.7),h=this.add(new Fr({s:o,d:l,dir:this.dir,style:"rambler",name:"walker"}));h.homeD=l,h.targetD=l,h.targetSpeed=1.25,this.members.push(h)}if(e.chance(.55)){let a=this.add(new Js({s:r+this.dir*.8,d:this.members[0].d,owner:this.members[0],offS:.9,offD:this.side*.25}));this.dog=a}this.trackers=this.entities.map(a=>new es(a)),this.aware=!1,this.minGap=1/0,this.maxSpeed=0}update(){let t=this.game,e=t.player,n=t.road;if(this.done||!this.members)return;let r=this.members[0].s-e.s,a=Math.abs(r),o=e.v>.3&&r>-6||e.v<-.3&&r<6;!this.aware&&(this.dir<0&&a<50||this.dir>0&&a<14)&&(this.aware=!0);let c=Math.abs(e.v)<.3,l=this.aware&&a<45&&(o||c&&r>-8);this.dog&&(this.dog.offS=l?-1:.9,this.dog.offD=l?0:this.side*.25),this.members.forEach((u,d)=>{if(l){let p=Math.abs(u.s-e.s);u.squeeze=p<10;let x=u.squeeze?-.05:.38;u.targetD=this.side>0?n.leftBound(u.s)-x:-(n.rightBound(u.s)-x);let g=this.members[d-1],m=g?this.dir*(g.s-u.s):99,f=this.dir*(e.s-u.s)>0;u.targetSpeed=(f?p<8&&!c:p<14)?0:m<1.3?.15:.75,u.lookAt=e}else u.targetD=u.homeD,u.targetSpeed=1.25,u.lookAt=null,u.squeeze=!1});for(let u=0;u<this.members.length;u++)for(let d=u+1;d<this.members.length;d++){let p=this.members[u],x=this.members[d],g=p.s-x.s;if(Math.abs(g)<.7&&Math.abs(p.d-x.d)<.5){let m=(.7-Math.abs(g))/2,f=g>=0?1:-1;p.s+=f*m,x.s-=f*m}}let h=!0;for(let u of this.trackers){let d=u.update(e);d&&(this.minGap=Math.min(this.minGap,d.gap),this.maxSpeed=Math.max(this.maxSpeed,d.speed)),u.done||(h=!1)}(h||e.s-Math.max(...this.members.map(u=>u.s))>40)&&this.finish()}finish(){this.done=!0;let t=this.game;if(!(this.crashed||this.minGap===1/0))if(this.maxSpeed<6.7&&this.minGap>=1){t.score.add(80,"Passed the walkers wide and slow");for(let e of this.members)e.waveT=2.5;t.toast("The walkers wave thanks \u{1F97E}","info")}else if(this.maxSpeed<9&&this.minGap>=.6)t.score.add(30,"Passed the walkers");else if(this.maxSpeed<2.6&&this.minGap>=.35)t.score.add(50,"Crept past the walkers");else{t.score.add(-100,"Far too close to the walkers!");for(let e of this.members)e.shout=2.5;t.toast('"Oi! Slow down!"',"bad")}}hint(){if(this.done||!this.members)return null;let t=this.members[0].s-this.game.player.s;return t<-5||t>80?null:{text:"Walkers on the lane. Slow right down and give them plenty of room.",icon:"\u{1F97E}"}}onHorn(){if(this.done||!this.members)return!1;let t=Math.abs(this.members[0].s-this.game.player.s);if(t>50)return!1;if(this.aware=!0,t<12){this.game.score.add(-40,"Made the walkers jump");for(let e of this.members)e.shout=1.5}return!0}},zl=class extends Vn{get spawnAt(){return this.s-190}spawn(){let t=this.game,e=this.rng;this.farmer=this.add(new Fr({s:this.s-9,d:.2,dir:-1,style:"farmer",name:"farmer"})),this.farmer.armUp=!0,this.farmer.lookAt=t.player,this.dog=this.add(new Js({s:this.s-8,d:1,owner:this.farmer,offS:-.5,offD:.9})),this.count=e.int(6,9),this.made=0,this.timer=0,this.cows=[],this.waited=!1,this.pushed=!1,this.nudged=!1,this.waved=!1}crossing(){return this.made<this.count||this.cows.some(t=>!t.removed&&Math.abs(t.d)<6)}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.farmer)return;if(this.timer-=t,this.made<this.count&&this.timer<=0){this.timer=this.rng.range(2.2,3.2),this.made++;let o=this.rng.range(-.8,.8),c=s.leftBound(this.s),l=s.rightBound(this.s),h=[{s:this.s+o,d:c+8},{s:this.s+o*.3,d:c+.3},{s:this.s,d:0},{s:this.s-o*.3,d:-(l+.3)},{s:this.s-o*2,d:-(l+12)}];this.cows.push(this.add(new kr({s:h[0].s,d:h[0].d,path:h,breed:e.region.cowBreed})))}let r=this.crossing(),a=this.farmer.s-n.s;if(r){if(this.farmer.armUp=!0,this.farmer.targetD=.2,a>2&&a<45&&Math.abs(n.v)<.3&&(this.waited=!0),!this.nudged&&Math.abs(n.v)>.8){for(let o of this.cows)if(!o.removed&&Math.abs(o.s-n.s)<6&&vv(n,o)<1.2){this.nudged=!0,e.score.add(-80,"Nudging into the herd");break}}!this.pushed&&n.s+ln(n.box())>this.s-1.5&&(this.pushed=!0,e.score.add(-150,"Pushed through the herd"))}else this.farmer.armUp=!1,this.farmer.dir=1,this.farmer.targetSpeed=this.farmer.s<this.s-.6?.9:0,this.farmer.targetD=this.farmer.s>this.s-2.5?-(s.rightBound(this.s)-.35):-(s.rightEdge(this.farmer.s)-.2),this.dog.offS=-.8,this.dog.offD=0,!this.waved&&a<30&&a>-2&&(this.waved=!0,this.farmer.waveT=3,e.requestWave(this.farmer,{points:40,label:"Thanked the farmer",miss:-10,missLabel:"Ignored the farmer",prompt:"The farmer waves you on"}));!r&&n.s>this.s+12&&this.finish()}finish(){this.done=!0,!this.crashed&&(this.waited&&!this.pushed?this.game.score.add(250,"Waited for the herd to cross"):this.pushed||this.game.score.add(60,"Got past the herd"))}focusS(){return this.s}hint(){if(this.done||!this.farmer)return null;let t=this.s-this.game.player.s;return t>130||t<-10?null:this.crossing()?{text:"The farmer is holding the traffic. Stop, and wait for the herd to cross.",icon:"\u{1F404}",urgent:t<40}:{text:"The farmer waves you on. Wave back (T) and drive on slowly.",icon:"\u{1F44B}"}}onHorn(){if(this.done||!this.farmer||!this.crossing()||Math.abs(this.s-this.game.player.s)>70)return!1;this.game.score.add(-80,"Tooted at the cows");for(let t of this.cows)t.pauseT=3;return this.farmer.shout=2,this.game.emit("moo",this.cows[0]||this.farmer),!0}};function vv(i,t){return Or(i.box(),t.box())}var Gl=class extends Vn{get spawnAt(){return this.s-170}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(4,8);this.sheep=[];let r=Math.max(this.s,t.player.s+110);for(let a=0;a<s;a++){let o=a===0?r:r+e.range(-28,28),c=a===0||e.chance(.55),l=e.sign(),h=l>0?n.leftEdge(o):n.rightEdge(o),u=l>0?n.leftBound(o):n.rightBound(o),d=a===0?e.range(-.4,.4):c?e.range(-h+.4,h-.4):l*(h+(u-h)*e.range(.3,.8)),p=this.add(new Zs({s:o,d,stubborn:a===0&&e.chance(.6)}));this.sheep.push(p),e.chance(.35)&&this.sheep.push(this.add(new Zs({s:o+e.range(-1.5,1.5),d:d+e.range(-.8,.8),lamb:!0})))}this.trackers=this.sheep.map(a=>new es(a)),this.gentle=0,this.fast=0,this.startled=!1}update(){let t=this.game.player;if(this.done||!this.sheep)return;let e=!0;for(let s of this.trackers){let r=s.update(t);r&&(r.speed<6.7?this.gentle++:r.speed>11&&this.fast++),s.done||(e=!1)}let n=Math.max(...this.sheep.map(s=>s.s));(e||t.s>n+30)&&this.finish()}onStartle(){this.startled||(this.startled=!0,this.game.score.add(-40,"Startled the sheep"))}finish(){this.done=!0;let t=this.game;this.gentle>0&&!this.crashed&&t.score.add(15*this.gentle,"Gentle past the sheep",{detail:`\xD7${this.gentle}`}),this.fast>0&&t.score.add(-15*this.fast,"Too fast past sheep")}hint(){if(this.done||!this.sheep)return null;let t=this.game.player,e=this.sheep.filter(r=>!r.removed&&r.s-t.s>-3&&r.s-t.s<70);if(!e.length)return null;let n=this.game.road,s=e.find(r=>r.stubborn&&r.state==="graze"&&Math.abs(r.d)<n.baseHalf(r.s)-.2);return s&&s.s-t.s<20?{text:"This one is stubborn. Wait a moment, or give a gentle toot (H).",icon:"\u{1F411}"}:{text:"Sheep on the road. Take it slowly and they\u2019ll shuffle aside.",icon:"\u{1F411}"}}onHorn(){if(this.done||!this.sheep)return!1;let t=this.game.player,e=!1;for(let n of this.sheep)Math.abs(n.s-t.s)<40&&(e=!0,n.stubborn&&n.state==="graze"&&n.startYield(t,this.game.road));return e}},Vl=class extends Vn{get spawnAt(){return this.s-240}canSpawn(){let t=this.game;return!t.entities.some(e=>e.kind==="npc"&&!e.resolved&&e.s>t.player.s&&e.s<this.s+100)}spawn(){let t=this.game,e=this.rng,n=t.road,s=e.int(22,28),r=Math.max(this.s+40,t.player.s+150);this.sheep=[];for(let o=0;o<s;o++){let c=r+e.range(0,22),l=n.baseHalf(c),h=this.add(new Zs({s:c,d:e.range(-l+.3,l-.3),state:"flock",lamb:e.chance(.2)}));h.wd=e.range(-.3,.3),h.pace=e.range(.85,1.2),this.sheep.push(h)}let a=Nr.quad;this.quad=this.add(new ts({type:"quad",role:"quad",name:a.name,s:r+30,d:0,dir:-1,len:a.len,wid:a.wid,cruise:1.3,canReverse:!1,edgeHugger:!0})),this.dog=this.add(new Js({s:r+25,d:0,owner:this.quad,mode:"herd",offS:-5})),this.dog.riderOf=this.quad,this.flockV=1.15,this.maxNear=0,this.nearT=0,this.tucked=!1,this.hornPenalty=!1}update(t){let e=this.game,n=e.player,s=e.road;if(this.done||!this.sheep)return;let r=this.rng,a=!1;for(let c of this.sheep){if(c.removed)continue;c.wd=Wt(c.wd+r.range(-.6,.6)*t,-.35,.35);let l=-this.flockV*c.pace,h=c.wd;for(let d of this.sheep){if(c===d||d.removed)continue;let p=c.s-d.s,x=c.d-d.d,g=p*p+x*x;if(g<.8&&g>1e-4){let m=(.8-g)*1.6;l+=p*m,h+=x*m}}let u=s.baseHalf(c.s);Math.abs(c.d)>u+.2&&(h-=Math.sign(c.d)*.4),c.flockVs=l,c.flockVd=h,Math.hypot(c.s-n.s,c.d-n.d)<12&&(a=!0),c.s<n.s-70&&(c.removed=!0)}if(a){this.nearT+=t,this.maxNear=Math.max(this.maxNear,Math.abs(n.v));let c=Math.min(s.leftBound(n.s)-(n.d+n.wid/2),n.d-n.wid/2+s.rightBound(n.s));Math.abs(n.v)<.3&&c<.7&&(this.tucked=!0)}let o=this.sheep.every(c=>c.removed||c.s<n.s-n.len/2-1);o&&this.dog.mode==="herd"&&(this.dog.mode="heel",this.dog.offS=-2.5,this.dog.offD=0),o&&(this.quad.resolved||this.quad.removed)&&this.finish()}finish(){this.done=!0;let t=this.game;this.nearT<1||(this.maxNear<.8?t.score.add(300,"Let the flock flow past"):this.maxNear<3?t.score.add(120,"Crept through the flock"):t.score.add(-60,"Ploughed through the flock"),this.tucked&&t.score.add(50,"Tucked in to the side"),this.quad.waveT=2.5,t.requestWave(this.quad,{points:40,label:"Thanked the shepherd",miss:-10,missLabel:"Ignored the shepherd",prompt:"The shepherd gives you a nod"}))}focusS(){let t=this.sheep?this.sheep.filter(e=>!e.removed):[];return t.length?Math.min(...t.map(e=>e.s)):this.s}hint(){if(this.done||!this.sheep)return null;let t=this.focusS()-this.game.player.s;return t>140?null:t>15?{text:"A whole flock is coming your way! Pull right over to the side and stop.",icon:"\u{1F411}"}:{text:"Stay still and let them flow around you.",icon:"\u{1F411}"}}onHorn(){return this.done||!this.sheep||Math.abs(this.focusS()-this.game.player.s)>50?!1:(this.hornPenalty||(this.hornPenalty=!0,this.game.score.add(-50,"Tooted at the flock")),!0)}},Wl=class extends Vn{get spawnAt(){return this.s-220}spawn(){let t=this.game,e=this.rng,n=e.chance(.4)?2:1,s=Math.max(this.s,t.player.s+140);this.cows=[];for(let r=0;r<n;r++)this.cows.push(this.add(new kr({s:s+r*5,d:e.range(-.7,.7),breed:"highland",state:"block"})));this.trackers=this.cows.map(r=>new es(r)),this.good=0,this.speeding=!1}update(){let t=this.game.player;if(this.done||!this.cows)return;let n=this.cows[0].s-t.s;!this.speeding&&n>0&&n<35&&t.v>9&&(this.speeding=!0,this.game.score.add(-40,"Too fast for the coos"));let s=!0;for(let r of this.trackers){let a=r.update(t);a&&a.speed<5.5&&this.good++,r.done||(s=!1)}(s||t.s>Math.max(...this.cows.map(r=>r.s))+30)&&this.finish()}finish(){this.done=!0,this.good>0&&!this.crashed&&this.game.score.add(150*this.good,"Respected the Highland coo",{detail:this.good>1?`\xD7${this.good}`:""})}hint(){if(this.done||!this.cows)return null;let t=this.cows[0],e=t.s-this.game.player.s;return e>90||e<-5?null:t.state==="block"?{text:"A Highland coo is standing in the road. Stop and wait. It\u2019ll move in its own sweet time.",icon:"\u{1F402}"}:{text:"It\u2019s ambling aside. Pass slowly.",icon:"\u{1F402}"}}onHorn(){if(this.done||!this.cows||Math.abs(this.cows[0].s-this.game.player.s)>50)return!1;for(let t of this.cows)t.waitNeeded+=3;return this.game.score.add(-20,"Highland coos ignore horns"),this.game.emit("moo",this.cows[0]),!0}};function Nd(i,t){switch(i.type){case"oncoming":case"tractorOncoming":case"landroverOncoming":case"motorhome":return new kl(i,t);case"tractorAhead":case"horseAhead":case"cyclistAhead":return new Fl(i,t);case"horseOncoming":case"cyclistOncoming":return new Hl(i,t);case"walkers":return new Bl(i,t);case"cattleCrossing":return new zl(i,t);case"sheep":return new Gl(i,t);case"flock":return new Vl(i,t);case"highlandCow":return new Wl(i,t);default:return null}}var vo=class{constructor(t=1){this.mult=t,this.total=0,this.streak=0,this.best=0,this.tally=new Map,this.listeners=[],this.frac=new Map}get streakMult(){return 1+Math.min(this.streak,10)*.05}_tally(t,e,n=1){let s=this.tally.get(t)||{label:t,count:0,points:0};s.count+=n,s.points+=e,this.tally.set(t,s)}add(t,e,n={}){let s=t;s>0&&!n.flat&&(s=s*this.mult*this.streakMult),s=Math.round(s),this.total+=s,this._tally(e,s),n.streak!==!1&&(s>0?this.streak=Math.min(this.streak+1,10):s<0&&(this.streak=0)),this.best=Math.max(this.best,this.streak);for(let r of this.listeners)r(s,e,n);return s}accrue(t,e){let n=(this.frac.get(e)||0)+t*(t>0?this.mult:1),s=Math.trunc(n);if(this.frac.set(e,n-s),s!==0){this.total+=s;let r=this.tally.has(e);this._tally(e,s,r?0:1)}}entries(){return[...this.tally.values()].filter(t=>t.points!==0).sort((t,e)=>e.points-t.points)}},_v={oncoming:130,tractorOncoming:130,landroverOncoming:130,motorhome:130,tractorAhead:160,horseAhead:230,cyclistAhead:160,horseOncoming:150,cyclistOncoming:60,walkers:80,cattleCrossing:290,sheep:75,flock:340,highlandCow:150};function Xl({score:i,road:t,vehicle:e,health:n,time:s,finished:r,failReason:a}){let o=[];if(r){o.push({label:"Arrived at "+t.region.destination,points:300}),o.push({label:`No-claims bonus (${Math.round(n)}% condition)`,points:Math.round(n*5)});let x=t.region.targetTime-s;x>0&&o.push({label:t.region.goal+" \u2713",points:Math.min(300,Math.round(x*2))})}let c=o.reduce((x,g)=>x+g.points,0),l=Math.max(0,i.total+c),h=800+t.length/5+120;for(let x of t.encounters)h+=(_v[x.type]||100)*e.mult*1.2;let u=l/h,d=r?u>=.85?3:u>=.6?2:u>=.35?1:0:0,p=r?d===3?"Country Lane Legend":d===2?"Considerate Driver":d===1?"Needs a Few More Lessons":"Menace of the Lanes":a?.startsWith("Written off")?"Written Off":"Run Ended";return{final:l,bonuses:o,stars:d,title:p,par:Math.round(h),ratio:u}}var _o=class{constructor({regionId:t="england",vehicleId:e="hatch",seed:n,forceEncounter:s=null}={}){this.region=Bn[t],this.vehicle=In[e],this.road=new mo(this.region,n??this.region.seed),s&&(this.road.encounters.sort((r,a)=>r.s-a.s),this.road.encounters[0]={...this.road.encounters[0],type:s,s:230}),Id((n??this.region.seed)*7+1),this.player=new go(this.vehicle,12,Math.min(.35,this.road.baseHalf(12)-this.vehicle.width/2-.1)),this.entities=[],this.listeners=[],this.score=new vo(this.vehicle.mult),this.score.listeners.push((r,a,o)=>this.emit("points",{pts:r,label:a,detail:o.detail})),this.encounters=this.road.encounters.map(r=>Nd(r,this)).filter(Boolean),this.health=100,this.time=0,this.over=!1,this.finished=!1,this.failReason=null,this.waveWindow=null,this.contact={left:!1,right:!1},this.lastScrape={left:-10,right:-10},this.scrapeLevel=0,this.scrapeType=Ze,this.lastHorn=-10,this.lastBendToot=-100,this.lastAnimalWave=-100,this.speedingT=0,this.advisory=10,this.potholeHit=new Map,this.inFord=!1,this.gridsCrossed=new Set,this.lastDamageT=-10,this.stats={collisions:0,scrapes:0,maxSpeed:0},this.sightDistance={england:75,wales:110,scotland:150}[this.region.id]??90}get obstacles(){return[this.player,...this.entities]}on(t){this.listeners.push(t)}emit(t,e={}){t==="startle"&&e.enc?.onStartle&&e.enc.onStartle();for(let n of this.listeners)n(t,e)}addEntity(t){this.entities.push(t),this.emit("spawn",t)}toast(t,e="info"){this.emit("toast",{text:t,kind:e})}requestWave(t,e){this.waveWindow={entity:t,...e,until:this.time+4.5},this.emit("waveRequest",this.waveWindow)}npcThanks(t,e){t.waveT=2.5,this.toast(e,"info"),this.requestWave(t,{points:20,label:"Waved back",miss:0,prompt:"Wave back?"})}damage(t){t<=0||(this.health=Math.max(0,this.health-t),this.lastDamageT=this.time,t>.4&&this.emit("damage",{amount:t}))}step(t,e){if(this.over)return;this.time+=t;let n=this.player;e.horn&&this.horn(),e.wave&&this.wave();let s=n.step(t,e,this.road);this.stats.maxSpeed=Math.max(this.stats.maxSpeed,Math.abs(n.v)),this.handleBoundary(s,t),this.handleSurface(t);for(let r of this.encounters)!r.spawned&&n.s>r.spawnAt&&r.canSpawn()&&(r.spawned=!0,r.spawn());for(let r of this.entities)r.prevS=r.s,r.prevD=r.d,r.update(t,this);this.collide(t);for(let r of this.encounters)r.spawned&&!r.done&&r.update(t);for(let r of this.entities)!r.removed&&(n.s-r.s>160||r.s-n.s>480)&&(r.removed=!0);if(this.entities.some(r=>r.removed)){for(let r of this.entities)r.removed&&this.emit("despawn",r);this.entities=this.entities.filter(r=>!r.removed)}if(this.drivingScore(t),this.waveWindow&&this.time>this.waveWindow.until){let r=this.waveWindow;this.waveWindow=null,r.miss&&this.score.add(r.miss,r.missLabel),this.emit("waveExpired",r)}!this.over&&n.s>=this.road.finishS&&this.finish(),!this.over&&this.health<=0&&this.fail("Written off! Your car has had enough of the countryside.")}handleBoundary(t,e){let n=this.vehicle.durability,s=0;for(let r of["left","right"]){let a=t[r];if(!a){this.contact[r]=!1;continue}let o=Cd[a.type];this.damage(o.damage*(.25+a.slide*.18)*e*n),s=Math.max(s,.3+Math.min(1,a.slide/8)),this.scrapeType=a.type,this.contact[r]||(this.stats.scrapes++,this.time-this.lastScrape[r]>2.5&&(this.score.add(Math.round((a.type===Ze?-15:-30)*Math.max(.4,n)),o.label),this.lastScrape[r]=this.time),this.emit("scrape",{type:a.type,side:r})),a.impact>1.2&&(this.damage(o.damage*a.impact*a.impact*1*n),this.score.add(-40,`Thumped into the ${o.name}`),this.emit("impact",{strength:a.impact})),this.contact[r]=!0}this.scrapeLevel=s,t.end&&t.end>1&&(this.damage(t.end*t.end*1*n),this.score.add(-40,"Hit the gate"),this.emit("impact",{strength:t.end}))}handleSurface(t){let e=this.player,n=this.road,s=Math.abs(e.v),r=this.vehicle.durability,a=e.wheels();for(let c of n.potholes){if(Math.abs(c.s-e.s)>4)continue;let l=this.potholeHit.get(c)??-10;if(!(this.time-l<1)){for(let h of a)if(Math.hypot(h.s-c.s,h.d-c.d)<c.r+.08){this.potholeHit.set(c,this.time),s>6&&this.vehicle.id!=="tractor"&&(this.damage((s-6)*.8*r),this.score.add(-15,"Pothole!",{streak:!1})),this.emit("bump",{strength:Math.min(1,s/12)});break}}}let o=e.inWater;o&&!this.inFord&&(s<4.5?this.score.add(50,"Took the ford gently"):s>8.5&&(this.damage(8*r),this.score.add(-60,"Hit the ford like a speedboat")),this.emit("splash",{speed:s})),this.inFord=o;for(let c of n.grids)Math.abs(e.s-c.s)<1.6&&!this.gridsCrossed.has(c)&&(this.gridsCrossed.add(c),this.emit("rattle",{speed:s}),s>13&&this.damage(2*r)),Math.abs(e.s-c.s)>6&&this.gridsCrossed.delete(c)}collide(t){let e=this.player;for(let n of this.entities){if(n.removed||!n.solid||Math.abs(n.s-e.s)>14)continue;let s=e.box(),r=Ld(s,n.box());if(!r)continue;let a=e.v*Math.cos(e.ang),o=e.v*Math.sin(e.ang),c=(n.s-n.prevS)/t,l=(n.d-n.prevD)/t,h=-((a-c)*r.ns+(o-l)*r.nd),u=-(a*r.ns+o*r.nd),d=n.category==="vehicle"||n.kind==="cow"||n.category==="horse";d?(e.s+=r.ns*r.depth,e.d+=r.nd*r.depth):(e.s+=r.ns*r.depth*.25,e.d+=r.nd*r.depth*.25,n.s-=r.ns*r.depth*.75,n.d-=r.nd*r.depth*.75,n.vs!==void 0&&(n.vs-=r.ns*1.5,n.vd-=r.nd*1.5)),a*r.ns+o*r.nd<0&&(e.v*=d?.1:.6),h>.3&&u>.3&&this.time>(n.hitUntil||0)&&(n.hitUntil=this.time+1.5,this.onHit(n,h,u))}}onHit(t,e,n=e){let s=this.vehicle.durability;if(this.stats.collisions++,this.emit("crash",{entity:t,closing:e}),t.category==="person"||t.category==="horse"||t.category==="cyclist"){if(t.enc&&(t.enc.crashed=!0),n>1.3){let a=t.category==="horse"?"a horse and rider":t.category==="cyclist"?"a cyclist":`a ${t.name}`;this.fail(`You hit ${a}. On a real lane that changes lives. Slow down around people.`);return}t.shout=2.5,this.score.add(-200,`Nudged a ${t.name}. Never OK!`);return}if(t.kind==="cow"){t.enc&&(t.enc.crashed=!0),this.damage((8+e*3)*s),this.score.add(-200,"Hit a cow!"),this.emit("moo",t);return}if(t.category==="animal"){this.damage((2+e*1.5)*s),this.score.add(-120,`Hit a ${t.name}!`),t.kind==="sheep"&&(t.state="flee",t.timer=3,t.fleeVs=Math.sign(t.s-this.player.s||1)*3,t.fleeVd=Math.sign(t.d-this.player.d||1)*2,this.emit("baa",t));return}t.enc&&(t.enc.crashed=!0),e<1.5?(this.damage((2+e*e)*s),this.score.add(-80,`Bumped the ${t.name}`)):(this.damage((5+e*e*.9)*s),this.score.add(-150,`Collided with the ${t.name}!`)),t.flashT=1.5,t.v=0}drivingScore(t){let e=this.player,n=e.v,s=this.road.advisorySpeed(e.s);this.advisory=s;let r=!e.contactL&&!e.contactR&&this.time-this.lastDamageT>3;if(n>1&&n<=s+1.5&&r&&this.score.accrue(n*t/5,"Steady, considerate driving"),n>s*1.12+1.5){if(this.speedingT+=t,this.speedingT>1.5){let a=this.road.maxCurvatureAhead(e.s,40)>.022222222222222223;this.score.add(-25,a?"Too fast for this bend":"Too fast for the lane"),this.speedingT=-2.5}}else this.speedingT=Math.max(0,this.speedingT-t)}horn(){if(this.time-this.lastHorn<.5)return;this.lastHorn=this.time,this.emit("horn");let t=!1;for(let e of this.encounters)e.spawned&&!e.done&&e.onHorn()&&(t=!0);!t&&this.region.id==="england"&&this.road.maxCurvatureAhead(this.player.s,30)>1/40&&this.time-this.lastBendToot>20&&(this.lastBendToot=this.time,this.score.add(10,"Warning toot on a blind bend"))}wave(){if(this.emit("playerWave"),this.waveWindow){let e=this.waveWindow;this.waveWindow=null,this.score.add(e.points,e.label),e.entity&&(e.entity.waveT=Math.max(e.entity.waveT,1.2)),this.emit("waveDone",e);return}let t=this.entities.find(e=>e.category==="animal"&&Math.abs(e.s-this.player.s)<20);t&&this.time-this.lastAnimalWave>8&&(this.lastAnimalWave=this.time,this.toast(t.kind==="sheep"?"You wave at a sheep. It does not wave back.":t.kind==="cow"?"The cow regards your wave with total indifference.":"The dog wags. Close enough.","info"))}currentHint(){let t=null,e=1/0;for(let n of this.encounters){if(!n.spawned||n.done)continue;let s=n.hint();if(!s)continue;let r=n.distTo(this.player);s.urgent&&(r-=1e3),r<e&&(e=r,t=s)}return t}finish(){this.over=!0,this.finished=!0,this.summary=Xl({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!0}),this.emit("finish",this.summary)}fail(t){this.over=!0,this.failReason=t,this.summary=Xl({score:this.score,road:this.road,vehicle:this.vehicle,health:this.health,time:this.time,finished:!1,failReason:t}),this.emit("fail",this.summary)}};function Od(i){let t=i.player,e=i.road,n=t.wid/2,s=Wt(e.baseHalf(t.s)-n-.35,0,.5),r=Math.min(e.advisorySpeed(t.s)*.85,t.def.maxSpeed);(e.fordAt(t.s+18)||e.fordAt(t.s))&&(r=Math.min(r,3.5));for(let g of i.entities)g.kind==="npc"&&g.dir<0&&!g.resolved&&g.s>t.s&&g.s-t.s<90&&(r=Math.min(r,4+Math.max(0,g.s-t.s-25)*.12));let a=i.entities.find(g=>g.kind==="npc"&&g.dir<0&&(g.state==="passing"||g.state==="cruise")&&!g.resolved&&g.blockedBy===t&&g.v<.2&&g.s-t.s<25);if(a&&(!i._ap||i._ap.mode==="drive")){let g=e.leftEdge(t.s+2)+.1-n-.05,m=a.s-t.s-t.len/2-a.len/2,f=Math.abs(g-t.d)>.12;return ql(i,g,f?m>2.5?.8:-.6:0)}let o=t.s-t.len/2-1,c=t.s+t.len/2+14,l=[];for(let g of i.entities){let m=g.s-t.s,f=m-t.len/2-g.len/2,v=g.vulnerable||g.category==="animal",y=g.dir>0&&g.kind==="npc"&&g.v>.5;if(f>-t.len&&f<45&&(y?r=Math.min(r,g.v+Math.max(-g.v,(f-8)*.3)):v&&(r=Math.min(r,f<14?3:4.4)),g.category==="animal"&&f<10&&Math.abs(g.d-t.d)<2&&(r=Math.min(r,1.5))),g.s+g.len/2<o||g.s-g.len/2>c)continue;let w=g.dir<0&&g.kind==="npc"&&Math.abs(g.v)>.5&&m>t.len,[R,A]=Ai(g.box());l.push({e:g,lo:R,hi:A,gapAhead:f,careful:v,wait:w})}if(l.length){let g=Math.min(c,Math.max(...l.map(R=>R.e.s))),m=-e.rightEdge(g)-.1+n,f=e.leftEdge(g)+.1-n,v=null,y=0;for(let R of[1.3,.9,.6,.4,.25]){let A=S=>S.careful?R<.4&&S.e.category!=="animal"?.4:R:Math.min(R,.4),E=l.map(S=>[S.lo-A(S)-n,S.hi+A(S)+n]),M=[s,m,f,...E.flatMap(([S,D])=>[S,D])].map(S=>Wt(S,m,f)).filter(S=>E.every(([D,G])=>S<=D||S>=G)).sort((S,D)=>Math.abs(S-s)-Math.abs(D-s));if(M.length&&m<=f){v=M[0],y=R;break}}let w=l.filter(R=>R.gapAhead>-.5).sort((R,A)=>R.gapAhead-A.gapAhead)[0];v===null||l.some(R=>R.wait)?w&&(r=Math.min(r,Math.max(0,(w.gapAhead-4)*.45))):(s=v,Math.abs(v-t.d)>.3&&w&&w.gapAhead<10&&(r=Math.min(r,1.5)),y<.9&&l.some(R=>R.careful)&&(r=Math.min(r,2.2)),y<.4&&(r=Math.min(r,1)))}let h=i._ap||={mode:"drive"},u=i.entities.find(g=>g.role==="oncoming"&&g.state==="standoff"&&(!g.canReverse||g.noBayBehind||g.stateT>14)&&g.s-t.s<45);if(h.mode==="drive"&&u){let g=e.passingPlaces.filter(m=>m.s1<t.s-1).pop();g&&(h.mode="reverse",h.npc=u,h.pp=g,h.s=g.side>0?g.mid:g.s0-t.len/2-3,h.lane=s)}let d=i.entities.find(g=>g.role==="oncoming"&&g.state==="holdOpp"&&g.targetPP&&g.targetPP.side>0&&g.targetPP.s1>t.s),p=i.entities.find(g=>g.role==="oncoming"&&g.engaged&&!g.resolved&&g.s>t.s&&g.s-t.s<60),x=d?d.targetPP:p?e.ppAt(t.s+1):null;if(h.mode==="drive"&&x&&x.side>0&&t.s+t.len/2>x.s0+2&&t.s<x.s1){let g=e.leftEdge(x.mid)-n-.3,f=t.s>=x.mid-1&&Math.abs(g-t.d)<.3?0:1.8;return p&&(f=Math.min(f,Math.max(0,(p.s-t.s-t.len/2-p.len/2-3)*.5))),ql(i,g,f)}if(h.mode==="reverse")if(h.npc.removed||h.npc.resolved)h.mode="drive";else if(Math.abs(t.s-h.s)<.6&&Math.abs(t.v)<.1&&(h.waitT=(h.waitT||0)+1/60)>10)h.mode="drive",h.waitT=0;else{if(h.npc.state==="passing"||h.npc.state==="reverse")return{steer:0,throttle:0,brake:0,handbrake:!0,horn:!1,wave:!1};if(h.npc.state==="standoff")return Mv(i,h);h.mode="drive"}return ql(i,s,r)}function ql(i,t,e){let n=i.player,s=i.road,r=6+Math.abs(n.v)*.6,a=s.curvature(n.s+r*.5),o=e<0||n.v<-.2,c=(o?-1:1)*Math.atan2(t-n.d,r),l=Math.atan(a*n.def.wheelbase)+(o?-1.6:1.8)*(c-n.ang),h=n.def.maxSteer/(1+Math.abs(n.v)/11),u=e-n.v;return{steer:Wt(l/h,-1,1),throttle:u>.3?Math.min(1,u*.5):0,brake:u<-.3?Math.min(1,-u*.4):0,handbrake:!1,horn:!1,wave:!!i.waveWindow&&i.time>i.waveWindow.until-3.5}}function Mv(i,t){let e=i.player,n=i.road,s=e.wid/2,r=t.pp.side>0&&e.s-e.len/2<t.pp.s1-2;if(t.d=r?n.leftEdge(t.pp.mid)-s-.25:t.lane,!r)for(let g of i.entities){let m=e.s-g.s;if(m<0||m>14)continue;let[f,v]=Ai(g.box());g.d>e.d?t.d=Math.max(-n.rightEdge(e.s)+s+.05,Math.min(t.d,f-.5-s)):t.d=Math.min(n.leftEdge(e.s)-s-.05,Math.max(t.d,v+.5+s))}let a=e.s-t.s,o=Math.abs(t.d-e.d)<.3,c=a>.4?-Math.min(3,.8+a*.25):0;for(let g of i.entities){let m=e.s-g.s;if(m>0&&m<e.len/2+g.len/2+4){let f=Or(e.box(),g.box());f<.1?c=0:f<.5&&(c=Math.max(c,-.8))}}let l=5,h=n.curvature(e.s),u=-Math.atan2(t.d-e.d,l),d=Math.atan(h*e.def.wheelbase)-(u-e.ang)*1.6,p=e.def.maxSteer/(1+Math.abs(e.v)/11),x=c-e.v;return{steer:Wt(d/p,-1,1),throttle:x>.3?Math.min(1,x*.5):0,brake:x<-.2?Math.min(1,-x*.5):0,handbrake:a<=.4&&o,horn:!1,wave:!1}}var Yl=new Map,$l='"Overpass", "Helvetica Neue", Arial, sans-serif';function Je(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ke(i,{repeat:t=!0,srgb:e=!0}={}){let n=new Bs(i);return e&&(n.colorSpace=Ee),t&&(n.wrapS=n.wrapT=si),n.anisotropy=8,n.needsUpdate=!0,n}function cn(i,t){return Yl.has(i)||Yl.set(i,t()),Yl.get(i)}function Fd(){return cn("blob",()=>{let[i,t]=Je(64,64),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.7)"),e.addColorStop(.5,"rgba(0,0,0,0.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ke(i,{repeat:!1,srgb:!1})})}var Hr=(i,t,e,n=1)=>`hsla(${i}, ${t}%, ${e}%, ${n})`;function Mo(i=0){return cn("tarmac"+i,()=>{let[e,n]=Je(512,512),s=new fe(77+i),r=88+i;n.fillStyle=`rgb(${r},${r},${r+2})`,n.fillRect(0,0,512,512);for(let a=0;a<7;a++){let o=r+s.range(-16,10);n.fillStyle=`rgba(${o},${o},${o},0.55)`;let c=s.range(60,200),l=s.range(40,140);n.fillRect(s.range(0,512),s.range(0,512),c,l)}for(let a=0;a<26e3;a++){let o=r+s.range(-40,45);n.fillStyle=`rgba(${o},${o},${o-2},${s.range(.4,.9)})`;let c=s.range(.6,2.2);n.fillRect(s.range(0,512),s.range(0,512),c,c)}n.strokeStyle="rgba(30,30,30,0.55)";for(let a=0;a<9;a++){n.lineWidth=s.range(.8,1.8),n.beginPath();let o=s.range(0,512),c=s.range(0,512);n.moveTo(o,c);for(let l=0;l<12;l++)o+=s.range(-18,18),c+=s.range(-18,18),n.lineTo(o,c);n.stroke()}return Ke(e)})}function Br(i=95,t=38,e=34){return cn(`grass${i}${t}${e}`,()=>{let[s,r]=Je(256,256),a=new fe(i*7+e);r.fillStyle=Hr(i,t,e),r.fillRect(0,0,256,256);for(let o=0;o<4500;o++){r.strokeStyle=Hr(i+a.range(-14,14),t+a.range(-10,12),e+a.range(-12,16),.8),r.lineWidth=a.range(.6,1.6);let c=a.range(0,256),l=a.range(0,256);r.beginPath(),r.moveTo(c,l),r.lineTo(c+a.range(-3,3),l-a.range(3,9)),r.stroke()}return Ke(s)})}function Hd(){return cn("detail",()=>{let[t,e]=Je(256,256),n=new fe(5);e.fillStyle="#d8d8d8",e.fillRect(0,0,256,256);for(let s=0;s<7e3;s++){let r=n.range(170,255);e.fillStyle=`rgba(${r},${r},${r},0.7)`,e.fillRect(n.range(0,256),n.range(0,256),n.range(1,3),n.range(1,4))}return Ke(t)})}function bo(i="hawthorn"){return cn("hedge"+i,()=>{let[n,s]=Je(256,256),r=new fe(41);s.fillStyle="#28461f",s.fillRect(0,0,256,256);let a=256;for(let c=0;c<2600;c++){let l=r.range(-6,a+6),h=r.range(0,1);s.fillStyle=i==="devon"?Hr(r.range(74,109),r.range(26,46),19+h*14,.83):Hr(r.range(85,120),r.range(30,55),16+h*24,.9),s.beginPath(),s.ellipse(r.range(0,256),l,r.range(2,6),r.range(1.5,4),r.range(0,Math.PI),0,Math.PI*2),s.fill()}let o={hawthorn:["#fbfaf2","#f6d6e0"],gorse:["#f2cf2a","#e8b51c"],heather:["#b07ab8","#9a62a6"]}[i];if(o)for(let c=0;c<160;c++)s.fillStyle=r.pick(o),s.beginPath(),s.arc(r.range(0,256),r.range(0,256),r.range(1,2.4),0,Math.PI*2),s.fill();return Ke(n)})}function Zl(i="grey"){return cn("stone"+i,()=>{let[n,s]=Je(256,128),r=new fe(i.length*31);s.fillStyle="#2f2c27",s.fillRect(0,0,256,128);let a=i==="slate"?38:52,o=0;for(;o<128;){let c=r.range(10,20),l=-r.range(0,20);for(;l<256;){let h=r.range(16,40),u=a+r.range(-12,14);s.fillStyle=Hr(r.range(30,50),r.range(4,12),u),s.beginPath(),bv(s,l+1,o+1,h-2,c-2,5),s.fill(),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(l+3,o+2,h-8,2),r.chance(.18)&&(s.fillStyle="rgba(110,140,60,0.45)",s.beginPath(),s.ellipse(l+h*.4,o+c*.3,h*.3,c*.3,0,0,Math.PI*2),s.fill()),l+=h}o+=c}return Ke(n)})}function bv(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Bd(i=1){return cn("cow"+i,()=>{let[e,n]=Je(128,128),s=new fe(i*13);n.fillStyle="#f4f2ec",n.fillRect(0,0,128,128),n.fillStyle="#151515";for(let r=0;r<9;r++){n.beginPath();let a=s.range(0,128),o=s.range(0,128);for(let c=0;c<Math.PI*2;c+=.5){let l=s.range(10,26);n.lineTo(a+Math.cos(c)*l,o+Math.sin(c)*l)}n.fill()}return Ke(e,{repeat:!1})})}function wo(i=0){return cn("cloud"+i,()=>{let[e,n]=Je(256,128),s=new fe(9+i*17),r=i===3;for(let a=0;a<(r?40:26);a++){let o=s.range(50,206),c=s.range(40,256/2-30),l=r?s.range(10,22):s.range(18,42),h=r?256/4+s.range(-8,8):c,u=r?s.range(20,236):o,d=n.createRadialGradient(u,h,0,u,h,l);d.addColorStop(0,r?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.85)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(u-l,h-l,l*2,l*2)}if(!r){n.globalCompositeOperation="source-atop";let a=n.createLinearGradient(0,30,0,256/2);a.addColorStop(0,"rgba(150,160,178,0)"),a.addColorStop(1,"rgba(150,160,178,0.75)"),n.fillStyle=a,n.fillRect(0,0,256,256/2),n.globalCompositeOperation="source-over"}return Ke(e,{repeat:!1})})}function Jl(i){return cn("emoji"+i,()=>{let[t,e]=Je(128,128);return e.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,70),Ke(t,{repeat:!1})})}function zd(i){return cn("mark"+i,()=>{let[t,e]=Je(256,512);return e.clearRect(0,0,256,512),e.fillStyle="rgba(245,245,240,0.92)",e.font=`800 140px ${$l}`,e.textAlign="center",e.textBaseline="middle",e.save(),e.translate(128,256),e.scale(.62,2.6),e.fillText(i,0,0),e.restore(),Ke(t,{repeat:!1})})}function Gd(i,t,e,n,s,r){let a=t.split(" "),o=[],c="";for(let h of a){let u=c?c+" "+h:h;i.measureText(u).width>s&&c?(o.push(c),c=h):c=u}o.push(c);let l=n-(o.length-1)*r/2;o.forEach((h,u)=>i.fillText(h,e,l+u*r))}function wv(i,t,e){i.clearRect(0,0,t,t);let n=10,s=()=>{i.beginPath(),i.moveTo(t/2,n),i.lineTo(t-n,t-n*2),i.lineTo(n,t-n*2),i.closePath()};i.lineJoin="round",i.fillStyle="#ffffff",s(),i.fill(),i.lineWidth=26,i.strokeStyle="#d0202a",s(),i.stroke(),i.fillStyle="#111",i.strokeStyle="#111",e(i,t)}var kd={sheep(i,t){let e=t/2,n=t*.64;for(let[s,r,a]of[[-22,0,20],[0,-8,22],[22,0,20],[-8,10,18],[12,10,18]])i.beginPath(),i.arc(e+s,n+r,a,0,Math.PI*2),i.fill();i.beginPath(),i.ellipse(e+46,n-10,13,9,-.4,0,Math.PI*2),i.fill(),i.lineWidth=6;for(let s of[-26,-12,14,28])i.beginPath(),i.moveTo(e+s,n+18),i.lineTo(e+s,n+42),i.stroke()},cattle(i,t){let e=t/2,n=t*.64;i.fillRect(e-44,n-20,76,36),i.fillRect(e+28,n-30,24,22),i.lineWidth=6,i.beginPath(),i.moveTo(e+34,n-30),i.lineTo(e+28,n-42),i.moveTo(e+48,n-30),i.lineTo(e+56,n-42);for(let s of[-38,-26,14,26])i.moveTo(e+s,n+14),i.lineTo(e+s,n+44);i.moveTo(e-44,n-16),i.lineTo(e-54,n+14),i.stroke()},horse(i,t){let e=t/2,n=t*.66;i.fillRect(e-38,n-12,62,26),i.beginPath(),i.moveTo(e+20,n-10),i.lineTo(e+40,n-44),i.lineTo(e+54,n-38),i.lineTo(e+34,n),i.fill(),i.lineWidth=6,i.beginPath();for(let s of[-32,-22,14,22])i.moveTo(e+s,n+10),i.lineTo(e+s,n+42);i.moveTo(e-38,n-8),i.lineTo(e-50,n+20),i.stroke(),i.beginPath(),i.arc(e-4,n-48,8,0,Math.PI*2),i.fill(),i.fillRect(e-10,n-40,12,28)},ford(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=0;s<3;s++){i.beginPath();for(let r=-44;r<=44;r+=2){let a=n-18+s*18+Math.sin(r/7)*5;r===-44?i.moveTo(e+r,a):i.lineTo(e+r,a)}i.stroke()}},grid(i,t){let e=t/2,n=t*.66;i.lineWidth=7;for(let s=-3;s<=3;s++)i.beginPath(),i.moveTo(e+s*12,n-30),i.lineTo(e+s*12-8,n+34),i.stroke();i.fillRect(e-50,n+30,100,8)}};function Vd(i,t){return cn("sign"+i+t.id,()=>{if(kd[i]){let[l,h]=Je(256,256);return wv(h,256,kd[i]),Ke(l,{repeat:!1})}if(i==="pp"){let[l,h]=Je(256,256);return h.clearRect(0,0,256,256),h.save(),h.translate(256/2,256/2),h.rotate(Math.PI/4),h.fillStyle="#ffffff",h.fillRect(-82,-82,164,164),h.lineWidth=6,h.strokeStyle="#111",h.strokeRect(-76,-76,152,152),h.restore(),h.fillStyle="#111",h.font=`700 34px ${$l}`,h.textAlign="center",h.textBaseline="middle",h.fillText("Passing",256/2,256/2-18),h.fillText("Place",256/2,256/2+20),Ke(l,{repeat:!1})}let[n,s]=Je(256*2,256),r=256*2,a="",o="#ffffff",c="#111111";return i==="singletrack"&&(a=t.lang==="cy"?"Ffordd sengl gyda mannau pasio \xB7 Single track road with passing places":"Single track road with passing places"),i==="unsuitable"&&(a="Unsuitable for heavy goods vehicles"),i==="village"&&(a=t.lang==="cy"?`${t.village.name} \xB7 Gyrrwch yn ofalus \xB7 Please drive carefully`:`${t.village.name} \xB7 Please drive carefully`),i==="ferry"&&(o="#1d5aa8",c="#ffffff",a="Ferry \u27F6"),s.fillStyle=o,s.fillRect(0,0,r,256),s.lineWidth=10,s.strokeStyle=c,s.strokeRect(14,14,r-28,228),s.fillStyle=c,s.textAlign="center",s.textBaseline="middle",s.font=`700 ${a.length>40?40:50}px ${$l}`,Gd(s,a,r/2,256/2,r-70,a.length>40?46:58),Ke(n,{repeat:!1})})}function Wd(i,t="plough"){return cn("pub"+i,()=>{let[e,n]=Je(256,320);return n.fillStyle="#2a3d2a",n.fillRect(0,0,256,320),n.lineWidth=10,n.strokeStyle="#c9a646",n.strokeRect(8,8,240,304),n.fillStyle="#e9dcb5",n.textAlign="center",n.font="700 30px Georgia, serif",Gd(n,i,128,60,210,34),n.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',n.textBaseline="middle",n.fillText({plough:"\u{1F37A}",lion:"\u{1F981}",ship:"\u26F4\uFE0F"}[t]||"\u{1F37A}",128,200),Ke(e,{repeat:!1})})}function Xd(i){return cn("board"+i,()=>{let[t,e]=Je(1024,150);return e.fillStyle="#1f3a2a",e.fillRect(0,0,1024,150),e.strokeStyle="#c9a646",e.lineWidth=8,e.strokeRect(10,10,1004,130),e.fillStyle="#e9d9a6",e.font="700 78px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,80,960),Ke(t,{repeat:!1})})}function Eo(){return cn("puff",()=>{let[i,t]=Je(64,64),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ke(i,{repeat:!1})})}function qd(i,t){return cn("mile"+i+t,()=>{let[e,n]=Je(128,160);n.fillStyle="#ece8de",n.fillRect(0,0,128,160),n.fillStyle="#1c1c1c",n.textAlign="center",n.textBaseline="middle",n.font="700 22px Georgia, serif",n.fillText("TO",64,34);let s=i.toUpperCase().split(" "),r=s.length>1?[s.slice(0,-1).join(" "),s[s.length-1]]:s;return n.font="700 19px Georgia, serif",r.forEach((a,o)=>n.fillText(a,64,64+o*22,116)),n.font="700 40px Georgia, serif",n.fillText(String(t),64,126),Ke(e,{repeat:!1})})}var Kl=new Map;function lt(i,t={}){let e=i+JSON.stringify(t);return Kl.has(e)||Kl.set(e,new ee({color:i,...t})),Kl.get(e)}var Ql=new Map;function nh(i,t=kn){let e=i+t;return Ql.has(e)||Ql.set(e,new Hn({color:new It(i).multiplyScalar(.78),roughness:.25,metalness:0,side:t})),Ql.get(e)}var jl=new Hn({color:"#4b6070",roughness:.05,metalness:.15}),Sv=new Hn({color:"#9fb6c8",roughness:.05,metalness:0,transparent:!0,opacity:.32}),sh=lt("#1b1b1b"),Jd=lt("#b9bcbf"),nn=lt("#262626"),Tv=lt("#f0a020",{emissive:"#3a2000"}),th=new Map;function se(i,t){return th.has(i)||th.set(i,t()),th.get(i)}var Av=(i,t,e)=>se(`b${i},${t},${e}`,()=>new Yt(i,t,e));function Gt(i,t,e=0,n=0,s=0,r){let a=new gt(i,t);return a.position.set(e,n,s),a.castShadow=!0,r&&r.add(a),a}var qt=(i,t,e,n,s,r,a,o)=>Gt(Av(t,e,n),s,r,a,o,i),Wn=(i,t,e,n,s,r,a,o)=>Gt(Dn(t,e,n,Math.min(t,e,n)*.3),s,r,a,o,i),ns=(i,t,e=!1)=>se(`cap${i},${t},${e}`,()=>{let n=new zs(i,t,4,10);return e?n.rotateX(Math.PI/2):n});function So(i,t,e,n,s,r){return se(`t${i},${t},${e},${n},${s},${r}`,()=>{let a=new Yt(i,t,e),o=a.attributes.position;for(let c=0;c<o.count;c++)o.getY(c)>0&&(o.setX(c,o.getX(c)*n),o.setZ(c,o.getZ(c)*s+r));return a.computeVertexNormals(),a})}function Rv(i){let{L:t,W:e,bodyH:n,r:s,clear:r}=i,a=i.nose??.25,o=i.cabZ+i.cabL/2;return se(`body${t},${e},${n},${a}`,()=>{let c=new Vs,l=t*.31,h=s+.06,u=s-r,d=Math.asin(Math.min(1,Math.max(-1,-u/h))),p=h*Math.cos(d);c.moveTo(-t/2+.1,0);for(let m of[-l,l])c.lineTo(m-p,0),c.absarc(m,u,h,Math.PI-d,d,!0);c.lineTo(t/2-.1,0),c.lineTo(t/2,.14),c.lineTo(t/2,n*(1-a)*.8),c.quadraticCurveTo(t/2,n*(1-a),t/2-.3,n*(1-a*.75)),c.lineTo(o,n),c.lineTo(-t/2+.18,n),c.quadraticCurveTo(-t/2,n,-t/2,n*.8),c.lineTo(-t/2,.12),c.closePath();let x=.07,g=new Ir(c,{depth:e-2*x,bevelEnabled:!0,bevelThickness:x,bevelSize:x,bevelOffset:-x,bevelSegments:2,curveSegments:10});return g.translate(0,0,-(e-2*x)/2),g.rotateY(-Math.PI/2),g})}function Dn(i,t,e,n=.1){return se(`sb${i},${t},${e},${n}`,()=>{let s=new Vs,r=e/2,a=t/2;s.moveTo(-r+n,-a),s.lineTo(r-n,-a),s.quadraticCurveTo(r,-a,r,-a+n),s.lineTo(r,a-n),s.quadraticCurveTo(r,a,r-n,a),s.lineTo(-r+n,a),s.quadraticCurveTo(-r,a,-r,a-n),s.lineTo(-r,-a+n),s.quadraticCurveTo(-r,-a,-r+n,-a);let o=new Ir(s,{depth:i-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:4});return o.translate(0,0,-(i-2*n)/2),o.rotateY(-Math.PI/2),o})}function Ri(i,t,e,n,s,r,a){let o=new Ot;o.position.set(n,s,r);let c=Gt(se(`w${t},${e}`,()=>{let u=Math.min(e,t)*.22,d=t*.6,p=[[d,-e/2],[t-u,-e/2],[t-u*.3,-e/2+u*.3],[t,-e/2+u],[t,e/2-u],[t-u*.3,e/2-u*.3],[t-u,e/2],[d,e/2]];return new Ar(p.map(([x,g])=>new Mt(x,g)),18).rotateZ(Math.PI/2)}),sh),l=Gt(se(`h${t},${e}`,()=>new re(t*.6,t*.6,e-.04,14).rotateZ(Math.PI/2)),Jd),h=Gt(se(`c${t},${e}`,()=>new re(t*.2,t*.24,e+.02,8).rotateZ(Math.PI/2)),nn);return o.add(c,l,h),i.add(o),a.push(o),o}function rh(i,t,e){let n=i.userData.wheelR||.32;for(let s of i.userData.wheels)s.rotation.x+=t.v*e/n}var Yd={hatch:{L:4,W:1.74,bodyH:.62,clear:.27,cabH:.58,cabL:2.25,cabZ:-.3,topL:.62,topW:.8,shift:-.15,r:.31},estate:{L:4.75,W:1.84,bodyH:.6,clear:.27,cabH:.6,cabL:3.05,cabZ:-.55,topL:.84,topW:.82,shift:-.12,r:.32},suv:{nose:.15,L:4.9,W:2.02,bodyH:.82,clear:.42,cabH:.68,cabL:3,cabZ:-.45,topL:.85,topW:.85,shift:-.1,r:.4,rails:!0},landrover:{nose:.04,L:4.6,W:1.95,bodyH:.88,clear:.45,cabH:.78,cabL:3,cabZ:-.55,topL:.97,topW:.95,shift:-.02,r:.42,spare:!0},van:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},postvan:{L:5.2,W:2,bodyH:1,clear:.34,r:.36,van:!0},motorhome:{L:6.6,W:2.3,bodyH:1.15,clear:.4,r:.4,motorhome:!0}},Cv=i=>i.r-i.clear+i.r+.1;function $d(i){if(i.van||i.motorhome)return{head:.42,tail:.5,plate:.24,plateOut:.08};let t=i.bodyH*(1-(i.nose??.25))*.8;return{head:Math.min(.42,t-.08),tail:Math.min(.5,i.bodyH*.8-.08),plate:.14,plateOut:.06}}function Ks(i,t){let e=Yd[i]||Yd.hatch,n=new Ot,s=nh(t),r=[];n.userData.wheels=r,n.userData.wheelR=e.r;let a=null,o=Math.random()*4,c=e.clear;if(e.van||e.motorhome){let g=e.motorhome?2.55:1.95,m=e.motorhome?1.4:1.25;Gt(Dn(e.W,g-.1,e.L-m),s,0,c+(g-.1)/2,-m/2,n);let f=Gt(So(e.W,1.25,m,.94,.55,-.25),s,0,c+.62,e.L/2-m/2);if(n.add(f),Gt(So(e.W*.9,.62,m*.52,.96,.6,-.12),jl,0,c+1.36,e.L/2-m*.62,n),e.motorhome){Gt(Dn(e.W,.6,1,.08),s,0,c+2.2,e.L/2-m-.1,n),qt(n,e.W+.02,.14,e.L-m-.2,lt("#2e6fa8"),0,c+.9,-m/2),qt(n,e.W+.02,.06,e.L-m-.2,lt("#d8a43a"),0,c+1.05,-m/2);for(let v of[-2.2,-.6])qt(n,e.W+.03,.55,.9,jl,0,c+1.55,v);qt(n,1,.25,.8,lt("#e6e6e6"),.2,c+g,-1.2)}else i==="postvan"&&qt(n,e.W+.02,.12,e.L-m-.4,lt("#f2c230"),0,c+.75,-m/2)}else{Gt(Rv(e),s,0,c,0,n),Gt(So(e.W*.96,e.cabH,e.cabL,e.topW,e.topL,e.shift),jl,0,c+e.bodyH+e.cabH/2,e.cabZ,n);let g=e.cabL*e.topL*.98;if(qt(n,e.W*.96*e.topW,.07,g,s,0,c+e.bodyH+e.cabH,e.cabZ+e.shift),e.rails)for(let y of[-1,1])qt(n,.05,.06,g*.9,lt("#999999"),y*e.W*.36,c+e.bodyH+e.cabH+.07,e.cabZ+e.shift);if(e.spare){let y=Gt(se("spare",()=>new re(.38,.38,.24,14).rotateX(Math.PI/2)),sh,0,c+.7,-e.L/2-.12,n);y.castShadow=!0}qt(n,e.W*.97,.16,.14,nn,0,c+.12,e.L/2-.03),qt(n,e.W*.97,.16,.14,nn,0,c+.12,-e.L/2+.03),qt(n,e.W*.36,.1,.03,nn,0,c+$d(e).head,e.L/2+.005);let m=e.cabZ+e.shift*.5+.12;Gt(So(e.W*.96+.03,e.cabH,.12,e.topW,1,0),s,0,c+e.bodyH+e.cabH/2,m,n);let f=e.cabZ+e.cabL/2-.05,v=(y,w)=>{for(let R of[-1,1])qt(n,.012,e.bodyH-.05-w,.025,nn,R*(e.W/2+.003),c+(w+e.bodyH-.05)/2,y)};v(f,.12),v(m-.06,.12),i!=="hatch"&&v(m-(f-m)*.85,Cv(e));for(let y of[-1,1])qt(n,.12,.03,.05,nn,y*(e.W/2+.04),c+e.bodyH+.1,f-.12),Gt(Dn(.16,.12,.1,.03),s,y*(e.W/2+.14),c+e.bodyH+.13,f-.14,n);if(i==="hatch"){let y=e.cabZ-e.cabL/2,w=e.cabZ+e.shift-e.cabL*e.topL/2,R=Math.atan2(e.cabH,w-y),A=new Ot;A.position.set(.14,c+e.bodyH+e.cabH*.07,y+(w-y)*.07-.02),A.rotation.x=-R,n.add(A),a=new Ot,A.add(a);let E=qt(a,.4,.02,.025,nn,-.2,.01,0);E.castShadow=!1,qt(a,.05,.035,.05,nn,0,.015,0)}}let l=new ee({color:"#fff7dc",emissive:"#000000"});n.userData.headMat=l;let h=$d(e),u=new ee({color:"#a3121b",emissive:"#3a0003"});for(let g of[-1,1])qt(n,.32,.12,.05,l,g*(e.W/2-.28),c+h.head,e.L/2+.01),qt(n,.09,.1,.05,Tv,g*(e.W/2-.07),c+h.head,e.L/2-.005),qt(n,.24,.14,.05,u,g*(e.W/2-.22),c+h.tail,-e.L/2-.01);qt(n,.52,.11,.03,lt("#f4f4f0"),0,c+h.plate,e.L/2+h.plateOut),qt(n,.52,.11,.03,lt("#f2c81e"),0,c+.3,-e.L/2-h.plateOut);let d=e.L*.31;for(let g of[d,-d])for(let m of[-1,1])Ri(n,e.r,.24,m*(e.W/2-.13),e.r,g,r);let p=null,x=0;return n.userData.animate=(g,m)=>{if(rh(n,g,m),a){o=(o+m)%4;let v=jd&&o<1.2?Math.sin(o/1.2*Math.PI):0;a.rotation.y=v*2.3}if(m>0){let v=p==null?0:(Math.abs(g.v)-Math.abs(p))/m;x+=((v<-1.2?1:0)-x)*Math.min(1,m*8),p=g.v}let f=x>.5?1:ih?.35:.1;u.emissive.setRGB(f,f*.05,f*.03),ih?l.emissive.setRGB(.9,.8,.55):l.emissive.setRGB(0,0,0),g.flashT>0&&Math.floor(g.flashT*6)%2===0&&l.emissive.setRGB(1,.95,.75)},n}function ah(i="#3d7a3a",{trailer:t=!1}={}){let e=new Ot,n=nh(i),s=[];e.userData.wheels=s,e.userData.wheelR=.6;let r=new Ot;e.add(r),qt(r,.8,.45,3,nn,0,.75,.2),Gt(Dn(.95,.85,1.9,.12),n,0,1.25,1.05,r),qt(r,.98,.18,.12,lt("#cfcfcf"),0,1.3,2.02),qt(r,.7,.35,.3,nn,0,.55,2.15);let a=1.65;for(let l of[-.68,.68])for(let h of[-.2,-1.45])qt(r,.07,1.35,.07,nn,l,a+.65,h);Gt(Dn(1.45,.1,1.35,.04),lt("#efefef"),0,a+1.36,-.82,r),qt(r,1.3,1.2,1.2,Sv,0,a+.6,-.82),Gt(Dn(1.5,.3,1.4,.08),n,0,a-.12,-.82,r),qt(r,.45,.5,.45,nn,.1,a+.4,-1),Gt(se("headS",()=>new ce(.13,10,8)),lt("#e0b48f"),.1,a+.85,-.95,r),Gt(se("exh",()=>new re(.05,.05,1.3,8)),lt("#555555"),.36,2.05,1.6,r);let o=new ee({color:"#ffae00",emissive:"#000000"});Gt(se("beacon",()=>new re(.09,.11,.16,10)),o,-.5,a+1.48,-.3,r),e.userData.beacon=o,Ri(r,.85,.55,-.98,.85,-.85,s),Ri(r,.85,.55,.98,.85,-.85,s),Ri(r,.5,.34,-.85,.5,1.3,s),Ri(r,.5,.34,.85,.5,1.3,s);let c=se("guard",()=>new re(.97,.97,.62,16,1,!0,.3,Math.PI-.75).rotateZ(Math.PI/2));for(let l of[-.98,.98])Gt(c,nh(i,en),l,.85,-.85,r);if(qt(r,.4,.12,.05,lt("#f2c81e"),0,1.2,-1.55),t){r.position.z=9.4/2-2.35;let l=new Ot;l.position.z=r.position.z-2.4-2.6,e.add(l),qt(l,2.3,.25,4.6,lt("#7a5b3a"),0,1.05,0),qt(l,.12,.12,1.4,nn,0,.95,2.9);for(let u of[-1.15,1.15])qt(l,.06,.55,4.6,lt("#6b4e30"),u,1.42,0);Ri(l,.5,.35,-1.05,.5,-.4,s),Ri(l,.5,.35,1.05,.5,-.4,s);let h=se("bale",()=>new re(.6,.6,1.1,14).rotateZ(Math.PI/2));for(let u of[-1.5,0,1.5])Gt(h,lt("#d8b860"),0,1.78,u,l);Gt(h,lt("#d8b860"),0,2.95,-.75,l)}return e.userData.animate=(l,h,u)=>{rh(e,l,h);let d=Math.sin(u*9)>.3;o.emissive.setRGB(d?1:.15,d?.6:.08,0)},e}function Pv(){let i=new Ot,t=[];i.userData.wheels=t,i.userData.wheelR=.3,qt(i,.85,.35,1.5,lt("#b5281f"),0,.62,0),qt(i,.9,.06,.5,lt("#333333"),0,.85,-.6),qt(i,.8,.06,.4,lt("#333333"),0,.85,.65);for(let s of[.55,-.55])for(let r of[-.5,.5])Ri(i,.3,.26,r,.3,s,t);let e=Qs({style:"farmer",seated:!0});e.position.set(0,-.02,-.1),i.add(e);let n=To();return n.scale.setScalar(.8),n.position.set(0,.88,-.65),i.add(n),i.userData.animate=(s,r,a)=>{rh(i,s,r),e.userData.animate({v:0,waveT:s.waveT,sitting:!0},r,a)},i}function Lv(i="white",t=!1){let e=new Ot,n=lt(t?"#f4f1e8":"#e6e1d3"),s=lt(i==="black"?"#1d1a18":"#efe4d0"),r=lt(i==="black"?"#1d1a18":"#3a332c"),a=se("wool",()=>new Ti(.27,1));for(let[l,h,u,d]of[[0,.62,.22,1],[0,.66,-.12,1.08],[.14,.6,.02,.85],[-.14,.6,.02,.85],[0,.6,-.36,.8]])Gt(a,n,l,h,u,e).scale.setScalar(d);let o=new Ot;o.position.set(0,.7,.5),e.add(o),Wn(o,.17,.2,.3,s,0,0,.06),qt(o,.2,.05,.08,s,0,.06,-.04);let c=[];for(let[l,h]of[[.11,.25],[-.11,.25],[.11,-.3],[-.11,-.3]]){let u=new Ot;u.position.set(l,.42,h),Gt(se("sleg",()=>new re(.035,.03,.42,6)),r,0,-.21,0,u),e.add(u),c.push(u)}return t&&e.scale.setScalar(.62),e.userData.animate=(l,h)=>{l.anim+=h*(2+Math.abs(l.vmag||0)*6);let u=Math.min(1,(l.vmag||0)*1.5)*.6;c.forEach((p,x)=>p.rotation.x=Math.sin(l.anim*2+(x%2?Math.PI:0)+(x>1?Math.PI:0))*u);let d=(l.vmag||0)<.08&&l.grazing;o.position.y+=((d?.42:.7)-o.position.y)*Math.min(1,h*3),o.rotation.x+=((d?.7:0)-o.rotation.x)*Math.min(1,h*3)},e}var eh=new Map;function Iv(i="friesian"){let t=new Ot,e=[],n;if(i==="friesian"){let o=Math.floor(Math.random()*4)+1;if(!eh.has(o)){let c=Bd(o).clone();c.wrapS=c.wrapT=si,c.repeat.set(2,1.5),c.needsUpdate=!0,eh.set(o,new ee({map:c}))}n=eh.get(o)}else i==="highland"?n=lt("#a5582b"):n=lt("#1f1b19");let s=lt(i==="highland"?"#7e3f1d":"#1b1817");if(i==="highland"){let o=se("shag",()=>new Ti(.5,1));for(let[c,l]of[[.55,1],[0,1.08],[-.55,1]])Gt(o,n,0,.95,c,t).scale.set(.95*l,.85*l,.9*l)}else{let o=Gt(ns(.41,1.03,!0),n,0,1,0,t);o.scale.y=.98}let r=new Ot;if(r.position.set(0,1.15,1.05),t.add(r),Wn(r,.42,.42,.55,i==="friesian"?lt("#1a1a1a"):s,0,0,.12),Wn(r,.36,.2,.16,lt("#d9a2a0"),0,-.12,.42),i==="highland"){qt(r,.48,.2,.3,n,0,.2,.25);let o=se("horn",()=>new re(.03,.07,.75,6));for(let c of[-1,1]){let l=Gt(o,lt("#e9dfc4"),c*.42,.22,.05,r);l.rotation.z=c*-1.1,l.rotation.x=.3}}else for(let o of[-1,1])qt(r,.18,.06,.08,lt("#e9dfc4"),o*.26,.22,.02);for(let[o,c]of[[.28,.65],[-.28,.65],[.28,-.7],[-.28,-.7]]){let l=new Ot;l.position.set(o,.62,c),Gt(se("cleg",()=>Dn(.16,.64,.16,.05)),i==="friesian"?lt("#efece4"):s,0,-.32,0,l),t.add(l),e.push(l)}i==="friesian"&&qt(t,.3,.16,.3,lt("#e8aaa8"),0,.55,-.45);let a=qt(t,.06,.7,.06,s,0,.95,-.95);return a.rotation.x=.15,i==="highland"&&t.scale.set(.92,.88,.92),t.userData.animate=(o,c)=>{o.anim+=c*(1+(o.vmag||0)*4);let l=Math.min(1,(o.vmag||0)*1.3)*.45;e.forEach((u,d)=>u.rotation.x=Math.sin(o.anim*2.4+(d===0||d===3?0:Math.PI))*l),a.rotation.z=Math.sin(o.anim*1.7)*.25;let h=(o.vmag||0)<.08&&o.grazing;r.position.y+=((h?.6:1.15)-r.position.y)*Math.min(1,c*2),r.rotation.x+=((h?.8:0)-r.rotation.x)*Math.min(1,c*2)},t}function To(){let i=new Ot,t=lt("#141414"),e=lt("#f2f0ea");Gt(ns(.12,.38,!0),t,0,.42,0,i),qt(i,.2,.18,.18,e,0,.38,.28);let n=new Ot;n.position.set(0,.58,.36),i.add(n),Wn(n,.18,.18,.2,t,0,0,0),Wn(n,.1,.09,.14,e,0,-.04,.14);for(let a of[-.06,.06])qt(n,.05,.09,.03,t,a,.12,-.03);let s=qt(i,.06,.06,.32,t,0,.5,-.42);s.rotation.x=-.6;let r=[];for(let[a,o]of[[.08,.22],[-.08,.22],[.08,-.22],[-.08,-.22]]){let c=new Ot;c.position.set(a,.32,o),Gt(se("dleg",()=>new Yt(.06,.32,.06)),o>0?e:t,0,-.16,0,c),i.add(c),r.push(c)}return i.userData.animate=(a,o)=>{a.anim=(a.anim||0)+o*(3+(a.vmag||0)*6);let c=Math.min(1,a.vmag||0)*.7;r.forEach((l,h)=>l.rotation.x=Math.sin(a.anim*2+(h%2?Math.PI:0))*c),s.rotation.y=Math.sin(a.anim*4)*.5},i}var Kd=["#f1c9a5","#e0ac85","#c68863","#8d5a3b","#f6d7bd"],Zd=["#d6402f","#2f6db5","#f0b323","#3e8a4a","#7a3d8f","#e86b1c","#1f9aa0"];function Qs({style:i="rambler",seed:t=Math.random(),seated:e=!1}={}){let n=new Ot,s=(d,p)=>d[Math.floor((t*9301+p*49297)%1*d.length)%d.length],r=lt(s(Kd,1)),a=lt(s(Zd,2)),o=lt(i==="rambler"?"#3d3f45":"#4a4237");i==="farmer"&&(a=lt("#4b5a33")),i==="rider"&&(a=lt("#d7f22b",{emissive:"#3a4400"}),o=lt("#e9e3d2"));let c=.9,l=[];for(let d of[-.1,.1]){let p=new Ot;p.position.set(d,c,0);let x=lt(i==="farmer"?"#25331f":"#3b2a1e");if(e===!0){Gt(ns(.08,.3),o,0,-.22,0,p);let g=new Ot;g.position.y=-.44,g.rotation.x=1.45,Gt(ns(.075,.36),o,0,-.23,0,g),Gt(se("boot",()=>Dn(.16,.12,.26,.04)),x,0,-.48,.04,g),p.add(g)}else Gt(ns(.08,.7),o,0,-.43,0,p),Gt(se("boot",()=>Dn(.16,.12,.26,.04)),x,0,-.84,.04,p);n.add(p),l.push(p)}Wn(n,.44,.62,.26,a,0,c+.31,0);let h=Gt(se("head",()=>new ce(.13,12,10)),r,0,c+.78,0,n);if(i==="farmer")qt(n,.3,.07,.34,lt("#6b5a3e"),0,c+.9,.03);else if(i==="rider"){let d=Gt(se("helm",()=>new ce(.15,12,8,0,Math.PI*2,0,Math.PI/2)),lt("#1d1d1d"),0,c+.82,0,n);d.castShadow=!0}else s([0,1,1],4)&&Gt(se("beanie",()=>new ce(.14,10,6,0,Math.PI*2,0,Math.PI/2)),lt(s(Zd,5)),0,c+.84,0,n);i==="rambler"&&Wn(n,.34,.42,.18,lt(s(["#334455","#7b2a2a","#3b5d2e"],6)),0,c+.36,-.22);let u=[];for(let d of[-.28,.28]){let p=new Ot;p.position.set(d,c+.58,0),Gt(ns(.06,.48),a,0,-.28,0,p),Gt(se("hand",()=>new ce(.06,6,5)),r,0,-.6,0,p),n.add(p),u.push(p)}return e==="astride"?l.forEach((d,p)=>{d.rotation.x=-.35,d.rotation.z=(p?1:-1)*.5}):e&&l.forEach((d,p)=>{d.rotation.x=-1.4,d.rotation.z=(p?-1:1)*.3}),n.userData.head=h,n.userData.animate=(d,p,x)=>{let g=d.vmag||0;if(!d.sitting&&!e){d.anim=(d.anim||0)+p*(1.5+g*4.5);let m=Math.min(1,g)*.55;l[0].rotation.x=Math.sin(d.anim)*m,l[1].rotation.x=-Math.sin(d.anim)*m,u[0].rotation.x=-Math.sin(d.anim)*m*.8,u[1].rotation.x=Math.sin(d.anim)*m*.8}u[1].rotation.z=0,d.armUp?u[1].rotation.x=-2.7:d.waveT>0?(u[1].rotation.x=-2.9,u[1].rotation.z=Math.sin(x*14)*.35):d.shout>0&&(u[0].rotation.x=-2.5,u[1].rotation.x=-2.5)},n}function Dv(i=Math.random()){let t=new Ot,e=lt(["#6b3f23","#3b2416","#a07850","#d9d2c4"][Math.floor(i*4)]),n=lt("#2a1a10"),s=new Ot;t.add(s);let r=Gt(ns(.34,.92,!0),e,0,1.3,0,s);r.scale.x=.82;let a=Wn(s,.3,.75,.38,e,0,1.75,.82);a.rotation.x=.55;let o=Wn(s,.24,.26,.6,e,0,2.05,1.15);o.rotation.x=.5,qt(s,.08,.5,.36,n,0,1.92,.7);let c=qt(s,.12,.7,.12,n,0,1.25,-.88);c.rotation.x=.25;let l=[];for(let[u,d]of[[.18,.62],[-.18,.62],[.18,-.62],[-.18,-.62]]){let p=new Ot;p.position.set(u,1,d),Gt(se("hleg",()=>Dn(.13,1,.14,.04)),e,0,-.5,0,p),Gt(se("hoof",()=>new Yt(.15,.08,.16)),n,0,-.98,0,p),s.add(p),l.push(p)}qt(s,.62,.06,.5,lt("#3b2a1c"),0,1.66,.05);let h=Qs({style:"rider",seed:i,seated:"astride"});return h.position.set(0,.84,-.05),s.add(h),t.userData.animate=(u,d,p)=>{let x=Math.abs(u.v);u.anim=(u.anim||0)+d*(1+x*3.2);let g=Math.min(1,x*.9)*.45;l.forEach((f,v)=>f.rotation.x=Math.sin(u.anim*2+(v===0||v===3?0:Math.PI))*g),c.rotation.z=Math.sin(u.anim)*.2;let m=u.spookT>0?Math.min(1,u.spookT)*.55:0;s.rotation.x+=(-m-s.rotation.x)*Math.min(1,d*6),s.position.y=m*.5,h.userData.animate({v:0,waveT:u.waveT,sitting:!0},d,p)},t}function Uv(i=Math.random(),t=!1){let e=new Ot,n=lt(["#c0392b","#2c3e50","#16a085","#8e44ad"][Math.floor(i*4)]),s=[],r=se("bw",()=>new Ws(.34,.035,6,18).rotateY(Math.PI/2));for(let D of[.52,-.52]){let G=new Ot;G.position.set(0,.36,D),Gt(r,sh,0,0,0,G),e.add(G),s.push(G)}let a=se("bar",()=>new re(.025,.025,1,6)),o=(D,G,st,U,F,Y)=>{let rt=Gt(a,n,(D+U)/2,(G+F)/2,(st+Y)/2,e),ot=Math.hypot(U-D,F-G,Y-st);rt.scale.y=ot,rt.lookAt(new I(U,F,Y).add(e.position)),rt.rotateX(Math.PI/2)};if(o(0,.36,-.52,0,.85,-.1),o(0,.85,-.1,0,.92,.42),o(0,.36,.52,0,.92,.42),o(0,.85,-.1,0,.4,.05),t)for(let D of[-.18,.18])qt(e,.14,.32,.38,lt("#d4541b"),D,.62,-.5);o(0,.85,-.1,0,.93,-.12),qt(e,.12,.05,.25,nn,0,.95,-.13),o(0,.92,.42,0,.99,.5),qt(e,.48,.035,.035,nn,0,.99,.5);let c=(D,G)=>D[Math.floor((i*9301+G*49297)%1*D.length)%D.length],l=lt(c(Kd,1)),h=lt(c(["#e8452c","#1c5fd0","#f6c400","#0f9e72"],3)),u=lt("#151515"),d=t?.55:.75,p=.97,x=-.14,g=new Ot;g.position.set(0,p,x),g.rotation.x=d,Wn(g,.36,.58,.22,h,0,.29,0);let m=new Ot;m.position.set(0,.72,.02),m.rotation.x=-d*.8,Gt(se("head",()=>new ce(.13,12,10)),l,0,0,0,m),Gt(se("helm",()=>new ce(.15,12,8,0,Math.PI*2,0,Math.PI/2)),lt("#ffffff"),0,.04,0,m),g.add(m),e.add(g);let f=se("limb",()=>new re(.5,.5,1,8)),v=(D,G)=>{let st=Gt(f,D,0,0,0,e);return st.userData.w=G,st},y=new I(0,1,0),w=new I,R=(D,G,st)=>{w.subVectors(st,G);let U=w.length()||.001;D.position.addVectors(G,st).multiplyScalar(.5),D.quaternion.setFromUnitVectors(y,w.divideScalar(U)),D.scale.set(D.userData.w,U,D.userData.w)},A=new I,E=(D,G,st,U)=>{w.subVectors(G,D);let F=Math.min(w.length(),2*st-.001),Y=Math.sqrt(st*st-F*F/4);return A.set(0,-w.z,w.y).normalize(),A.z<0&&A.negate(),U.copy(D).addScaledVector(w,.5).addScaledVector(A,Y)},L=[-1,1].map(D=>({sx:D,hip:new I(D*.1,p,x),knee:new I,foot:new I,thigh:v(u,.14),shin:v(l,.11),shoe:qt(e,.1,.08,.24,nn,0,0,0),crank:v(Jd,.03),shoulder:new I(D*.19,p+.52*Math.cos(d),x+.52*Math.sin(d)),hand:new I,arm:v(h,.1),palm:Gt(se("hand",()=>new ce(.06,6,5)),l,0,0,0,e)})),M=new I(0,.4,.05),S=(D,G,st)=>{for(let[U,F]of L.entries()){let Y=D+U*Math.PI;F.foot.set(F.sx*.13,M.y-.17*Math.sin(Y),M.z+.17*Math.cos(Y)),E(F.hip,F.foot,.44,F.knee),R(F.thigh,F.hip,F.knee),R(F.shin,F.knee,F.foot),F.shoe.position.set(F.foot.x,F.foot.y+.02,F.foot.z+.04),R(F.crank,M.clone().setX(F.sx*.08),F.foot),G&&F.sx<0?F.hand.set(F.shoulder.x-.3,F.shoulder.y+.18+Math.sin(st*12)*.04,F.shoulder.z+.2):F.hand.set(F.sx*.21,.99,.5),R(F.arm,F.shoulder,F.hand),F.palm.position.copy(F.hand)}};return S(i*6,!1,0),e.userData.wheels=s,e.userData.wheelR=.34,e.userData.animate=(D,G,st)=>{for(let U of s)U.rotation.x+=D.v*G/.34;D.pedal=(D.pedal??i*6)+G*D.v*1.6,S(D.pedal,D.waveT>0,st)},e}function li(i){let t=[],e=[],n=[],s=[],r=i.some(o=>o[4]!==void 0);for(let[o,c,l,h,u=1]of i){let d=new Yt(o,c,l).applyMatrix4(h),p=t.length/3;if(t.push(...d.attributes.position.array),e.push(...d.attributes.normal.array),r)for(let x=0;x<d.attributes.position.count;x++)n.push(u,u,u);for(let x of d.index.array)s.push(x+p);d.dispose()}let a=new oe;return a.setAttribute("position",new Bt(t,3)),a.setAttribute("normal",new Bt(e,3)),r&&a.setAttribute("color",new Bt(n,3)),a.setIndex(s),a}function oh(i=!1){let t=se("gate"+i,()=>{let n=(o,c,l,h=0)=>new zt().makeRotationZ(h).setPosition(o,c,l),s=[];for(let o=0;o<5;o++)s.push([3.4,.09,.06,n(1.7,.3+o*.25,0)]);s.push([3.6,.09,.06,n(1.7,.8,0,Math.atan2(1,3.4))]),s.push([.1,1.2,.08,n(.05,.8,0)]),s.push([.1,1.2,.08,n(3.35,.8,0)]);let r=new zt().makeRotationY(i?-1.45:0).setPosition(-1.7,0,0),a=s.map(([o,c,l,h])=>[o,c,l,r.clone().multiply(h)]);return a.push([.2,1.5,.2,n(-1.8,.75,0)],[.2,1.5,.2,n(1.8,.75,0)]),a.push([.26,.07,.26,n(-1.8,1.53,0)],[.26,.07,.26,n(1.8,1.53,0)],[.16,.06,.1,n(1.66,1.05,0)]),li(a)}),e=new gt(t,lt("#8f7e63"));return e.castShadow=!0,e}var ih=!1,Qd=i=>ih=i,jd=!1,tf=i=>jd=i;function ef(i,t){switch(i.kind){case"sheep":return Lv(t.sheepFace,i.lamb);case"cow":return Iv(i.breed||t.cowBreed);case"dog":return To();case"person":return Qs({style:i.style,seed:i.seed});case"npc":return i.type==="tractor"||i.type==="tractorTrailer"?ah(i.color,{trailer:i.type==="tractorTrailer"}):i.type==="quad"?Pv():i.type==="bike"?Uv(i.seed,i.touring):i.type==="horse"?Dv(i.seed):Ks(i.type,i.color);default:return new Ot}}var nf={},sn=(i,t)=>nf[i]||(nf[i]=t());function sf(i,t=1){let e=new Ot,n=lt(i),s=new gt(sn("bBody",()=>new ce(.08,8,6).scale(1,.85,1.6)),n);s.position.y=.1;let r=new gt(sn("bHead",()=>new ce(.05,8,6)),n);r.position.set(0,.16,.11);let a=new gt(sn("bBeak",()=>new Xi(.016,.06,5).rotateX(Math.PI/2)),lt("#3a3020"));a.position.set(0,.155,.17);let o=new gt(sn("bTail",()=>new Yt(.06,.01,.11)),n);o.position.set(0,.12,-.15),o.rotation.x=-.3,e.add(s,r,a,o);let c=[];for(let l of[-1,1]){let h=new Ot;h.position.set(l*.06,.13,0);let u=new gt(sn("bWing",()=>new Yt(.16,.01,.1).translate(.08,0,0)),n);u.scale.x=l,h.add(u),h.rotation.z=l*-1.2,e.add(h),c.push(h)}return e.scale.setScalar(t),{g:e,wings:c,head:r}}function Nv(){let i=new Ot,t=lt("#8a7158"),e=new gt(sn("rBody",()=>new ce(.13,10,8).scale(1,.95,1.35)),t);e.position.y=.13;let n=new gt(sn("rHead",()=>new ce(.075,8,6).scale(1,1,1.2)),t);n.position.set(0,.24,.15);let s=new gt(sn("rTail",()=>new ce(.04,6,4)),lt("#f2efe6"));s.position.set(0,.16,-.18),i.add(e,n,s);for(let r of[-.03,.03]){let a=new gt(sn("rEar",()=>new zs(.018,.12,3,6)),t);a.position.set(r,.35,.12),a.rotation.x=-.35,i.add(a)}return{g:i,head:n}}function Ov(){let i=new Ot,t=lt("#a5552a"),e=new gt(sn("pBody",()=>new ce(.16,10,8).scale(.85,.85,1.45)),t);e.position.y=.32;let n=new gt(sn("pNeck",()=>new re(.045,.06,.18,6)),lt("#1f4a3a"));n.position.set(0,.45,.17),n.rotation.x=.5;let s=new gt(sn("pHead",()=>new ce(.055,8,6)),lt("#1f4a3a"));s.position.set(0,.54,.23);let r=new gt(sn("pWattle",()=>new ce(.03,6,4)),lt("#c42020"));r.position.set(0,.54,.26);let a=new gt(sn("pCollar",()=>new Ws(.05,.012,4,10).rotateX(Math.PI/2)),lt("#f0f0f0"));a.position.set(0,.43,.15);let o=new gt(sn("pTail",()=>new Yt(.05,.02,.5).translate(0,0,-.25)),lt("#8a6a40"));o.position.set(0,.36,-.18),o.rotation.x=-.25,i.add(e,n,s,r,a,o);let c=[];for(let l of[-.05,.05]){let h=new Ot;h.position.set(l,.24,.02);let u=new gt(sn("pLeg",()=>new re(.01,.01,.24,4).translate(0,-.12,0)),lt("#8a7a60"));h.add(u),i.add(h),c.push(h)}return{g:i,legs:c,head:s}}function rf(i,t,e,n,s){let r=new fe(i.seed+4242),a={},o=[],c=[],l=i.village?i.village.s0-20:i.length-60,h=(f,v,y)=>{i.toWorld(f,v,a);let w=new I(a.x,0,a.z);return i.toWorld(f,y,a),new I(a.x,0,a.z).sub(w).normalize()},u=(f,v,y,w,R)=>{f.g.position.set(v,y,w),f.g.rotation.y=R,f.home=new I(v,y,w),f.yaw=R,f.state=0,f.t=r.range(0,10),e.add(f.g),o.push(f)},d=f=>Math.atan2(f.x,f.z),p=t.id==="scotland"?["#6a5a48","#5a5048"]:["#7a5a3a","#6b5440","#8a6a48","#59606a"];for(let f=40;f<l;f+=r.range(70,140)){let v=Math.round(f),y=r.chance(.5)?1:-1,w=y>0?i.wL[v]:i.wR[v],R=y>0?i.bL[v]:i.bR[v];if(r.chance(.6)){let A=r.int(3,6),E=r.pick(p),L=h(f,0,y);for(let M=0;M<A;M++){let S=f+r.range(-2,2),D=y*r.range(Math.max(w,R-.9),R+.2);i.toWorld(S,D,a);let G=sf(E,r.range(.9,1.1));G.kind="bird",G.trigger=13,G.dir=L.clone().applyAxisAngle(new I(0,1,0),r.range(-.8,.8)),G.speed=r.range(.8,1.2),u(G,a.x,a.y+.02,a.z,r.range(0,Math.PI*2))}}if(r.chance(t.id==="scotland"?.2:.4)){let A=r.chance(.3)?2:1,E=h(f,0,y);for(let L=0;L<A;L++){let M=f+r.range(8,14)+L*1.5,S=Math.round(M),D=y>0?i.bL[S]:i.bR[S],G=y>0?i.wL[S]:i.wR[S];i.toWorld(M,y*r.range(Math.min(G+.3,D),D),a);let st=Nv();st.kind="rabbit",st.trigger=11,st.dir=E.clone().applyAxisAngle(new I(0,1,0),r.range(-.5,.5)),u(st,a.x,a.y,a.z,d(st.dir)+Math.PI+r.range(-1,1))}}}let x=t.id==="england"?4:t.id==="wales"?2:1;for(let f=0;f<x;f++){let v=r.range(120,l-40),y=Math.round(v),w=r.chance(.5)?1:-1,R=w>0?i.bL[y]:i.bR[y],A=w>0?i.bR[y]:i.bL[y];i.toWorld(v,w*(R-.2),a);let E=Ov();E.kind="pheasant",E.trigger=26,E.dir=h(v,w,-w),E.run=R+A+.6,u(E,a.x,a.y,a.z,d(E.dir))}for(let[f,v,y]of n){if(!r.chance(.4))continue;let w=r.int(1,3);for(let R=0;R<w;R++){let A=sf("#18181c",1.6);A.kind="crow",A.trigger=20,A.dir=new I(r.range(-1,1),0,r.range(-1,1)).normalize(),A.speed=r.range(.8,1.1),u(A,f+R*.35,v-.02,y,r.range(0,Math.PI*2))}}let g=new I;return{update:(f,v)=>{for(let y of o){y.t+=f;let w=v.position.distanceTo(y.g.position);if(y.state===0){y.head&&(y.head.position.y+=Math.sin(y.t*(y.kind==="rabbit"?2:6))*8e-4),w<y.trigger&&(y.state=1,y.t=0,c.includes(y.kind)||c.push(y.kind));continue}if(y.state===1){let R=y.t;if(y.kind==="bird"||y.kind==="crow"){let A=y.speed*(y.kind==="crow"?.8:1);g.copy(y.dir).multiplyScalar((4*R+2*R*R)*A),g.y=(2.4*R+1.1*R*R)*A,y.g.position.copy(y.home).add(g),y.g.rotation.y=d(y.dir);let E=Math.sin(R*(y.kind==="crow"?22:40))*.9;y.wings[0].rotation.z=E,y.wings[1].rotation.z=-E,R>4&&(y.g.visible=!1,y.state=2)}else if(y.kind==="rabbit"){let A=Math.min(R,1.4),E=y.home.clone().addScaledVector(y.dir,A*3.2);E.y=s(E.x,E.z)+(R<1.4?Math.abs(Math.sin(R*9))*.22:0),y.g.position.copy(E),y.g.rotation.y=d(y.dir),R>1.4&&(y.state=2)}else{let A=Math.min(R,y.run/3.4),E=y.home.clone().addScaledVector(y.dir,A*3.4);E.y=y.home.y,y.g.position.copy(E);let L=R<y.run/3.4?Math.sin(R*24)*.6:0;y.legs[0].rotation.x=L,y.legs[1].rotation.x=-L,R>y.run/3.4+.5&&(y.state=2)}continue}w>90&&y.t>20&&(y.state=0,y.t=0,y.g.visible=!0,y.g.position.copy(y.home),y.g.rotation.y=y.yaw,y.wings&&y.wings.forEach((R,A)=>R.rotation.z=A?-1.2:1.2))}},events:c,count:o.length}}var zr;function kv(){if(zr)return zr;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=new fe(9407);function n(a,o,c,l,h,u){t.save(),t.translate(a,o),t.rotate(c),t.fillStyle=u,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-h*.53,0,-h),t.quadraticCurveTo(-l,-h*.47,0,0),t.fill(),t.restore()}function s(a,o,c,l,h,u){t.beginPath(),t.strokeStyle=u,t.lineWidth=h,t.moveTo(a,o),t.quadraticCurveTo(a,l+(o-l)*.5,c,l),t.stroke()}function r(a,o,c,l){t.fillStyle=l,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512+256,Math.floor(a/2)*512+500),a===0)for(let o=0;o<13;o++){let c=e.range(-.96,.96),l=e.range(220,400),h=Math.sin(c)*l*.6,u=-Math.cos(c)*l;s(0,0,h,u,6,"#796541");for(let d=0;d<15;d++){let p=.24+.05*d;n(h*p*p,u*p,c+e.range(.45,1.3)*(d%2?1:-1),e.range(25,55),e.range(45,83),e.pick(["#638839","#809d40","#456932","#a7b957","#477533","#77963e"]))}}else{for(let o=0;o<135;o++){let c=e.range(-175,175);n(c,0,e.range(-.5,.5),e.range(4,14),e.range(60,a===1?425:156),e.pick(["#a9b74c","#91a63d","#5b7930","#667c30","#d7c871"]))}if(a===2)for(let o=0;o<5;o++){let c=o*67-140,l=e.range(-455,-250),h=e.range(-33,33);s(c,0,c+h,l,6,"#889e43");for(let u=0;u<14;u++){let d=l+u*10,p=c+h*(d/l)**2+(u%2?-1:1)*(6+u*.75),x=6+u*.85;r(p,d,x,e.pick(["#de75ac","#ea8bcd","#bf579d","#f7afd7"])),r(p,d+x*.55,x*.48,"#943c7e")}}else if(a===3)for(let o=0;o<8;o++){let c=e.range(-160,160),l=e.range(-385,-180);s(c*.7,0,c,l,4,"#98a54e");for(let h=-3;h<=3;h++){let u=l-53+Math.abs(h)*6;s(c,l,c+h*17,u,2,"#c4c77b");for(let d=0;d<6;d++)r(c+h*17+e.range(-9,9),u+e.range(-6,6),e.range(4,8),"#fff9d8")}}}t.restore()}return zr=new Bs(i),zr.colorSpace=Ee,zr}function af(i,t,e,n){let s=new fe(i.seed+841),r=zn(i.seed+53),a={value:0},o=new ee({map:kv(),alphaTest:.47,side:en,vertexColors:!0});o.onBeforeCompile=g=>{g.uniforms.breeze=a,g.vertexShader=`uniform float breeze;
`+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float tip = fract(uv.y * 2.0);
      transformed.x += tip * tip * (.028*sin(breeze*2.3+position.z*1.3) + .043*sin(breeze*1.7+position.x*.71+position.z*.45));
    `)};let c=new Gs(1,0),l=new ee({map:bo("devon"),flatShading:!0}),h=new It(16777215),u=new It,d=new Ae,p=[],x=48;for(let g=0;g<i.village.s0;g+=x){let R=function(E,L,M,S,D,G,st,U){let F=Math.sign(M),Y=ht=>F>0?i.leftBound(ht):i.rightBound(ht),rt=Math.abs(M)-Y(L);function ot(ht){let bt=ht*D*.5;if(Math.abs(M)<1)return i.toWorld(L-bt*Math.sin(st),M+bt*Math.cos(st));let St=L+bt*Math.cos(st*.56),Rt=Math.max(-.12,rt+bt*Math.sin(st)*.42);return i.toWorld(St,F*(Y(St)+Rt))}let tt=ot(-1),dt=ot(1),et=f.length/3,pt=E%2*.5,K=E>1?0:.5;f.push(tt.x,tt.y+S,tt.z,dt.x,dt.y+S,dt.z,dt.x,dt.y+S+G,dt.z,tt.x,tt.y+S+G,tt.z),v.push(pt+.004,K+.004,pt+.496,K+.004,pt+.496,K+.496,pt+.004,K+.496),w.push(et,et+1,et+2,et,et+2,et+3);for(let ht of[.38,.38,1,1])y.push(U*ht,U*ht,U*ht)},m=[],f=[],v=[],y=[],w=[];for(let E=g;E<Math.min(g+x,i.village.s0);E++){for(let L of[-1,1]){let M=L>0?i.tL:i.tR,S=L>0?i.gapL:i.gapR;if(M[E]!==Ze||M[E+1]!==Ze||S[E]||S[E+1])continue;let D=Y=>L>0?i.leftBound(Y):i.rightBound(Y),G=Y=>L>0?i.leftEdge(Y):i.rightEdge(Y),st=n(L,E),U=D(E),F=r(E/5+L*63);if(s.chance(e?.54:.86)){let Y=Math.max(0,D(E-1)-U,D(E+1)-U),rt=i.toWorld(E,L*(U+s.range(.94,1.25)+.5*Y));m.push({p:rt,y:st*s.range(.79,1.01),size:s.range(.44,.82),tint:s.pick(["#648037","#56783a","#77933d","#466636","#718c3c"])})}for(let Y=0;Y<(e?2:4);Y++){let rt=E+s.next(),ot=s.range(-1.25,1.25),tt=.65*G(rt)+.35*D(rt),dt=s.range(.23,.51);if(R(1,rt,L*tt,-.014,dt*1.55,dt,ot,1.25),F>-.13&&s.chance(.48)){let pt=F>.47;R(pt?2:3,rt,L*(tt+.05),.01,s.range(.38,.63),pt?s.range(.76,1.37):s.range(.47,.87),ot,1.65)}let et=Y===0;R(0,rt,L*(D(rt)+(et?.41:.055)),et?st-.38:s.range(.05,st*.79),s.range(.54,1.05),s.range(.59,1.14),ot,et?1.12:.84)}}i.grass[E]&&i.grass[E+1]&&s.chance(.8)&&R(1,E+.45,s.range(-.09,.09),.044,.32,s.range(.075,.16),s.range(-1,1),1)}let A={mid:g+x/2};if(m.length){let E=new Ne(c,l,m.length);m.forEach(({p:L,y:M,size:S,tint:D},G)=>{d.position.set(L.x,L.y+M,L.z),d.rotation.set(s.next(),s.next(),s.next()),d.scale.set(S,S*.86,S*1.25),d.updateMatrix(),E.setMatrixAt(G,d.matrix),E.setColorAt(G,u.set(D).lerp(h,.86).multiplyScalar(s.range(1.07,1.75)))}),E.receiveShadow=E.castShadow=!0,A.crown=E,t.add(E)}if(f.length){let E=new oe;E.setAttribute("position",new Bt(f,3)),E.setAttribute("uv",new Bt(v,2)),E.setAttribute("color",new Bt(y,3)),E.setIndex(w),E.computeVertexNormals();let L=new gt(E,o);L.receiveShadow=!0,A.near=L,t.add(L)}p.push(A)}return(g,m,f)=>{a.value+=g;for(let v of p){let y=Math.abs(f-v.mid);v.near&&(v.near.visible=y<(e?61:98)),v.crown&&(v.crown.visible=y<210)}}}var of=120;function is(i,t,e,n,{flip:s=!1,include:r=null,colors:a=!1,caps:o=!1}={}){let c=[],l=[],h=[],u=[],d={},p=0,x=[];for(let m=t;m<=e;m++){let f=n(m);p=f.length,x.push(m);let v=m*i.step;for(let y of f)i.toWorld(v,y.d,d),c.push(d.x,d.y+y.h,d.z),l.push(y.u,y.v),a&&h.push(y.c[0],y.c[1],y.c[2])}for(let m=0;m<x.length-1;m++)if(!(r&&!(r(x[m])&&r(x[m+1]))))for(let f=0;f<p-1;f++){let v=m*p+f,y=(m+1)*p+f,w=m*p+f+1,R=(m+1)*p+f+1;s?u.push(v,w,y,w,R,y):u.push(v,y,w,w,y,R)}if(o&&r){let m=f=>f>=0&&f<x.length-1&&r(x[f])&&r(x[f+1]);for(let f=0;f<x.length;f++){let v=m(f)&&!m(f-1),y=m(f-1)&&!m(f);if(!(!v&&!y))for(let w of[!1,!0]){let R=c.length/3;for(let A=0;A<p;A++){let E=f*p+A;c.push(c[E*3],c[E*3+1],c[E*3+2]),l.push((c[E*3]+c[E*3+2])*.6,c[E*3+1]*.6),a&&h.push(h[E*3]*.8,h[E*3+1]*.8,h[E*3+2]*.8)}for(let A=1;A<p-1;A++)w?u.push(R,R+A+1,R+A):u.push(R,R+A,R+A+1)}}}if(!u.length)return null;let g=new oe;return g.setAttribute("position",new Bt(c,3)),g.setAttribute("uv",new Bt(l,2)),a&&g.setAttribute("color",new Bt(h,3)),g.setIndex(u),g.computeVertexNormals(),g}function Ao(i,t){for(let e=0;e<i.n-1;e+=of)t(e,Math.min(i.n-1,e+of))}var Oe=i=>{let t=new It(i);return[t.r,t.g,t.b]},hi=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Xn=(i,t,e)=>[pe(i[0],t[0],e),pe(i[1],t[1],e),pe(i[2],t[2],e)];function cf(i,t,e){let n=new Ot;e.add(n);let s=new fe(i.seed+5),r=zn(i.seed+3),a=t.terrain,o=[],c=(k,q,{cast:W=!1,receive:X=!0}={})=>{if(!k)return null;let T=k.isObject3D?k:new gt(k,q);return T.castShadow=W,T.receiveShadow=X,n.add(T),T},l=new ee({map:Mo(t.id==="scotland"?-6:0),vertexColors:!0}),h=Oe(t.id==="england"?"#8a8270":"#7f8073"),u=Oe("#ffffff"),d=k=>{let q=k*i.step,W=i.wL[k],X=i.wR[k],T=i.hw[k],H=i.grass[k]?.86:1,B=[-X,-X+.35,-T*.45,0,T*.45,W-.35,W],z=[-.03,0,.012,.018,.012,0,-.03],P=hi(h,.92+.16*r(q/2.3+40)),V=hi(h,.92+.16*r(q/2.3+90)),$=[V,Xn(V,u,.7),u,hi(u,H),u,Xn(P,u,.7),P];if(r(q/13+300)>.45){let b=r(q/41+700)>0;for(let _=0;_<7;_++)(b?_>=2:_<=4)&&($[_]=hi($[_],.78))}return B.map((b,_)=>({d:b,h:z[_],u:b/3.2,v:q/3.2,c:$[_]}))};Ao(i,(k,q)=>c(is(i,k,q,d,{colors:!0}),l));let p=new ee({map:Br(88,34,32)});Ao(i,(k,q)=>c(is(i,k,q,W=>{let X=W*i.step,T=.22+.06*r(X/7);return[{d:-T-.08,h:.019,u:0,v:X/2},{d:-T*.4,h:.05,u:.4,v:X/2},{d:T*.4,h:.05,u:.6,v:X/2},{d:T+.08,h:.019,u:1,v:X/2}]},{include:W=>i.grass[W]===1}),p));let x=t.id==="scotland"?Br(70,30,30):t.id==="wales"?Br(95,34,30):Br(92,40,33),g=new ee({map:x,vertexColors:!0}),m=k=>q=>{let W=q*i.step,X=k>0?i.wL[q]:i.wR[q],T=k>0?i.bL[q]:i.bR[q],H=k>0?i.tL[q]:i.tR[q],B;if(H===ji)B=[[X,-.03],[X+.2,0],[T-.3,-.06],[T+.5,-.6],[T+1.3,-.55],[T+3.5,-.42]];else{let $=H===Ze?.18:.06;B=[[X,-.03],[X+.15,.02],[(X+T)/2+.05,.05],[T-.08,$],[T+.5,$],[T+2.6,-.42]]}let z=t.id==="scotland"||t.id==="wales"&&H===ji,P=Oe(z?t.id==="scotland"?"#c2b98a":"#d6dcb0":"#ffffff"),V=Oe(z?t.id==="scotland"?"#9e8c64":"#b3b48a":H===Ze?"#9a9a8a":"#d8d8d0");return B.map(([$,b],_)=>({d:$*k,h:b,u:$*k/2,v:W/2,c:_>=3?V:P}))};for(let k of[1,-1])Ao(i,(q,W)=>c(is(i,q,W,m(k),{flip:k<0,colors:!0}),g));Hv(i,t,n,s);let f=new ee({map:bo(t.id==="england"?"devon":t.id==="wales"?"gorse":"heather"),vertexColors:!0}),v=zn(i.seed+71),y=(k,q)=>{let W=k*1e3,X=v(q/19+W+200);return(k>0?i.hL[q]:i.hR[q])*(.92+.16*v(q/3+W)+.14*X+.12*Math.max(0,v(q/6+W+400)-.4))};if(t.id==="england"){let k=window.matchMedia?.("(pointer: coarse)").matches||new URLSearchParams(location.search).get("quality")==="low";o.push(af(i,n,k,y))}let w=k=>q=>{let W=q*i.step,X=k>0?i.bL[q]:i.bR[q],T=k*1e3,H=y(k,q),B=v(W/2.1+T+50),z=v(W/1.7+T+90),P=.85+.25*(.5+.5*v(W/23+T+7)),V=t.id==="england"?[P*1.24,P*1.11,P*.95]:[P,P*(1+.06*B),P*.95],$=hi(V,.75),b=W/1.7;return[{d:X-.12,h:-.12,u:b,v:0,c:$},{d:X+.04+B*.1,h:H*.3,u:b,v:.5,c:$},{d:X+.08+z*.16,h:H*.72,u:b,v:1.2,c:V},{d:X+.32+B*.1,h:H*.97,u:b,v:1.65,c:V},{d:X+.95,h:H*(1.03+z*.06+.04*v(W/19+T+200)),u:b,v:1.95,c:hi(V,1.08)},{d:X+1.7,h:H*.92,u:b,v:1.7,c:V},{d:X+2.3,h:-.45,u:b,v:.4,c:$}].map(O=>({...O,d:O.d*k}))},R=new ee({map:Zl(t.id==="england"?"grey":"slate"),vertexColors:!0}),A=k=>q=>{let W=q*i.step,X=k>0?i.bL[q]:i.bR[q],T=(k>0?i.hL[q]:i.hR[q])*(.95+.06*v(W/1.3+k*300)+.1*v(W/23+k*500)),H=W/2.2,B=.9+.14*v(W/31+k*800),z=[B,B,B*.98],P=.13+.07*Math.abs(v(W/.45+k*60)),V=.04*v(W/5+k*150);return[{d:X-.02,h:-.15,u:H,v:0},{d:X+.03+V,h:T*.5,u:H,v:.45},{d:X+.07,h:T,u:H,v:.9},{d:X+.1,h:T+P,u:H,v:1},{d:X+.5,h:T+P,u:H,v:1},{d:X+.53,h:T,u:H,v:.9},{d:X+.62,h:-.15,u:H,v:0}].map(b=>({...b,d:b.d*k,c:z}))};for(let k of[1,-1]){let q=k>0?i.tL:i.tR,W=k>0?i.gapL:i.gapR;Ao(i,(X,T)=>{c(is(i,X,T,w(k),{flip:k<0,colors:!0,caps:!0,include:H=>q[H]===Ze&&!W[H]}),f,{cast:!0}),c(is(i,X,T,A(k),{flip:k<0,colors:!0,caps:!0,include:H=>q[H]===Gn&&!W[H]}),R,{cast:!0})})}{let k=[],q=[],W={};for(let X of[1,-1]){let T=X>0?i.tL:i.tR,H=null;for(let B=0;B<i.n;B+=3){if(T[B]!==Qi){H=null;continue}let z=X>0?i.bL[B]:i.bR[B];i.toWorld(B,X*(z+.05),W);let P=new I(W.x,W.y,W.z);if(k.push(P),H)for(let V of[.45,.8,1.1])q.push(H.x,H.y+V,H.z,P.x,P.y+V,P.z);H=P}}if(k.length){let X=new Ne(new Yt(.1,1.25,.1),lt("#7a6a52"),k.length),T=new zt;k.forEach((B,z)=>{T.makeTranslation(B.x,B.y+.55,B.z),X.setMatrixAt(z,T)}),n.add(X);let H=new oe;H.setAttribute("position",new Bt(q,3)),n.add(new Hs(H,new Wi({color:"#5d5d58"})))}}let E=Td(i.seed+99),L=i.bounds,M=(L.minY+L.maxY)/2,S=(k,q)=>{let W=Dl(E,k/a.scale,q/a.scale,4)*a.amp;return a.style!=="patchwork"&&(W+=Math.abs(Dl(E,k/(a.scale*.45)+40,q/(a.scale*.45)-20,3))*a.amp*.55),M+W},D=(k,q)=>{let W=S(k,q),X=i.nearest(k,q,3);if(!X)return W;let T=X.i,H=(X.d>0?i.bL[T]:i.bR[T])+2.5+20*De(i.village.s0-60,i.village.s0,T*i.step),B=De(H,H+55,X.dist);return pe(i.y[T]-.45,W,B)},G=a.waterLevel!=null?L.minY-2.5:null,st=Bv(t,E,M,G),U=D;{let W=Math.floor((L.minX-520)/10)*10,X=L.maxX+520,T=Math.floor((L.minZ-520)/10)*10,H=L.maxZ+520,B=Math.ceil((X-W)/10)+1,z=Math.ceil((H-T)/10)+1,P=new Float32Array(B*z*3),V=new Float32Array(B*z*3),$=new Float32Array(B*z*2),b=new Float32Array(B*z),_=0;for(let yt=0;yt<z;yt++)for(let ft=0;ft<B;ft++){let xt=W+ft*10,Pt=T+yt*10,Ut=D(xt,Pt);P[_*3]=xt,P[_*3+1]=Ut,P[_*3+2]=Pt;let ut=st(xt,Pt,Ut);V[_*3]=ut[0],V[_*3+1]=ut[1],V[_*3+2]=ut[2],b[_]=st.crop||0,$[_*2]=xt/9,$[_*2+1]=Pt/9,_++}U=(yt,ft)=>{let xt=(yt-W)/10,Pt=(ft-T)/10,Ut=Wt(Math.floor(xt),0,B-2),ut=Wt(Math.floor(Pt),0,z-2),$t=xt-Ut,Ct=Pt-ut,mt=(vt,At)=>P[((ut+At)*B+Ut+vt)*3+1];return $t+Ct<1?mt(0,0)+(mt(1,0)-mt(0,0))*$t+(mt(0,1)-mt(0,0))*Ct:mt(1,1)+(mt(0,1)-mt(1,1))*(1-$t)+(mt(1,0)-mt(1,1))*(1-Ct)};let O=new Uint32Array((B-1)*(z-1)*6),J=0;for(let yt=0;yt<z-1;yt++)for(let ft=0;ft<B-1;ft++){let xt=yt*B+ft,Pt=xt+1,Ut=xt+B,ut=Ut+1;O[J++]=xt,O[J++]=Ut,O[J++]=Pt,O[J++]=Pt,O[J++]=Ut,O[J++]=ut}let Q=new oe;Q.setAttribute("position",new ve(P,3)),Q.setAttribute("color",new ve(V,3)),Q.setAttribute("uv",new ve($,2)),Q.setIndex(new ve(O,1)),Q.setAttribute("crop",new ve(b,1)),Q.computeVertexNormals();let j=new ee({vertexColors:!0,map:Hd()});if(j.onBeforeCompile=yt=>{yt.vertexShader=yt.vertexShader.replace("#include <common>",`#include <common>
attribute float crop;
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrop = crop;
vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),yt.fragmentShader=yt.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrop;
varying vec2 vWXZ;`).replace("#include <map_fragment>",`#include <map_fragment>
float row = 0.5 + 0.5 * sin(dot(vWXZ, vec2(0.9394, -0.3429)) * 2.4);
diffuseColor.rgb *= 1.0 - smoothstep(0.5, 1.0, vCrop) * 0.2 * smoothstep(0.35, 0.75, row);`)},c(Q,j),G!=null){let yt=new $e(X-W,H-T).rotateX(-Math.PI/2);c(yt,new Hn({color:t.id==="scotland"?"#2f4b60":"#3c565c",roughness:.08,metalness:0,transparent:!0,opacity:.93}),{receive:!1}).position.set((W+X)/2,G,(T+H)/2)}}let F=[],Y=[];if(a.hedgerowTrees>0){let k={};for(let q=30;q<i.n-30;q++){if(!s.chance(a.hedgerowTrees))continue;let W=s.sign();if((W>0?i.tL[q]:i.tR[q])!==Ze)continue;let T=W>0?i.bL[q]:i.bR[q];i.toWorld(q,W*(T+2.2+s.range(0,1.2)),k),F.push({x:k.x,y:k.y,z:k.z,h:s.range(8.5,11.5),r:s.range(2.4,3.4),near:!0})}}let rt=Gv(i),ot=(k,q,W)=>{let X=i.nearest(k,q,2);if(X&&X.dist<=W)return!1;let T=(Math.min(W,12)+Un)**2;return k<rt.minX-40||k>rt.maxX+40||q<rt.minZ-40||q>rt.maxZ+40?!0:!rt.pts.some(H=>(H.x-k)**2+(H.z-q)**2<T)},tt=(k,q,W,X=1,T=0)=>{let H=L.minX-420,B=L.maxX+420,z=L.minZ-300,P=L.maxZ+300,V=0;for(let $=0;$<k*6&&V<k;$++){let b=s.range(H,B),_=s.range(z,P);for(let O=0;O<X&&V<k;O++){let J=b+s.range(-T,T),Q=_+s.range(-T,T);if(!ot(J,Q,q))continue;let j=D(J,Q);G!=null&&j<G+.6||(W(J,j,Q),V++)}}};tt(a.fieldTrees*.6,16,(k,q,W)=>F.push({x:k,y:q,z:W,h:s.range(5,9),r:s.range(2.4,4.4)})),tt(a.fieldTrees*.4,16,(k,q,W)=>F.push({x:k,y:q,z:W,h:s.range(6,10),r:s.range(2.5,4)}),12,30),tt(a.conifers,18,(k,q,W)=>Y.push({x:k,y:q,z:W,h:s.range(9,15),r:s.range(1.6,2.4)}),30,45);let dt=new re(.22,.34,1,6).translate(0,.5,0),et=new Ti(1,1),pt=new ee({color:"#ffffff"});for(let k of[F.filter(q=>q.near),F.filter(q=>!q.near)]){if(!k.length)continue;let q=k[0].near,W=new Ne(dt,lt("#5a4632"),k.length),X=new Ne(et,pt,k.length*4),T=new zt,H=new mn,B=new It,z=t.id==="scotland"?["#56703a","#6d7f3b","#4a6233"]:["#3f6a2a","#4f7a30","#36592a","#5d8236"];k.forEach((P,V)=>{T.compose(new I(P.x,P.y-.3,P.z),H,new I(1,P.h*.75,1)),W.setMatrixAt(V,T);for(let b=0;b<3;b++){let _=(b-1)*P.r*.45+s.range(-.4,.4),O=s.range(-.8,.8),J=P.r*(b===1?1:.78);T.compose(new I(P.x+_,P.y+P.h*.72+(b===1?P.r*.35:0),P.z+O),H,new I(J,J*.85,J)),X.setMatrixAt(V*4+b,T),B.set(s.pick(z)).multiplyScalar(s.range(.85,1.15)),X.setColorAt(V*4+b,B)}let $=P.r*s.range(.5,.65);T.compose(new I(P.x+s.range(-.6,.6)*P.r,P.y+P.h*.72+P.r*.8,P.z+s.range(-.6,.6)*P.r),H,new I($,$*.85,$)),X.setMatrixAt(V*4+3,T),B.set(s.pick(z)).multiplyScalar(s.range(.95,1.2)),X.setColorAt(V*4+3,B)}),W.castShadow=q,X.castShadow=q,n.add(W,X)}if(Y.length){let k=new Xi(1,1,7).translate(0,.5,0),q=new Ne(k,new ee({color:"#ffffff",flatShading:!0}),Y.length),W=new zt,X=new mn,T=new It;Y.forEach((H,B)=>{W.compose(new I(H.x,H.y-.5,H.z),X,new I(H.r,H.h,H.r)),q.setMatrixAt(B,W),T.set(s.pick(["#24402a","#2c4a30","#1f3a26"])).multiplyScalar(s.range(.85,1.15)),q.setColorAt(B,T)}),n.add(q)}if(a.bales){let k=[];tt(a.bales,25,(T,H,B)=>k.push([T,H,B]),8,40);let q=new Ne(new re(.75,.75,1.2,14).rotateZ(Math.PI/2),new ee({color:"#ffffff"}),k.length),W=new zt,X=new It;k.forEach(([T,H,B],z)=>{W.makeRotationY(s.range(0,Math.PI)),W.setPosition(T,H+.7,B),q.setMatrixAt(z,W),X.set(s.chance(.3)?"#202020":"#d4b866"),q.setColorAt(z,X)}),n.add(q)}if(t.id!=="england"){let k=[];tt(t.id==="scotland"?260:160,6,(P,V,$)=>k.push([P,V,$,s.range(.4,1.8)]),5,20);let q=new Ne(new Gs(1,0),new ee({color:"#8a877d",flatShading:!0}),k.length),W=new zt,X=new mn;k.forEach(([P,V,$,b],_)=>{X.setFromEuler(new Us(s.range(0,3),s.range(0,3),0)),W.compose(new I(P,V,$),X,new I(b,b*.6,b*.9)),q.setMatrixAt(_,W)}),n.add(q);let T=[];tt(t.id==="scotland"?380:300,5,(P,V,$)=>T.push([P,V,$]),10,18);let H=new Ne(new Ti(.8,0),new ee({color:"#ffffff",flatShading:!0}),T.length),B=new It,z=t.id==="scotland"?["#6b4e6e","#7a5b3c","#5e6b33"]:["#6f7d2c","#c9a227","#8a6a35"];T.forEach(([P,V,$],b)=>{let _=s.range(.6,1.3);W.compose(new I(P,V+.2,$),X.identity(),new I(_,_*.6,_)),H.setMatrixAt(b,W),H.setColorAt(b,B.set(s.pick(z)))}),n.add(H)}{let k=a.fieldAnimals,q=[],W=[];tt(k.sheep,30,(z,P,V)=>q.push([z,P,V]),12,26),tt(k.cow,30,(z,P,V)=>W.push([z,P,V]),8,20);let X=(z,P,V)=>new zt().makeTranslation(z,P,V),T=(z,P,V,$,b,_,O)=>{let J=$+P/2,Q=[[z,P,V,X(0,J,0)],[_,_*1.1,_*1.4,X(0,J+P*.2,V/2+_*.5),O]];for(let j of[-z*.32,z*.32])for(let yt of[-V*.36,V*.36])Q.push([b,$,b,X(j,$/2,yt),O]);return li(Q)},H=(z,P,V)=>{if(!z.length)return;let $=new Ne(P,new ee({color:"#ffffff",vertexColors:!0}),z.length),b=new zt,_=new It;z.forEach(([O,J,Q],j)=>{b.makeRotationY(s.range(0,Math.PI*2)),b.setPosition(O,J-.05,Q),$.setMatrixAt(j,b),$.setColorAt(j,_.set(s.pick(V)))}),n.add($)};H(q,T(.55,.48,.95,.38,.08,.22,t.sheepFace==="black"?.15:.45),["#e9e4d6","#efeadf","#dcd5c4"]);let B=t.cowBreed==="highland"?["#9c5228","#b0652f","#8a4a24"]:t.cowBreed==="welshblack"?["#1e1b1a"]:["#1f1f1f","#f0eee8","#2a2a2a","#e6e2d8"];H(W,T(.8,.8,1.8,.62,.15,.38,.6),B)}let K=[];if(t.features.telegraph){let k={},q=[],W=1;for(let V=20;V<i.length-30;V+=48){s.chance(.08)&&(W=-W);let $=Math.round(V),b=W>0?i.bL[$]:i.bR[$];(W>0?i.gapL[$]:i.gapR[$])||i.ppAt(V)||(i.toWorld(V,W*(b+2.2),k),q.push([k.x,k.y,k.z,k.theta]))}let X=new re(.12,.16,8.5,6).translate(0,4.25,0),T=new Ne(X,lt("#5c4a36"),q.length),H=new Ne(new Yt(1.4,.1,.1),lt("#5c4a36"),q.length),B=new zt,z=[];q.forEach(([V,$,b,_],O)=>{if(B.makeTranslation(V,$,b),T.setMatrixAt(O,B),B.makeRotationY(_),B.setPosition(V,$+8.1,b),H.setMatrixAt(O,B),O>0){let[J,Q,j,yt]=q[O-1];for(let ft of[-.6,0,.6]){let xt=J+Math.cos(yt)*ft,Pt=j-Math.sin(yt)*ft,Ut=V+Math.cos(_)*ft,ut=b-Math.sin(_)*ft,$t=xt,Ct=Q+8.15,mt=Pt;for(let vt=1;vt<=4;vt++){let At=vt/4,Dt=pe(xt,Ut,At),Ht=pe(Q,$,At)+8.15-Math.sin(At*Math.PI)*.6,ae=pe(Pt,ut,At);z.push($t,Ct,mt,Dt,Ht,ae),ft===0&&(vt===1||vt===3)&&K.push([Dt,Ht,ae]),$t=Dt,Ct=Ht,mt=ae}}}}),n.add(T,H);let P=new oe;P.setAttribute("position",new Bt(z,3)),n.add(new Hs(P,new Wi({color:"#2a2a2a"})))}{let k={};for(let W of i.gates){let X=Math.round(W.s),T=W.side>0?i.bL[X]:i.bR[X];i.toWorld(W.s,W.side*(T+.15),k);let H=oh(W.open);H.position.set(k.x,k.y,k.z),H.rotation.y=k.theta+Math.PI/2+(W.side>0?0:Math.PI),n.add(H)}i.toWorld(1.2,0,k);let q=oh(!1);q.position.set(k.x,k.y,k.z),q.rotation.y=k.theta,n.add(q)}{let k={};for(let X of i.fords){let T=new Hn({color:"#4a5c4d",roughness:.08,metalness:0,transparent:!0,opacity:.78}),H=Math.round(X.s),B=H;for(;H>0&&i.y[H-1]<X.waterY;)H--;for(;B<i.n-1&&i.y[B+1]<X.waterY;)B++;let z=is(i,H-1,B+1,_=>[-(i.bR[_]-.05),0,i.bL[_]-.05].map(O=>({d:O,h:0,u:O/4,v:_/4}))),P=z.attributes.position;for(let _=0;_<P.count;_++)P.setY(_,X.waterY);z.computeVertexNormals();let V=c(z,T,{receive:!1});V.renderOrder=2;let $=X.s0-1;i.toWorld($,i.leftBound($)-.2,k);let b=new Ot;b.position.set(k.x,k.y-.4,k.z);for(let _=0;_<8;_++){let O=new gt(new Yt(.16,.25,.05),lt(_%2?"#111111":"#f2f2f2"));O.position.y=.125+_*.25,b.add(O)}b.rotation.y=k.theta+Math.PI,n.add(b)}for(let X of i.grids){let T=is(i,Math.floor(X.s-1.6),Math.ceil(X.s+1.6),V=>{let $=i.hw[V]+.1;return[-$,$].map(b=>({d:b,h:.025,u:0,v:0}))});c(T,lt("#141414"));let H=[];for(let V=X.s-1.5;V<=X.s+1.5;V+=.2)i.toWorld(V,0,k),H.push([k.x,k.y+.05,k.z,k.theta]);let B=i.hw[Math.round(X.s)]+.1,z=new Ne(new re(.035,.035,B*2,6).rotateZ(Math.PI/2),lt("#8a8f93"),H.length),P=new zt;H.forEach(([V,$,b,_],O)=>{P.makeRotationY(_),P.setPosition(V,$,b),z.setMatrixAt(O,P)}),n.add(z)}let q=new ee({color:"#2e2d2b",polygonOffset:!0,polygonOffsetFactor:-2}),W=new eo(1,10).rotateX(-Math.PI/2);for(let X of i.potholes){i.toWorld(X.s,X.d,k);let T=new gt(W,q);T.position.set(k.x,k.y+.03,k.z),T.scale.set(X.r*1.3,1,X.r),T.rotation.y=k.theta+s.range(-.5,.5),T.receiveShadow=!0,n.add(T)}for(let X of i.markings){let T=Math.round(X.s);i.toWorld(X.s,i.hw[T]*.48,k);let H=new gt(new $e(1.15,2.6).rotateX(-Math.PI/2),new ee({map:zd(X.text),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3}));H.position.set(k.x,k.y+.035,k.z),H.rotation.y=k.theta+Math.PI,H.receiveShadow=!0,n.add(H)}}{let k={},q=lt("#9a9a9a");for(let W of i.signs){let X=Wt(Math.round(W.s),0,i.n-1),{rect:T,w:H,h:B}=po(W.kind),z=W.side>0?i.wL[X]:i.wR[X];i.toWorld(W.s,W.side*(z+Nl+H/2),k);let P=new Ot;P.position.set(k.x,k.y,k.z),P.rotation.y=k.theta+Math.PI;let V=Vd(W.kind,t),$=T?2.3:2.4,b=new ee({map:V,transparent:!T,alphaTest:.3}),_=new gt(new $e(H,B),b);if(_.position.y=$-B/2,_.castShadow=!0,P.add(_),W.kind==="pp"){let J=_.clone();J.rotation.y=Math.PI,J.position.z=-.03,P.add(J)}else{let J=T?lt("#7c7f82"):new ee({map:V,color:"#000000",emissive:"#5d6064",transparent:!0,alphaTest:.3}),Q=new gt(new $e(H,B),J);Q.rotation.y=Math.PI,Q.position.set(0,$-B/2,-.02),P.add(Q)}let O=T?[-H*.35,H*.35]:[0];for(let J of O){let Q=new gt(new re(.04,.04,$-.1,6),q);Q.position.set(J,($-.1)/2,-.05),Q.castShadow=!0,P.add(Q)}n.add(P)}}let ht=Vv(i,t,n,s,U,rt,G);if(o.push(ht.update),Fv(i,t,n),a.mountains){let k=a.mountains,q=(L.minX+L.maxX)/2,W=(L.minZ+L.maxZ)/2,X=Math.hypot(L.maxX-L.minX,L.maxZ-L.minZ)/2+700,T=new It(t.sky.fog);for(let H=0;H<k.count;H++){let B=H/k.count*Math.PI*2+s.range(-.15,.15),z=s.range(k.h[0],k.h[1]),P=z*s.range(1.3,1.9),V=new Xi(P,z,11,6),$=V.attributes.position;for(let J=0;J<$.count;J++){let Q=$.getX(J),j=$.getY(J),yt=$.getZ(J),ft=E(Q/120+H*10,yt/120)*.22+E(Q/40,yt/40+H)*.08,xt=(j+z/2)/z;$.setXYZ(J,Q*(1+ft),j+ft*z*.25*(1-xt),yt*(1+ft))}V.computeVertexNormals();let b=new It(k.color).lerp(T,.45+s.range(0,.2)),_=new gt(V,new ee({color:b,flatShading:!0,fog:!1})),O=X+P*1.25+s.range(0,500);_.position.set(q+Math.cos(B)*O,M+z/2-60,W+Math.sin(B)*O),n.add(_)}}let bt=zv(t);e.add(bt),o.push((k,q)=>bt.position.copy(q.position));let St=new Ot;{let k=t.weather==="drizzle"?26:16;for(let q=0;q<k;q++){let W=wo(q%3),X=new Fn({map:W,fog:!1,transparent:!0,opacity:t.weather==="drizzle"?.9:.75,depthWrite:!1,color:t.sky.cloud||(t.weather==="mist"?"#ffe9d0":"#ffffff")}),T=new ci(X),H=s.range(0,Math.PI*2),B=s.range(700,1700);T.position.set(Math.cos(H)*B,s.range(220,420),Math.sin(H)*B),T.scale.set(s.range(380,650),s.range(140,220),1),St.add(T)}for(let q=0;q<10;q++){let W=new Fn({map:wo(3),fog:!1,transparent:!0,opacity:.3,depthWrite:!1,color:t.sky.cloud||"#ffffff"}),X=new ci(W),T=s.range(0,Math.PI*2),H=s.range(900,1900);X.position.set(Math.cos(T)*H,s.range(520,680),Math.sin(T)*H),X.scale.set(s.range(700,1100),s.range(70,120),1),St.add(X)}e.add(St),o.push((q,W)=>{St.position.set(W.position.x,0,W.position.z),St.rotation.y+=q*.002})}if(t.weather==="drizzle"){let q=new Float32Array(8400),W=[];for(let B=0;B<1400;B++)W.push([s.range(-25,25),s.range(-8,18),s.range(-25,25)]);let X=new oe;X.setAttribute("position",new ve(q,3));let T=new Float32Array(1400*6);for(let B=0;B<1400;B++){let z=s.range(.55,1);T.set([z,z,z,z*.6,z*.6,z*.6],B*6)}X.setAttribute("color",new ve(T,3));let H=new Hs(X,new Wi({color:"#d4dde2",vertexColors:!0,transparent:!0,opacity:.38}));H.frustumCulled=!1,e.add(H),o.push((B,z)=>{H.position.copy(z.position);for(let P=0;P<1400;P++){let V=W[P];V[1]-=B*11,V[0]-=B*2.2,V[1]<-8&&(V[1]=18,V[0]=s.range(-25,25),V[2]=s.range(-25,25)),q.set([V[0],V[1],V[2],V[0]+.14,V[1]+.7,V[2]],P*6)}X.attributes.position.needsUpdate=!0})}if(t.weather==="mist"){let k=new Ot,q=[];for(let W=0;W<14;W++){let X=new ci(new Fn({map:wo(3),transparent:!0,opacity:.22,depthWrite:!1,color:t.sky.cloud||"#f1ece4"})),T=W/14*Math.PI*2+s.range(-.2,.2);q.push({sp:X,a:T,r:s.range(60,170),y:s.range(1,6)}),X.scale.set(s.range(90,160),s.range(10,18),1),k.add(X)}e.add(k),o.push((W,X)=>{for(let T of q){T.a+=W*.004;let H=X.position.x+Math.cos(T.a)*T.r,B=X.position.z+Math.sin(T.a)*T.r;T.sp.position.set(H,D(H,B)+T.y,B)}})}let Rt=rf(i,t,n,K,D);return o.push(Rt.update),{root:n,terrainHeight:D,waterY:G,critterEvents:Rt.events,village:ht.state,update(k,q,W){for(let X of o)X(k,q,W)}}}function Fv(i,t,e){let n=new fe(i.seed+7171),s={},r=new zt,a=[],o=i.village?i.village.s0-10:i.length;for(let l=30;l<o;l+=36){let h=Math.round(l);for(let u of[1,-1]){let d=u>0?i.tL[h]:i.tR[h];if(d!==ji&&d!==Qi)continue;let p=u>0?i.wL[h]:i.wR[h];(u>0?i.bL[h]:i.bR[h])-p<.5||i.ppAt(l)||(i.toWorld(l,u*(p+.4),s),a.push([s.x,s.y,s.z,s.theta,u]))}}if(a.length){let l=new Ne(new Yt(.1,1,.1).translate(0,.5,0),lt("#f2f2ee"),a.length),h=new Ne(new Yt(.11,.16,.11).translate(0,.86,0),lt("#1a1a1a"),a.length),u=new Ne(new Yt(.06,.12,.02).translate(0,.86,.06),new ee({emissive:"#331111"}),a.length*2),d=new It;a.forEach(([p,x,g,m,f],v)=>{r.makeRotationY(m),r.setPosition(p,x,g),l.setMatrixAt(v,r),h.setMatrixAt(v,r);for(let y of[0,1]){r.makeRotationY(m+(y?0:Math.PI)),r.setPosition(p,x,g),u.setMatrixAt(v*2+y,r);let w=f>0?y===0:y===1;u.setColorAt(v*2+y,d.set(w?"#d01818":"#f4f4f4"))}});for(let p of[l,h,u])p.castShadow=!0,e.add(p)}let c=t.village;for(let l=1;;l++){let h=i.length-l*1609;if(h<40)break;let u=Math.round(h),d=1,p=i.wL[u],x=i.bL[u];i.toWorld(h,d*Math.min(p+.45,x-.1),s);let g=new Ot;g.position.set(s.x,s.y-.1,s.z),g.rotation.y=s.theta-Math.PI/2+.5;let m=new gt(new Yt(.42,.75,.24),lt("#b9b3a6"));m.position.y=.37;let f=new gt(new re(.21,.21,.24,12,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2),lt("#b9b3a6"));f.position.y=.75;let v=new gt(new $e(.36,.45),new ee({map:qd(c.name,l)}));v.position.set(0,.5,.125),g.add(m,f,v),g.traverse(y=>y.castShadow=!0),e.add(g)}for(let l of i.grids)for(let h of[-1.7,1.7]){let u=Math.round(l.s+h);for(let d of[1,-1]){i.toWorld(l.s+h,d*((d>0?i.wL[u]:i.wR[u])+.25),s);let p=new gt(new Yt(.22,1.1,.22),lt("#f0efe8"));p.position.set(s.x,s.y+.55,s.z),p.rotation.y=s.theta,p.castShadow=!0;let x=new gt(new Yt(.23,.18,.23),lt("#151515"));x.position.y=.4,p.add(x),e.add(p)}}}function Hv(i,t,e,n){let s={},r=t.id==="scotland",a=r?["#a69a5c","#8f8a50","#b5a86a"]:t.id==="wales"?["#5f8a38","#6e9640","#7a9a48"]:["#5c8a34","#6f9a3c","#86a548"],o=r?["#8a5a8c","#a06a9a","#f0e8d0"]:t.id==="wales"?["#f2c01e","#f2c01e","#f4f1e6","#d0507a"]:["#f4f1e6","#f4f1e6","#f2d22a","#d0507a","#9a6ad0"],c=[],l=[];for(let f=4;f<i.length-4;f+=.5){let v=Math.min(i.n-1,Math.round(f/i.step));if(i.village&&f>i.village.s0)break;for(let y of[1,-1]){let w=y>0?i.wL[v]:i.wR[v],R=y>0?i.bL[v]:i.bR[v];if(!(R-w<.12)){for(let A=0;A<2;A++)n.chance(.85)&&(i.toWorld(f,y*(n.chance(.7)?n.range(R-.15,R+.05):n.range(w+.08,R)),s),c.push([s.x,s.y,s.z,n.range(.6,1.5),n.pick(a)]));n.chance(r?.15:.45)&&(i.toWorld(f,y*n.range(R-.2,R+.05),s),l.push([s.x,s.y,s.z,n.range(.7,1.3),n.pick(o)]))}}}let h=new oe,u=[];for(let f=0;f<3;f++){let v=f*Math.PI/3,y=Math.cos(v)*.07,w=Math.sin(v)*.07,R=.06*(f-1);u.push(-y,0,-w,y,0,w,R,.42,R*.5)}h.setAttribute("position",new Bt(u,3)),h.setAttribute("normal",new Bt(new Array(u.length/3).fill([0,1,0]).flat(),3));let d=new no(.06,0).translate(0,.38,0),p=new zt,x=new mn,g=new It,m=new I(0,1,0);for(let[f,v,y]of[[c,h,new ee({side:en})],[l,d,new ee({emissive:"#222222"})]]){if(!f.length)continue;let w=new Ne(v,y,f.length);f.forEach(([R,A,E,L,M],S)=>{x.setFromAxisAngle(m,n.range(0,Math.PI*2)),p.compose(new I(R,A,E),x,new I(L,L,L)),w.setMatrixAt(S,p),w.setColorAt(S,g.set(M).multiplyScalar(n.range(.85,1.1)))}),w.receiveShadow=!0,e.add(w)}}function Bv(i,t,e,n){let s=i.terrain,r=u=>u.map(d=>Oe(d));if(s.style==="patchwork"){let u=r(["#5c9140","#6ea24a","#4d7e33","#87ab4b","#c8b25c","#5f8f3c","#679a41","#d9c95a","#557f38","#73a34a"]),d=Oe("#2e4a22"),p=new Set([3,4,7]),x=(g,m)=>{let v=g*Math.cos(.35)-m*Math.sin(.35),y=g*Math.sin(.35)+m*Math.cos(.35),w=v+t(g/70,m/70)*16,R=y+t(g/70+30,m/70)*16,A=Math.floor(w/130),E=Math.floor(R/90),L=Math.floor(Ul(A,E)*u.length),M=u[L],S=w/130-A,D=R/90-E,G=Math.min(Math.min(S,1-S)*130,Math.min(D,1-D)*90);return G<4&&(M=Xn(d,M,G/4)),x.crop=p.has(L)&&G>6?1:0,hi(M,.9+.18*t(g/13,m/13))};return x}if(s.style==="hills"){let u=r(["#5c8a3c","#6b9844","#55803a","#76a04a"]),d=Oe("#8b7a3c"),p=Oe("#6f773d"),x=Oe("#85847a"),g=Oe("#8f8d84");return(m,f,v)=>{let y=(v-e)/s.amp,w=Math.floor((m+t(m/60,f/60)*12)/110),R=Math.floor((f+t(m/60+9,f/60)*12)/80),A=u[Math.floor(Ul(w,R)*u.length)],E=(m+t(m/60,f/60)*12)/110-w,L=(f+t(m/60+9,f/60)*12)/80-R;y<.25&&Math.min(E,1-E,L,1-L)<.025&&(A=g);let M=De(.15,.45,y+t(m/40,f/40)*.12);return A=Xn(A,t(m/90,f/90)>0?d:p,M),A=Xn(A,x,De(.7,.95,y)),n!=null&&v<n+1.2&&(A=Xn(A,Oe("#7a7a62"),.6)),hi(A,.9+.18*t(m/11,f/11))}}let a=Oe("#6f6f3c"),o=Oe("#7b6040"),c=Oe("#74506c"),l=Oe("#5f7d3b"),h=Oe("#8a877c");return(u,d,p)=>{let x=(p-e)/s.amp,g=t(u/70,d/70),m=t(u/25+50,d/25),f=g>.15?c:g<-.2?o:a;return f=Xn(f,a,.5+.5*m*.5),f=Xn(f,l,De(.1,-.3,x)),f=Xn(f,h,De(.55,.9,x+m*.1)),n!=null&&p<n+1.2&&(f=Xn(f,Oe("#8c8466"),.7)),hi(f,.92+.16*t(u/9,d/9))}}function zv(i){let t=i.sky,e=new I(...t.sunDir).normalize(),n=new Pn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new It(t.top)},bottom:{value:new It(t.fog)},sunDir:{value:e},sunColor:{value:new It(t.sun)}},vertexShader:`varying vec3 vDir;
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
      }`}),s=new gt(new ce(4e3,24,12),n);return s.renderOrder=-10,s.frustumCulled=!1,s}var Un=2.9;function Gv(i){let t={},e=[];for(let r=-110;r<=110;r+=2){let a=Math.max(0,Math.abs(r)-30)**2*.012;i.toWorld(i.length+Un+a,r,t),e.push({x:t.x,z:t.z,d:r,bend:a})}let n=e.map(r=>r.x),s=e.map(r=>r.z);return{pts:e,minX:Math.min(...n),maxX:Math.max(...n),minZ:Math.min(...s),maxZ:Math.max(...s)}}function Vv(i,t,e,n,s,r,a=null){let o=t.village,c={},l=lt(o.walls),h=lt(o.thatch?"#a07d48":o.roof,{flatShading:!0}),u=lt("#2a3340"),d=new ee({color:"#3a2a14",emissive:"#ffb04a",emissiveIntensity:.85}),p=new Yt(.9,.9,.02),x=lt("#f1eee6"),g=lt(o.thatch?"#8a6a3a":"#5a4a42"),m=new re(.1,.12,.3,8),f=lt("#b0603c"),v=["#2d4f7c","#7c2d2d","#2d6b3f","#1e1e1e","#c9a33a"],y=new fe(i.seed+909),w=[],R=["hatch","estate","suv"],A=["#8c1c1c","#1f3d6b","#d9d6cf","#2f4a30","#565a5e","#6b5a3a"],E=(z,P,V,$)=>{let b=new Ot;b.position.set(P,V,$);let _=new gt(new ce(.3,10,5,0,Math.PI*2,Math.PI/2,Math.PI/2),lt("#5a4330")),O=new gt(new ce(.33,10,6).scale(1,.6,1),lt("#3f7a2c"));O.position.y=.02,b.add(_,O);for(let j=0;j<9;j++){let yt=new gt(new ce(.06,5,4),lt(y.pick(["#e8326e","#f4f1e6","#a050d0","#f2a020"]))),ft=j/9*Math.PI*2;yt.position.set(Math.cos(ft)*.3,y.range(-.12,.1),Math.sin(ft)*.3),b.add(yt)}let J=new gt(new re(.01,.01,.5,4),lt("#222222"));J.position.y=.4;let Q=new gt(new Yt(.06,.06,.6),lt("#222222"));Q.position.set(0,.66,-.25),b.add(J,Q),z.add(b)},L=(z,P,V,$,b,_=!1,O=0)=>{let J=Wt(Math.round(z),0,i.n-1),Q=P>0?i.bL[J]:i.bR[J],j=new Ot;i.toWorld(z,P?P*(Q+3+$/2):O,c),j.position.set(c.x,c.y-.1,c.z),j.rotation.y=c.theta+(P>0?-Math.PI/2:P<0?Math.PI/2:Math.PI);let yt=new gt(new Yt(V+.2,2.6,$+.2),lt("#6f6a60"));yt.position.y=-1.2,j.add(yt);let ft=new gt(new Yt(V,b,$),l);ft.position.y=b/2,ft.castShadow=!0,ft.receiveShadow=!0,j.add(ft);let xt=o.thatch?2.6:2.2,Pt=($+.7)/1.732,Ut=new re(Pt,Pt,V+.5,3).rotateZ(Math.PI/2).rotateX(-Math.PI/2),ut=new gt(Ut,h),$t=xt/(1.5*Pt);ut.scale.set(1,$t,1),ut.position.y=b+.5*Pt*$t,ut.castShadow=!0,j.add(ut);let Ct=new gt(new Yt(V+.6,.2,.3),g);Ct.position.y=b+xt-.02,j.add(Ct);let mt=new gt(new Yt(.6,1.6,.6),lt("#8a5a44"));mt.position.set(V*.35,b+xt*.7,0),mt.castShadow=!0,j.add(mt);for(let N of[-.14,.14]){let _t=new gt(m,f);_t.position.set(V*.35+N,b+xt*.7+.95,0),j.add(_t)}(_||y.chance(.7))&&w.push({g:j,local:new I(V*.35,b+xt*.7+1.15,0)});let vt=$/2,At=y.chance(.7)&&t.atDusk?!0:_&&t.atDusk,Dt=[],Ht=(N,_t,Et)=>new zt().makeTranslation(N,_t,Et);for(let N of[-V*.3,V*.3])for(let _t of[b*.3,b*.72]){let Et=new gt(p,At?d:u);Et.position.set(N,_t,vt+.01),j.add(Et),Dt.push([1.1,.1,.1,Ht(N,_t+.5,vt+.05)],[1.1,.1,.1,Ht(N,_t-.5,vt+.05)]),Dt.push([.1,.9,.1,Ht(N-.5,_t,vt+.05)],[.1,.9,.1,Ht(N+.5,_t,vt+.05)]),Dt.push([.05,.9,.06,Ht(N,_t,vt+.04)],[.9,.05,.06,Ht(N,_t+.08,vt+.04)]),Dt.push([1.25,.08,.2,Ht(N,_t-.58,vt+.1)])}Dt.push([1.3,.16,.12,Ht(0,2.08,vt+.06)],[.12,2,.12,Ht(-.54,1,vt+.06)],[.12,2,.12,Ht(.54,1,vt+.06)]);let ae=new gt(li(Dt),x);ae.castShadow=!0,j.add(ae);let Jt=new gt(new Yt(.95,2,.04),lt(n.pick(v)));Jt.position.set(0,1,vt+.02),j.add(Jt);let wt=new gt(new Yt(1.4,.16,.45),lt("#8d877b"));if(wt.position.set(0,.08,vt+.22),j.add(wt),!_&&y.chance(.35)&&E(j,y.chance(.5)?-1.1:1.1,2.3,vt+.6),!_&&P&&y.chance(.45)){let N=Ks(y.pick(R),y.pick(A));N.position.set(V/2+1.7,.1,vt-1.2),N.traverse(_t=>_t.castShadow=!0),j.add(N)}return e.add(j),j},M=i.village.s0+18,S=1;for(;M<i.length-55;)n.chance(.8)&&L(M,S,n.range(7,10),n.range(5,6),n.range(4.6,5.6)),S=-S,S>0&&(M+=n.range(16,24));let D=8,G=L(i.length-21,1,15,D,6.4,!0);{let z=Math.round(i.length-21),P=i.bL[z]+3-i.wL[z]+.4,V=new gt(new $e(17,P).rotateX(-Math.PI/2),new ee({map:Mo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-2}));V.position.set(0,.19,D/2+P/2),V.receiveShadow=!0,G.add(V)}for(let z of[-3.2,3.2])E(G,z,3.3,D/2+.6);let st=new gt(new $e(7.5,1.1),new ee({map:Xd(o.pub)}));st.position.set(0,4.9,D/2+.05),G.add(st);let U=li([[1.8,.06,.42,new zt().makeTranslation(0,.45,0)],[1.8,.32,.05,new zt().makeRotationX(-.12).setPosition(0,.72,-.2)],...[-.8,.8].flatMap(z=>[[.07,.45,.07,new zt().makeTranslation(z,.22,.16)],[.07,.88,.07,new zt().makeTranslation(z,.44,-.2)]])]);for(let z of[-5.2,5.2]){let P=new gt(U,lt("#6b4e30"));P.position.set(z,.1,D/2+.45),P.castShadow=!0,G.add(P)}let F=[],Y=(z,P,V,$,b,_,O=!0)=>{let J=Qs({seed:y.next(),..._});J.position.set(P,V,$),J.rotation.y=b,J.traverse(Q=>Q.castShadow=!0),z.add(J),F.push({m:J,e:{vmag:0},waves:O})};Y(G,-1.9,.1,D/2+1.1,.5,{style:"local"}),Y(G,-2.8,.1,D/2+1.5,2.2,{style:"local"}),Y(G,5.2,-.25,D/2+.5,0,{style:"local",seated:!0});let rt=i.length-7;i.toWorld(rt,i.leftEdge(rt)+.4,c);let ot=new Ot;ot.position.set(c.x,c.y,c.z),ot.rotation.y=c.theta+Math.PI;let tt=new gt(new Yt(.16,3.6,.16),lt("#3a2d22"));tt.position.y=1.8;let dt=new gt(new Yt(1.4,.12,.12),lt("#3a2d22"));dt.position.set(.6,3.4,0);let et=new gt(new $e(1.1,1.38),new ee({map:Wd(o.pub,t.id==="wales"?"lion":t.id==="scotland"?"ship":"plough"),side:en})),pt=new Ot;pt.position.set(.8,3.34,0),et.position.set(0,-.69,0),et.rotation.y=Math.PI/2,pt.add(et),ot.add(tt,dt,pt),ot.traverse(z=>z.castShadow=!0),e.add(ot);{let z=i.length-3;i.toWorld(z,-(i.rightEdge(z)+.9),c);let P=new Ot;P.position.set(c.x,c.y,c.z),P.rotation.y=c.theta-Math.PI/2;let V=lt("#c41d1d"),$=[],b=(mt,vt,At)=>new zt().makeTranslation(mt,vt,At);for(let mt of[-1,1])for(let vt of[-1,1])$.push([.12,2.3,.12,b(mt*.44,1.15,vt*.44)]);$.push([1,.12,1,b(0,.06,0)],[1,.3,1,b(0,2.2,0)]);for(let mt of[0,Math.PI/2,Math.PI,-Math.PI/2]){for(let vt of[.7,1.1,1.5,1.9])$.push([.8,.04,.05,new zt().makeRotationY(mt).multiply(b(0,vt,.44))]);for(let vt of[-.14,.14])$.push([.04,1.6,.05,new zt().makeRotationY(mt).multiply(b(vt,1.3,.44))])}let _=new gt(li($),V),O=new gt(new Yt(.84,1.75,.84),new Hn({color:"#40505a",roughness:.1,transparent:!0,opacity:.5}));O.position.y=1.25;let J=new gt(new re(.42,.55,.2,4,1).rotateY(Math.PI/4),V);J.position.y=2.45;let Q=new gt(new ce(.08,8,6),lt("#e0b030"));Q.position.y=2.58;let j=new gt(new Yt(1.02,.14,1.02),lt("#f1eee6",{emissive:"#3a3a30"}));j.position.y=2.17,P.add(_,O,J,Q,j),P.traverse(mt=>mt.castShadow=!0),e.add(P),Y(P,0,0,.95,Math.PI,{style:"local"},!1);let yt=i.village.s0+26,ft=Math.round(yt);i.toWorld(yt,i.wL[ft]+.5,c);let xt=new Ot;xt.position.set(c.x,c.y,c.z),xt.rotation.y=c.theta+Math.PI/2;let Pt=new gt(new re(.24,.26,1.25,14),V);Pt.position.y=.62;let Ut=new gt(new ce(.27,14,6,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1),V);Ut.position.y=1.25;let ut=new gt(new re(.28,.28,.12,14),lt("#151515"));ut.position.y=.06;let $t=new gt(new Yt(.22,.04,.05),lt("#151515"));$t.position.set(0,1,.24);let Ct=new gt(new Yt(.16,.12,.03),lt("#f1eee6"));Ct.position.set(0,.8,.25),xt.add(Pt,Ut,ut,$t,Ct),xt.traverse(mt=>mt.castShadow=!0),e.add(xt)}let K=null;{let z=i.y[i.n-1],P=[],V=[],$=[],b=r.pts.findIndex(Ct=>Ct.d===0),_=Ct=>(i.toWorld(i.length+Un+Ct.bend,Ct.d,c),a==null||s(c.x,c.z)>a+.3),O=b,J=b;for(;O>0&&_(r.pts[O-1]);)O--;for(;J<r.pts.length-1&&_(r.pts[J+1]);)J++;r.pts.slice(O,J+1).forEach((Ct,mt)=>{let vt=De(8,30,Math.abs(Ct.d));for(let At of[-1,1]){i.toWorld(i.length+Un+Ct.bend+At*Un,Ct.d,c);let Dt=s(c.x,c.z)+.08;P.push(c.x,Math.max(Dt,pe(z+.01,Dt,vt)),c.z),V.push(Ct.d/3.2,At*Un/3.2)}mt&&$.push(mt*2-2,mt*2-1,mt*2,mt*2-1,mt*2+1,mt*2)});let Q=new oe;Q.setAttribute("position",new Bt(P,3)),Q.setAttribute("uv",new Bt(V,2)),Q.setIndex($),Q.computeVertexNormals(),Q.attributes.normal.getY(0)<0&&Q.setIndex($.map((Ct,mt)=>$[mt-mt%3+2-mt%3])),Q.computeVertexNormals();let j=new gt(Q,new ee({map:Mo(t.id==="scotland"?-6:0),polygonOffset:!0,polygonOffsetFactor:-1}));j.receiveShadow=!0,e.add(j);let yt=O>0,ft=J<r.pts.length-1;if(t.id==="scotland"&&a!=null&&(yt||ft)){let Ct=yt&&(!ft||b-O<=J-b),[mt,vt]=Ct?[r.pts[O+1],r.pts[O]]:[r.pts[J-1],r.pts[J]],At=i.toWorld(i.length+Un+mt.bend,mt.d),Dt=i.toWorld(i.length+Un+vt.bend,vt.d),Ht=new I(Dt.x-At.x,0,Dt.z-At.z).normalize(),ae=Math.atan2(Ht.x,Ht.z),Jt=s(Dt.x,Dt.z)+.08,wt=14,N=new gt(new Yt(Un*2,.3,wt),lt("#9a968c")),_t=Jt-(a-1.2);N.position.set(Dt.x+Ht.x*wt*.45,(Jt+a-1.2)/2-.1,Dt.z+Ht.z*wt*.45),N.rotation.order="YXZ",N.rotation.y=ae,N.rotation.x=Math.atan2(_t,wt),N.receiveShadow=!0,e.add(N),K=new Ot;let Et=26,Vt=wt*.8+Et/2;K.position.set(Dt.x+Ht.x*Vt,a,Dt.z+Ht.z*Vt),K.rotation.y=ae;let Ft=(pi,$r,Zr)=>new zt().makeTranslation(pi,$r,Zr),ue=new gt(li([[8,2.4,Et,Ft(0,-.2,0)],[6.6,1.2,2,Ft(0,.4,Et/2+.6)]]),lt("#1f3f6b")),le=new gt(new Yt(8.05,.25,Et+.05),lt("#f2f2ee"));le.position.y=.85;let Le=new gt(new Yt(7.6,.1,Et-1),lt("#4a4d52"));Le.position.y=1.02;let Xe=new gt(li([[.25,1.1,Et-2,Ft(-3.85,1.55,0)],[.25,1.1,Et-2,Ft(3.85,1.55,0)]]),lt("#f2f2ee")),he=new gt(new Yt(2.4,2.6,13),lt("#f2f2ee"));he.position.set(2.6,2.4,2);let Be=new gt(new Yt(2.6,1.6,4),lt("#f2f2ee"));Be.position.set(2.6,4.5,3);let un=new gt(new Yt(2.65,.5,4.05),lt("#22303c"));un.position.set(2.6,4.7,3);let nr=new gt(new re(.6,.7,2.2,12),lt("#e8b020"));nr.position.set(2.6,5.4,-1.5);let Yr=new gt(new re(.62,.62,.4,12),lt("#151515"));Yr.position.set(2.6,6.6,-1.5);let fi=new gt(new Yt(5,.2,4.5),lt("#5a5d62"));fi.position.set(-.6,.6,-Et/2-2),fi.rotation.x=-.25,K.add(ue,le,Le,Xe,he,Be,un,nr,Yr,fi);let ir=Ks("estate","#7a7f86");ir.position.set(-1.6,1.07,4),K.add(ir),K.traverse(pi=>pi.castShadow=!0),K.userData.y0=a-.25,e.add(K)}let xt=[],Pt=(Ct,mt,vt)=>new zt().makeTranslation(Ct,mt,vt);for(let Ct of[-.45,-1.05])for(let mt=-i.wR[i.n-1]+.3;mt<i.wL[i.n-1]-.3;mt+=.9)xt.push([.6,.02,.15,Pt(mt,0,Ct)]);i.toWorld(i.length,0,c);let Ut=new gt(li(xt),lt("#f2f2ee",{emissive:"#222222"}));Ut.position.set(c.x,c.y+.025,c.z),Ut.rotation.y=c.theta,e.add(Ut);let ut=i.length+Un*2,$t=new ee({map:Zl(t.id==="england"?"grey":"slate")});for(let Ct of[-11.5,0,11]){let mt=y.range(7.5,9),vt=y.range(5,6);L(ut+4+vt/2,0,mt,vt,y.range(4.6,5.4),!1,Ct)}for(let Ct=-17;Ct<17;Ct+=1){if([-11.5,0,11].some(vt=>Math.abs(Ct+.5-vt)<.8))continue;i.toWorld(ut+.6,Ct+.5,c);let mt=new gt(new Yt(1.02,.95,.45),$t);mt.position.set(c.x,c.y+.4,c.z),mt.rotation.y=c.theta,mt.castShadow=mt.receiveShadow=!0,e.add(mt)}}let ht=Qs({seed:y.next(),style:"rambler"}),bt=To();ht.traverse(z=>z.castShadow=!0),e.add(ht,bt);let St={d:-6,dir:1,e:{vmag:1},de:{vmag:1}},Rt=(z,P)=>{i.toWorld(i.length+Un*2-.7,z,P);let V=s(P.x,P.z)+.08;return P.y=Math.max(V,pe(i.y[i.n-1]+.01,V,De(8,30,Math.abs(z)))),P},k=[],q=Eo();for(let z of w){z.g.updateMatrixWorld(!0);let P=z.g.localToWorld(z.local.clone());for(let V=0;V<6;V++){let $=new ci(new Fn({map:q,color:"#a4a6a6",transparent:!0,depthWrite:!1}));e.add($),k.push({sp:$,p0:P,phase:V/6+y.range(0,.05)})}}let W=new I(.6,0,.35),X=0,T={arrived:!1},H={};return{update:z=>{X+=z,K&&(K.position.y=K.userData.y0+Math.sin(X*.7)*.08,K.rotation.z=Math.sin(X*.5)*.012);for(let P of F)P.e.waveT=T.arrived&&P.waves?1:0,P.m.userData.animate(P.e,z,X+P.m.position.x);St.d+=St.dir*z*1.1,Math.abs(St.d)>22&&(St.dir=-St.dir),Rt(St.d,H),ht.position.set(H.x,H.y,H.z),ht.rotation.y=H.theta+(St.dir>0?Math.PI/2:-Math.PI/2),ht.userData.animate(St.e,z,X),Rt(St.d+St.dir*1.3,H),bt.position.set(H.x,H.y,H.z),bt.rotation.y=ht.rotation.y,bt.userData.animate(St.de,z,X),pt.rotation.z=Math.sin(X*1.4)*.1+Math.sin(X*.37)*.06;for(let P of k){let V=(X*.12+P.phase)%1;P.sp.position.copy(P.p0).addScaledVector(W,V*4.5),P.sp.position.y+=V*4,P.sp.scale.setScalar(.5+V*2.2),P.sp.material.opacity=.7*Math.min(1,V*6)*(1-V)}},state:T}}var ch=1/60,Ci=["chase","cab","high"];var lh=class{constructor(t,e=500){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.grav=new Float32Array(e),this.next=0;for(let s=0;s<e;s++)this.pos[s*3+1]=-1e5;let n=new oe;n.setAttribute("position",new ve(this.pos,3)),n.setAttribute("color",new ve(this.col,3)),this.geo=n,this.points=new Ja(n,new Er({size:.3,map:Eo(),vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1})),this.points.frustumCulled=!1,t.add(this.points),this.c=new It}emit(t,e,n,{spread:s=1,up:r=2,life:a=1,gravity:o=9.8,size:c=1}={}){this.c.set(n);for(let l=0;l<e;l++){let h=this.next;this.next=(this.next+1)%this.max,this.pos[h*3]=t.x+(Math.random()-.5)*c,this.pos[h*3+1]=t.y+Math.random()*.4,this.pos[h*3+2]=t.z+(Math.random()-.5)*c,this.vel[h*3]=(Math.random()-.5)*s*2,this.vel[h*3+1]=r*(.5+Math.random()),this.vel[h*3+2]=(Math.random()-.5)*s*2;let u=.8+Math.random()*.4;this.col[h*3]=this.c.r*u,this.col[h*3+1]=this.c.g*u,this.col[h*3+2]=this.c.b*u,this.life[h]=a*(.6+Math.random()*.6),this.grav[h]=o}}update(t){for(let e=0;e<this.max;e++)if(!(this.life[e]<=0)){if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-1e5;continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Wv=new $e(1,1).rotateX(-Math.PI/2),lf;function hf(i,t,e){lf??=new Cn({map:Fd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});let n=new gt(Wv,lf);n.scale.set(e+.5,1,t+.5),n.position.y=.04,i.add(n)}function Xv(i,t){let e=new Fs,n=new ce(1,32,16),s=new It(t.top),r=new It(t.bottom),a=new It(t.hemiGround),o=n.attributes.position,c=new It,l=[];for(let m=0;m<o.count;m++){let f=o.getY(m);f>=0?c.copy(r).lerp(s,Math.sqrt(f)):c.copy(a),l.push(c.r*.25,c.g*.25,c.b*.25)}n.setAttribute("color",new Bt(l,3));let h=new Cn({vertexColors:!0,side:We}),u=new ce(.1,12,8),d=new Cn({color:new It(t.sun).multiplyScalar(8)}),p=new gt(u,d);p.position.set(...t.sunDir).normalize().multiplyScalar(.85),e.add(new gt(n,h),p);let x=new ks(i),g=x.fromScene(e,.03);x.dispose();for(let m of[n,h,u,d])m.dispose();return g}var Gr=class{constructor({renderer:t,regionId:e,vehicleId:n,colour:s,audio:r=null,hud:a=null,attract:o=!1,autopilot:c=!1,seed:l,onOver:h,forceEncounter:u=null,dusk:d=!1}){this.renderer=t,this.audio=r,this.hud=a,this.attract=o,this.arrived=!1,this.auto=c||o,this.onOver=h,this.sim=new _o({regionId:e,vehicleId:n,seed:l,forceEncounter:u});let p=this.sim.region;this.region=d?{...p,sky:{...p.sky,...p.dusk},atDusk:!0}:p,Qd(d),tf(this.region.weather==="drizzle"),this.blobs=!t.shadowMap.enabled,this.road=this.sim.road,this.time=0,this.acc=0,this.shake=0,this.camIndex=0,this.mirrorOn=!o,this.labels=new Map;let x=this.region.sky,g=this.scene=new Fs;g.fog=new Ya(x.fog,x.fogNear,x.fogFar),g.background=new It(x.fog),this.envRT=Xv(t,x),g.environment=this.envRT.texture,this.hemi=new io(x.hemiSky,x.hemiGround,x.hemiI),g.add(this.hemi),this.sun=new ao(x.sun,x.sunI),this.sunDir=new I(...x.sunDir).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let m=this.sun.shadow.camera;m.left=-42,m.right=42,m.top=42,m.bottom=-42,m.near=1,m.far=320,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,g.add(this.sun,this.sun.target),this.world=cf(this.road,this.region,g);let f=this.sim.vehicle;if(this.playerMesh=f.model==="tractor"?ah(s||f.colors[0]):Ks(f.model,s||f.colors[0]),this.playerMesh.rotation.order="YXZ",this.colour=s||f.colors[0],this.blobs&&hf(this.playerMesh,this.player.len,this.player.wid),d){let R=new ro("#fff1d6",120,70,.5,.6,1.5);R.position.set(0,.8,this.player.len/2),R.target.position.set(0,0,this.player.len/2+20),this.playerMesh.add(R,R.target)}g.add(this.playerMesh),this.meshes=new Map,this.particles=new lh(g),this.camera=new Ye(60,1,.1,9e3),this.cam={s:this.sim.player.s-8,d:this.sim.player.d,look:new I,pos:new I},this.attractT=0,this.mirrorRT=new An(640,160),this.mirrorRT.texture.colorSpace=Ee,this.mirrorCam=new Ye(42,4,.3,600),this.hudScene=new Fs,this.hudCam=new Os(0,1,1,0,-1,1);let v=this.mirrorRT.texture;v.wrapS=si,v.repeat.x=-1,this.mirrorFrame=new gt(new $e(1,1),new Cn({color:"#141414"})),this.mirrorGlass=new gt(new $e(1,1),new Cn({map:v})),this.mirrorGlass.position.z=.1,this.hudScene.add(this.mirrorFrame,this.mirrorGlass);let y=new $e(1,1),w=y.attributes.uv;for(let R=0;R<w.count;R++)w.setX(R,.65+.35*w.getX(R));this.doorGlass=new gt(y,new Cn({map:v})),this.doorGlass.visible=!1,this.hudScene.add(this.doorGlass),this.sim.on((R,A)=>this.onEvent(R,A)),this.resize(),this.syncAll(0),this.snapCamera()}get player(){return this.sim.player}resize(){let t=this.renderer,e=t.domElement.clientWidth||window.innerWidth,n=t.domElement.clientHeight||window.innerHeight;this.camera.aspect=e/n,this.camera.fov=e<n?75:60;let s=!this.attract&&!this.arrived&&Ci[this.camIndex]==="cab"&&this.sim.vehicle.id!=="tractor";this.driverX=s&&e>n?.5+Math.min(.13,n/e*.2):.5,s?this.camera.setViewOffset(e,n,(.5-this.driverX)*e,0,e,n):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.hudCam.left=0,this.hudCam.right=e,this.hudCam.top=n,this.hudCam.bottom=0,this.hudCam.updateProjectionMatrix();let r=n<500&&e>n,a=r?e*.28:Math.min(380,e*.42),o=a/4,c=!r&&e<700?82:10;this.mirrorFrame.scale.set(a+10,o+10,1),this.mirrorFrame.position.set(e/2,n-c-o/2,0),this.mirrorGlass.scale.set(a,o,1),this.mirrorGlass.position.set(e/2,n-c-o/2,.1),this.mirrorRect={w:a,h:o,top:c};let l=Math.min(170,e*.14),h=l/1.4;this.doorMirrorRect={x:e-l-22,y:n*.62-h/2,w:l,h},this.doorGlass.scale.set(l,h,1),this.doorGlass.position.set(e-l/2-22,n*.38,.1),this.doorGlass.visible=s}onEvent(t,e){let n=this.hud,s=this.audio,r=a=>Math.max(0,1-Math.abs(a.s-this.player.s)/40);switch(t){case"spawn":this.addMesh(e);break;case"despawn":this.removeMesh(e);break;case"points":n?.points(e.pts,e.label,e.detail),s?.chime(e.pts>0);break;case"toast":n?.toast(e.text,e.kind);break;case"horn":s?.horn(this.sim.vehicle.id);break;case"baa":s?.baa(r(e));break;case"moo":s?.moo(r(e));break;case"neigh":s?.neigh(r(e));break;case"crash":s?.crash(Math.min(1,e.closing/6)),this.shake=Math.max(this.shake,Math.min(1,e.closing/4));break;case"impact":s?.thud(Math.min(1,e.strength/5)),this.shake=Math.max(this.shake,Math.min(.8,e.strength/5));break;case"scrape":{let a=e.side==="left"?1:-1,o=this.road.toWorld(this.player.s,this.player.d+a*this.player.wid*.5);this.particles.emit(o,10,e.type===0?"#3f6b2a":"#8a8478",{spread:1.2,up:1.5,life:.9});break}case"bump":s?.bump(e.strength),this.shake=Math.max(this.shake,e.strength*.5);break;case"splash":{s?.splash(Math.min(1,e.speed/8));let a=this.road.toWorld(this.player.s,this.player.d);this.particles.emit(a,40+e.speed*12,"#cfe3ea",{spread:1+e.speed*.4,up:2+e.speed*.5,life:1.2,size:2});break}case"rattle":s?.rattle(e.speed),this.shake=Math.max(this.shake,.25);break;case"waveRequest":n?.prompt(e.prompt);break;case"waveDone":case"waveExpired":n?.prompt(null);break;case"playerWave":n?.wave(),s?.whoosh();break;case"npcYield":n?.toast(`The ${e.name} pulls into a passing place for you`,"info");break;case"npcHold":n?.toast(`The ${e.name} stops and waits for you`,"info");break;case"npcPullOver":n?.toast(`The ${e.name} pulls over to let you by`,"info");break;case"npcReverse":n?.toast(`The ${e.name} backs up to a passing place for you`,"info");break;case"standoff":n?.toast("Stand-off! Someone has to give way\u2026","warn"),s?.chime(!1);break;case"finish":this.arrived=!0,this.arriveT=0,this.arriveDecel=Math.max(4,this.player.v*this.player.v/20),this.world.village.arrived=!0,this.resize(),this.onOver?.(t,e,this.sim);break;case"fail":this.onOver?.(t,e,this.sim);break}}addMesh(t){let e=ef(t,this.region);e.rotation.order="YXZ",this.blobs&&hf(e,t.len,t.wid),this.scene.add(e),this.meshes.set(t,e),this.syncEntity(t,e,0)}removeMesh(t){let e=this.meshes.get(t);e&&this.scene.remove(e),this.meshes.delete(t)}badge(t,e){let n=e.userData.badge,s=t.waveT>0?"\u{1F44B}":t.shout>0?"\u{1F4A2}":null;if(!s){n&&(n.visible=!1);return}n||(n=new ci(new Fn({map:Jl(s),fog:!1})),n.scale.setScalar(.9),n.renderOrder=10,e.add(n),e.userData.badge=n),n.userData.emoji!==s&&(n.material.map=Jl(s),n.userData.emoji=s);let r=t.kind==="npc"?t.type==="tractor"||t.type==="tractorTrailer"||t.type==="motorhome"?3.8:t.type==="horse"?3.2:2.6:t.kind==="cow"?2.3:2.4;n.position.set(0,r+Math.sin(this.time*6)*.08,0),n.visible=!0}syncEntity(t,e,n){let s=this.road,r=s.toWorld(t.s,t.d),a=r.y,o=t.d-s.leftEdge(t.s),c=-s.rightEdge(t.s)-t.d;(o>.1||c>.1)&&(a=Math.max(t.d-s.leftBound(t.s),-s.rightBound(t.s)-t.d)>.6?Math.max(this.world.terrainHeight(r.x,r.z),a-.6):a+.05),e.position.set(r.x,a,r.z),e.rotation.y=r.theta+t.ang,t.kind==="npc"&&(e.rotation.x=-Math.atan(s.grade(t.s)*Math.cos(t.ang))),e.userData.animate?.(t,n,this.time),this.badge(t,e)}syncPlayer(t){let e=this.player,n=this.road.toWorld(e.s,e.d),s=this.playerMesh,r=0;e.onVerge&&(r+=Math.sin(this.time*31)*.012*Math.min(1,Math.abs(e.v)/4)),s.position.set(n.x,n.y+r,n.z),s.rotation.y=n.theta+e.ang;let a=-Math.atan(this.road.grade(e.s)*Math.cos(e.ang))+Wt(e.longAcc*.006,-.04,.04);s.rotation.x+=(a-s.rotation.x)*Math.min(1,t*8);let o=Wt(-e.latAcc*.01,-.06,.06);s.rotation.z+=(o-s.rotation.z)*Math.min(1,t*6),s.userData.animate?.({v:e.v,flashT:0,anim:0},t,this.time),this.playerWorld=n}syncAll(t){this.syncPlayer(t);for(let[e,n]of this.meshes)this.syncEntity(e,n,t)}cycleCamera(){return this.camIndex=(this.camIndex+1)%Ci.length,this.resize(),this.snapCamera(),Ci[this.camIndex]}snapCamera(){this.cam.s=this.player.s-8,this.cam.d=this.player.d,this.updateCamera(1,!0)}updateCamera(t,e=!1){let n=this.player,s=this.road,r=this.sim.vehicle,a=s.toWorld(n.s,n.d),o=a.theta+n.ang,c=Math.sin(o),l=Math.cos(o),h=this.attract?this.attractMode():Ci[this.camIndex],u=e?1:1-Math.exp(-t*5),d=new I,p=new I;if(h==="cab"){let g=-l,m=c,f=r.id==="tractor"?2.55:r.height*.82;d.set(a.x+g*r.width*.22+c*(r.id==="tractor"?-.6:.05),a.y+f,a.z+m*r.width*.22+l*(r.id==="tractor"?-.6:.05));let v=Math.min(1,Math.abs(n.v)/15),y=(Math.sin(n.s*1.1)+Math.sin(n.s*1.9+1.3)+.5*Math.sin(n.s*4.3))/2.5;this.headBob=e?0:pe(this.headBob||0,y*.05*v,1-Math.exp(-t*10)),this.headLean=e?0:pe(this.headLean||0,Wt(n.latAcc*.012,-.09,.09),1-Math.exp(-t*4)),d.x+=g*this.headLean,d.z+=m*this.headLean,d.y+=this.headBob,p.set(d.x+c*20,d.y-1.2,d.z+l*20),this.cam.pos.copy(d),this.cam.look.copy(p)}else{let g=h==="high"?13:5+r.length*.5,m=h==="high"?11:r.height+1.55+(r.id==="tractor"?.6:0),f=n.s-g*Math.cos(n.ang);this.cam.s=e?f:pe(this.cam.s,f,1-Math.exp(-t*6));let v=.4,y=Wt(n.d-Math.sin(n.ang)*g*.6,-s.rightBound(this.cam.s)+v,s.leftBound(this.cam.s)-v);this.cam.d=e?y:pe(this.cam.d,y,1-Math.exp(-t*4));let w=s.toWorld(this.cam.s,this.cam.d);d.set(w.x,Math.max(w.y,a.y)+m,w.z);let R=h==="high"?6:7;if(p.set(a.x+c*R,a.y+(h==="high"?0:r.height*.55),a.z+l*R),h==="orbit"){let A=this.time*.12;d.set(a.x+Math.cos(A)*11,a.y+4.5,a.z+Math.sin(A)*11),p.set(a.x,a.y+1,a.z)}this.cam.pos.lerp(d,e?1:u),this.cam.look.lerp(p,e?1:1-Math.exp(-t*8))}if(this.arrived){this.arriveT+=t;let g=De(0,3,this.arriveT),m=g*2.9,f=pe(5+r.length*.5,9.3,g),v=s.toWorld(n.s-f*Math.cos(m),n.d-f*Math.sin(m)),y=s.toWorld(n.s+2*g,n.d+4*g);this.cam.pos.set(v.x,Math.max(v.y,a.y)+pe(r.height+1.55,2.4,g),v.z),this.cam.look.set(y.x,y.y+pe(r.height*.55,1.6,g),y.z)}if(this.camera.position.copy(this.cam.pos),this.shake>.01){let g=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*g,this.camera.position.y+=(Math.random()-.5)*g,this.camera.position.z+=(Math.random()-.5)*g}if(this.camera.lookAt(this.cam.look),h==="cab"&&!this.arrived&&this.camera.rotateZ(Wt(-n.latAcc*.003,-.025,.025)),h==="chase"){let g=Math.min(1,Math.abs(n.v)/r.maxSpeed),m=e?0:Wt(-n.latAcc*.004,-.03,.03)+Math.sin(this.time*1.7)*.004*g;this.camRoll=pe(this.camRoll||0,m,e?1:1-Math.exp(-t*3)),this.camera.rotateZ(this.camRoll)}this.sun.position.set(a.x+this.sunDir.x*150,a.y+this.sunDir.y*150,a.z+this.sunDir.z*150),this.sun.target.position.set(a.x+c*12,a.y,a.z+l*12);let x=r.height+.25;this.mirrorCam.position.set(a.x-c*(r.length*.2),a.y+x,a.z-l*(r.length*.2)),this.mirrorCam.lookAt(a.x-c*30,a.y+x-1.2,a.z-l*30)}attractMode(){return Math.floor(this.time/14)%3===2?"orbit":"chase"}update(t,e){t=Math.min(t,.1),this.time+=t;let n=this.sim;if(!n.over){this.acc+=t;let r=!0;for(;this.acc>=ch;){let a=this.auto?Od(n):{...e};if(r||(a.horn=!1,a.wave=!1),n.step(ch,a),r=!1,this.acc-=ch,n.over)break}}if(this.arrived&&this.player.v>0){let r=this.player;r.v=Math.max(0,r.v-this.arriveDecel*t),r.s=Math.min(r.s+r.v*t,this.road.length-8)}if(this.syncAll(t),this.shake=Math.max(0,this.shake-t*2.5),this.updateCamera(t),this.world.update(t,this.camera,this.player.s),n.health<35&&Math.random()<t*(40-n.health)*.15){let r=this.road.toWorld(this.player.s+this.player.len*.35,this.player.d);r.y+=1,this.particles.emit(r,1,n.health<15?"#333333":"#9a9a9a",{spread:.3,up:.8,life:2.2,gravity:-.6,size:.4})}let s=Math.abs(this.player.v);if(s>5){let r=this.region.weather!=="sunny";for(this.sprayAcc=(this.sprayAcc||0)+t*(s-5)*(r?3:.5);this.sprayAcc>=1;){this.sprayAcc-=1;let a=Math.random()<.5?1:-1,o=this.road.toWorld(this.player.s-Math.sign(this.player.v)*this.player.len*.45,this.player.d+a*this.player.wid*.4);this.particles.emit(o,1,r?"#c9d3d8":"#b8ad92",{spread:.5,up:r?1.2:.5,life:r?.6:1,gravity:r?6:-.2,size:.3})}}if(this.particles.update(t),this.audio&&!this.attract){let r=this.player;this.audio.engine(Math.abs(r.v)/n.vehicle.maxSpeed,(e?.throttle||0)+(e?.brake&&r.v<.2?e.brake:0),n.vehicle.id,n.over),this.audio.scrape(n.over?0:n.scrapeLevel,n.scrapeType);let a={sheep:1/0,cow:1/0,horse:1/0,inCab:Ci[this.camIndex]==="cab"};for(let o of this.sim.entities){let c=o.kind==="npc"&&o.type==="horse"?"horse":o.kind;c in a&&(a[c]=Math.min(a[c],Math.abs(o.s-r.s)))}this.audio.ambience(t,this.region.id,a);for(let o of this.world.critterEvents.splice(0))this.audio.critter(o)}this.hud&&!this.attract&&this.hud.update(n,this)}render(){let t=this.renderer;this.frame=(this.frame||0)+1,this.mirrorOn&&!this.attract&&Ci[this.camIndex]!=="high"&&this.frame%2===0&&(this.playerMesh.visible=!1,t.setRenderTarget(this.mirrorRT),t.render(this.scene,this.mirrorCam),t.setRenderTarget(null),this.playerMesh.visible=!0),this.playerMesh.visible=Ci[this.camIndex]!=="cab"||this.attract||this.arrived,t.autoClear=!0,t.render(this.scene,this.camera),this.mirrorOn&&!this.attract&&Ci[this.camIndex]!=="high"&&(t.autoClear=!1,t.clearDepth(),t.render(this.hudScene,this.hudCam),t.autoClear=!0),this.playerMesh.visible=!0}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.mirrorRT.dispose(),this.envRT.dispose(),this.renderer.renderLists.dispose()}};var Pi=!1;function ke(i,t,e,n,s,r,a=1){i.beginPath(),i.arc(t,e,n,0,2*Math.PI),s&&(i.fillStyle=s,i.fill()),r&&(i.lineWidth=a,i.strokeStyle=r,i.stroke())}function Ce(i,t,e,n,s,r,a){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.lineWidth=a,i.strokeStyle=r,i.stroke()}function uf(i,t,e,n,s,r){i.save(),i.translate(t,e),ke(i,0,0,74,null,"#c3c8cb",4),ke(i,0,0,70,"#0b1215","#6e797a",4),ke(i,0,0,65,null,"#32393a",2),i.fillStyle=Pi?"#ffcf86":"#f4efd6",i.textAlign="center",i.font="bold 10px Arial";let a=l=>(.78+1.44*l)*Math.PI,o=s===100?40:32;for(let l=0;l<=o;l++){let h=a(l/o),u=Math.cos(h),d=Math.sin(h),p=l%4===0?49:54;Ce(i,u*p,d*p,u*59,d*59,l>o-4&&s===80?"#ea9953":Pi?"#ffcf86":"#ecf2dc",l%4===0?2.5:1),l%4===0&&i.fillText(Math.round(l*s/o),u*39,d*39+3)}let c=a(Math.min(n/s,1));Ce(i,0,0,Math.cos(c)*54,Math.sin(c)*54,"#ff6f3b",3),ke(i,0,0,7,"#676c70"),i.fillText(r,0,31),i.restore()}function hh(i,t,e,n){i.beginPath(),i.roundRect(t-n/2,e,n,40,6),i.fillStyle="#0a1012",i.fill(),i.strokeStyle="#52595a",i.lineWidth=2,i.stroke();for(let s=0;s<5;s++)Ce(i,t-n/2+5,e+6+s*7,t+n/2-5,e+6+s*7,"#393f40",3);Ce(i,t-10,e+20,t+10,e+20,"#9a9b91",4)}function qv(i,t,e,n,s,r){let a=e-t,o=i.createLinearGradient(0,-174,0,-143);o.addColorStop(0,"#d7e0de"),o.addColorStop(.22,r),o.addColorStop(1,"#13191a"),i.fillStyle=o,i.beginPath(),i.moveTo(t,-125),i.quadraticCurveTo(s-a*.32,-173,s,-171),i.quadraticCurveTo(s+a*.37,-171,e,-119),i.lineTo(e,0),i.lineTo(t,0),i.fill();for(let c of[-1,1]){let l=c>0,h=l?e:t,u=Math.min(a*(l?.15:.04),l?185:54),d=l?60:28,p=h-c*u,x=h+c*18,g=i.createLinearGradient(p,n,p+c*d,n-10);g.addColorStop(0,"#363c3f"),g.addColorStop(1,"#181d20"),Ce(i,p,n,x,-113,"#090e10",d+12),Ce(i,p,n,x,-113,g,d),Ce(i,p-c*(d/2-2),n,x-c*(d/2-2),-113,"#52595b",3)}}function Yv(i,t,e,n,s){let r=e-t,a=n.region.weather==="drizzle"?n.time%2.5:9,o=a<1.1?Math.sin(a/1.1*Math.PI):0,c=Math.min(r*.3,330),l=Math.PI+.05+o*1.45,h=[t+r*.3,t+r*.66].map(u=>s(u,-184));n.wipe={sweep:o,angle:l,pivots:h,len:c*s.scale};for(let u of[t+r*.3,t+r*.66]){let d=Math.PI+.05+o*1.45,p=u+Math.cos(d)*c,x=-184+Math.sin(d)*c*.75;Ce(i,u,-184,p,x,"#121517",7),Ce(i,u,-184,p,x,"#3a3f42",2),ke(i,u,-184,7,"#121517")}}function $v(i,t,e,n,s){let r=n.drops||=[];if(n.region.weather==="drizzle"&&n.player.v>-1){let o=Math.min(4,Math.round(s*(14+Math.abs(n.player.v)*1.2)+Math.random()*.6));for(let c=0;c<o&&r.length<260;c++)r.push({x:Math.random()*t,y:Math.random()*e*.8,r:1.5+Math.random()*3})}let a=n.wipe;if(a&&a.sweep>0)for(let o=r.length-1;o>=0;o--){let c=r[o];for(let l of a.pivots){let h=c.x-l.x,u=(c.y-l.y)/.75;if(h*h+u*u>a.len*a.len)continue;let d=Math.atan2(u,h);if(d<0&&(d+=Math.PI*2),d>=Math.PI&&d<=a.angle){r.splice(o,1);break}}}for(let o of r)i.fillStyle="rgba(225,235,245,0.32)",i.beginPath(),i.arc(o.x,o.y,o.r,0,Math.PI*2),i.fill(),i.fillStyle="rgba(40,50,60,0.25)",i.beginPath(),i.arc(o.x,o.y+o.r*.35,o.r*.7,0,Math.PI),i.fill()}function Zv(i,t,e,n){let s=n.mirrorRect,r=Math.max(4,s.top-2),a=Math.max(r+30,e*.14),o=i.createLinearGradient(0,0,0,a);o.addColorStop(0,"#4b4741"),o.addColorStop(1,"#2c2a27"),i.fillStyle=o,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.closePath(),i.fill(),Pi&&(i.fillStyle="rgba(6,8,18,0.55)",i.fill()),i.strokeStyle="#1b1a18",i.lineWidth=3,i.beginPath(),i.moveTo(t,a),i.bezierCurveTo(t*.8,r,t*.2,r,0,a),i.stroke();for(let[c,l]of[[.06,.36],[.64,.94]])i.fillStyle="#3a3733",i.beginPath(),i.roundRect(t*c,r+2,t*(l-c),Math.max(8,(a-r)*.35),6),i.fill();i.fillStyle="#1c1d1e",i.beginPath(),i.roundRect(t/2-14,0,28,s.top+2,4),i.fill()}var Re=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.round(Math.min(255,s*t));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`};function Jv(i,t,e){i.fillStyle=e,i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()}function Kv(i,t){let e=-t*3.6,n=Pi?.5:1,s=Re("#6b4a35",n),r=Re("#8a6248",n),a=Re("#3e2a1c",n),o=Re("#24170f",n),c=Re("#2f3f55",n),l=Re("#41577a",n),h=Re("#1b2431",n);for(let u of[-1,1]){let d=u*.72+e,p=Math.sin(d)*qn,x=ff-Math.cos(d)*qn,g=Math.cos(d),m=Math.sin(d),f=(et,pt)=>[p+et*g+pt*m,x+et*m-pt*g],[v,y]=f(0,40),w=u*560,R=460,A=w-v,E=R-y,L=Math.hypot(A,E),M=-E/L,S=A/L,D=(et,pt,K,ht,bt=0)=>{let St=(Rt,k,q)=>[v+A*Rt+M*(q*k+bt),y+E*Rt+S*(q*k+bt)];return[St(K,et,1),St(ht,pt,1),St(ht,pt,-1),St(K,et,-1)]},G=(et,pt)=>[v+A*et+M*pt,y+E*et+S*pt],st=et=>30+40*et,U=G(.5,0),F=i.createLinearGradient(U[0]+M*50*u,U[1]+S*50*u,U[0]-M*50*u,U[1]-S*50*u);F.addColorStop(0,l),F.addColorStop(.45,c),F.addColorStop(1,h),i.fillStyle=F,i.beginPath();let Y=G(.04,st(.04));i.moveTo(Y[0],Y[1]);let rt=G(.5,st(.5)+8),ot=G(1,st(1));i.quadraticCurveTo(rt[0],rt[1],ot[0],ot[1]),Y=G(1,-st(1)),i.lineTo(Y[0],Y[1]),rt=G(.5,-st(.5)-8),ot=G(.04,-st(.04)),i.quadraticCurveTo(rt[0],rt[1],ot[0],ot[1]),i.closePath(),i.fill(),i.strokeStyle=Re("#121922",n),i.lineWidth=2,i.stroke();for(let[et,pt,K]of[[.2,-8,18],[.3,10,22],[.42,-4,26]]){let[ht,bt]=G(et,pt-K/2),[St,Rt]=G(et+.03,pt+K/2);Ce(i,ht,bt,St,Rt,h,2.5)}Jv(i,D(32,35,.02,.09),h),i.save(),i.translate(p,x),i.rotate(d),i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(u*6,10,46,20,0,0,Math.PI*2),i.fill();let tt=i.createLinearGradient(0,-6,0,20);tt.addColorStop(0,s),tt.addColorStop(1,a);for(let et=0;et<4;et++){let pt=u*(-26+et*17)+u*4;i.fillStyle=tt,i.beginPath(),i.roundRect(pt-8,-12,16,31-Math.abs(et-1.5)*3,[4,4,8,8]),i.fill(),i.strokeStyle=o,i.lineWidth=1.5,i.stroke()}i.fillStyle=s,i.beginPath(),i.ellipse(-u*34,4,10,15,u*.5,0,Math.PI*2),i.fill(),i.strokeStyle=o,i.lineWidth=1.5,i.stroke(),i.fillStyle=r,i.beginPath(),i.ellipse(-u*36,0,4,7,u*.5,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(-34,-14);for(let et=0;et<4;et++){let pt=-34+et*17,K=pt+17;i.quadraticCurveTo((pt+K)/2,-4,K,-14)}i.bezierCurveTo(44,-30,30,-52,10,-54),i.lineTo(-10,-54),i.bezierCurveTo(-30,-52,-44,-30,-34,-14),i.closePath();let dt=i.createLinearGradient(0,-54,0,-6);dt.addColorStop(0,a),dt.addColorStop(.6,s),dt.addColorStop(1,r),i.fillStyle=dt,i.fill(),i.strokeStyle=o,i.lineWidth=2,i.stroke();for(let et=0;et<3;et++)Ce(i,-12+et*12,-40,-17+et*17,-16,Re("#5b3f2c",n),2);i.fillStyle=a,i.beginPath(),i.roundRect(-22,-53,44,9,4),i.fill(),ke(i,u*12,-48.5,3.2,Re("#c9b48a",n),o,1),i.restore()}}function Qv(i,t){i.fillStyle="#1d2022",i.beginPath(),i.moveTo(t-120,10),i.lineTo(t-70,-250),i.lineTo(t+30,-290),i.lineTo(t+30,10),i.fill(),Ce(i,t-70,-250,t+30,-290,"#55595b",6),i.fillStyle="#2c3033",i.beginPath(),i.moveTo(t-100,10),i.lineTo(t-62,-200),i.lineTo(t+30,-232),i.lineTo(t+30,10),i.fill(),Ce(i,t-80,-120,t-20,-136,"#7d8285",10)}function df(i,t,e,n,s,r){i.save(),i.translate(t,e),ke(i,0,0,29,"#0b1215","#c3c8cb",3),i.fillStyle="#f4efd6",i.font="bold 8px Arial",i.textAlign="center";for(let o=0;o<=4;o++){let c=(.8+.4*(o/4))*Math.PI;Ce(i,Math.cos(c)*20,Math.sin(c)*20,Math.cos(c)*25,Math.sin(c)*25,o===r?"#ea9953":"#ecf2dc",1.5)}i.fillText(s,0,14);let a=(.8+.4*Math.min(1,Math.max(0,n)))*Math.PI;Ce(i,0,0,Math.cos(a)*22,Math.sin(a)*22,"#ff6f3b",2.5),ke(i,0,0,4,"#676c70"),i.restore()}function jv(i,t,e){i.fillStyle="#0d1214",i.beginPath(),i.roundRect(t-92,e,184,30,5),i.fill(),i.strokeStyle="#4c5254",i.lineWidth=2,i.stroke(),i.fillStyle="#2a1d0c",i.fillRect(t-40,e+6,80,18),i.fillStyle="#ffb347",i.font="bold 13px monospace",i.textAlign="center",i.fillText("FM 93.5",t,e+20);for(let n of[-1,1])ke(i,t+n*66,e+15,10,"#272d30","#8a9092",2)}function t_(i,t,e,n){for(let s=0;s<n;s++)i.fillStyle="#0f1416",i.beginPath(),i.roundRect(t+s*30,e,22,30,4),i.fill(),i.fillStyle="#2b3235",i.beginPath(),i.roundRect(t+s*30+3,e+3+s%2*10,16,14,3),i.fill()}function uh(i,t){Pi&&(i.shadowColor="rgba(255,170,80,0.85)",i.shadowBlur=14),t(),i.shadowBlur=0}var qn=250,ff=62;function e_(i,t,e,n){let s=Pi?.5:1,r=n.v<-.2?.32:n.v>.2?-.22:0;e.gearLean=(e.gearLean||0)+(r-(e.gearLean||0))*.15,e.handbrake=(e.handbrake||0)+((Math.abs(n.v)<.3?1:0)-(e.handbrake||0))*.12,i.save(),i.translate(t-150,95+(1-e.handbrake)*45),i.rotate(.95),i.fillStyle=Re("#1a1d1f",s),i.beginPath(),i.roundRect(-14,-125,28,130,13),i.fill(),i.fillStyle=Re("#2f3538",s),i.beginPath(),i.roundRect(-8,-119,8,110,4),i.fill(),ke(i,0,-122,7,Re("#b8bdbf",s),Re("#5c6264",s),2),i.restore(),i.fillStyle=Re("#151819",s),i.beginPath(),i.moveTo(t-70,60),i.quadraticCurveTo(t-34,26,t-18,4),i.lineTo(t+18,4),i.quadraticCurveTo(t+34,26,t+70,60),i.fill(),Ce(i,t-24,14,t+24,14,Re("#272c2e",s),3),i.save(),i.translate(t,6),i.rotate(e.gearLean),ke(i,0,0,9,Re("#8d9395",s),null),Ce(i,0,0,0,-16,Re("#9aa0a2",s),8);let a=i.createRadialGradient(-7,-42,3,0,-34,22);a.addColorStop(0,Re("#5d6366",s)),a.addColorStop(1,Re("#0d0f10",s)),ke(i,0,-34,20,a,Re("#050607",s),2),i.lineWidth=1.5,i.strokeStyle=Re("#c9cdce",s),i.beginPath();for(let o of[-8,0,8])i.moveTo(o,-41),i.lineTo(o,-28);i.moveTo(-8,-34.5),i.lineTo(8,-34.5),i.stroke(),i.restore()}function n_(i,t,e,n){let s=n.sim,r=s.player,a=Math.abs(r.v)*2.23694,o=e>t,c=o?Math.min(e/740,t/640):Math.min(e/740,t/1160),l=e-(o&&n.touchH||0),h=-t*n.driverX/c,u=h+t/c,d=s.vehicle.id!=="tractor";Pi=!!n.region.atDusk;let p=d?Math.max(h+165,-403):0;i.save(),i.translate(t*n.driverX,l+Math.min(5,r.longAcc)*c*.8-(n.headBob||0)*600*c),i.scale(c,c),d&&qv(i,h,u,-e/c-24,p,n.colour);let x=t*n.driverX,g=l+Math.min(5,r.longAcc)*c*.8-(n.headBob||0)*600*c,m=Object.assign((y,w)=>({x:x+y*c,y:g+w*c}),{scale:c});d&&Yv(i,h,u,n,m);let f=i.createLinearGradient(0,-173,0,-10);if(f.addColorStop(0,"#414749"),f.addColorStop(.36,"#202427"),f.addColorStop(1,"#0a0f10"),i.fillStyle=f,i.beginPath(),i.moveTo(h,10+(e-l)/c),i.lineTo(h,-124),i.quadraticCurveTo(p,-178,u,-124),i.lineTo(u,10+(e-l)/c),i.fill(),Pi&&(i.fillStyle="rgba(6,8,18,0.5)",i.fill()),Ce(i,h,-70,u,-70,"#898678",4),d&&(i.beginPath(),i.moveTo(h,-124),i.quadraticCurveTo(p,-178,u,-124),i.lineWidth=9,i.strokeStyle=n.colour,i.stroke(),Qv(i,u)),d){for(let y of[-1,1])hh(i,p+y*81,-127,109);i.fillStyle="#12181a",i.beginPath(),i.roundRect(p-17,-125,34,36,6),i.fill(),i.beginPath(),i.moveTo(p,-118),i.lineTo(p+11,-99),i.lineTo(p-11,-99),i.closePath(),i.strokeStyle="#e65846",i.lineWidth=3,i.stroke(),uh(i,()=>jv(i,p,-86)),i.fillStyle="#080e10",i.beginPath(),i.roundRect(p-130,-57,260,60,8),i.fill();for(let y of[-1,1]){let w=p+y*100-(y<0?8:0);ke(i,w,-26,18,"#262d30","#707572",3),Ce(i,w,-41,w,-33,"#efcf8e",2)}i.fillStyle="#182824",i.fillRect(p-86,-43,112,34),i.fillStyle="#ffc879",i.font="bold 18px monospace",i.textAlign="center",i.fillText(Math.floor(s.time/60)+":"+String(Math.floor(s.time%60)).padStart(2,"0"),p-30,-20)}else hh(i,-319,-124,110);hh(i,Math.min(360,u-60),-124,96),i.fillStyle="#14191a",i.beginPath(),i.roundRect(-206,-187,412,240,69),i.fill(),uh(i,()=>{uf(i,-88,-100,a,80,"MPH"),uf(i,88,-100,s.health,100,"CAR %")});let v=Math.min(1,r.s/s.road.length);uh(i,()=>{df(i,-252,-112,.85-.5*v,"FUEL",0),df(i,252,-112,Math.min(.5,s.time/60),"TEMP",4)}),d&&t_(i,Math.min(300,u-150),-66,4),i.textAlign="center",i.fillStyle="#ffcf70",i.font="bold 18px monospace",i.fillText(r.v<-.2?"R":r.v>.2?"D":"N",0,-118),d&&e_(i,p+62,n,r),(n.handbrake||0)>.5&&(i.save(),i.shadowColor="#ff3b2f",i.shadowBlur=10,ke(i,0,-92,9,null,"#ff4a3a",2.5),i.fillStyle="#ff4a3a",i.font="bold 12px sans-serif",i.fillText("!",0,-88),i.restore()),i.save(),i.translate(0,ff),i.rotate(-r.steer*3.6),ke(i,0,0,qn,null,"#0c0b0a",50),ke(i,0,0,qn,null,"#2b2420",40),ke(i,0,0,qn+8,null,"#3d342e",10),i.setLineDash([9,7]),ke(i,0,0,qn-6,null,"#6b5a4c",2),i.setLineDash([]),Ce(i,0,-qn-18,0,-qn+16,"#e4b968",8);for(let y of[-1,1])Ce(i,y*(qn-4),-34,0,0,"#0b0f10",46),Ce(i,y*(qn-20),-36,0,0,"#72787a",5);ke(i,0,0,76,"#202526","#101617",6),ke(i,0,-17,21,"#15191a","#888f91",2),i.restore(),Kv(i,r.steer),i.restore()}function pf(i,t){let e=t.camIndex===1&&!t.arrived&&!t.attract;if(i.hidden=!e,i.parentElement.classList.toggle("cab",e),!e)return;let n=innerWidth,s=innerHeight,r=Math.min(1.5,devicePixelRatio);(i.width!==Math.round(n*r)||i.height!==Math.round(s*r))&&(i.width=Math.round(n*r),i.height=Math.round(s*r),t.touchH=document.getElementById("touch")?.offsetHeight||0);let a=i.getContext("2d");a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,s);let o=performance.now(),c=Math.min(.1,(o-(t.dropT||o))/1e3);t.dropT=o,t.sim.vehicle.id!=="tractor"&&$v(a,n,s,t,c),t.sim.vehicle.id!=="tractor"&&Zv(a,n,s,t),n_(a,n,s,t),t.doorGlass.visible&&t.mirrorOn&&i_(a,n,t.doorMirrorRect,t.colour)}function i_(i,t,e,n){i.fillStyle="#1b1f21",i.beginPath(),i.moveTo(e.x+e.w,e.y+e.h*.55),i.lineTo(t,e.y+e.h*.4),i.lineTo(t,e.y+e.h*.95),i.lineTo(e.x+e.w,e.y+e.h*.85),i.fill(),i.fillStyle=n,i.beginPath(),i.roundRect(e.x-9,e.y-9,e.w+18,e.h+18,14),i.fill(),i.globalCompositeOperation="destination-out",i.beginPath(),i.roundRect(e.x,e.y,e.w,e.h,8),i.fill(),i.globalCompositeOperation="source-over"}var Me=i=>document.getElementById(i),js=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Co=class{constructor(){this.root=Me("hud"),this.instruments=Me("instruments"),this.el={score:Me("hud-score"),streak:Me("hud-streak"),speed:Me("hud-speed"),gear:Me("hud-gear"),advisory:Me("hud-advisory"),health:Me("hud-health"),healthPct:Me("hud-health-pct"),dest:Me("hud-dest"),bar:Me("hud-progress-fill"),car:Me("hud-progress-car"),dist:Me("hud-dist"),time:Me("hud-time"),toasts:Me("toasts"),hint:Me("hint"),hintIcon:Me("hint-icon"),hintText:Me("hint-text"),prompt:Me("prompt"),promptText:Me("prompt-text"),promptBar:Me("prompt-bar"),hand:Me("wave-hand"),banner:Me("banner"),map:Me("minimap"),cam:Me("hud-cam")},this.ctx=this.el.map.getContext("2d"),this.hintsOn=!0,this.last={},this.frame=0}show(t){this.root.hidden=!t}reset(t){this.el.toasts.innerHTML="",this.prompt(null),this.el.dest.textContent=t.region.destination,this.last={},this.banner(t.region.title,t.region.goal)}set(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}banner(t,e){let n=this.el.banner;n.innerHTML='<div class="banner-title"></div><div class="banner-sub"></div>',n.firstChild.textContent=t,n.lastChild.textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}update(t,e){this.frame++,pf(this.instruments,e);let n=t.player,s=Math.round(Math.abs(n.v)*2.23694);this.set("score",this.el.score,t.score.total.toLocaleString("en-GB")),this.set("streak",this.el.streak,`Courtesy \xD7${(t.score.mult*t.score.streakMult).toFixed(2)}`),this.set("speed",this.el.speed,String(s)),this.set("gear",this.el.gear,n.v<-.2?"R":Math.abs(n.v)<.2?"N":"D");let r=Math.round(t.advisory*2.23694/5)*5;this.set("adv",this.el.advisory,String(r));let a=Math.abs(n.v)>t.advisory*1.12+1.5;this.last.over!==a&&(this.last.over=a,this.el.speed.parentElement.classList.toggle("over",a));let o=Math.round(t.health);this.last.hp!==o&&(this.last.hp=o,this.el.health.style.width=`${o}%`,this.el.health.style.background=o>60?"var(--good)":o>30?"var(--warn)":"var(--bad)",this.el.healthPct.textContent=`${o}%`);let c=Math.min(1,n.s/t.road.finishS);this.el.bar.style.width=`${c*100}%`,this.el.car.style.left=`${c*100}%`;let l=Math.max(0,t.road.finishS-n.s);this.set("dist",this.el.dist,l>400?`${(l/1609).toFixed(1)} mi to go`:`${Math.round(l/.9144)} yds to go`),this.set("time",this.el.time,`${js(t.time)} / ${js(t.region.targetTime)}`),this.last.late!==t.time>t.region.targetTime&&(this.last.late=t.time>t.region.targetTime,this.el.time.classList.toggle("late",this.last.late));let h=this.hintsOn?t.currentHint():null,u=h?h.text:"";if(this.last.hint!==u&&(this.last.hint=u,this.el.hint.classList.toggle("show",!!h),this.el.hint.classList.toggle("urgent",!!h?.urgent),h&&(this.el.hintIcon.textContent=h.icon||"\u2139\uFE0F",this.el.hintText.textContent=h.text)),t.waveWindow){let d=Math.max(0,t.waveWindow.until-t.time)/4.5;this.el.promptBar.style.transform=`scaleX(${d})`}this.drawMap(t,e)}points(t,e,n){this.toast(`${e}${n?" "+n:""}`,t>=0?"good":"bad",t)}toast(t,e="info",n=null){let s=this.el.toasts,r=document.createElement("div");if(r.className=`toast ${e}`,n!==null){let o=document.createElement("b");o.textContent=(n>0?"+":"")+n,r.appendChild(o)}let a=document.createElement("span");for(a.textContent=t,r.appendChild(a),s.prepend(r);s.children.length>5;)s.lastChild.remove();setTimeout(()=>r.classList.add("out"),e==="info"?3600:2600),setTimeout(()=>r.remove(),e==="info"?4200:3200)}prompt(t){let e=this.el.prompt;if(!t){e.classList.remove("show");return}this.el.promptText.textContent=t,this.el.promptBar.style.transform="scaleX(1)",e.classList.add("show")}wave(){let t=this.el.hand;t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}camLabel(t){let e=this.el.cam;e.textContent={chase:"Chase cam",cab:"Driver\u2019s seat",high:"High cam"}[t]||t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}drawMap(t,e){if(this.frame%2)return;let n=this.el.map,s=Math.min(2,window.devicePixelRatio||1),r=n.clientWidth,a=n.clientHeight;if(!r)return;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));let o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a);let c=t.road,l=t.player,h=c.toWorld(l.s,l.d),u=h.theta+l.ang,d=Math.sin(u),p=Math.cos(u),x=75,g=a*.5/x,m=r/2,f=a*.68,v=(E,L)=>{let M=E-h.x,S=L-h.z,D=M*d+S*p,G=-M*p+S*d;return[m+G*g,f-D*g]},y={},w=E=>{let L=[];for(let M=l.s-x*.6;M<=l.s+x*1.3;M+=2){if(M<0||M>c.length)continue;let S=E>0?c.leftEdge(M):-c.rightEdge(M);c.toWorld(M,S,y),L.push(v(y.x,y.z))}return L},R=w(1),A=w(-1);o.beginPath(),R.forEach(([E,L],M)=>M?o.lineTo(E,L):o.moveTo(E,L));for(let E=A.length-1;E>=0;E--)o.lineTo(A[E][0],A[E][1]);o.closePath(),o.fillStyle="rgba(70,70,74,0.95)",o.strokeStyle="rgba(255,255,255,0.35)",o.lineWidth=3,o.stroke(),o.fill(),o.font="700 9px Overpass, sans-serif",o.textAlign="center",o.textBaseline="middle";for(let E of c.passingPlaces){if(E.mid<l.s-x*.6||E.mid>l.s+x*1.3)continue;c.toWorld(E.mid,E.side*(c.baseHalf(E.mid)+E.extra*1.6),y);let[L,M]=v(y.x,y.z);o.fillStyle="#ffffff",o.beginPath(),o.moveTo(L,M-6),o.lineTo(L+6,M),o.lineTo(L,M+6),o.lineTo(L-6,M),o.closePath(),o.fill(),o.fillStyle="#111",o.fillText("P",L,M+.5)}for(let E of t.entities){if(Math.abs(E.s-l.s)>x*1.3)continue;c.toWorld(E.s,E.d,y);let[L,M]=v(y.x,y.z),S=E.kind==="npc"?E.category==="vehicle"?"#ff6b4a":"#ffd23f":E.kind==="sheep"?"#f4f1e8":E.kind==="cow"?"#c98b5a":E.kind==="person"?"#ffd23f":"#bbbbbb",D=E.kind==="npc"&&E.category==="vehicle"?3.6:2.4;o.fillStyle=S,o.beginPath(),o.arc(L,M,D,0,Math.PI*2),o.fill()}o.save(),o.translate(m,f),o.fillStyle="#4ad66d",o.strokeStyle="#0b2a14",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,6),o.lineTo(0,3),o.lineTo(-5,6),o.closePath(),o.fill(),o.stroke(),o.restore()}};var mf={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"handbrake",KeyH:"horn",KeyT:"wave",KeyC:"camera",KeyV:"mirror",KeyM:"mute",KeyP:"pause",Escape:"pause",KeyJ:"hints"},Po=["horn","wave","camera","mirror","mute","pause","hints"],Lo=class{constructor(){this.held=new Set,this.edges=new Set,this.touch=new Set,this.steerAxis=0,this.enabled=!0,window.addEventListener("keydown",t=>{let e=mf[t.code];e&&(t.target&&/input|textarea|select/i.test(t.target.tagName)||(t.preventDefault(),!this.held.has(e)&&Po.includes(e)&&this.edges.add(e),this.held.add(e)))}),window.addEventListener("keyup",t=>{let e=mf[t.code];e&&this.held.delete(e)}),window.addEventListener("blur",()=>this.held.clear())}bindTouch(t){let e=new Map,n=()=>{this.touch=new Set(e.values());for(let r of t.querySelectorAll("[data-act]"))r.classList.toggle("down",this.touch.has(r.dataset.act))};t.addEventListener("pointerdown",r=>{let a=r.target.closest?.("[data-act]");if(!a)return;r.preventDefault(),a.setPointerCapture?.(r.pointerId);let o=a.dataset.act;Po.includes(o)&&this.edges.add(o),e.set(r.pointerId,o),n()}),t.addEventListener("pointermove",r=>{let a=e.get(r.pointerId);if(!a||Po.includes(a))return;let o=document.elementFromPoint(r.clientX,r.clientY)?.closest?.("[data-act]")?.dataset.act;o&&o!==a&&!Po.includes(o)&&(e.set(r.pointerId,o),n())});let s=r=>e.delete(r.pointerId)&&n();for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,s);t.addEventListener("touchstart",r=>r.target.closest?.("[data-act]")&&r.preventDefault(),{passive:!1});for(let r of["contextmenu","selectstart"])t.addEventListener(r,a=>a.preventDefault());window.addEventListener("blur",()=>{e.clear(),n()})}is(t){return this.held.has(t)||this.touch.has(t)}read(){let t=(this.is("left")?1:0)-(this.is("right")?1:0),e=this.is("up")?1:0,n=this.is("down")?1:0,s=this.is("handbrake"),r=[];try{r=navigator.getGamepads?navigator.getGamepads():[]}catch{r=[]}for(let o of r){if(!o)continue;let c=o.axes[0]||0;Math.abs(c)>.15&&(t=-c);let l=o.buttons[7]?.value||0,h=o.buttons[6]?.value||0;l>.05&&(e=l),h>.05&&(n=h),o.buttons[0]?.pressed&&(s=!0);let u={2:"horn",3:"wave",4:"camera",9:"pause"};for(let[d,p]of Object.entries(u)){let x=o.buttons[d]?.pressed,g="gp"+d;x&&!this.held.has(g)&&this.edges.add(p),x?this.held.add(g):this.held.delete(g)}}let a={steer:t,throttle:e,brake:n,handbrake:s,horn:this.edges.has("horn"),wave:this.edges.has("wave"),camera:this.edges.has("camera"),mirror:this.edges.has("mirror"),mute:this.edges.has("mute"),pause:this.edges.has("pause"),hints:this.edges.has("hints")};return this.edges.clear(),a}};var Io=class{constructor(){this.ctx=null,this.muted=!1,this.volume=.7,this.birdT=2,this.callT=6}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;let n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);let s=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,s,e.sampleRate);let r=this.noiseBuf.getChannelData(0),a=0;for(let o=0;o<s;o++){let c=Math.random()*2-1;a=.98*a+.02*c,r[o]=c*.6+a*3}this.engOsc1=e.createOscillator(),this.engOsc2=e.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2.type="square",this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.chug=e.createGain(),this.chug.gain.value=1,this.chugLfo=e.createOscillator(),this.chugDepth=e.createGain(),this.chugDepth.gain.value=0,this.chugLfo.connect(this.chugDepth).connect(this.chug.gain),this.engOsc1.connect(this.engFilter),this.engOsc2.connect(this.engFilter),this.engFilter.connect(this.chug).connect(this.engGain).connect(this.master),this.engOsc1.start(),this.engOsc2.start(),this.chugLfo.start(),this.scrapeLeaves=this.loopNoise("highpass",2400,.7),this.scrapeStone=this.loopNoise("bandpass",700,1.5),this.windLoop=this.loopNoise("lowpass",380,.5),this.rainLoop=this.loopNoise("highpass",5e3,.4)}loopNoise(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let a=s.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;let o=s.createGain();return o.gain.value=0,r.connect(a).connect(o).connect(this.master),r.start(),{g:o,f:a}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}get t(){return this.ctx.currentTime}engine(t,e,n,s){if(!this.ctx)return;let r=this.t,a;if(n==="tractor")a=32+t*38+e*6,this.chugLfo.frequency.setTargetAtTime(a/2,r,.1),this.chugDepth.gain.setTargetAtTime(.55,r,.1);else{let l=Math.min(4,Math.floor(t*5*1.15));a=46+(t*5*1.15-l)*62+l*7+e*8,this.chugDepth.gain.setTargetAtTime(.08,r,.1),this.chugLfo.frequency.setTargetAtTime(a/2,r,.1)}this.engOsc1.frequency.setTargetAtTime(a,r,.06),this.engOsc2.frequency.setTargetAtTime(a*.501,r,.06),this.engFilter.frequency.setTargetAtTime(260+e*900+t*500,r,.08);let o=s?0:(n==="tractor"?.09:.05)+e*.03+t*.03;this.engGain.gain.setTargetAtTime(o,r,.1)}quiet(){if(!this.ctx)return;let t=this.t;for(let e of[this.engGain,this.scrapeLeaves.g,this.scrapeStone.g,this.windLoop.g,this.rainLoop.g])e.gain.setTargetAtTime(0,t,.05)}scrape(t,e){if(!this.ctx)return;let n=this.t,s=e===1||e===3;this.scrapeLeaves.g.gain.setTargetAtTime(s?0:t*.35,n,.05),this.scrapeStone.g.gain.setTargetAtTime(s?t*.5:0,n,.05)}ambience(t,e,{sheep:n=1/0,cow:s=1/0,horse:r=1/0,inCab:a=!1}={}){if(!this.ctx)return;let o=this.t;this.gust=(this.gust??.5)+(Math.random()-.5)*t*.8,this.gust=Math.min(1,Math.max(0,this.gust+(.5-this.gust)*t*.05));let c=e==="scotland"?.12:e==="wales"?.08:.04;this.windLoop.g.gain.setTargetAtTime(c*(.5+this.gust),o,.4),this.windLoop.f.frequency.setTargetAtTime(260+this.gust*520,o,.4);let l=e==="wales";if(this.rainLoop.g.gain.setTargetAtTime(l?a?.075:.05:0,o,.5),l)for(this.dropT=(this.dropT??0)-t;this.dropT<0;)this.dropT+=(a?.03:.1)*(.3+Math.random()*1.4),this.noise(.018,a?.05:.015,"bandpass",2500+Math.random()*3500,3,Math.random()*.02);if(this.birdT-=t,this.birdT<0&&(this.birdT=e==="england"?.6+Math.random()*2.5:3+Math.random()*6,e==="scotland"?this.curlew():Math.random()<.4?this.song():this.chirp()),this.callT-=t,this.callT<0){let h=Math.min(n,s,r);if(this.callT=1.5+Math.random()*3.5,h<45){let u=1-h/45;h===n?this.baa(.2+.6*u):h===s?this.moo(.2+.6*u):this.neigh(.2+.5*u)}}}song(){let t=1500+Math.random()*700,e=4+Math.floor(Math.random()*4),n=0;for(let s=0;s<e;s++){let r=t*(1+Math.floor(Math.random()*5)*.12),a=s<e-2?.12+Math.random()*.1:.05;this.tone("sine",r,a,.022,{attack:.02,glideTo:r*(.92+Math.random()*.2),vibrato:25,vibRate:30,delay:n}),n+=a+.03}}critter(t){if(this.ctx){if(t==="bird"||t==="crow"||t==="pheasant")for(let e=0;e<6;e++)this.noise(.04,t==="bird"?.025:.04,"bandpass",t==="bird"?1800:900,1.2,e*.06);if(t==="crow")for(let e=0;e<2;e++)this.tone("sawtooth",620,.22,.03,{attack:.01,filter:["bandpass",1100,4],glideTo:470,delay:.15+e*.32});else if(t==="pheasant")for(let e=0;e<2;e++)this.tone("square",900,.12,.03,{attack:.005,filter:["bandpass",1400,5],glideTo:700,delay:e*.18})}}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}tone(t,e,n,s,{attack:r=.01,filter:a=null,glideTo:o=null,vibrato:c=0,vibRate:l=6,delay:h=0}={}){if(!this.ctx)return;let u=this.ctx,d=this.t+h,p=u.createOscillator();p.type=t,p.frequency.setValueAtTime(e,d),o&&p.frequency.exponentialRampToValueAtTime(o,d+n);let x=u.createGain(),g=p;if(a){let m=u.createBiquadFilter();m.type=a[0],m.frequency.value=a[1],m.Q.value=a[2]||1,g.connect(m),g=m}if(c){let m=u.createOscillator(),f=u.createGain();m.frequency.value=l,f.gain.value=c,m.connect(f).connect(p.frequency),m.start(d),m.stop(d+n+.1)}g.connect(x).connect(this.master),this.env(x,d,r,s,n),p.start(d),p.stop(d+r+n+.05)}noise(t,e,n,s,r=1,a=0){if(!this.ctx)return;let o=this.ctx,c=this.t+a,l=o.createBufferSource();l.buffer=this.noiseBuf;let h=o.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r;let u=o.createGain();l.connect(h).connect(u).connect(this.master),this.env(u,c,.005,e,t),l.start(c,Math.random()),l.stop(c+t+.05)}horn(t){let e=t==="tractor"?260:t==="suv"?340:400;this.tone("square",e,.35,.09,{filter:["lowpass",1800]}),this.tone("square",e*1.25,.35,.07,{filter:["lowpass",1800]})}baa(t=1){if(t<=.02)return;let e=330+Math.random()*120;this.tone("sawtooth",e,.55,.06*t,{attack:.04,filter:["bandpass",1100,2],vibrato:28,vibRate:9,glideTo:e*.85})}moo(t=1){t<=.02||this.tone("sawtooth",125,1.3,.08*t,{attack:.25,filter:["lowpass",520,3],glideTo:92,vibrato:3,vibRate:5})}neigh(t=1){t<=.02||this.tone("sawtooth",700,.9,.05*t,{attack:.03,filter:["bandpass",1400,3],vibrato:90,vibRate:14,glideTo:380})}chirp(){let t=2600+Math.random()*1800,e=2+Math.floor(Math.random()*4);for(let n=0;n<e;n++)this.tone("sine",t*(1+n%2*.12),.07,.025,{attack:.005,glideTo:t*1.3,delay:n*.11})}curlew(){this.tone("sine",1700,.9,.03,{attack:.2,glideTo:2300}),this.tone("sine",2100,.6,.025,{attack:.1,glideTo:2500,delay:.95})}crash(t){this.noise(.5+t*.4,.25+t*.35,"lowpass",1800),this.tone("sine",70,.4,.3*t+.1,{glideTo:40}),this.noise(.25,.15*t,"highpass",4e3,1,.05)}thud(t){this.tone("sine",85,.3,.2+t*.2,{glideTo:45}),this.noise(.2,.1+t*.1,"lowpass",900)}bump(t){this.tone("sine",60,.15,.08+t*.12,{glideTo:40})}splash(t){this.noise(.7+t*.6,.15+t*.25,"bandpass",1300,.8),this.noise(.4,.1+t*.1,"highpass",3500,1,.1)}rattle(t){let e=6+Math.floor(t);for(let n=0;n<e;n++)this.noise(.03,.12,"bandpass",2200,4,n*.045)}chime(t){t?(this.tone("sine",880,.18,.05),this.tone("sine",1320,.25,.04,{delay:.08})):(this.tone("triangle",330,.22,.05),this.tone("triangle",247,.3,.05,{delay:.12}))}whoosh(){this.noise(.25,.04,"bandpass",1800,1.5)}};function s_(){let i=navigator.userAgent,t=window.matchMedia?.("(pointer: coarse)").matches,e=t?Math.min(screen.width,screen.height)>=600?"Tablet":"Phone":"Computer",n=/iPhone|iPad|iPod/.test(i)||/Macintosh/.test(i)&&t?"iOS":/Android/.test(i)?"Android":/Mac OS X/.test(i)?"macOS":/Windows/.test(i)?"Windows":/CrOS/.test(i)?"ChromeOS":/Linux/.test(i)?"Linux":"other",s=/Edg\//.test(i)?"Edge":/Firefox\//.test(i)?"Firefox":/CriOS|Chrome\//.test(i)?"Chrome":/Safari\//.test(i)?"Safari":`other (${i.slice(-60)})`;return`${e}, ${n}, ${s}, ${innerWidth}\xD7${innerHeight}`}function r_(i,t,e){let n=location.hostname,s=/itch\.zone$|hwcdn\.net$|itch\.io$/.test(n)?"itch.io":n.endsWith("github.io")?"GitHub Pages":n||"local file",r=[`v${uo}`,s,e];if(t){let o=Math.round(Math.min(1,Math.max(0,t.player.s/t.road.length))*100);r.push(`${t.region.title}${i.random?` (random #${i.seed})`:i.daily?` (daily ${i.route?.slice(-8)??"lane"})`:""}${i.dusk?" at dusk":""}`,t.vehicle.name,`${o}% along`,js(t.time),`score ${Math.round(t.summary?.final??t.score.total)}`,`condition ${Math.round(t.health)}%`),t.failReason&&r.push(`ended: ${t.failReason}`)}else r.push(Bn[i.region]?.title,In[i.vehicle]?.name);r.push(s_());let a=new URL(Ji.url);return Ji.detailsEntry&&(a.searchParams.set("usp","pp_url"),a.searchParams.set(Ji.detailsEntry,r.filter(Boolean).join(" \xB7 "))),a.toString()}function tr(i,t,e){for(let n of document.querySelectorAll("[data-feedback-ask]"))n.hidden=!Ji.url;for(let n of document.querySelectorAll("[data-feedback]"))n.hidden=!Ji.url,Ji.url&&(n.href=r_(i,t,e))}async function gf(i,t,e=1e4){if(!fo.url)return null;let n=new AbortController,s=setTimeout(()=>n.abort(),e);try{let r=await fetch(`${fo.url}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:fo.key,"Content-Type":"application/json"},body:JSON.stringify(t),signal:n.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(s)}}async function dh(i,t=10){let e=await gf("top_scores",{p_route:i,p_limit:t});return Array.isArray(e)?e:null}async function yf({name:i,route:t,vehicle:e,score:n,time:s,condition:r}){let a=await gf("submit_score",{p_name:i,p_route:t,p_vehicle:e,p_score:Math.round(n),p_time_s:Math.round(s),p_condition:Math.round(r),p_version:uo});return a&&typeof a.ok=="boolean"?a:{ok:!1,reason:"offline"}}var a_=/(fuck|shit|cunt|bitch|wank|twat|pussy|nigg|fagg|slut|whore|rapist|nazi|hitler|retard|spastic|kike|bellend|tosser|bollock|asshole|dildo|porn)/,o_=/^[A-Za-z0-9][A-Za-z0-9 _.'-]{0,14}[A-Za-z0-9.]$/;function xf(i){let t=i.trim().replace(/\s+/g," ");if(t.length<2)return"At least 2 characters, please.";if(t.length>16)return"16 characters at most.";if(!o_.test(t))return"Letters, numbers, spaces and . _ ' - only.";let e=t.toLowerCase().replace(/[013457@$]/g,n=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s"})[n]).replace(/[^a-z]/g,"");return a_.test(e)?"Let\u2019s keep it family-friendly.":null}var vf=(i,t=new Date)=>`daily-${i}-${t.toISOString().slice(0,10).replace(/-/g,"")}`,_f=i=>(Math.imul(+i.slice(-8),2654435761)>>>0)%999983+1;var Nt=i=>document.getElementById(i),Pe=new URLSearchParams(location.search);function Uo(i){let t=Nt("error");t.hidden=!1,t.textContent=String(i).slice(0,800)}window.addEventListener("error",i=>Uo(i.error?.stack||i.message));window.addEventListener("unhandledrejection",i=>Uo(i.reason?.stack||i.reason));var me={get(i,t){try{let e=localStorage.getItem("crs."+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("crs."+i,JSON.stringify(t))}catch{}}},c_=Nt("game"),hn;try{hn=new wr({canvas:c_,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Pe.has("shot")})}catch(i){throw Uo("This browser could not start 3D graphics (WebGL), so the game cannot run here. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is switched on."),i}var Ef=window.matchMedia?.("(pointer: coarse)").matches||Pe.get("quality")==="low";hn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ef?1.25:1.5));hn.setSize(window.innerWidth,window.innerHeight,!1);hn.shadowMap.enabled=!Ef;hn.shadowMap.type=_l;hn.toneMapping=bl;hn.toneMappingExposure=1.05;var Nn=new Co,ph=new Lo;ph.bindTouch(Nt("touch"));var di=new Io;for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>i.touches.length>1&&i.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());{let i=document.querySelector("meta[name=viewport]"),t=i?.content,e=0,n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>{!i||e>0||!(window.visualViewport?.scale>1.01)||(i.content=t.replace("initial-scale=1","initial-scale=1.0"),requestAnimationFrame(()=>i.content=t),window.scrollTo(0,0))},400)};document.addEventListener("touchstart",r=>e=r.touches.length,{passive:!0}),document.addEventListener("touchend",r=>(e=r.touches.length,s()),{passive:!0}),window.visualViewport?.addEventListener("resize",s)}var ct={mode:"menu",region:Bn[me.get("region","england")]?me.get("region","england"):"england",vehicle:In[me.get("vehicle","hatch")]?me.get("vehicle","hatch"):"hatch",colour:me.get("colour",0),random:me.get("random",!1),daily:me.get("daily",!1)&&!me.get("random",!1),route:null,dusk:Pe.has("dusk")?Pe.get("dusk")==="1":me.get("dusk",!1),seed:null,game:null,paused:!1,hints:me.get("hints",!0),mirror:me.get("mirror",!0),sound:me.get("sound",!0)};di.setMuted(!ct.sound);Nn.hintsOn=ct.hints;var l_={england:3,wales:2,scotland:2},h_={hatch:'<path d="M6 32Q6 25 12 24L20 22Q26 14 34 14H42Q48 14 52 22L57 24Q61 25 61 30V32Q61 34 59 34H8Q6 34 6 32Z"/><path d="M23 22Q28 16.5 34 16.5H41Q45.5 16.5 49 22Z" fill="#cfe3ef"/><rect x="36" y="16" width="2.2" height="6.5" fill="currentColor"/><path d="M11 25.5 H57" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="58" y="26" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="6.5" y="26" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="17" cy="34" r="6" fill="#1d1d1d"/><circle cx="17" cy="34" r="2.5" fill="#b9bec2"/><circle cx="50" cy="34" r="6" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.5" fill="#b9bec2"/>',estate:'<path d="M4 32Q4 25 9 24L13 16Q14 14 17 14H44Q49 14 52 21L58 23.5Q62 24.5 62 29V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M15.5 21.5L17.6 16.5H43Q47 16.5 49.5 21.5Z" fill="#cfe3ef"/><rect x="27" y="16" width="2.2" height="6" fill="currentColor"/><rect x="38" y="16" width="2.2" height="6" fill="currentColor"/><path d="M8 25.5 H58" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="25.5" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="25.5" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="6" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.5" fill="#b9bec2"/><circle cx="51" cy="34" r="6" fill="#1d1d1d"/><circle cx="51" cy="34" r="2.5" fill="#b9bec2"/>',suv:'<path d="M4 32V22Q4 19 7 18L11 12Q12 10 15 10H46Q50 10 53 16L59 18Q62 19 62 23V32Q62 34 60 34H6Q4 34 4 32Z"/><path d="M13 17L15.5 12.5H45Q48 12.5 50 17Z" fill="#cfe3ef"/><rect x="27" y="12" width="2.2" height="5.5" fill="currentColor"/><rect x="38" y="12" width="2.2" height="5.5" fill="currentColor"/><path d="M7 21.5 H59" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/><rect x="59" y="22" width="2.5" height="2.5" rx="1" fill="#ffe9a8"/><rect x="4.5" y="22" width="2" height="2.5" rx="1" fill="#d8443c"/><circle cx="16" cy="34" r="7" fill="#1d1d1d"/><circle cx="16" cy="34" r="2.9" fill="#b9bec2"/><circle cx="50" cy="34" r="7" fill="#1d1d1d"/><circle cx="50" cy="34" r="2.9" fill="#b9bec2"/>',tractor:'<rect x="10" y="6" width="18" height="20" rx="3" fill="#cfe3ef" stroke="currentColor" stroke-width="3"/><rect x="7" y="3" width="24" height="4" rx="2"/><path d="M27 16H52Q57 16 58 21V28H27Z"/><rect x="55.5" y="19" width="2" height="7" rx="1" fill="#333"/><rect x="46" y="6" width="3" height="11" rx="1" fill="#555"/><circle cx="19" cy="31" r="10" fill="#1d1d1d"/><circle cx="19" cy="31" r="4.5" fill="#b9bec2"/><circle cx="52" cy="34" r="6" fill="#1d1d1d"/><circle cx="52" cy="34" r="2.5" fill="#b9bec2"/>'};function Mf(i,t){return me.get(`best.${i}.${t}`,0)}function Wr(){queueMicrotask(Cf);let i=Nt("regions");i.innerHTML="";for(let n of Pl){let s=Bn[n],r=Math.max(...Ll.map(o=>Mf(n,o))),a=document.createElement("button");a.className="card"+(ct.region===n?" sel":""),a.innerHTML=`
      <div class="stripe" style="background:linear-gradient(90deg, ${s.stripe[0]} 50%, ${s.stripe[1]} 50%)"></div>
      <div class="kicker">${s.name}</div>
      <div class="name"></div>
      <p class="blurb"></p>
      <div class="stat"><span>Tightness</span><span class="dots">${Do(l_[n],3)}</span></div>
      <div class="best">${r?"Best: "+r.toLocaleString("en-GB"):"&nbsp;"}</div>
      <div class="world" data-world="${n}"></div>`,a.querySelector(".name").textContent=s.title,a.querySelector(".blurb").textContent=s.blurb,a.onclick=()=>{ct.region=n,me.set("region",n),Wr(),No()},i.appendChild(a)}let t=Nt("vehicles");t.innerHTML="";for(let n of Ll){let s=In[n],r=s.colors[Math.min(ct.colour,s.colors.length-1)],a=Mf(ct.region,n),o=document.createElement("button");o.className="card"+(ct.vehicle===n?" sel":""),o.innerHTML=`
      <svg viewBox="0 0 66 42" style="color:${ct.vehicle===n?r:s.colors[0]}" fill="currentColor" aria-hidden="true">${h_[n]}</svg>
      <div class="name"></div>
      <div class="stat"><span>Width</span><span class="dots">${Do(s.stats.width,5)}</span></div>
      <div class="stat"><span>Top speed</span><span class="dots">${Do(s.stats.speed,5)}</span></div>
      <div class="stat"><span>Toughness</span><span class="dots">${Do(s.stats.toughness,5)}</span></div>
      <span class="mult">Score \xD7${s.mult.toFixed(2)}</span>
      ${a?`<div class="best">Best here: ${a.toLocaleString("en-GB")}</div>`:""}`,o.querySelector(".name").textContent=s.name,o.title=s.blurb,o.onclick=()=>{ct.vehicle=n,ct.colour=Math.min(ct.colour,s.colors.length-1),me.set("vehicle",n),Wr()},t.appendChild(o)}let e=Nt("colours");e.innerHTML='<span class="lbl">Paint:</span>',In[ct.vehicle].colors.forEach((n,s)=>{let r=document.createElement("button");r.className="swatch"+(ct.colour===s?" sel":""),r.style.background=n,r.setAttribute("aria-label",`Colour ${s+1}`),r.onclick=()=>{ct.colour=s,me.set("colour",s),Wr()},e.appendChild(r)}),Nt("random-route").checked=ct.random,Nt("daily").checked=ct.daily,Nt("dusk").checked=ct.dusk}function Do(i,t){let e="";for(let n=0;n<t;n++)e+=`<i class="${n<i?"on":""}"></i>`;return e}Nt("dusk").onchange=i=>{ct.dusk=i.target.checked,me.set("dusk",ct.dusk),No()};Nt("random-route").onchange=i=>Sf({random:i.target.checked,daily:!1});Nt("daily").onchange=i=>Sf({random:!1,daily:i.target.checked});function Sf({random:i,daily:t}){Object.assign(ct,{random:i,daily:t}),me.set("random",i),me.set("daily",t),Nt("random-route").checked=i,Nt("daily").checked=t}function Tf(){ct.game&&(ct.game.dispose(),ct.game=null)}var bf=0;function No(){clearTimeout(bf),bf=setTimeout(()=>{if(ct.mode==="menu"){Tf(),ct.game=new Gr({renderer:hn,regionId:ct.region,vehicleId:"estate",colour:"#5b6770",attract:!0,dusk:ct.dusk});for(let i=0;i<40;i++)ct.game.update(.1,null)}},60)}function Xr(i){ui=null;for(let t of["menu","pause","intro","results","loading"])Nt(t).hidden=t!==i}function qr({sameSeed:i=!1}={}){di.init(),document.activeElement?.blur(),window.focus(),Xr("loading"),ct.mode="loading",setTimeout(()=>{Tf(),(!i||!ct.route)&&(ct.route=ct.daily?vf(ct.region):ct.region,ct.seed=ct.random?Math.floor(Math.random()*1e6)+1:ct.daily?_f(ct.route):void 0);let t=In[ct.vehicle];if(ct.game=new Gr({renderer:hn,regionId:ct.region,vehicleId:ct.vehicle,colour:t.colors[Math.min(ct.colour,t.colors.length-1)],audio:di,hud:Nn,seed:ct.seed,autopilot:Pe.get("auto")==="1",forceEncounter:Pe.get("enc"),dusk:ct.dusk,onOver:(n,s,r)=>setTimeout(()=>u_(n,s,r),n==="fail"?1800:3400)}),ct.game.mirrorOn=ct.mirror,Nn.reset(ct.game.sim),Nn.show(!0),Xr(null),ct.mode="playing",ct.paused=!1,Pe.get("at")){let n=ct.game.sim;n.player.s=Number(Pe.get("at")),n.player.d=Number(Pe.get("d")||n.player.d),n.encounters=n.encounters.filter(s=>s.s>n.player.s+240),ct.game.snapCamera()}!me.get("introSeen",!1)&&(!Pe.has("play")||Pe.get("intro")==="1")&&If("start");let e=Number(Pe.get("ff")||0);for(let n=0;n<e;n+=.1)ct.game.update(.1,Df());if(Pe.get("cam"))for(;["chase","cab","high"][ct.game.camIndex]!==Pe.get("cam");)ct.game.cycleCamera()},40)}function u_(i,t,e){if(ct.mode!=="playing")return;ct.mode="results";let n=`best.${ct.region}.${ct.vehicle}`,s=me.get(n,0),r=i==="finish"&&t.final>s,a=fh()&&!ct.daily;r&&a&&me.set(n,t.final),Nt("res-stars").innerHTML=[0,1,2].map(h=>`<span class="${h<t.stars?"":"off"}">\u2605</span>`).join(""),Nt("res-title").textContent=t.title,Nt("res-sub").textContent=i==="finish"?`${e.region.title} in the ${e.vehicle.name.toLowerCase()} \xB7 ${js(e.time)} \xB7 ${Math.round(e.health)}% condition`:`${e.failReason} Have another go?`,Nt("res-score").textContent=t.final.toLocaleString("en-GB"),Nt("res-best").textContent=ct.random?"Random route: best scores not recorded":ct.daily?"Daily lane: a new one tomorrow":r&&a?"\u{1F3C6} New personal best!":s?`Your best: ${s.toLocaleString("en-GB")}`:"";let o=Nt("res-good"),c=Nt("res-bad");o.innerHTML="",c.innerHTML="";for(let h of e.score.entries()){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label+(h.count>1?` \xD7${h.count}`:"");let p=document.createElement("b");p.className=h.points>=0?"pos":"neg",p.textContent=(h.points>0?"+":"")+h.points.toLocaleString("en-GB"),u.append(d,p),(h.points>=0?o:c).appendChild(u)}o.children.length||(o.innerHTML="<li><span>Nothing yet. Patience pays!</span></li>"),c.children.length||(c.innerHTML="<li><span>Not a scratch. Impeccable.</span></li>");let l=Nt("res-bonus");l.innerHTML="";for(let h of t.bonuses){let u=document.createElement("li"),d=document.createElement("span");d.textContent=h.label;let p=document.createElement("b");p.textContent="+"+h.points.toLocaleString("en-GB"),u.append(d,p),l.appendChild(u)}Nn.prompt(null),d_(i,t,e),tr(ct,e,i==="finish"?"finished":"run ended"),Xr("results")}var fh=()=>!ct.random&&(ct.seed==null||ct.daily)&&!["auto","ff","enc","at","seed"].some(i=>Pe.has(i)),Af=i=>i.startsWith("daily-")?`Today\u2019s lane \xB7 ${Bn[i.split("-")[1]].title}`:Bn[i].title,Rf={};async function Oo(i=3){let t=await Promise.all(Pl.map(async e=>{let n=await dh(e,1);return n&&(Rf[e]=n[0]||null),!!n}));Cf(),t.includes(!1)&&i>1&&setTimeout(()=>Oo(i-1),5e3)}function Cf(){for(let i of document.querySelectorAll("[data-world]")){let t=Rf[i.dataset.world];i.textContent=t?`\u{1F30D} World best: ${t.score.toLocaleString("en-GB")} \xB7 ${t.name}`:t===null?"\u{1F30D} No world best yet":""}}var er=null;async function d_(i,t,e){let n=Nt("board");if(n.hidden=!fh(),Nt("board-post").hidden=!0,Nt("board-msg").textContent="",er=null,!fh())return;Nt("board-title").textContent=`World top 10 \xB7 ${Af(ct.route)}`;let s=i==="finish"?{route:ct.route,vehicle:ct.vehicle,score:t.final,time:e.time,condition:e.health}:null;er=s;let r=await Pf(ct.route);if(er===s){if(!r){n.hidden=!0;return}s&&s.score>0&&(r.length<10||s.score>r[r.length-1].score)&&(Nt("board-post").hidden=!1,Nt("board-name").value=me.get("boardName",""))}}async function Pf(i,t){let e=await dh(i,10),n=Nt("board-list");if(n.innerHTML="",!e)return null;for(let s of e){let r=document.createElement("li"),a=document.createElement("span");a.className="who",a.textContent=s.name;let o=document.createElement("span");o.className="car",o.textContent=In[s.vehicle]?.name||"";let c=document.createElement("b");c.textContent=s.score.toLocaleString("en-GB"),r.append(a,o,c),t&&s.name.toLowerCase()===t.name.toLowerCase()&&s.score===t.score&&(r.className="me"),n.appendChild(r)}return Nt("board-empty").hidden=e.length>0,e}Nt("board-post").onsubmit=async i=>{i.preventDefault();let t=er;if(!t)return;let e=Nt("board-name").value.trim().replace(/\s+/g," "),n=xf(e),s=Nt("board-msg");if(n){s.textContent=n;return}let r=Nt("board-post").querySelector("button");r.disabled=!0,s.textContent="Posting\u2026";let a=await yf({name:e,...t});r.disabled=!1,er===t&&(a.ok?(me.set("boardName",e),er=null,Nt("board-post").hidden=!0,await Pf(t.route,{name:e,score:t.score}),Nt("board-title").textContent=`You're #${a.rank} in the world \xB7 ${Af(t.route)}`,Oo()):s.textContent={name:"That name isn\u2019t allowed. Try another.",invalid:"Sorry, this run couldn\u2019t be posted.",busy:"Lots of scores from here in the last hour. Try again later."}[a.reason]||"Couldn\u2019t reach the leaderboard. Check your connection and try again.")};function Lf(){ct.mode="menu",ct.paused=!1,Nn.show(!1),Xr("menu"),Wr(),Oo(),tr(ct,null,"menu"),No(),di.quiet()}function ko(i){ct.mode!=="playing"||ui||(ct.paused=i,Nt("pause").hidden=!i,i&&(di.quiet(),tr(ct,ct.game.sim,"paused")))}var ui=null;function If(i){ui=i,ct.paused=!0,Nt("pause").hidden=!0,Nt("intro").hidden=!1,di.quiet()}function Fo(){ui&&(Nt("intro").hidden=!0,me.set("introSeen",!0),ui==="pause"?Nt("pause").hidden=!1:ct.paused=!1,ui=null,document.activeElement?.blur())}Nt("intro-go").onclick=Fo;Nt("howto-btn").onclick=()=>If("pause");window.addEventListener("keydown",i=>ui&&i.key==="Enter"&&(i.preventDefault(),Fo()));Nt("go").onclick=()=>qr();Nt("again").onclick=()=>qr({sameSeed:!0});Nt("menu-btn").onclick=Lf;Nt("resume").onclick=()=>ko(!1);Nt("restart").onclick=()=>qr({sameSeed:!0});Nt("quit").onclick=Lf;Nt("pause-btn").onclick=()=>ui?Fo():ko(!ct.paused);Nt("opt-hints").checked=ct.hints;Nt("opt-mirror").checked=ct.mirror;Nt("opt-sound").checked=ct.sound;Nt("opt-hints").onchange=i=>{ct.hints=Nn.hintsOn=i.target.checked,me.set("hints",ct.hints)};Nt("opt-mirror").onchange=i=>{ct.mirror=i.target.checked,ct.game&&(ct.game.mirrorOn=ct.mirror),me.set("mirror",ct.mirror)};Nt("opt-sound").onchange=i=>{ct.sound=i.target.checked,di.setMuted(!ct.sound),me.set("sound",ct.sound)};document.addEventListener("visibilitychange",()=>{document.hidden&&ko(!0)});window.addEventListener("resize",()=>{hn.setSize(window.innerWidth,window.innerHeight,!1),ct.game?.resize()});for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>di.init(),{passive:!0});var Df=()=>({steer:0,throttle:0,brake:0,handbrake:!1,horn:!1,wave:!1}),wf=performance.now(),Vr=0,f_=0;function Uf(i){requestAnimationFrame(Uf);try{p_(i)}catch(t){f_++<3&&Uo(t.stack||t.message)}}function p_(i){let t=Math.min(.1,(i-wf)/1e3);wf=i;let e=ph.read();ct.mode==="playing"&&(e.pause&&(ui?Fo():ko(!ct.paused)),e.mute&&(ct.sound=!ct.sound,di.setMuted(!ct.sound),Nt("opt-sound").checked=ct.sound,Nn.toast(ct.sound?"Sound on":"Sound off","info")),e.hints&&(ct.hints=Nn.hintsOn=!ct.hints,Nt("opt-hints").checked=ct.hints,Nn.toast(ct.hints?"Hints on":"Hints off","info")),e.camera&&ct.game&&!ct.paused&&Nn.camLabel(ct.game.cycleCamera()),e.mirror&&ct.game&&(ct.mirror=ct.game.mirrorOn=!ct.game.mirrorOn,Nt("opt-mirror").checked=ct.mirror));let n=ct.game;n&&((ct.mode==="menu"||ct.mode==="playing"&&!ct.paused||ct.mode==="results")&&n.update(t,ct.mode==="playing"?e:Df()),Pe.has("stats")&&(hn.info.autoReset=!1,hn.info.reset()),n.render()),Vr++,Vr===30&&(window.__ready=!0),Pe.has("stats")&&Vr%5===0&&Vr<60&&console.log("render stats",Vr,JSON.stringify(hn.info.render),JSON.stringify(hn.info.memory))}async function m_(){window.__crsBooted=!0,Wr(),Oo(),tr(ct,null,"menu");for(let i of["pointerdown","focus"])Nt("menu").querySelector("[data-feedback]").addEventListener(i,()=>tr(ct,null,"menu"));if(requestAnimationFrame(Uf),await Promise.race([document.fonts?.ready,new Promise(i=>setTimeout(i,1500))]),Pe.get("play")){let i=Pe.get("play");Bn[i]&&(ct.region=i);let t=Pe.get("car");In[t]&&(ct.vehicle=t),Pe.get("seed")?(ct.seed=Number(Pe.get("seed")),ct.route=ct.region,qr({sameSeed:!0})):qr()}else Xr("menu"),No()}m_();window.__crs=ct;window.__crsInput=ph;})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
//# sourceMappingURL=country-road.js.map
