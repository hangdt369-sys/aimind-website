/* eslint-disable */
// @ts-nocheck
// Cảnh 3D của vũ trụ, chuyển nguyên từ public/khoang-troi-chung.html (commit 2187914).
// Thay đổi so với bản gốc: three.js lấy từ gói npm thay vì cdnjs, liên kết tương đối,
// và có hàm dừng để tắt vòng vẽ khi rời trang.
export function startScene(THREE, OPTS) {
OPTS=OPTS||{};var STOPPED=false;var DEN=OPTS.den||null;

'use strict';
var $=function(id){return document.getElementById(id);};
(function(){var l=document.getElementById('libLink');if(l)l.addEventListener('click',function(){trk('sky_library');});})();
function nfc(t){return typeof t==='string'&&t.normalize?t.normalize('NFC'):t;} /* gộp dấu tiếng Việt về dạng dựng sẵn để chữ nghiêng không bị tách dấu */
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=nfc(txt);return e;}
var MOB=window.matchMedia('(max-width:720px)').matches||(('ontouchstart' in window)&&Math.min(innerWidth,innerHeight)<700);
var REDUCE=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Tùy chọn của người xem (lưu trên máy): giảm chuyển động, đồ họa nhẹ */
var OPT_CALM=false,OPT_LITE=false,OPT_LITE_OFF=false;try{OPT_CALM=localStorage.getItem('vu_tru_it_dong')==='1';OPT_LITE=localStorage.getItem('vu_tru_nhe')==='1';OPT_LITE_OFF=localStorage.getItem('vu_tru_nhe')==='0';}catch(e){}
if(OPT_CALM)REDUCE=true;
var V3=THREE.Vector3;
function L(h){return new THREE.Color(h).convertSRGBToLinear();}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function sstep(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
var rnd=mulberry(20260);
/* value noise */
function hs(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);}
function vn(x,y,z){var xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi;xf=xf*xf*(3-2*xf);yf=yf*yf*(3-2*yf);zf=zf*zf*(3-2*zf);
 function l(a,b,t){return a+(b-a)*t;}
 return l(l(l(hs(xi,yi,zi),hs(xi+1,yi,zi),xf),l(hs(xi,yi+1,zi),hs(xi+1,yi+1,zi),xf),yf),l(l(hs(xi,yi,zi+1),hs(xi+1,yi,zi+1),xf),l(hs(xi,yi+1,zi+1),hs(xi+1,yi+1,zi+1),xf),yf),zf);}
function fbm3(x,y,z,o){var a=.5,s=0,n=0;for(var i=0;i<o;i++){s+=a*vn(x,y,z);n+=a;x*=2.03;y*=2.03;z*=2.03;a*=.5;}return s/n;}

/* ---------- renderer ---------- */
var canvas=$('gl'),renderer;
try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:!MOB,powerPreference:'high-performance'});}catch(e){
  $('loader').innerHTML='<div><p>Trình duyệt này chưa mở được không gian 3D. Hãy thử Chrome, Safari hoặc Edge bản mới.</p></div>';return;}
/* Đồ họa nhẹ: người xem tự bật, hoặc tự bật trên điện thoại rất yếu */
var LITE=OPT_LITE||(!OPT_LITE_OFF&&MOB&&((navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)));
var PR=Math.min(window.devicePixelRatio||1,LITE?1:(MOB?1.5:1.75));
renderer.setPixelRatio(PR);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.setClearColor(0x050918,1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
var scene=new THREE.Scene();scene.fog=new THREE.FogExp2(L(0x0c1540),.0016);
var camera=new THREE.PerspectiveCamera(MOB?64:52,1,.5,6500);
var W=1,H=1;

/* ---------- textures ---------- */
var GLOW=(function(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.72)');g.addColorStop(.35,'rgba(255,255,255,.22)');g.addColorStop(.65,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
/* Quầng sáng gọn: cùng độ sáng như GLOW nhưng cắt phần rìa gần như trong suốt (alpha < 0.05),
   nên sprite nhỏ đi 30% và GPU tô ít điểm ảnh hơn khoảng một nửa. */
var GLOW_K=.7,GLOW_T=(function(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64),k=GLOW_K;
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12/k,'rgba(255,255,255,.72)');g.addColorStop(.35/k,'rgba(255,255,255,.22)');g.addColorStop(.65/k,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
function glow(hex,size,op,depthTest){size*=GLOW_K;var m=new THREE.SpriteMaterial({map:GLOW_T,color:L(hex),transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:depthTest!==false,fog:false,toneMapped:false});var s=new THREE.Sprite(m);s.scale.set(size,size,1);return s;}
function nebTex(seed,c1,c2){var S=160,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data;
 for(var j=0;j<S;j++)for(var i=0;i<S;i++){var u=(i/S-.5)*2,v=(j/S-.5)*2,r=Math.sqrt(u*u+v*v),f=Math.max(0,1-r);f=f*f*(3-2*f);
  var n=fbm3(u*2.3+seed,v*2.3+seed*1.7,seed*.5,4),a=Math.min(1,f*Math.max(0,n-.30)*2.6),m=vn(u*1.6+seed,v*1.6,seed),k=(j*S+i)*4;
  d[k]=c1[0]+(c2[0]-c1[0])*m;d[k+1]=c1[1]+(c2[1]-c1[1])*m;d[k+2]=c1[2]+(c2[2]-c1[2])*m;d[k+3]=a*255;}
 x.putImageData(im,0,0);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}

/* ---------- deep space: baked sky ---------- */
var SKY_R=2900,skyMesh,skyRT;
(function(){
 var BW=MOB?1024:2048,BH=BW/2;
 skyRT=new THREE.WebGLRenderTarget(BW,BH,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false});
 var bake=new THREE.ShaderMaterial({vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:[
 'precision highp float;varying vec2 vUv;',
 'float h3(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
 'float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);',
 ' return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}',
 'float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s/.984;}',
 'void main(){',
 ' float lon=(vUv.x-.5)*6.2831853,lat=(vUv.y-.5)*3.1415927;',
 ' vec3 d=vec3(cos(lat)*sin(lon),sin(lat),cos(lat)*cos(lon));',
 ' vec3 col=vec3(.008,.015,.050)+vec3(.006,.014,.040)*(d.y*.5+.5);',
 ' vec3 nb=normalize(vec3(.42,.78,-.46));float b=dot(d,nb);',
 ' float band=exp(-b*b/(2.*.10*.10)),core=exp(-b*b/(2.*.035*.035));',
 ' float cl=fbm(d*3.4+2.),fine=fbm(d*9.+7.),lane=fbm(d*5.8+vec3(5.,1.,3.));',
 ' float mw=band*(.28+1.05*cl)*(.55+.9*fine);',
 ' mw*=mix(.22,1.,smoothstep(.34,.60,lane));',
 ' mw+=core*.42*cl;',
 ' vec3 mwc=mix(vec3(.15,.20,.46),vec3(.70,.58,.70),clamp(core*1.5+cl*.2,0.,1.));',
 ' col+=mwc*mw*.52;',
 ' float m1=smoothstep(.50,.82,fbm(d*1.9+vec3(3.,1.,7.)))*smoothstep(.15,.85,fbm(d*.9+9.));col+=vec3(.05,.16,.62)*m1*.80;',
 ' float m2=smoothstep(.52,.84,fbm(d*2.3+vec3(11.,4.,2.)))*smoothstep(.2,.8,fbm(d*1.1+3.));col+=vec3(.36,.12,.62)*m2*.62;',
 ' float m3=smoothstep(.56,.86,fbm(d*2.8+vec3(5.,8.,1.)))*smoothstep(.3,.8,fbm(d*1.3+20.));col+=vec3(.58,.14,.36)*m3*.34;',
 ' float m4=smoothstep(.58,.88,fbm(d*3.1+vec3(15.,2.,6.)))*smoothstep(.3,.8,fbm(d*1.5+40.));col+=vec3(.04,.38,.52)*m4*.28;',
 ' col*=.96+.04*n3(d*60.);',
 ' gl_FragColor=vec4(min(col,vec3(.9)),1.);}'].join('\n'),depthTest:false,depthWrite:false});
 var q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bake),oc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene();sc.add(q);
 renderer.setRenderTarget(skyRT);renderer.render(sc,oc);renderer.setRenderTarget(null);bake.dispose();q.geometry.dispose();
 skyMesh=new THREE.Mesh(new THREE.SphereGeometry(SKY_R,48,32),new THREE.ShaderMaterial({uniforms:{tex:{value:skyRT.texture}},side:THREE.BackSide,depthWrite:false,depthTest:false,
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'precision highp float;uniform sampler2D tex;varying vec3 vD;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);vec3 c=texture2D(tex,uv).rgb;c+=(hh(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}'}));
 skyMesh.renderOrder=-100;skyMesh.frustumCulled=false;scene.add(skyMesh);
})();

/* stars */
var starU={uT:{value:0},uPR:{value:PR}};
var STAR_VS='attribute float aS;attribute vec3 aC;attribute float aP;uniform float uT;uniform float uPR;varying vec3 vC;varying float vB;void main(){vC=aC;float tw=.78+.22*sin(uT*(.6+aP*1.4)+aP*40.);vB=aS;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=max(1.,aS*uPR*tw);}';
var STAR_FS='precision mediump float;varying vec3 vC;varying float vB;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;float core=exp(-r*r*10.);float halo=exp(-r*r*2.8)*smoothstep(2.4,5.,vB)*.5;float a=core+halo;if(a<.01)discard;gl_FragColor=vec4(vC*a,a);}';
var STAR_PAL=[[.80,.86,1],[.95,.96,1],[1,.92,.80],[.72,.80,1],[.88,.78,1],[1,.85,.7]];
function starLayer(n,rMin,rMax,sMin,sMax,band,order){
 var pos=new Float32Array(n*3),col=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n),nb=new V3(.42,.78,-.46).normalize(),t1=new V3(1,0,0).cross(nb).normalize(),t2=nb.clone().cross(t1);
 for(var i=0;i<n;i++){var d=new V3(),ok=false;
  while(!ok){d.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);var l=d.length();if(l>.01&&l<1){d.divideScalar(l);ok=true;}}
  if(band&&rnd()<band){var a=rnd()*6.283,w=(rnd()+rnd()+rnd()-1.5)*.34;d.copy(t1).multiplyScalar(Math.cos(a)).addScaledVector(t2,Math.sin(a)).multiplyScalar(Math.sqrt(Math.max(0,1-w*w))).addScaledVector(nb,w);}
  var r=rMin+rnd()*(rMax-rMin);pos[i*3]=d.x*r;pos[i*3+1]=d.y*r;pos[i*3+2]=d.z*r;
  var c=STAR_PAL[Math.floor(rnd()*STAR_PAL.length)],b=.45+.55*Math.pow(rnd(),2.2);col[i*3]=c[0]*b;col[i*3+1]=c[1]*b;col[i*3+2]=c[2]*b;
  sz[i]=sMin+Math.pow(rnd(),5)*(sMax-sMin);ph[i]=rnd();}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aC',new THREE.BufferAttribute(col,3));g.setAttribute('aS',new THREE.BufferAttribute(sz,1));g.setAttribute('aP',new THREE.BufferAttribute(ph,1));
 var p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:starU,vertexShader:STAR_VS,fragmentShader:STAR_FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
 p.frustumCulled=false;p.renderOrder=order||-80;scene.add(p);return p;}
var starFar=starLayer(MOB?3200:7000,2500,2700,1.3,6,0,-80);
var starBand=starLayer(MOB?2200:4800,2450,2650,1,3.2,.92,-79);
var starMid=starLayer(MOB?260:620,520,1500,1.8,6,.2,-78);
var starNear=starLayer(MOB?160:380,40,420,2.2,7,0,-77);
starNear.material=starNear.material.clone();starNear.material.uniforms=starU;

/* nebula sprites for parallax */
var nebs=[];
(function(){
 var defs=[[[40,90,255],[120,60,230],-.62,.12,-.78,1500,.34],[[130,50,220],[220,70,170],.74,.30,-.60,1350,.28],[[30,150,210],[60,90,240],-.30,-.28,-.92,1200,.22],[[200,70,150],[120,50,220],.20,.62,-.74,1100,.2],[[60,100,255],[30,160,220],.86,-.12,.45,1300,.2],[[110,60,230],[40,110,250],-.84,.18,.46,1250,.22]];
 defs.forEach(function(d,i){var t=nebTex(7+i*5.3,d[0],d[1]),m=new THREE.SpriteMaterial({map:t,transparent:true,opacity:d[6],blending:THREE.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}),s=new THREE.Sprite(m),dir=new V3(d[2],d[3],d[4]).normalize();
  s.position.copy(dir).multiplyScalar(1500);s.scale.set(d[5],d[5],1);s.material.rotation=i*1.3;s.renderOrder=-90;scene.add(s);nebs.push(s);});
})();
/* distant sun glow (backlight) */
var SUN=new V3(-1750,950,-1250);
(function(){var a=glow(0xfff0d0,150,1,false),b=glow(0xffc070,720,.42,false),c=glow(0xff9a4a,2300,.16,false);[a,b,c].forEach(function(s,i){s.position.copy(SUN);s.renderOrder=-70+i;scene.add(s);});})();

/* ---------- light ---------- */
var hemi=new THREE.HemisphereLight(L(0x6f86d8),L(0x1a1c3e),.5);scene.add(hemi);
var key=new THREE.DirectionalLight(L(0xffd9a8),1.85);key.position.set(-78,58,-20);key.target.position.set(0,0,0);scene.add(key,key.target);
key.castShadow=true;key.shadow.mapSize.set(MOB?512:1024,MOB?512:1024);var sc2=key.shadow.camera;sc2.left=-26;sc2.right=26;sc2.top=26;sc2.bottom=-26;sc2.near=20;sc2.far=220;key.shadow.bias=-.0006;key.shadow.normalBias=.15;
var fill=new THREE.DirectionalLight(L(0x7a9cff),.62);fill.position.set(40,22,95);scene.add(fill);
var rim=new THREE.DirectionalLight(L(0x9a7cff),.5);rim.position.set(60,-30,-70);scene.add(rim);
var lampLight=new THREE.PointLight(L(0xffc277),0,70,2);scene.add(lampLight);

/* ---------- planets ---------- */
var THEMES=[
{top:[0x7f74be,0xa496dc],rim:0xd8cff5,rock:[0x5c4c8a,0x3a2f66],deep:0x1b1640,acc:0xc8a8ff,glow:0x9a7aff,tree:[0xb59cff,0x8f7ae0],props:['tree','crystal','rock','tree']},
{top:[0x5cc2bd,0x9ae3de],rim:0xeafffd,rock:[0x3b7088,0x24485f],deep:0x102438,acc:0x7ff0ff,glow:0x40d8e8,tree:null,props:['crystal','crystal','rock','crystal']},
{top:[0xc47a44,0xe4a468],rim:0xf2c88e,rock:[0x7c4132,0x44262a],deep:0x1c1018,acc:0xffa050,glow:0xff7a30,tree:null,props:['vent','rock','rock','crystal']},
{top:[0x5d9d58,0x8cc474],rim:0xd0e6a8,rock:[0x5c5c54,0x383a3e],deep:0x15201c,acc:0xb8f0a0,glow:0x78d88a,tree:[0x3f8a4c,0x6bb561],props:['tree','tree','rock','tree']},
{top:[0xc9809e,0xe6a6bf],rim:0xffdce8,rock:[0x7a4a6a,0x4a2e52],deep:0x231830,acc:0xffc0e0,glow:0xff8ab8,tree:[0xffa8c8,0xff86b0],blob:true,props:['tree','crystal','rock','tree']},
{top:[0xd0b46e,0xe8d696],rim:0xfff0c8,rock:[0x8a6a48,0x5a4638],deep:0x2a2018,acc:0xfff0a0,glow:0xffd070,tree:null,props:['arch','rock','crystal','rock']}];
var _rc=new THREE.Raycaster(),_dn=new V3(0,-1,0);
function addPart(list,geo,pos,rot,scl,color){var m=new THREE.Matrix4().compose(pos,new THREE.Quaternion().setFromEuler(rot),scl);list.push({g:geo,m:m,c:color});}
function merge(list){if(!list.length)return null;var n=0,i;var gs=list.map(function(p){var g=p.g.index?p.g.toNonIndexed():p.g;g.applyMatrix4(p.m);n+=g.attributes.position.count;return g;});
 var pos=new Float32Array(n*3),col=new Float32Array(n*3),o=0;
 gs.forEach(function(g,k){var a=g.attributes.position.array,c=list[k].c;pos.set(a,o*3);for(i=0;i<a.length/3;i++){col[(o+i)*3]=c.r;col[(o+i)*3+1]=c.g;col[(o+i)*3+2]=c.b;}o+=a.length/3;g.dispose();list[k].g.dispose();});
 var G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));G.computeVertexNormals();return G;}
function lathe(prof,seg){var pos=[],start=[],pt=[];
 prof.forEach(function(p){start.push(pos.length/3);if(p[0]===0){pos.push(0,p[1],0);pt.push(true);}else{pt.push(false);for(var i=0;i<seg;i++){var a=i/seg*6.2831853;pos.push(Math.sin(a)*p[0],p[1],Math.cos(a)*p[0]);}}});
 var idx=[];for(var j=0;j<prof.length-1;j++){var A=start[j],B=start[j+1];for(var i=0;i<seg;i++){var i2=(i+1)%seg;
  if(pt[j])idx.push(A,B+i2,B+i);else if(pt[j+1])idx.push(A+i,A+i2,B);else idx.push(A+i,A+i2,B+i,A+i2,B+i2,B+i);}}
 return {pos:pos,idx:idx,pt:pt,start:start};}
function fixWind(g,probeIdx,wantUp){g.computeVertexNormals();var ny=g.attributes.normal.array[probeIdx*3+1];if((wantUp&&ny<0)||(!wantUp&&ny>0)){var ix=g.index.array;for(var i=0;i<ix.length;i+=3){var t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t;}g.index.needsUpdate=true;g.computeVertexNormals();}}
var MAT_TOP=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0});
var MAT_UNDER=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true});
var MAT_PROP=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0,flatShading:true});
function makePlanet(T,seed,R,hi,shadow){var clearR=shadow?5.2:0;
 var r=mulberry(seed),S=seed*.731,g=new THREE.Group(),seg=hi?64:40,Ht=R*(.13+r()*.09),a1=r()*9,a2=r()*9;
 function outl(a){return 1+.17*(fbm3(Math.cos(a)*1.3+a1,Math.sin(a)*1.3+a1,S,3)-.5)*2+.05*(vn(Math.cos(a)*4+a2,Math.sin(a)*4+a2,S)-.5)*2;}
 var c1=L(T.top[0]),c2=L(T.top[1]),cr=L(T.rim),k0=L(T.rock[0]),k1=L(T.rock[1]),cd=L(T.deep),tmp=new THREE.Color();
 /* top */
 var TN=9,tp=[];for(var j=0;j<=TN;j++){var u=j/TN;tp.push([R*u,Ht*Math.pow(1-u*u,.7)]);}
 var tl=lathe(tp,seg),tg=new THREE.BufferGeometry(),tpos=new Float32Array(tl.pos),tcol=new Float32Array(tpos.length);
 for(var i=0;i<tpos.length/3;i++){var x=tpos[i*3],y=tpos[i*3+1],z=tpos[i*3+2],rr=Math.sqrt(x*x+z*z);
  if(rr>0){var f=outl(Math.atan2(x,z));x*=f;z*=f;}
  var uu=Math.min(1,rr/R),w=Math.min(1,(1-uu)*3.4),n=fbm3(x/R*2.6+S,z/R*2.6,S*.5,4);y+=Ht*1.9*(n-.5)*w;
  tmp.copy(c1).lerp(c2,fbm3(x/R*3+S,z/R*3,S+4,3));tmp.multiplyScalar(.80+.40*vn(x/R*9+S,z/R*9,S+9));tmp.lerp(cr,clamp((y/Ht),0,1)*.2);
  tmp.lerp(k0,sstep(.86,1,uu)*.9);tmp.multiplyScalar(.7);
  tpos[i*3]=x;tpos[i*3+1]=y;tpos[i*3+2]=z;tcol[i*3]=tmp.r;tcol[i*3+1]=tmp.g;tcol[i*3+2]=tmp.b;}
 tg.setAttribute('position',new THREE.BufferAttribute(tpos,3));tg.setAttribute('color',new THREE.BufferAttribute(tcol,3));tg.setIndex(tl.idx);fixWind(tg,0,true);
 var topM=new THREE.Mesh(tg,MAT_TOP);topM.receiveShadow=shadow;g.add(topM);
 /* underside */
 var up=[[R,0],[R*.985,-R*.10],[R*.90,-R*.26],[R*.74,-R*.5],[R*.52,-R*.78],[R*.29,-R*1.08],[R*.11,-R*1.32],[0,-R*(1.52+r()*.3)]];
 var ul=lathe(up,seg),ug=new THREE.BufferGeometry(),upos=new Float32Array(ul.pos),ucol=new Float32Array(upos.length),Dm=R*1.6;
 for(i=0;i<upos.length/3;i++){x=upos[i*3];y=upos[i*3+1];z=upos[i*3+2];rr=Math.sqrt(x*x+z*z);if(rr>0){f=outl(Math.atan2(x,z));x*=f;z*=f;}
  var dep=-y/Dm,wd=sstep(0,.22,dep);x+=(fbm3(x/R*2.2+S,y/R*2.2,z/R*2.2,3)-.5)*R*.46*wd;z+=(fbm3(z/R*2.2,y/R*2.2+S,x/R*2.2,3)-.5)*R*.46*wd;y+=(fbm3(x/R*2.2,z/R*2.2,y/R*2.2+S,3)-.5)*R*.3*wd;
  var nn=fbm3(x/R*3,y/R*3,z/R*3+S,3);tmp.copy(k0).lerp(k1,nn);tmp.multiplyScalar(.86+.14*Math.sin(y/R*15+nn*3));tmp.lerp(cd,clamp(dep*1.15,0,1));
  upos[i*3]=x;upos[i*3+1]=y;upos[i*3+2]=z;ucol[i*3]=tmp.r;ucol[i*3+1]=tmp.g;ucol[i*3+2]=tmp.b;}
 ug.setAttribute('position',new THREE.BufferAttribute(upos,3));ug.setAttribute('color',new THREE.BufferAttribute(ucol,3));ug.setIndex(ul.idx);fixWind(ug,ul.start[ul.start.length-1],false);
 var ug2=ug.toNonIndexed();ug2.computeVertexNormals();ug.dispose();g.add(new THREE.Mesh(ug2,MAT_UNDER));
 g.updateMatrixWorld(true);
 /* props */
 var P=[],CR=[],DB=[],trees=T.tree;
 function surf(x,z){_rc.set(new V3(x,Ht*4+20,z),_dn);var h=_rc.intersectObject(topM,false)[0];return h?h.point.y:null;}
 function rock(list,x,y,z,s,rr){var cc=k0.clone().lerp(k1,rr()).multiplyScalar(.9+.5*rr());addPart(list,new THREE.DodecahedronGeometry(s*.5,0),new V3(x,y+s*.12,z),new THREE.Euler(rr()*3,rr()*6,rr()*3),new V3(1,.7,1.2),cc);}
 function crystal(x,y,z,s,rr){var n=3+Math.floor(rr()*3);for(var q=0;q<n;q++){var h=s*(.8+rr()*1.5),ang=rr()*6.28,tilt=q?(.25+rr()*.4):.05,cc=L(T.acc).multiplyScalar(.75+.5*rr());
  addPart(CR,new THREE.OctahedronGeometry(1,0),new V3(x+Math.cos(ang)*s*.25*q,y+h*.8,z+Math.sin(ang)*s*.25*q),new THREE.Euler(Math.sin(ang)*tilt,rr()*6,-Math.cos(ang)*tilt),new V3(s*.28,h,s*.28),cc);}}
 var cnt=Math.round(R*(hi?.95:.6)),sBase=R*.07;
 for(var k=0;k<cnt;k++){var a=r()*6.283,rd=R*(.1+Math.sqrt(r())*.68),px=Math.sin(a)*rd,pz=Math.cos(a)*rd,py=surf(px,pz);if(py===null||rd<clearR)continue;
  var kind=T.props[k%T.props.length],s=sBase*(.7+r()*.9);
  if(kind==='tree'&&trees){var fc=L(trees[0]).lerp(L(trees[1]),r());
    addPart(P,new THREE.CylinderGeometry(.1*s,.15*s,.9*s,5),new V3(px,py+.4*s,pz),new THREE.Euler(),new V3(1,1,1),L(0x5a4030));
    if(T.blob){addPart(P,new THREE.IcosahedronGeometry(.85*s,0),new V3(px,py+1.3*s,pz),new THREE.Euler(r(),r()*6,r()),new V3(1,.85,1),fc);addPart(P,new THREE.IcosahedronGeometry(.55*s,0),new V3(px+.5*s,py+1.0*s,pz+.2*s),new THREE.Euler(r(),r()*6,r()),new V3(1,.9,1),fc.clone().multiplyScalar(.9));}
    else for(var q=0;q<3;q++)addPart(P,new THREE.ConeGeometry((1.0-q*.24)*s,1.5*s,7),new V3(px,py+(.9+q*.8)*s,pz),new THREE.Euler(0,r()*6,0),new V3(1,1,1),fc.clone().multiplyScalar(.85+q*.12));}
  else if(kind==='crystal')crystal(px,py,pz,s*1.1,r);
  else if(kind==='vent'){addPart(P,new THREE.CylinderGeometry(.35*s,1.0*s,.9*s,7),new V3(px,py+.35*s,pz),new THREE.Euler(),new V3(1,1,1),k1.clone());addPart(CR,new THREE.IcosahedronGeometry(.45*s,0),new V3(px,py+.9*s,pz),new THREE.Euler(r(),r(),r()),new V3(1,.8,1),L(T.acc));}
  else if(kind==='arch'){addPart(P,new THREE.TorusGeometry(1.8*s,.5*s,5,9,Math.PI),new V3(px,py+.1*s,pz),new THREE.Euler(0,r()*6,0),new V3(1,1,1),k0.clone().lerp(cr,.35));}
  else rock(P,px,py,pz,s*(.8+r()*.8),r);}
 for(k=0;k<(hi?5:3);k++){a=r()*6.283;rd=R*(.7+r()*.12);px=Math.sin(a)*rd;pz=Math.cos(a)*rd;py=surf(px*.8,pz*.8);if(py!==null)rock(P,px*.8,py,pz*.8,sBase*(1+r()),r);}
 /* hanging spikes */
 for(k=0;k<(hi?7:4);k++){var a3=r()*6.283,rr3=R*r()*.22,sl=R*(.3+r()*.45);addPart(P,new THREE.ConeGeometry(R*.045*(1+r()),sl,5),new V3(Math.sin(a3)*rr3,-R*(.92+r()*.3)-sl*.4,Math.cos(a3)*rr3),new THREE.Euler(Math.PI,r()*6,0),new V3(1,1,1),k1.clone().lerp(cd,.4));}
 /* debris */
 for(k=0;k<(hi?7:4);k++){a=r()*6.283;var dr=R*(1.15+r()*.5),ds=R*(.03+r()*.06);addPart(DB,new THREE.DodecahedronGeometry(ds,0),new V3(Math.sin(a)*dr,(r()-.5)*R*.7,Math.cos(a)*dr),new THREE.Euler(r()*3,r()*3,r()*3),new V3(1,.8,1.1),k0.clone().lerp(k1,r()));}
 var pg=merge(P);if(pg){var pm=new THREE.Mesh(pg,MAT_PROP);pm.castShadow=shadow;pm.receiveShadow=shadow;g.add(pm);}
 var cg=merge(CR);if(cg){var em=L(T.acc).multiplyScalar(.5);g.add(new THREE.Mesh(cg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.25,metalness:.1,flatShading:true,emissive:em,emissiveIntensity:1,transparent:true,opacity:.96})));}
 var dg=merge(DB),deb=null;if(dg){deb=new THREE.Mesh(dg,MAT_PROP);g.add(deb);}
 var ug3=glow(T.glow,R*3.4,.22);ug3.position.y=-R*.9;g.add(ug3);var ag=glow(T.glow,R*3.1,.09);ag.position.y=Ht*.5;g.add(ag);
 g.userData={R:R,deb:deb,ph:r()*6.28,top:topM,Ht:Ht};
 return g;}

/* giant ringed planet (far backdrop) */
var giant=(OPTS.bodies&&OPTS.bodies.length)?null:(function(){ /* B2: thay bằng Sao Thổ thật khi bật Hệ Mặt Trời */
 var R=190,g=new THREE.Group(),P=new V3(360,330,-1150);
 var sun=SUN.clone().sub(P).normalize();
 var body=new THREE.Mesh(new THREE.SphereGeometry(R,64,48),new THREE.ShaderMaterial({uniforms:{uSun:{value:sun}},
  vertexShader:'varying vec3 vN;varying vec3 vP;varying vec3 vV;void main(){vP=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'precision highp float;uniform vec3 uSun;varying vec3 vN;varying vec3 vP;varying vec3 vV;void main(){float lat=vP.y;float lon=atan(vP.x,vP.z);float w=sin(lat*13.+sin(lon*3.+lat*7.)*.55+sin(lat*29.)*.25);float b=.5+.5*w;float s2=.5+.5*sin(lat*41.+lon*2.);vec3 c=mix(vec3(.10,.20,.42),vec3(.52,.68,.86),b);c=mix(c,vec3(.50,.36,.70),s2*.28*(1.-b));c=mix(c,vec3(.85,.80,.90),smoothstep(.55,1.,b)*.25);float d=clamp(dot(normalize(vN),uSun),0.,1.);float lit=.07+pow(d,.8)*1.05;float fr=pow(1.-clamp(dot(normalize(vN),vV),0.,1.),3.2);vec3 col=c*lit+vec3(.28,.46,1.)*fr*(.25+d*1.1);gl_FragColor=vec4(col,1.);}'}));
 g.add(body);
 var ring=new THREE.Mesh(new THREE.RingGeometry(R*1.5,R*2.5,128,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'precision highp float;varying vec2 vP;void main(){float r=length(vP)/190.;float t=(r-1.5)/1.;float band=.5+.5*sin(t*70.+sin(t*23.)*2.);float gap=smoothstep(.40,.43,t)*(1.-smoothstep(.47,.5,t));float a=smoothstep(0.,.06,t)*(1.-smoothstep(.88,1.,t))*(.16+.40*band)*(1.-gap*.9);vec3 c=mix(vec3(.62,.58,.78),vec3(.88,.80,.84),band);gl_FragColor=vec4(c*.85,a);}'}));
 ring.rotation.x=Math.PI/2+.42;ring.rotation.z=.25;ring.renderOrder=-60;g.add(ring);
 var atm=glow(0x5a8aff,R*3.1,.2,false);g.add(atm);
 g.position.copy(P);scene.add(g);return g;})();

/* ---------- own planet + layout ---------- */
var planets=[],OWN=null;
function addPlanet(T,seed,R,pos,own){var hi=own||!MOB,p=makePlanet(T,seed,R,hi,own);p.position.copy(pos);p.userData.by=pos.y;p.userData.own=!!own;scene.add(p);planets.push(p);return p;}
var PL_KEY='sky_planet_v1',ownName='',ownPub=false,PAD_Y=0,LABEL=null,newUser=false;
try{var sv=JSON.parse(localStorage.getItem(PL_KEY)||'null');if(sv){ownName=String(sv.name||'').slice(0,24);ownPub=!!sv.pub;}}catch(e){}
function savePlanet(){try{localStorage.setItem(PL_KEY,JSON.stringify({name:ownName,pub:ownPub}));}catch(e){}}
function labelDraw(){var t=ownName||'Tiểu hành tinh của bạn',sub=ownName?'Tiểu hành tinh của bạn':(typeof TEST!=='undefined'&&TEST?'Bản đồ nội tâm · '+ARCH[TEST.dominant]:newUser?'Chưa làm bài test · vẫn thả và nhận đèn bình thường':'Thế giới nội tâm của riêng bạn');LABEL.dr(t,sub);}

/* ================= MY INNER PLANET: one floating disc planet, one ocean, three islands ================= */
var DR=27,PR_=DR,RWL=0,SEA=-1.4,DEG=Math.PI/180,INNER=null,LM={},FX={list:[],update:function(t,dt){for(var i=0;i<FX.list.length;i++)FX.list[i](t,dt);}};
var UPV=new V3(0,1,0),SUND=SUN.clone().normalize();
function sq(x){return x*x;}
function nzp(x,z,f,o){return fbm3(x*f+7.3,3.1,z*f+1.7,o||3);}
var IC={tam:[0,-14],tri:[14.5,8.5],than:[-14.5,8.5]},IR=9.8,PADR=3.1;
var LP={t4:[1.8,-14.6],t2:[11.6,9.8],t3:[17.7,6.0],t5:[14.0,3.6],th:[-16.6,6.2],hut:[-11.6,11.4],fire:[-10.0,9.6]};
function dd2(x,z,c){return Math.hypot(x-c[0],z-c[1]);}
function distPoly(x,z,pl){var best=1e9;for(var i=0;i<pl.length-1;i++){var a=pl[i],b=pl[i+1],vx=b[0]-a[0],vz=b[1]-a[1],t=clamp(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1),0,1),d=Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t);if(d<best)best=d;}return best;}
function smoothPoly(pts,n,amp){var out=[];for(var i=0;i<pts.length-1;i++)for(var k=0;k<n;k++){var u=k/n,x=pts[i][0]+(pts[i+1][0]-pts[i][0])*u,z=pts[i][1]+(pts[i+1][1]-pts[i][1])*u;out.push([x+Math.sin(out.length*.9)*amp,z+Math.cos(out.length*.7)*amp]);}out.push(pts[pts.length-1].slice());return out;}
var STREAM=smoothPoly([[-8.2,-11.4],[-6.6,-13.0],[-4.8,-14.2],[-2.2,-14.6]],8,.12);
var TRAILS=[smoothPoly([[14.2,14.4],[14.9,10.2],[14.0,4.6]],8,.1),smoothPoly([[14.0,3.6],[12.6,6.4],[11.6,9.8]],8,.1),smoothPoly([[14.0,3.6],[16.4,4.2],[17.7,6.0]],8,.1),smoothPoly([[-11.6,11.4],[-13.4,9.2],[-15.2,7.2]],8,.1),smoothPoly([[-9.8,12.4],[-11.6,11.4]],6,.1)];
function maskI(x,z,c,r){var w=nzp(x,z,.18,3);return 1-sstep(.72,1,dd2(x,z,c)*(1+.2*(w-.5)*2)/r);}
function maskAll(x,z){return Math.max(maskI(x,z,IC.tam,IR),maskI(x,z,IC.tri,IR),maskI(x,z,IC.than,IR),maskI(x,z,[0,0],PADR));}
/* 11/12 (chị Hằng): viền méo tròn như các tiểu hành tinh mẫu; một bờ đất bao quanh hồ, chỉ phình ra ngoài nên không cắt vào ba đảo */
function RIM(a){var c=Math.cos(a),s=Math.sin(a);return DR*(1.04+.2*clamp(fbm3(c*1.3+4.1,s*1.3+4.1,2.7,3)*1.15-.05,0,1)+.025*(vn(c*4+1.3,s*4+1.3,2.7)-.5)*2);}
var RMAX=DR*1.28;
/* bề rộng bờ đất đổi theo hướng (3–9 đơn vị) để hồ có hình thuỳ tự nhiên, bờ nối liền với các đảo */
function SHORE(a){var c=Math.cos(a),s=Math.sin(a);return 3+6*clamp(fbm3(c*1.6+9.3,s*1.6+2.2,5.1,3)*1.3-.15,0,1);}
function HT(x,z){
 var rr0=Math.hypot(x,z),Rm=RIM(Math.atan2(z,x)),ang0=Math.atan2(z,x),sw0=SHORE(ang0),ring=sstep(Rm-sw0-1.6,Rm-sw0,rr0),edge=sstep(Rm-1.1,Rm,rr0),rH=(.62+.4*(nzp(x,z,.35,3)-.5))*(1-edge)+.2*edge;
 var n=nzp(x,z,.24,4)-.5,hl=.8+n*.75,m=maskAll(x,z),sea=SEA+(nzp(x,z,.3,2)-.5)*.25;
 var rl=sea+(rH-sea)*ring;
 if(m<=0)return Math.max(sea,rl);
 var wB=Math.exp(-sq(dd2(x,z,IC.than)/8)),wI=Math.exp(-sq(dd2(x,z,IC.tri)/8));
 var rg=1-Math.abs(nzp(x,z,.5,4)*2-1);
 hl+=wB*.35+Math.exp(-sq(dd2(x,z,LP.th)/3.4))*(1.4+rg*1.8);
 hl+=wI*((Math.floor(nzp(x,z,.3,3)*5)/5-.45)*.9)+Math.exp(-sq(dd2(x,z,LP.t3)/1.9))*.9;
 var ld=dd2(x,z,LP.t4),lr=3.4*(1+.18*(nzp(x,z,.7,2)-.5)*2);hl-=(1-sstep(0,lr,ld))*3.6;
 var sd=distPoly(x,z,STREAM),sw=1-sstep(.5,1.35,sd);hl=hl*(1-sw)+(-.75)*sw;
 var pf=1-sstep(PADR*.6,PADR,Math.hypot(x,z));hl=hl*(1-pf)+.7*pf;
 return Math.max(sea+(hl-sea)*m,rl);}
/* 11/12 (chị Hằng): màu nước và đảo tự nhiên hơn: cỏ xanh lá thật, đất nâu, cát vàng nhạt, đá xám ấm, nước xanh lam sâu */
var CC={meadA:L(0x6f9e5c),meadB:L(0x8fb36c),tamA:L(0x79a862),tamB:L(0xa3bd78),triA:L(0x6a9a70),triB:L(0x8fb488),thA:L(0xa88c5e),thB:L(0x7d9a56),sand:L(0xe2cf9f),bed:L(0x6f8f7c),deep:L(0x2d5a6e),rock:L(0x9a9488),edge:L(0x8a7aa8),snow:L(0xf2f5fb),path:L(0xe6dcc2),pole:L(0xd8d0e4)};
var _c1=new THREE.Color();
function tcol(x,z,h,sl,out){
 var wT=Math.exp(-sq(dd2(x,z,IC.tam)/9)),wI=Math.exp(-sq(dd2(x,z,IC.tri)/9)),wB=Math.exp(-sq(dd2(x,z,IC.than)/9)),w0=.25,s=wT+wI+wB+w0,nz=nzp(x,z,.9,3),nz2=vn(x*2.6,1.3,z*2.6);
 out.setRGB(0,0,0);
 _c1.copy(CC.meadA).lerp(CC.meadB,nz);out.r+=_c1.r*w0;out.g+=_c1.g*w0;out.b+=_c1.b*w0;
 _c1.copy(CC.tamA).lerp(CC.tamB,sstep(.4,.75,nz));out.r+=_c1.r*wT;out.g+=_c1.g*wT;out.b+=_c1.b*wT;
 _c1.copy(CC.triA).lerp(CC.triB,nz);out.r+=_c1.r*wI;out.g+=_c1.g*wI;out.b+=_c1.b*wI;
 _c1.copy(CC.thA).lerp(CC.thB,sstep(.4,.7,nz));out.r+=_c1.r*wB;out.g+=_c1.g*wB;out.b+=_c1.b*wB;
 out.r/=s;out.g/=s;out.b/=s;
 if(Math.hypot(x,z)<PADR+.3)out.lerp(CC.pole,.55);
 out.lerp(CC.rock,sstep(.12,.4,sl)*(.55+.4*nz2));
 var pd=1e9;for(var i=0;i<TRAILS.length;i++)pd=Math.min(pd,distPoly(x,z,TRAILS[i]));out.lerp(CC.path,.85*(1-sstep(.28,.6,pd)));
 if(h<.55)out.lerp(CC.sand,(1-sstep(.05,.55,h))*.9);
 if(h<.05)out.lerp(CC.bed,sstep(.05,-.5,h));
 if(h<-.9)out.lerp(CC.deep,sstep(-.9,-1.6,h)*.8);
 var sn=h+(nz2-.5)*.8;if(sn>3.5)out.lerp(CC.snow,sstep(3.5,4.4,sn));
 var Rm=RIM(Math.atan2(z,x));out.lerp(CC.edge,sstep(Rm-1.4,Rm,Math.hypot(x,z))*.55);
 var v=(.8+.4*nz2)*.74;out.r*=v;out.g*=v;out.b*=v;} /* cùng công thức tô màu với các tiểu hành tinh mẫu: vân nhẹ ×0.8–1.2 rồi dịu đi ×0.74 */
function buildTerrain(){
 var st=MOB?.62:.42,N=Math.ceil(RMAX*2/st)+1,pos=new Float32Array(N*N*3),col=new Float32Array(N*N*3),i,j,hs=new Float32Array(N*N),idx=[],o=new THREE.Color();
 for(j=0;j<N;j++)for(i=0;i<N;i++){var x=-RMAX+i*st,z=-RMAX+j*st,rv=Math.hypot(x,z),rmv=RIM(Math.atan2(z,x))-.02;if(rv>rmv){x*=rmv/rv;z*=rmv/rv;}var h=HT(x,z),k=j*N+i;pos[k*3]=x;pos[k*3+1]=h;pos[k*3+2]=z;hs[k]=h;}
 for(j=0;j<N-1;j++)for(i=0;i<N-1;i++){var a=j*N+i,b=a+1,c=a+N,d=c+1,cx=-RMAX+(i+.5)*st,cz=-RMAX+(j+.5)*st;if(Math.hypot(cx,cz)>RIM(Math.atan2(cz,cx))+st*.7)continue;idx.push(a,c,b,b,c,d);}
 var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 var nr=geo.attributes.normal.array;
 for(j=0;j<N;j++)for(i=0;i<N;i++){var k=j*N+i;tcol(pos[k*3],pos[k*3+2],hs[k],1-nr[k*3+1],o);col[k*3]=o.r;col[k*3+1]=o.g;col[k*3+2]=o.b;}
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeBoundingSphere();
 var m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,metalness:0}));m.castShadow=true;m.receiveShadow=true;return m;}
function addQ(list,geo,pos,q,scl,color,sw){list.push({g:geo,m:new THREE.Matrix4().compose(pos,q,scl),c:color,sw:sw});}
function mergeS(list){if(!list.length)return null;var n=0,i;var gs=list.map(function(p){var g=p.g.index?p.g.toNonIndexed():p.g;g.computeBoundingBox();p.y0=g.boundingBox.min.y;p.y1=g.boundingBox.max.y;p.gg=g;n+=g.attributes.position.count;return g;});
 var pos=new Float32Array(n*3),col=new Float32Array(n*3),sw=new Float32Array(n),o=0;
 list.forEach(function(p){var g=p.gg,a=g.attributes.position.array,cnt=a.length/3,span=Math.max(1e-4,p.y1-p.y0);for(i=0;i<cnt;i++){sw[o+i]=p.sw?clamp((a[i*3+1]-p.y0)/span,0,1):0;}
  g.applyMatrix4(p.m);pos.set(g.attributes.position.array,o*3);for(i=0;i<cnt;i++){col[(o+i)*3]=p.c.r;col[(o+i)*3+1]=p.c.g;col[(o+i)*3+2]=p.c.b;}o+=cnt;g.dispose();});
 var G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));G.setAttribute('aSw',new THREE.BufferAttribute(sw,1));G.computeVertexNormals();return G;}
var SWAY={uT:{value:0}};
function swayMat(){var m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0,flatShading:true});
 m.onBeforeCompile=function(sh){sh.uniforms.uT=SWAY.uT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aSw;uniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=dot(position,vec3(1.7,.9,2.3));transformed.x+=sin(uT*1.4+ph)*.07*aSw;transformed.z+=cos(uT*1.1+ph*1.3)*.07*aSw;');};return m;}
function stdM(hex,o){o=o||{};return new THREE.MeshStandardMaterial({color:L(hex),roughness:o.r!=null?o.r:.85,metalness:o.m||0,flatShading:o.flat!==false,emissive:o.em?L(o.em):0x000000,emissiveIntensity:o.ei||1,transparent:!!o.tr,opacity:o.op!=null?o.op:1});}
function shadowOn(g){g.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});}
var PRN=mulberry(51);
function randn(){return (PRN()+PRN()+PRN()-1.5)*1.6;}
var LMPOS=[LP.t4,LP.t2,LP.t3,LP.t5,LP.th,LP.hut,LP.fire,[-5.2,-13.9]];
function scatter(count,cx,cz,sg,fn,opt){opt=opt||{};var ok=0,tries=0;
 while(ok<count&&tries<count*16){tries++;var x=cx+randn()*sg,z=cz+randn()*sg,h=HT(x,z);
  if(h<(opt.minH!=null?opt.minH:.55))continue;
  var sl=Math.hypot(HT(x+.3,z)-h,HT(x,z+.3)-h)/.3;if(sl>(opt.slope||.5))continue;
  if(Math.hypot(x,z)<PADR+.6||Math.hypot(x,z)>DR-3)continue;
  var bad=false,cl=opt.clear!=null?opt.clear:1.9;for(var k=0;k<LMPOS.length;k++){if(dd2(x,z,LMPOS[k])<cl){bad=true;break;}}if(bad)continue;
  if(distPoly(x,z,STREAM)<1.2)continue;
  var tp=1e9;for(var i=0;i<TRAILS.length;i++)tp=Math.min(tp,distPoly(x,z,TRAILS[i]));if(tp<.8)continue;
  fn(x,z,h);ok++;}}
var FOGTEX=(function(){var S=128,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),im=x.createImageData(S,S),dd=im.data;
 for(var j=0;j<S;j++)for(var i=0;i<S;i++){var u=(i/S-.5)*2,v=(j/S-.5)*2,r=Math.sqrt(u*u+v*v),f=Math.max(0,1-r);f=f*f*(3-2*f);var n=fbm3(u*2.6+3,v*2.6+1,2.2,4),a=Math.min(1,f*(.35+n*1.1)),k=(j*S+i)*4;dd[k]=222;dd[k+1]=230;dd[k+2]=255;dd[k+3]=a*255;}
 x.putImageData(im,0,0);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;})();
/* 11/12 (chị Hằng): thân tiểu hành tinh dựng cùng kiểu với các tiểu hành tinh mẫu xung quanh: khối đá lởm chởm nhiều mặt, xanh tím đậm dần xuống đáy, gai đá treo, đá vụn bay */
function buildUnder(){var g=new THREE.Group(),R=DR+.32,seg=MOB?56:80,r=mulberry(77),S=3.7,k0=L(0x80526e),k1=L(0x56364f),cd=L(0x2a1626),tmp=new THREE.Color(),SC=1.05;
 var up=[[R,.22],[R*.995,-.4],[R*.96,-R*.12*SC],[R*.88,-R*.27*SC],[R*.73,-R*.5*SC],[R*.52,-R*.78*SC],[R*.3,-R*1.06*SC],[R*.12,-R*1.3*SC],[0,-R*1.5*SC]];
 var ul=lathe(up,seg),ug=new THREE.BufferGeometry(),upos=new Float32Array(ul.pos),ucol=new Float32Array(upos.length),Dm=R*1.5*SC;
 for(var i=0;i<upos.length/3;i++){var x=upos[i*3],y=upos[i*3+1],z=upos[i*3+2];if(x||z){var fr=(RIM(Math.atan2(z,x))+.32)/R;x*=fr;z*=fr;}
  var dep=Math.max(0,-y)/Dm,wd=sstep(0,.2,dep);x+=(fbm3(x/R*2.2+S,y/R*2.2,z/R*2.2,3)-.5)*R*.46*wd;z+=(fbm3(z/R*2.2,y/R*2.2+S,x/R*2.2,3)-.5)*R*.46*wd;y+=(fbm3(x/R*2.2,z/R*2.2,y/R*2.2+S,3)-.5)*R*.3*wd;
  var nn=fbm3(x/R*3,y/R*3,z/R*3+S,3);tmp.copy(k0).lerp(k1,nn);tmp.multiplyScalar(.86+.14*Math.sin(y/R*15+nn*3));tmp.lerp(cd,clamp(dep*1.15,0,1));if(dep<.02)tmp.lerp(L(0x8a7aa8),.35);tmp.multiplyScalar(.62);
  upos[i*3]=x;upos[i*3+1]=y;upos[i*3+2]=z;ucol[i*3]=tmp.r;ucol[i*3+1]=tmp.g;ucol[i*3+2]=tmp.b;}
 ug.setAttribute('position',new THREE.BufferAttribute(upos,3));ug.setAttribute('color',new THREE.BufferAttribute(ucol,3));ug.setIndex(ul.idx);fixWind(ug,ul.start[ul.start.length-1],false);
 var ug2=ug.toNonIndexed();ug2.computeVertexNormals();ug.dispose();var m=new THREE.Mesh(ug2,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true,side:THREE.DoubleSide}));m.castShadow=true;m.receiveShadow=true;g.add(m);
 /* gai đá treo dưới đáy, như các tiểu hành tinh mẫu */
 var P=[];for(var k=0;k<(MOB?6:9);k++){var a3=r()*6.283,rr3=R*r()*.24,sl=R*(.3+r()*.45)*SC;addPart(P,new THREE.ConeGeometry(R*.045*(1+r()),sl,5),new V3(Math.sin(a3)*rr3,-R*(.95+r()*.3)*SC-sl*.4,Math.cos(a3)*rr3),new THREE.Euler(Math.PI,r()*6,0),new V3(1,1,1),k1.clone().lerp(cd,.4));}
 /* vài tinh thể nhạt bám dưới đáy */
 for(k=0;k<4;k++){var a4=r()*6.283,rr4=R*(.08+r()*.18);addPart(P,new THREE.OctahedronGeometry(1,0),new V3(Math.sin(a4)*rr4,-R*(1.25+r()*.15)*SC,Math.cos(a4)*rr4),new THREE.Euler(Math.PI+r()*.4,r()*6,r()*.4),new V3(.5,1.6+r(),.5),L(0xd8ccf5));}
 var pg=merge(P);if(pg)g.add(new THREE.Mesh(pg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0,flatShading:true})));
 /* quầng sáng tím dưới đáy và hào quang mờ phía trên, cùng công thức với các tiểu hành tinh mẫu */
 var gu=glow(0x9a7aff,R*3.4,.12);gu.position.y=-R*.9*SC;g.add(gu);var ga=glow(0x9a7aff,R*3.1,.07);ga.position.y=1.5;g.add(ga);
 var pe=[],pm=new THREE.MeshStandardMaterial({color:L(0x5c4c8a),roughness:.9,flatShading:true});
 for(var i=0;i<(MOB?10:18);i++){var a=PRN()*6.28,rr=DR+3+PRN()*9,mm=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+PRN()*.6,0),pm);mm.position.set(Math.cos(a)*rr,-2-PRN()*12,Math.sin(a)*rr);mm.userData={b:mm.position.clone(),ph:PRN()*6.28};g.add(mm);pe.push(mm);}
 FX.list.push(function(t){pe.forEach(function(m){var u=m.userData;m.position.copy(u.b);m.position.y+=Math.sin(t*.5+u.ph)*.4;m.rotation.x=t*.2+u.ph;m.rotation.y=t*.15;});});
 return g;}
/* ---- build ---- */
function buildInner(){
 var root=new THREE.Group();INNER=root;
 root.add(buildTerrain());
 /* water: reflects the baked sky */
 var water=new THREE.Mesh((function(){var sh=new THREE.Shape(),n=MOB?96:160;for(var i=0;i<=n;i++){var a=i/n*6.2831853,r=RIM(a)-Math.min(SHORE(a),3)+.4,x=Math.cos(a)*r,zz=Math.sin(a)*r;if(i)sh.lineTo(x,-zz);else sh.moveTo(x,-zz);}return new THREE.ShapeGeometry(sh);})(),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uSky:{value:skyRT.texture},uSun:{value:SUND}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'precision highp float;uniform float uT;uniform sampler2D uSky;uniform vec3 uSun;varying vec3 vW;void main(){vec3 V=normalize(cameraPosition-vW);vec3 p=vW*.55;float a=sin(p.x*3.1+uT*.9+sin(p.z*2.+uT*.7)),b=cos(p.z*3.4-uT*.8+sin(p.x*2.2-uT*.6));vec3 N=normalize(vec3((a*.5+sin(p.z*5.+uT*1.3)*.3)*.05,1.,(b*.5+cos(p.x*5.-uT*1.1)*.3)*.05));vec3 R=reflect(-V,N);vec2 uv=vec2(atan(R.x,R.z)/6.2831853+.5,asin(clamp(R.y,-1.,1.))/3.1415927+.5);vec3 sky=texture2D(uSky,uv).rgb*1.5;float fr=pow(1.-max(dot(N,V),0.),3.);vec3 col=mix(vec3(.17,.40,.48),vec3(.26,.52,.58),.5+.3*a*b);col=mix(col,sky*.6+vec3(.04,.06,.1),clamp(.05+fr*.45,0.,1.));float sp=pow(max(dot(R,uSun),0.),90.)*.7;col+=vec3(1.,.9,.72)*sp;float cr=smoothstep(.55,1.,sin(p.x*7.+a*2.)*sin(p.z*7.+b*2.))*.02;col+=cr;gl_FragColor=vec4(col,.86+.1*fr);}'}));
 water.rotation.x=-Math.PI/2;water.renderOrder=2;root.add(water);FX.list.push(function(t){water.material.uniforms.uT.value=t;});
 root.add(buildUnder());
 /* ---------- props ---------- */
 var R2=[],CRY=[],TREES=[],FLW=[],pr=PRN,YAW=new THREE.Quaternion();
 function yq(a){return YAW.clone().setFromAxisAngle(UPV,a);}
 var cPine=[L(0x4f8a5c),L(0x62a06a),L(0x438052),L(0x6fae6c)],cOchre=[L(0xe0b061),L(0xd29a58),L(0xeac374)],cBlos=[L(0xf0b6d2),L(0xd6c0f2),L(0xf8d0dc)],cTrunk=L(0x7a5a44),cRock=[L(0xa09cac),L(0x8c8aa2),L(0xb4b0bd)];
 function P(x,y,z){return new V3(x,y,z);}
 function pine(x,z,h,s){var q=yq(pr()*6.28),c=cPine[Math.floor(pr()*4)].clone().multiplyScalar(.9+pr()*.25);
  addQ(TREES,new THREE.CylinderGeometry(.07*s,.1*s,.5*s,5),P(x,h-.05+.2*s,z),q,new V3(1,1,1),cTrunk,true);
  for(var k=0;k<3;k++)addQ(TREES,new THREE.ConeGeometry((.62-k*.15)*s,.95*s,7),P(x,h-.05+(.55+k*.45)*s,z),q,new V3(1,1,1),c.clone().multiplyScalar(.92+k*.08),true);}
 function blob(x,z,h,s,cols){var q=yq(pr()*6.28),c=cols[Math.floor(pr()*cols.length)].clone().multiplyScalar(.95+pr()*.15);
  addQ(TREES,new THREE.CylinderGeometry(.06*s,.09*s,.7*s,5),P(x,h-.05+.3*s,z),q,new V3(1,1,1),cTrunk,true);
  addQ(TREES,new THREE.IcosahedronGeometry(.55*s,0),P(x,h-.05+.95*s,z),q,new V3(1,.85,1),c,true);
  addQ(TREES,new THREE.IcosahedronGeometry(.34*s,0),P(x+.32*s,h-.05+.8*s,z+.1*s),q,new V3(1,.9,1),c.clone().multiplyScalar(.93),true);}
 function rock(x,z,h,s,list){var q=new THREE.Quaternion().setFromEuler(new THREE.Euler(pr()*2,pr()*6,pr()*2));addQ(list||R2,new THREE.DodecahedronGeometry(.4*s,0),P(x,h+.04*s,z),q,new V3(1,.7,1.15),cRock[Math.floor(pr()*3)].clone().multiplyScalar(.9+pr()*.25));}
 function flower(x,z,h,cols){var q=yq(pr()*6.28),c=cols[Math.floor(pr()*cols.length)];
  addQ(FLW,new THREE.CylinderGeometry(.01,.012,.24,3),P(x,h-.02+.12,z),q,new V3(1,1,1),L(0x6fa05e),true);
  addQ(FLW,new THREE.IcosahedronGeometry(.07,0),P(x,h-.02+.26,z),q,new V3(1,.8,1),c.clone().multiplyScalar(.95+pr()*.15),true);}
 function tuft(x,z,h,c){var q=yq(pr()*6.28);addQ(FLW,new THREE.ConeGeometry(.05,.26,3),P(x,h-.03+.11,z),q,new V3(1,1,1),c.clone().multiplyScalar(.92+pr()*.25),true);}
 var nPine=MOB?44:90,nTuft=MOB?120:300,nFl=MOB?60:150;
 /* bờ đất quanh hồ: rải cây, đá, cỏ thưa như mặt trên các tiểu hành tinh mẫu (11/12) */
 (function(){var n=MOB?26:48,ok=0;for(var t=0;t<n*4&&ok<n;t++){var a=pr()*6.2831853,Rm=RIM(a),sw=SHORE(a),r=Rm-.9-pr()*(sw-.6),x=Math.cos(a)*r,z=Math.sin(a)*r,h=HT(x,z);if(h<.45)continue;var k=pr();
  if(k<.38)pine(x,z,h,.9+pr()*.7);else if(k<.62)blob(x,z,h,1+pr()*.5,cBlos);else if(k<.8)blob(x,z,h,.9+pr()*.5,[L(0x6fae6c),L(0x8cc27a),L(0x5e9a66)]);else rock(x,z,h,.9+pr()*1.1);ok++;}
  for(t=0;t<(MOB?50:110);t++){a=pr()*6.2831853;Rm=RIM(a);sw=SHORE(a);r=Rm-.6-pr()*(sw-.2);x=Math.cos(a)*r;z=Math.sin(a)*r;h=HT(x,z);if(h<.4)continue;if(pr()<.5)tuft(x,z,h,L(0x7fae62));else flower(x,z,h,[L(0xf8dcef),L(0xe0ccf8),L(0xffffff)]);}})();
 /* Than: forest, ochre trees, boulders */
 scatter(nPine,-14.6,10,4.2,function(x,z,h){pine(x,z,h,.7+pr()*.8);},{slope:.55,minH:.6,clear:2.2});
 scatter(MOB?6:14,-14,9,4,function(x,z,h){blob(x,z,h,.9+pr()*.5,cOchre);},{clear:2.2});
 scatter(MOB?10:24,LP.th[0],LP.th[1],3,function(x,z,h){rock(x,z,h,.8+pr()*1.3);},{slope:1,minH:.3,clear:1.2});
 /* Tam: blossom trees, flowers */
 scatter(MOB?9:18,0,-14,4.4,function(x,z,h){blob(x,z,h,.9+pr()*.6,cBlos);},{clear:2.2});
 scatter(nFl,LP.t4[0],LP.t4[1],5,function(x,z,h){flower(x,z,h,[L(0xf8dcef),L(0xe0ccf8),L(0xffffff),L(0xf4bcd6)]);},{minH:.5,clear:1.2,slope:.7});
 scatter(MOB?8:16,0,-14,4.5,function(x,z,h){rock(x,z,h,.4+pr()*.4);},{minH:.5,clear:1.2});
 /* Tri: teal shrubs, rocks, thin shards */
 scatter(MOB?6:12,14.5,8.5,4.2,function(x,z,h){blob(x,z,h,.6+pr()*.45,[L(0x5eb09a),L(0x7cc6b2),L(0x4a9a86)]);},{clear:2});
 scatter(MOB?10:24,14.5,8.5,4.4,function(x,z,h){rock(x,z,h,.5+pr()*.8);},{slope:.7,clear:1.4});
 scatter(MOB?8:18,14.5,8.5,4.2,function(x,z,h){var q=new THREE.Quaternion().setFromEuler(new THREE.Euler((pr()-.5)*.5,pr()*6,(pr()-.5)*.5));addQ(CRY,new THREE.OctahedronGeometry(1,0),P(x,h+.12,z),q,new V3(.12,.4+pr()*.6,.12),L(0xa8ecf0).multiplyScalar(.85+pr()*.3));},{clear:1.6});
 var gc=[L(0x86ae78),L(0x9cbc84),L(0x78a870)];
 [[0,-14],[14.5,8.5],[-14.5,8.5]].forEach(function(c){scatter(nTuft/3|0,c[0],c[1],5,function(x,z,h){tuft(x,z,h,gc[Math.floor(pr()*3)]);},{slope:.6,minH:.5,clear:.5});});
 /* pad islet at the centre */
 var padH=HT(0,0),pad=new THREE.Group(),stone=stdM(0xd8d0e4,{r:.8});
 var pb=new THREE.Mesh(new THREE.CylinderGeometry(1.9,2.2,.45,22),stone);pb.position.y=.1;pad.add(pb);
 var pr2=new THREE.Mesh(new THREE.TorusGeometry(1.45,.05,8,48),new THREE.MeshBasicMaterial({color:L(0xffd27a),toneMapped:false}));pr2.rotation.x=Math.PI/2;pr2.position.y=.36;pad.add(pr2);
 for(var i=0;i<6;i++){var a=i/6*6.283+.2,st=new THREE.Mesh(new THREE.DodecahedronGeometry(.28+.08*Math.sin(i*3),0),stone);st.position.set(Math.sin(a)*2.5,.02,Math.cos(a)*2.5);st.scale.y=.7;pad.add(st);}
 var pg=glow(0xffc070,7,.4);pg.position.y=.6;pad.add(pg);pad.position.set(0,padH-.05,0);root.add(pad);shadowOn(pad);
 PAD_Y=padH+.3;
 /* storytelling: hut + campfire in the Than forest */
 (function(){var x=LP.hut[0],z=LP.hut[1],h=HT(x,z),g=new THREE.Group(),wood=stdM(0xb08a62),roof=stdM(0xc2625a),win=new THREE.MeshBasicMaterial({color:L(0xffd890),toneMapped:false});
  var body=new THREE.Mesh(new THREE.BoxGeometry(1.2,.85,1.0),wood);body.position.y=.42;g.add(body);var rf=new THREE.Mesh(new THREE.CylinderGeometry(.01,.9,.65,4),roof);rf.rotation.y=Math.PI/4;rf.position.y=1.15;g.add(rf);
  var w=new THREE.Mesh(new THREE.PlaneGeometry(.28,.28),win);w.position.set(0,.45,.51);g.add(w);var wg=glow(0xffc070,2.6,.55);wg.position.set(0,.45,.75);g.add(wg);
  g.position.set(x,h-.05,z);g.rotation.y=.6;root.add(g);shadowOn(g);
  var h2=HT(LP.fire[0],LP.fire[1]),fg=glow(0xff9a40,2.2,.7);fg.position.set(LP.fire[0],h2+.35,LP.fire[1]);root.add(fg);FX.list.push(function(t){fg.material.opacity=.55+.2*Math.sin(t*9)+.1*Math.sin(t*14.3);});})();
 var propM=new THREE.Mesh(mergeS(R2),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,flatShading:true}));propM.castShadow=true;propM.receiveShadow=true;root.add(propM);
 var tg=mergeS(TREES);if(tg){var tm=new THREE.Mesh(tg,swayMat());tm.castShadow=true;tm.receiveShadow=true;root.add(tm);}
 var fg2=mergeS(FLW);if(fg2)root.add(new THREE.Mesh(fg2,swayMat()));
 var cg=mergeS(CRY);if(cg)root.add(new THREE.Mesh(cg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.2,flatShading:true,emissive:L(0x2fa8c0),emissiveIntensity:.7,transparent:true,opacity:.92})));
 FX.list.push(function(t){SWAY.uT.value=t;});
 /* ---------- landmarks ---------- */
 var stoneM=stdM(0xd8d0e4,{r:.8}),woodM=stdM(0xa07c58),creamM=stdM(0xf7efe0,{r:.7}),tealM=stdM(0x5aa0b4),darkM=stdM(0x34405e);
 function mkFog(g,rad,col){var fg=new THREE.Group();g.add(fg);var sp=[];for(var i=0;i<7;i++){var m=new THREE.SpriteMaterial({map:FOGTEX,transparent:true,opacity:.9,depthWrite:false,fog:false,toneMapped:false,color:L(0xdfe6ff)}),s=new THREE.Sprite(m),a=i/7*6.283,rr=i?rad*.55:0;s.position.set(Math.cos(a)*rr,.8+(i%3)*.45,Math.sin(a)*rr);var z=rad*(2.0+.5*Math.sin(i*2));s.scale.set(z,z*.75,1);s.renderOrder=6;s.userData={a:a,rr:rr,by:s.position.y,z:z,ph:i*1.3};fg.add(s);sp.push(s);}return {fog:fg,sp:sp};}
 function mkRing(g,zone,y){var ring=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({map:GLOW,color:L(zone),transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.position.y=y;ring.renderOrder=4;g.add(ring);return ring;}
 function reg(id,g,inner,ring,f,rad,zone,py){var o={id:id,dir:UPV.clone(),pos:g.position.clone(),g:g,inner:inner,ring:ring,fog:f.fog,fogSp:f.sp,fogOp:1,fogT:1,sc:1,scT:1,rad:rad,r:rad*1.15,zone:zone};LM[id]=o;return o;}
 function mkLM(id,pt,yaw,build,rad,zone,ringY){var g=new THREE.Group(),inner=new THREE.Group();g.add(inner);var h=HT(pt[0],pt[1]);g.position.set(pt[0],h-.04,pt[1]);g.rotation.y=yaw;
  build(inner,g,h);shadowOn(inner);root.add(g);var ring=mkRing(g,zone,ringY!=null?ringY:.18);return reg(id,g,inner,ring,mkFog(g,rad),rad,zone);}
 /* t1 Cầu: a stone bridge across the stream near the lake */
 (function(){var idx=Math.floor(STREAM.length*.52),a=STREAM[idx],b=STREAM[idx+2],a0=STREAM[idx-2],tx=b[0]-a0[0],tz=b[1]-a0[1],yaw=Math.atan2(tz,tx);LMPOS[7]=[a[0],a[1]];
  var hb=Math.max(HT(a[0]+tz*.4,a[1]-tx*.4),HT(a[0]-tz*.4,a[1]+tx*.4),.5);
  var g=new THREE.Group(),inner=new THREE.Group();g.add(inner);g.position.set(a[0],hb-.04,a[1]);g.rotation.y=-yaw+Math.PI/2;
  var deck=stdM(0xe6def0,{r:.75}),rail=stdM(0xa898c8);
  for(var i=0;i<12;i++){var x=-2.4+i*.4364,y=.45*(1-Math.pow(x/2.4,2))+.35;var seg=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,1.05),deck);seg.position.set(x,y,0);seg.rotation.z=Math.atan(-2*.45*x/(2.4*2.4));inner.add(seg);
   if(i%2===0){[-.5,.5].forEach(function(zz){var pst=new THREE.Mesh(new THREE.BoxGeometry(.07,.42,.07),rail);pst.position.set(x,y+.28,zz);inner.add(pst);});}}
  [-2.5,2.5].forEach(function(x){var pier=new THREE.Mesh(new THREE.BoxGeometry(.5,.9,1.2),stoneM);pier.position.set(x,.05,0);inner.add(pier);var lamp=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:L(0xffd890),toneMapped:false}));lamp.position.set(x,.75,.55);inner.add(lamp);var gl=glow(0xffc070,1.6,.6);gl.position.copy(lamp.position);inner.add(gl);});
  shadowOn(inner);root.add(g);var ring=mkRing(g,0x8b7cff,.9);reg('t1',g,inner,ring,mkFog(g,2.2),2.2,0x8b7cff);LM.t1.r=2.8;})();
 /* t4 Hồ nước: lotus pads, a little boat (the lake is a hollow in the island; the ocean fills it) */
 mkLM('t4',LP.t4,0,function(inner,g,h){var lg=new THREE.Group();lg.position.y=-(h-.04)+.04;inner.add(lg);
   var padM=stdM(0x7dc08a,{r:.7,flat:false}),fl=stdM(0xf8c0da,{r:.6});
   for(var i=0;i<9;i++){var a=i/9*6.283+.4,rr=.7+((i*7)%5)*.38;var pd=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.025,14),padM);pd.position.set(Math.cos(a)*rr,0,Math.sin(a)*rr);lg.add(pd);if(i%3===0){var f=new THREE.Mesh(new THREE.IcosahedronGeometry(.11,0),fl);f.position.set(pd.position.x,.07,pd.position.z);lg.add(f);}}
   var boat=new THREE.Group();var hull=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.34),woodM);hull.position.y=.05;boat.add(hull);var mast=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.8,4),woodM);mast.position.y=.5;boat.add(mast);
   var sail=new THREE.Mesh(new THREE.PlaneGeometry(.5,.55),new THREE.MeshStandardMaterial({color:L(0xfff6e6),side:THREE.DoubleSide,roughness:.9}));sail.position.set(0,.52,.02);boat.add(sail);boat.position.set(-1.5,0,1.0);lg.add(boat);
   FX.list.push(function(t){boat.rotation.z=Math.sin(t*1.1)*.07;boat.rotation.x=Math.cos(t*.9)*.05;boat.position.y=Math.sin(t*1.3)*.02;boat.rotation.y=.6+Math.sin(t*.2)*.15;});},3.0,0x8b7cff,1.4);
 /* t2 Tinh thể */
 (function(){var shards=[];mkLM('t2',LP.t2,.4,function(inner){var m1=new THREE.MeshStandardMaterial({color:L(0x9ff4f4),emissive:L(0x2fb0c8),emissiveIntensity:.75,roughness:.15,flatShading:true,transparent:true,opacity:.92}),m2=new THREE.MeshStandardMaterial({color:L(0xd2c0ff),emissive:L(0x7a5ae0),emissiveIntensity:.6,roughness:.15,flatShading:true,transparent:true,opacity:.92});
   var base=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),stdM(0x8690a8));base.scale.set(1.6,.5,1.3);base.position.y=.1;inner.add(base);
   [[0,0,1.0,3.0,.34,0,0],[.7,.3,.6,2.0,.28,.3,-.2],[-.6,.4,.5,1.6,.25,-.3,.25],[.2,-.7,.45,1.9,.27,.15,.3],[-.5,-.5,.4,1.3,.22,-.25,-.3],[.9,-.4,.35,1.1,.2,.4,.2]].forEach(function(s,i){var c=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),i%2?m2:m1);c.scale.set(s[4],s[3]*.5,s[4]);c.position.set(s[0],s[3]*.5*.8,s[1]);c.rotation.set(s[5],i,s[6]);inner.add(c);});
   var gl=glow(0x6ae8f0,6,.3);gl.position.y=1.2;inner.add(gl);inner.userData.gl=gl;
   for(var i=0;i<5;i++){var sh=new THREE.Mesh(new THREE.OctahedronGeometry(.12,0),i%2?m2:m1);sh.userData={a:i*1.26,r:1.4+.2*i,y:1.2+.3*i};inner.add(sh);shards.push(sh);}},2.0,0x3fa0d0);
   FX.list.push(function(t){shards.forEach(function(sh){var u=sh.userData,a=u.a+t*.35;sh.position.set(Math.cos(a)*u.r,u.y+Math.sin(t*.9+u.a)*.15,Math.sin(a)*u.r);sh.rotation.y=t;sh.rotation.x=t*.7;});LM.t2.inner.userData.gl.material.opacity=.22+.08*Math.sin(t*1.7);});})();
 /* t3 Ngọn hải đăng (white with red-pastel stripes) */
 (function(){mkLM('t3',LP.t3,.2,function(inner){
   var rk=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),stdM(0x9a9db0));rk.scale.set(1.5,.7,1.4);rk.position.y=.1;inner.add(rk);
   var tw=new THREE.Mesh(new THREE.CylinderGeometry(.5,.78,3.0,14),creamM);tw.position.y=1.7;inner.add(tw);
   [0.9,2.1].forEach(function(y,i){var b=new THREE.Mesh(new THREE.CylinderGeometry(.66-i*.1,.72-i*.1,.38,14),stdM(0xd4847c));b.position.y=y+.4;b.scale.set(1.03,1,1.03);inner.add(b);});
   var gal=new THREE.Mesh(new THREE.CylinderGeometry(.82,.74,.12,14),darkM);gal.position.y=3.25;inner.add(gal);var rail=new THREE.Mesh(new THREE.TorusGeometry(.8,.025,5,24),darkM);rail.rotation.x=Math.PI/2;rail.position.y=3.5;inner.add(rail);
   var lamp=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.62,12),new THREE.MeshBasicMaterial({color:L(0xffe2a0),toneMapped:false}));lamp.position.y=3.6;inner.add(lamp);
   var roof=new THREE.Mesh(new THREE.ConeGeometry(.56,.6,12),stdM(0x6a7aa0));roof.position.y=4.2;inner.add(roof);
   var gl=glow(0xffd890,6.5,.55);gl.position.y=3.6;inner.add(gl);inner.userData.gl=gl;
   var beam=new THREE.Mesh(new THREE.ConeGeometry(.5,5,16,1,true),new THREE.MeshBasicMaterial({color:L(0xffe0a0),transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));beam.geometry.translate(0,-2.5,0);beam.rotation.z=Math.PI/2;beam.position.y=3.6;var bp=new THREE.Group();bp.add(beam);inner.add(bp);inner.userData.bp=bp;},1.7,0x3fa0d0);
   FX.list.push(function(t){LM.t3.inner.userData.bp.rotation.y=t*.7;LM.t3.inner.userData.gl.material.opacity=.45+.1*Math.sin(t*3.1);});})();
 /* t5 Đài quan sát */
 (function(){mkLM('t5',LP.t5,.9,function(inner){
   var bs=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.4,1.0,16),stoneM);bs.position.y=.45;inner.add(bs);
   var dome=new THREE.Group();var dm=new THREE.Mesh(new THREE.SphereGeometry(1.1,18,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:L(0xe8f0f8),roughness:.35,metalness:.2}));dome.add(dm);
   var slit=new THREE.Mesh(new THREE.BoxGeometry(.32,1.0,.3),darkM);slit.position.set(0,.65,.85);slit.rotation.x=.55;dome.add(slit);
   var tel=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,1.2,8),stdM(0xb4bfd4,{m:.3,r:.4}));tel.position.set(0,.75,.55);tel.rotation.x=-1.0;dome.add(tel);dome.position.y=.95;inner.add(dome);inner.userData.dome=dome;
   for(var i=0;i<3;i++){var st=new THREE.Mesh(new THREE.BoxGeometry(.9-i*.1,.14,.5),stoneM);st.position.set(0,.12+i*.14,1.35+(2-i)*.35);inner.add(st);}
   var gl=glow(0xbfd8ff,3.4,.28);gl.position.y=1.4;inner.add(gl);},1.6,0x3fa0d0);
   FX.list.push(function(t){LM.t5.inner.userData.dome.rotation.y=Math.sin(t*.12)*.9;});})();
 /* th Dãy núi */
 mkLM('th',LP.th,0,function(inner){var rock=stdM(0xb89a90),rock2=stdM(0x9a86a0),snow=stdM(0xf6f8fc,{r:.6});
   [[0,0,1.7,4.4],[1.9,.9,1.2,3.0],[-1.8,1.1,1.3,3.5],[.7,-1.8,1.0,2.4]].forEach(function(p,i){var c=new THREE.Mesh(new THREE.ConeGeometry(p[2],p[3],7),i%2?rock2:rock);c.position.set(p[0],p[3]*.5-.3,p[1]);c.rotation.y=i;inner.add(c);
    var cap=new THREE.Mesh(new THREE.ConeGeometry(p[2]*.46,p[3]*.3,7),snow);cap.position.set(p[0],p[3]-.3-p[3]*.15+.05,p[1]);cap.rotation.y=i;inner.add(cap);});},2.8,0xf2975a);
 /* ---------- clouds ---------- */
 var clouds=[],cm=new THREE.MeshStandardMaterial({color:L(0xf8f2ff),emissive:L(0x3c3868),emissiveIntensity:.5,roughness:1,transparent:true,opacity:.7});
 for(var ci=0;ci<(MOB?4:6);ci++){var cmc=cm.clone(),cg2=new THREE.Group(),holder=new THREE.Group();
  for(var k=0;k<4+(pr()*2|0);k++){var pf=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),cmc),s=.7+pr()*.7;pf.scale.set(s*1.5,s*.6,s);pf.position.set((k-2)*1.0+pr()*.4,pr()*.3,(pr()-.5)*1.0);cg2.add(pf);}
  cg2.position.set(DR*(.5+pr()*.8),7+pr()*5,0);holder.add(cg2);holder.rotation.y=pr()*6.28;holder.userData={mat:cmc,sp:(.012+pr()*.02)*(pr()<.5?-1:1)};root.add(holder);clouds.push(holder);}
 var wp=new V3();FX.list.push(function(t,dt){clouds.forEach(function(h){h.rotation.y+=h.userData.sp*dt;h.children[0].getWorldPosition(wp);h.userData.mat.opacity=.7*sstep(5,14,wp.distanceTo(camera.position));});});
 /* ---------- fireflies ---------- */
 var nf=MOB?40:90,fp=new Float32Array(nf*3),fs=new Float32Array(nf);for(var i=0;i<nf;i++){var cen=i%2?LP.t4:LP.hut,x=cen[0]+randn()*3.4,z=cen[1]+randn()*3.4;fp[i*3]=x;fp[i*3+1]=Math.max(HT(x,z),0)+.6+pr()*1.8;fp[i*3+2]=z;fs[i]=pr()*6.28;}
 var fgm=new THREE.BufferGeometry();fgm.setAttribute('position',new THREE.BufferAttribute(fp,3));fgm.setAttribute('aP',new THREE.BufferAttribute(fs,1));
 var ff=new THREE.Points(fgm,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uPR:starU.uPR},vertexShader:'attribute float aP;uniform float uT;uniform float uPR;varying float vA;void main(){vec3 p=position+vec3(sin(uT*.6+aP*3.),cos(uT*.5+aP*5.),sin(uT*.7+aP*2.))*.25;vA=.4+.6*pow(.5+.5*sin(uT*1.6+aP*9.),2.);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(5.+2.*aP*.2)*uPR*clamp(60./length(mv.xyz),.5,2.5);}',fragmentShader:'precision mediump float;varying float vA;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;float a=exp(-r*r*6.)*vA;gl_FragColor=vec4(vec3(1.,.9,.5)*a,a);}'}));
 ff.frustumCulled=false;root.add(ff);FX.list.push(function(t){ff.material.uniforms.uT.value=t;});
 /* label under the planet */
 var c=document.createElement('canvas');c.width=640;c.height=120;var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;var sm=new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false,opacity:0});var sp=new THREE.Sprite(sm);sp.renderOrder=20;sp.position.set(0,-DR-6,0);root.add(sp);
 LABEL={s:sp,dr:function(txt,sub){var x=c.getContext('2d');x.clearRect(0,0,640,120);x.textAlign='center';x.shadowColor='rgba(0,0,30,.9)';x.shadowBlur=12;x.fillStyle='#fff1d2';x.font='600 36px "Be Vietnam Pro",system-ui,sans-serif';x.fillText(txt,320,50);x.font='400 24px "Be Vietnam Pro",system-ui,sans-serif';x.fillStyle='#c4cdf5';x.fillText(sub,320,92);tx.needsUpdate=true;}};
 labelDraw();
 root.userData={R:DR+2,own:true,by:0,ph:0};scene.add(root);planets.push(root);
 return root;}
buildInner();
var OTHERS=[];
(function(){
 var r=mulberry(77),bands=MOB?[[3,56,90],[4,100,180],[4,210,430]]:[[4,56,90],[7,100,180],[7,210,430]],sizes=[[7,11],[12,22],[26,48]],camStart=new V3(0,30,125),ti=1;
 bands.forEach(function(b,bi){for(var i=0;i<b[0];i++){for(var tries=0;tries<80;tries++){
  var d=b[1]+r()*(b[2]-b[1]),az=r()<.66?Math.PI+(r()-.5)*2.3:r()*6.283,el=(r()-.5)*.8,R=sizes[bi][0]+r()*(sizes[bi][1]-sizes[bi][0]);
  var p=new V3(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d*.85,Math.cos(az)*Math.cos(el)*d);
  if(p.length()<R+52||p.distanceTo(camStart)<R+36)continue;var ok=true;for(var k=0;k<OTHERS.length;k++){if(OTHERS[k].pos.distanceTo(p)<OTHERS[k].R+R+16){ok=false;break;}}
  if(!ok)continue;OTHERS.push({pos:p,R:R,bi:bi,T:THEMES[(ti++)%THEMES.length],seed:100+OTHERS.length*13});break;}}});
 var PNAMES=['Mùa Hạ','Con Sóng Nhỏ','Rừng Sương','Ngôi Nhà Ánh Trăng','Hạt Giống','Vườn Lặng'];OTHERS.forEach(function(o,i){var pl=addPlanet(o.T,o.seed,o.R,o.pos,false);if(i%2===0)pl.userData.name=PNAMES[(i/2|0)%PNAMES.length];});
})();

/* ---------- lanterns ---------- */
var TYPES=[
 {name:'Nguyện ước',hex:0xffd27a,ph:'Điều tôi mong…'},
 {name:'Tâm sự',hex:0xffb86a,ph:'Có những điều tôi chưa từng nói…'},
 {name:'Biết ơn',hex:0xffe2a0,ph:'Hôm nay tôi biết ơn…'},
 {name:'Điều muốn buông bỏ',hex:0xffa890,ph:'Điều tôi muốn buông xuống là…'},
 {name:'Câu hỏi về cuộc sống',hex:0xffc6a0,ph:'Có một câu hỏi tôi vẫn chưa tìm được lời đáp…'}];
TYPES.forEach(function(t){t.css='#'+('000000'+t.hex.toString(16)).slice(-6);});
var SAMPLES=[
[2,'Cảm ơn người lạ trên xe buýt sáng nay đã nhường ghế cho mẹ mình. Mình chưa kịp nói gì.'],
[1,'Dạo này mình mệt mà không dám nói với ai vì sợ mọi người lo. Ở đây nói ra được một chút là nhẹ rồi.'],
[0,'Mong năm sau mình đủ can đảm nghỉ công việc đang làm và thử điều mình thật sự thích.'],
[1,'Mình chưa bao giờ nói với bố rằng mình nhớ bố. Giờ ông đã già và mình vẫn chưa nói được.'],
[2,'Hôm nay mình tự nấu được bữa tối sau cả tuần ăn qua loa. Một việc nhỏ thôi nhưng mình tự hào.'],
[3,'Mình muốn buông việc luôn phải làm hài lòng mọi người. Mình mệt rồi.'],
[0,'Mong con mình lớn lên không phải giấu cảm xúc như mình đã từng.'],
[4,'Làm sao để biết mình đang nghỉ ngơi hay đang trốn tránh?'],
[2,'Biết ơn cô giáo cũ đã bảo mình rằng viết lách không phải là việc vô ích.'],
[1,'Mình hay so sánh bản thân với mọi người trên mạng rồi thấy mình chậm. Đêm nay mình muốn dừng lại.'],
[0,'Mong có một ngày mình ngồi một mình mà không thấy cô đơn.'],
[3,'Mình đã tha thứ cho anh nhưng vẫn chưa quên được. Hôm nay mình muốn buông bớt một chút.'],
[2,'Cảm ơn bản thân vì hôm qua vẫn đi làm dù rất muốn ở lại trên giường.'],
[1,'Mình đang chăm mẹ ốm và thấy mình không còn thời gian cho bản thân. Mình không dám than vì mẹ cũng đang khổ.'],
[0,'Mong những người đang mệt giống mình tối nay ngủ được một giấc yên.'],
[4,'Có phải trưởng thành nghĩa là học cách ở một mình cho thoải mái không?'],
[2,'Hôm nay có người hỏi mình “bạn ổn không?” và mình thấy được nhìn thấy.'],
[3,'Mình muốn buông nỗi sợ sang tuổi mới mà chưa làm được gì cho riêng mình.'],
[0,'Mong mình học được cách nghỉ ngơi mà không thấy có lỗi.'],
[4,'Nếu một điều mình từng rất muốn không còn quan trọng nữa, đó là trưởng thành hay là bỏ cuộc?'],
[1,'Có một điều mình định nói với bạn thân nhưng sợ làm bạn thay đổi cách nhìn về mình.']];
var REACT=[{k:'listen',label:'Tôi đã lắng nghe',signal:'Ai đó vừa lắng nghe đèn của bạn.'},{k:'same',label:'Tôi cũng từng như thế',signal:'Ai đó vừa nói rằng họ cũng từng như thế.'},{k:'warm',label:'Gửi bạn một chút ấm áp',signal:'Ai đó vừa gửi bạn một chút ấm áp.'}];
var VIS_GLOW={private:.6,review:.78,shared:1};


var LGEO=(function(){var pts=[[.0,-.30],[.10,-.295],[.155,-.26],[.21,-.17],[.25,-.04],[.262,.07],[.245,.19],[.20,.275],[.13,.325],[.045,.342],[0,.345]].map(function(p){return new THREE.Vector2(p[0],p[1]);});return new THREE.LatheGeometry(pts,30);})();
var RING_GEO=new THREE.TorusGeometry(1,.05,6,24);
var STRM_GEO=(function(){var g=new THREE.PlaneGeometry(.028,.34);g.translate(0,-.17,0);return g;})();
var PAPER_VS='varying vec3 vN;varying vec3 vP;varying float vH;void main(){vN=normalize(normalMatrix*normal);vP=position;vH=(position.y+.30)/.64;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
var PAPER_FS='precision highp float;uniform vec3 uCol;uniform float uBr;uniform float uT;uniform float uSeed;varying vec3 vN;varying vec3 vP;varying float vH;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float fres=pow(1.-clamp(abs(n.z),0.,1.),2.2);float h=clamp(vH,0.,1.);float fl=1.+.05*sin(uT*6.3+uSeed)+.035*sin(uT*11.1+uSeed*2.);float inner=mix(1.25,.46,smoothstep(0.,.95,h));float ribs=.86+.14*cos(atan(vP.z,vP.x)*12.);float fib=.95+.05*sin(vP.y*70.+vP.x*23.);vec3 c=mix(uCol,vec3(1.,.84,.52),.38)*inner*fl*ribs*fib;c=mix(c,vec3(1.,.95,.74),smoothstep(.55,0.,h)*.38);c+=uCol*fres*.5;c*=uBr;float a=clamp(.84+fres*.16,0.,1.)*(gl_FrontFacing?1.:.7);gl_FragColor=vec4(c,a);}';
var LOD_FAR=45,lanterns=[],lanternById={},moves=[],lanternSeq=0,curL=null;
var FRAME_MAT=new THREE.MeshBasicMaterial({color:L(0x3a2616),toneMapped:false});
var STRM_MAT=new THREE.MeshBasicMaterial({color:L(0xf0d79a),transparent:true,opacity:.85,side:THREE.DoubleSide,toneMapped:false});
function makeLantern(o,pos){
 var T=TYPES[o.type],g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
 var col=L(T.hex),mat=new THREE.ShaderMaterial({uniforms:{uCol:{value:new V3(col.r,col.g,col.b).set(new THREE.Color(T.hex).r,new THREE.Color(T.hex).g,new THREE.Color(T.hex).b)},uBr:{value:1},uT:{value:0},uSeed:{value:rnd()*20}},vertexShader:PAPER_VS,fragmentShader:PAPER_FS,transparent:true,side:THREE.DoubleSide,depthWrite:false});
 var body=new THREE.Mesh(LGEO,mat);body.renderOrder=3;inner.add(body);
 var rt=new THREE.Mesh(RING_GEO,FRAME_MAT);rt.rotation.x=Math.PI/2;rt.scale.setScalar(.115);rt.position.y=.335;inner.add(rt);
 var rb=new THREE.Mesh(RING_GEO,FRAME_MAT);rb.rotation.x=Math.PI/2;rb.scale.setScalar(.098);rb.position.y=-.295;inner.add(rb);
 var strm=[];for(var i=0;i<2;i++){var pv=new THREE.Group();pv.position.set((i-.5)*.07,-.30,(i%2?.03:-.03));var m=new THREE.Mesh(STRM_GEO,STRM_MAT);m.scale.y=.7+i*.18;pv.add(m);inner.add(pv);strm.push(pv);}
 var flameM=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:L(0xfff6d6),toneMapped:false}));flameM.scale.set(1,1.7,1);flameM.position.y=-.15;inner.add(flameM);
 var fs=glow(0xffe2a0,.62,.7,false);fs.position.y=-.14;fs.renderOrder=6;inner.add(fs);
 var halo=glow(T.hex,4.6,.34);halo.position.y=-.02;halo.renderOrder=2;inner.add(halo);
 var halo2=glow(0xffb060,12,.12);halo2.renderOrder=1;inner.add(halo2);
 g.position.copy(pos);scene.add(g);
 var l={id:o.id,type:o.type,text:o.text,ago:o.ago,mine:!!o.mine,vis:o.vis||'shared',hold:!!o.hold,reacted:{},signals:[],allowMsg:!!o.allowMsg,thread:[],inbox:[],timers:[],pulse:0,hidden:false,g:g,inner:inner,mat:mat,halo:halo,halo2:halo2,fs:fs,flameM:flameM,strm:strm,det:[rt,rb].concat(strm),far:false,base:pos.clone(),ph:rnd()*6.28,moving:false,ign:1,glBase:VIS_GLOW[o.vis||'shared'],sc:1,dist:100};
 lanterns.push(l);lanternById[o.id]=l;return l;}

/* positions */
function clearOfPlanets(p,pad){for(var i=0;i<planets.length;i++){var pl=planets[i];if(pl.position.distanceTo(p)<pl.userData.R*1.25+(pad||5))return false;}return true;}
function farPos(minD,maxD){var r=Math.random;for(var i=0;i<60;i++){var d=(minD||110)+r()*((maxD||300)-(minD||110)),az=r()<.6?Math.PI+(r()-.5)*2.6:r()*6.283,el=(r()-.5)*.7,p=new V3(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d*.8+8,Math.cos(az)*Math.cos(el)*d);if(clearOfPlanets(p,8))return p;}return new V3(0,40,-150);}
var homeN=0;function homePos(){var a=homeN++*2.399+.5;return new V3(Math.sin(a)*(33+(homeN%3)*3),9+(homeN%4)*2.2,Math.cos(a)*(33+(homeN%3)*3));}
(function(){var r=mulberry(404),bands=[[24,70],[70,150],[150,320]];
 SAMPLES.forEach(function(s,i){var b=bands[i%3],p=null;for(var t=0;t<80;t++){var d=b[0]+r()*(b[1]-b[0]),az=r()<.7?Math.PI+(r()-.5)*2.2:r()*6.283,el=(r()-.5)*.75,q=new V3(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d*.8+5,Math.cos(az)*Math.cos(el)*d);
   if(q.length()>30&&clearOfPlanets(q,6)&&q.distanceTo(new V3(0,30,125))>14){p=q;break;}}
  makeLantern({id:'s'+i,type:s[0],text:s[1],ago:s[2],allowMsg:i%3!==1},p||farPos(60,200));});})();

/* ---------- camera rig ---------- */
var cam={th:.2,ph:1.36,d:1100,gth:.2,gph:1.36,gd:MOB?150:118,t:new V3(0,6,0),gt:new V3(0,6,0),follow:null,vox:0,voy:0,gvox:0,gvoy:0,idle:0,spin:true,home:true,rate:1};
var mode='sky';
var HOME_D=MOB?150:118;
function updateCamera(dt,t){
 cam.rate+=(1-cam.rate)*Math.min(1,dt*.55);var k=1-Math.exp(-dt*3.4*cam.rate);cam.gph=clamp(cam.gph,.14,Math.PI-.14);cam.gd=clamp(cam.gd,mode==='planet'?6:5,mode==='planet'?230:900);
 cam.th+=(cam.gth-cam.th)*k;cam.ph+=(cam.gph-cam.ph)*k;cam.d*=Math.exp((Math.log(cam.gd)-Math.log(cam.d))*Math.min(1,dt*cam.rate*(intro.on?1.1:3.2)));
 if(cam.follow)cam.gt.copy(cam.follow.g.position);
 var kt=1-Math.exp(-dt*(cam.follow?5:3.4)*cam.rate);cam.t.lerp(cam.gt,kt);
 var sp=Math.sin(cam.ph);camera.position.set(cam.t.x+cam.d*sp*Math.sin(cam.th),cam.t.y+cam.d*Math.cos(cam.ph),cam.t.z+cam.d*sp*Math.cos(cam.th));if(mode==='planet'&&!cam.follow&&camera.position.y<2.2)camera.position.y=2.2;camera.lookAt(cam.t);
 cam.vox+=(cam.gvox-cam.vox)*k;cam.voy+=(cam.gvoy-cam.voy)*k;
 if(Math.abs(cam.vox)+Math.abs(cam.voy)>.6)camera.setViewOffset(W,H,cam.vox,cam.voy,W,H);else if(camera.view&&camera.view.enabled)camera.clearViewOffset();
 camera.updateMatrixWorld();}
var intro={on:!REDUCE,t:0};
function updateOffsets(){var open=!!panelOpen&&panelOpen!=='pMine'||panelOpen==='pMine';
 if(!panelOpen){cam.gvox=0;cam.gvoy=0;return;}
 if(W<=720){cam.gvox=0;cam.gvoy=(panelOpen==='pBody'&&BODY_MINI)?H*.04:H*.2;}else{cam.gvox=Math.min(220,W*.17);cam.gvoy=0;}}

/* ---------- input ---------- */
var ptrs={},pinch=null,downInfo=null,lastInteract=0,mouse={x:-1,y:-1,t:false,dirty:false};
function interact(){lastInteract=performance.now();cam.idle=0;}
function panBy(dx,dy){var wpp=2*cam.d*Math.tan(camera.fov*Math.PI/360)/H,r=new V3().setFromMatrixColumn(camera.matrixWorld,0),u=new V3().setFromMatrixColumn(camera.matrixWorld,1);
 cam.gt.addScaledVector(r,-dx*wpp).addScaledVector(u,dy*wpp);if(cam.gt.length()>(mode==='planet'?24:520))cam.gt.setLength(mode==='planet'?10:520);cam.t.copy(cam.gt);if(cam.follow){cam.follow=null;}}
canvas.addEventListener('contextmenu',function(e){e.preventDefault();});
canvas.addEventListener('pointerdown',function(e){interact();canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);ptrs[e.pointerId]={x:e.clientX,y:e.clientY,b:e.button,sh:e.shiftKey||e.ctrlKey,type:e.pointerType};
 var ids=Object.keys(ptrs);if(ids.length===1){downInfo={x:e.clientX,y:e.clientY,t:performance.now(),moved:false,type:e.pointerType};canvas.classList.add('drag');}
 else if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),gd:cam.gd,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};if(downInfo)downInfo.moved=true;}});
canvas.addEventListener('pointermove',function(e){mouse.x=e.clientX;mouse.y=e.clientY;mouse.t=e.pointerType==='touch';mouse.dirty=true;var p=ptrs[e.pointerId];if(!p)return;interact();
 var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;var ids=Object.keys(ptrs);
 if(ids.length===1){if(downInfo&&!downInfo.moved&&Math.hypot(e.clientX-downInfo.x,e.clientY-downInfo.y)>6)downInfo.moved=true;
  if(downInfo&&downInfo.moved){if(p.b===2||p.sh)panBy(dx,dy);else{cam.gth-=dx*.0052;cam.gph-=dy*.0052;}}}
 else if(ids.length>=2&&pinch){var a=ptrs[ids[0]],b=ptrs[ids[1]],dd=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;cam.gd=clamp(pinch.gd*pinch.d/Math.max(10,dd),5,900);panBy(mx-pinch.mx,my-pinch.my);pinch.mx=mx;pinch.my=my;}});
function endPtr(e){var p=ptrs[e.pointerId];if(!p)return;delete ptrs[e.pointerId];var n=Object.keys(ptrs).length;if(n<2)pinch=null;
 if(n===0){canvas.classList.remove('drag');if(downInfo&&!downInfo.moved&&performance.now()-downInfo.t<600&&e.type==='pointerup')handleTap(e.clientX,e.clientY,downInfo.type==='touch');downInfo=null;}}
canvas.addEventListener('pointerup',endPtr);canvas.addEventListener('pointercancel',endPtr);
canvas.addEventListener('pointerleave',function(){mouse.x=-1;mouse.dirty=true;});
canvas.addEventListener('wheel',function(e){e.preventDefault();interact();var d=e.deltaMode===1?e.deltaY*16:e.deltaY;cam.gd=clamp(cam.gd*Math.exp(d*(e.ctrlKey?.01:.0011)),mode==='planet'?6:5,900);},{passive:false});
window.addEventListener('keydown',function(e){var tg=e.target&&e.target.tagName;if(tg==='TEXTAREA'||tg==='INPUT'){if(e.key==='Escape')closePanels();return;}interact();
 if(e.key==='Escape')closePanels();else if(e.key==='ArrowLeft')cam.gth+=.12;else if(e.key==='ArrowRight')cam.gth-=.12;else if(e.key==='ArrowUp')cam.gph-=.1;else if(e.key==='ArrowDown')cam.gph+=.1;else if(e.key==='+'||e.key==='=')cam.gd*=.85;else if(e.key==='-')cam.gd*=1.18;});

/* picking */
var _p=new V3();
function scr(p){_p.copy(p).project(camera);return {x:(_p.x*.5+.5)*W,y:(-_p.y*.5+.5)*H,z:_p.z};}
function pickLantern(x,y,touch){var best=null,bd=1e9,th=touch?46:30;lanterns.forEach(function(l){if(l.hidden||!l.g.visible||(l.mine&&l.vis==='private'&&false))return;var s=scr(l.g.position);if(s.z>1||s.z<-1)return;var d=Math.hypot(s.x-x,s.y-y);if(d<th&&d+l.dist*.004<bd){bd=d+l.dist*.004;best=l;}});return best;}
function pickPlanet(x,y){var ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(x/W*2-1,-(y/H)*2+1),camera);var best=null,bt=1e9;planets.forEach(function(p){if(!p.visible)return;var s=new THREE.Sphere(p.position,p.userData.R*1.15),pt=new V3();if(ray.ray.intersectSphere(s,pt)){var d=pt.distanceTo(camera.position);if(d<bt){bt=d;best=p;}}});return best;}
function handleTap(x,y,touch){if(GG&&GG.tap(x,y,touch))return;var l=pickLantern(x,y,touch),bd=pickBody(x,y,touch);
 /* Chạm trúng một thiên thể: chỉ mở đèn khi đèn nằm phía trước thiên thể và ngón tay chạm gần đúng tâm đèn */
 if(l&&bd){var sl=scr(l.g.position),dl=Math.hypot(sl.x-x,sl.y-y),cl=l.g.position.distanceTo(camera.position),cb=bd.m.position.distanceTo(camera.position)-bd.R;if(!(cl<cb&&dl<(touch?20:14)))l=null;}
 if(l){showLantern(l.id,true);return;}
 if(bd){visitBody(bd);return;}
 if(mode==='planet'||cam.d<95){var lm=pickLandmark(x,y);if(lm){focusLandmark(lm,true);return;}}
 var p=pickPlanet(x,y);if(p&&p.userData.own&&mode==='sky'){enterPlanet();return;}if(p&&p.userData.own)return;
 if(p){toast(p.userData.own?(newUser?'Đây là tiểu hành tinh của bạn. Bạn chưa làm bài test nào, và vẫn có thể thả và nhận đèn như mọi người. Các mảnh ghép trên tiểu hành tinh sẽ mở dần khi bạn làm bài test.':'Đây là tiểu hành tinh của bạn. Các mảnh ghép trên tiểu hành tinh mở dần khi bạn làm bài test, nhưng bạn không cần làm test để thả và nhận đèn.'):(p.userData.name?'Tiểu hành tinh “'+p.userData.name+'”. Chủ nhân chọn hiện tên tiểu hành tinh và vẫn hoàn toàn ẩn danh.':'Một tiểu hành tinh mẫu. Khi cộng đồng mở, đây sẽ là nơi của những người khác.'));}
 else if(panelOpen==='pLantern'){/* tap empty space keeps panel */}}

/* ---------- UI ---------- */
var panelOpen=null,TOAST_T=null,BODY_MINI=false;
var PANELS=['pLantern','pCompose','pMine','pGuide','pPlanet','pMap','pPiece','pBody','pHello','pGo','pVuon','pGap'];
function openPanel(id){PANELS.forEach(function(p){$(p).hidden=p!==id;});panelOpen=id;if(W>720&&CT&&CT.open&&id!=='pChat'){CT.open=false;$('pChat').hidden=true;}updateOffsets();}
function closePanels(){PANELS.forEach(function(p){$(p).hidden=true;});panelOpen=null;curL=null;if(!(cam.follow&&cam.follow.body))cam.follow=null;/* vẫn đi theo hành tinh đang chuyển động sau khi đóng thẻ */updateOffsets();}
[].forEach.call(document.querySelectorAll('[data-close]'),function(b){b.addEventListener('click',function(){closePanels();});});
var TOAST_ACT=null;function toast(msg,act){var t=$('skyToast');t.hidden=true;void t.offsetWidth;t.textContent=msg;TOAST_ACT=act||null;t.classList.toggle('act',!!act);t.hidden=false;clearTimeout(TOAST_T);TOAST_T=setTimeout(function(){t.hidden=true;TOAST_ACT=null;},act?14000:9000);}
$('skyToast').addEventListener('click',function(){if(TOAST_ACT){var f=TOAST_ACT;TOAST_ACT=null;this.hidden=true;f();}});
function updateCount(){var that=lanterns.filter(function(l){return !l.hidden&&(l.real||(l.mine&&l.srv&&l.vis==='shared'));}).length;
 if(that&&DC){var mau=lanterns.filter(function(l){return !l.hidden&&!l.mine&&!l.real;}).length;$('count').textContent=that+DC.demThat+mau+DC.demMau;return;}
 var n=lanterns.filter(function(l){return !l.hidden&&(!l.mine||l.vis==='shared');}).length;$('count').textContent=n+' chiếc đèn mẫu của AIMIND đang bay';}
function updateDot(){var any=lanterns.some(function(l){return l.mine&&l.inbox.some(function(t){return t.unread;});});$('mineDot').hidden=!any;}
function focusLantern(l,gd){cam.follow=l;cam.gd=gd||(MOB?15:11);cam.gph=Math.min(Math.max(cam.gph,1.15),1.65);}
function moveTo(l,to,dur,opt,done){moves=moves.filter(function(m){return m.l!==l;});l.moving=true;var from=l.g.position.clone(),dir=to.clone().sub(from),len=dir.length(),side=new V3().crossVectors(dir.clone().normalize(),new V3(0,1,0)).normalize();
 if(side.lengthSq()<.01)side.set(1,0,0);var ctrl=from.clone().add(to).multiplyScalar(.5).addScaledVector(side,len*(opt&&opt.curve||.12)*(Math.random()<.5?-1:1)).add(new V3(0,len*(opt&&opt.rise||.1),0));
 moves.push({l:l,from:from,to:to.clone(),ctrl:ctrl,t0:null,dur:dur,done:done,tick:opt&&opt.tick});}
function mkBtn(label,cls,fn){var b=mk('button','btn '+(cls||''),label);b.type='button';if(fn)b.addEventListener('click',fn);return b;}
/* viewing a lantern */
function showLantern(id,fly){
 var l=lanternById[id];if(!l||l.hidden)return;curL=l;var T=TYPES[l.type],box=$('lanternView');box.innerHTML='';
 var b=mk('span','badge',T.name);b.style.background=T.css;box.appendChild(b);
 var q=mk('div','lq');q.style.borderLeftColor=T.css;q.appendChild(mk('blockquote','',l.text));
 var stat=l.mine?(l.srv&&DC?(l.vis==='shared'?DC.trangThaiBay:DC.trangThaiCho):({private:'Đèn của bạn · riêng tư, chỉ mình bạn thấy',review:'Đèn của bạn · '+(l.hold?'chờ người duyệt xem trước':'đang chờ kiểm duyệt'),shared:'Đèn của bạn · đã chia sẻ ẩn danh'})[l.vis]):(l.real?l.ago:'Đèn của AIMIND · viết sẵn để mở đầu bầu trời');
 q.appendChild(mk('small','',stat));box.appendChild(q);
 if(l.mine)ownControls(l,box);else otherControls(l,box);
 /* đếm lượt đọc: một lần cho mỗi đèn thật mỗi lần vào trang (máy chủ chỉ tính một lần mỗi người mỗi ngày) */
 if(!l.mine&&l.real&&!l.daDoc&&TUDO){l.daDoc=true;api('/api/den/hanh-dong','POST',{loai:'doc',id:l.real}).catch(function(){});}
 if(panelOpen!=='pLantern')openPanel('pLantern');
 if(fly)focusLantern(l);updateDot();}
function bubbles(list,mineKey){var c=mk('div','chat');list.forEach(function(m){c.appendChild(mk('div','b '+(m.from===mineKey?'me':'them'),m.text));});return c;}
function vetText(t,min){t=t.trim();if(t.length<min)return {err:'Hãy viết thêm một chút, ít nhất '+min+' ký tự.'};
 if(/https?:\/\/|www\.|\S+@\S+\.\S+|(\d[\s.\-]?){8,}/i.test(t))return {err:'Hãy bỏ số điện thoại, email, đường dẫn hay tên thật để giữ ẩn danh.'};
 return {txt:t,care:/tự tử|tự sát|muốn chết|kết thúc cuộc (đời|sống)|làm hại bản thân|tự làm đau/i.test(t)};}
function composeBox(sec,onSend,ph){var ta=document.createElement('textarea');ta.maxLength=140;ta.rows=2;ta.placeholder=ph;sec.appendChild(ta);var er=mk('p','msgwarn');er.setAttribute('role','alert');sec.appendChild(er);
 var bt=mkBtn('Gửi','primary',function(){var v=vetText(ta.value,3);if(v.err){er.textContent=v.err;return;}if(v.care){er.textContent='Mình nghe thấy điều này rất nặng. Hãy nhắn một người bạn tin tưởng hoặc gọi 115 nếu bạn đang nghĩ đến việc làm hại bản thân. Tin này sẽ do người thật xem trước khi gửi.'+(DEN?' '+DEN.chu.emailCau:'');return;}onSend(v.txt);});sec.appendChild(bt);}
function chatSection(l,box){
 var sec=mk('div','chatsec');sec.appendChild(mk('b','','Lời nhắn ẩn danh'));box.appendChild(sec);
 if(!l.mine){sec.appendChild(mk('p','how','Đèn này do AIMIND viết sẵn nên chưa có lời nhắn. Khi cộng đồng mở, bạn sẽ nhắn được tới người thả đèn.'));return;}
 if(!l.allowMsg){sec.appendChild(mk('p','how','Người thả đèn chỉ muốn được lắng nghe, không nhận lời nhắn.'));return;}
 if(l.thread.length)sec.appendChild(bubbles(l.thread,'you'));
 else sec.appendChild(mk('p','how','Bạn chỉ cần lắng nghe, không cần giải quyết hộ họ. Đừng khuyên răn, hỏi thông tin cá nhân hay rủ liên lạc ngoài đây. Tin nhắn được kiểm tra trước khi gửi, và người thả đèn có thể chặn.'));
 var last=l.thread.length?l.thread[l.thread.length-1].from:'owner';
 if(l.thread.length>=6){sec.appendChild(mk('p','how','Cuộc trò chuyện đã đủ 6 tin và được khép lại nhẹ nhàng.'));return;}
 if(last==='you'){sec.appendChild(mk('p','how','Đang chờ người thả đèn. Họ có thể chọn không trả lời.'));return;}
 composeBox(sec,function(txt){l.thread.push({from:'you',text:txt});showLantern(l.id,false);},'Một lời nhắn ngắn, ấm áp (tối đa 140 ký tự)');}
function inboxSection(l,box){
 var sec=mk('div','chatsec');sec.appendChild(mk('b','','Lời nhắn ẩn danh'));box.appendChild(sec);
 if(!l.allowMsg){sec.appendChild(mk('p','how','Đèn này không nhận lời nhắn. Bạn có thể bật lại bất cứ lúc nào.'));return;}
 if(!l.inbox.length){sec.appendChild(mk('p','how',l.vis==='shared'?'Chưa có lời nhắn. Nếu có, bạn có thể trả lời, chặn hoặc báo cáo. Mỗi cuộc trò chuyện tối đa 6 tin.':'Lời nhắn chỉ đến khi đèn được chia sẻ.'));return;}
 l.inbox.forEach(function(th){th.unread=false;var blk=mk('div','thread');blk.appendChild(mk('div','how',th.alias));blk.appendChild(bubbles(th.msgs,'me'));sec.appendChild(blk);
  if(th.blocked){blk.appendChild(mk('p','how','Đã chặn. Người này không nhắn lại được và không biết bạn đã chặn.'));return;}
  if(th.msgs.length>=6){blk.appendChild(mk('p','how','Cuộc trò chuyện đã đủ 6 tin.'));return;}
  if(th.msgs[th.msgs.length-1].from==='me')blk.appendChild(mk('p','how','Đang chờ người lắng nghe.'));
  else composeBox(blk,function(txt){th.msgs.push({from:'me',text:txt});showLantern(l.id,false);},'Trả lời ngắn (tối đa 140 ký tự)');
  var r=mk('div','row');r.appendChild(mkBtn('Chặn người này','sm',function(){th.blocked=true;showLantern(l.id,false);}));r.appendChild(mkBtn('Báo cáo','sm',function(){th.blocked=true;showLantern(l.id,false);toast('Đã báo cáo và chặn. Cảm ơn bạn đã giúp giữ nơi này an toàn.');}));blk.appendChild(r);});}
function otherControls(l,box){
 if(l.type===4)box.appendChild(mk('p','how','Đây là một câu hỏi. Khoảng trời chung không đưa lời khuyên hay câu trả lời công khai. Bạn chỉ có thể gửi một tín hiệu nhẹ.'));
 var row=mk('div','react'),msg=DEN?DEN.chu.camOnPhanHoi:'Cảm ơn bạn. Đây là đèn do AIMIND viết sẵn nên chưa có người nhận tín hiệu. Khi cộng đồng mở, tín hiệu của bạn sẽ đến người thật.';
 if(l.real&&DC)msg=DC.daGuiTinHieu;
 REACT.forEach(function(r,ri){var bt=mkBtn((l.reacted[r.k]?'✓ ':'')+r.label,l.reacted[r.k]?'on':'',function(){if(l.reacted[r.k])return;l.reacted[r.k]=true;l.pulse=.6;if(l.real)api('/api/den/hanh-dong','POST',{loai:'tin-hieu',id:l.real,k:ri}).catch(function(){});showLantern(l.id,false);$('reactMsg').textContent=msg;});bt.setAttribute('aria-pressed',!!l.reacted[r.k]);row.appendChild(bt);});
 box.appendChild(row);var rm=mk('p','how',DEN?'':'Đèn AIMIND viết sẵn để bạn hình dung bầu trời. Cộng đồng thật sẽ mở sau.');rm.id='reactMsg';box.appendChild(rm);
 if(l.real&&TUDO&&MO_RIENG&&DC.rieng){var rs=mk('div','chatsec');rs.appendChild(mkBtn(DC.rieng.nhanNut,'primary',function(){MO_RIENG(l.real,l.text);}));rs.appendChild(mk('p','how',DC.rieng.nhanGiai));box.appendChild(rs);}
 /* F3: đèn mẫu đã ghi "viết sẵn" ở nhãn, không nhắc lại phần lời nhắn. Bật lại khi cộng đồng mở. */
 if(!DEN)chatSection(l,box);
 var r2=mk('div','row'),rf=mk('div','report');rf.hidden=true;var rp=mkBtn('Báo cáo','sm');
 r2.appendChild(mkBtn('Nhận một chiếc đèn khác','sm',catchRandom));r2.appendChild(rp);box.appendChild(r2);
 rf.appendChild(mk('p','how','Đèn này có vấn đề gì?'));
 ['Có thể gây hại cho người viết hoặc người đọc','Lộ thông tin cá nhân','Quấy rối hoặc xúc phạm','Khác'].forEach(function(t,i){var lb=mk('label','');var inp=document.createElement('input');inp.type='radio';inp.name='rsn';inp.checked=i===0;lb.appendChild(inp);lb.appendChild(document.createTextNode(t));rf.appendChild(lb);});
 var rr=mk('div','row');rr.appendChild(mkBtn(l.real?'Gửi báo cáo và ẩn đèn':'Ẩn đèn này','primary sm',function(){
  if(l.real){var ri=0;[].forEach.call(rf.querySelectorAll('input[name=rsn]'),function(x,i){if(x.checked)ri=i;});api('/api/den/hanh-dong','POST',{loai:'bao-cao',id:l.real,lyDo:ri}).catch(function(){});}
  l.hidden=true;l.g.visible=false;curL=null;cam.follow=null;box.innerHTML='';box.appendChild(mk('p','',l.real&&DC?DC.daBaoCao:'Đã ẩn đèn này với bạn.'));updateCount();}));
 rr.appendChild(mkBtn('Hủy','sm',function(){rf.hidden=true;rp.hidden=false;}));rf.appendChild(rr);box.appendChild(rf);
 rp.addEventListener('click',function(){rf.hidden=false;rp.hidden=true;});}
function ownControls(l,box){
 l.inbox.forEach(function(t){t.unread=false;});
 if(l.srv&&DC){
  if(l.vis==='shared'){var HNc=DC.homNay;
   if(l.so&&HNc){/* con số chỉ người thả đèn thấy (Hằng duyệt 21/12/2026) */var sg3=mk('div','sig');sg3.appendChild(mk('b','',HNc.daDoc.replace('{n}',l.so.doc||0)));var co=false;REACT.forEach(function(r,k){var n=(l.so.s||[])[k]||0;if(n){co=true;sg3.appendChild(mk('div','',r.label+' · '+n));}});if(!co)sg3.appendChild(mk('div','how',DC.chuaCoTinHieu));box.appendChild(sg3);}
   else if(l.sig&&l.sig.length){var sg2=mk('div','sig');sg2.appendChild(mk('b','',DC.coTinHieu));l.sig.forEach(function(k){if(REACT[k])sg2.appendChild(mk('div','',REACT[k].label));});box.appendChild(sg2);}else box.appendChild(mk('p','how',DC.chuaCoTinHieu));
   if(TUDO&&MO_RIENG&&DC.rieng){var rq=RIENG_CHO?RIENG_CHO(l.srv.id):{so:0,moi:0},rs2=mk('div','chatsec');if(rq.so)rs2.appendChild(mkBtn(DC.rieng.xemNut+' ('+rq.so+(rq.moi?' · '+rq.moi+DC.rieng.tinMoi:'')+')','primary',function(){MO_RIENG(null);}));else rs2.appendChild(mk('p','how',DC.rieng.chuaCo));box.appendChild(rs2);}}
  else box.appendChild(mk('p','how',DC.choGiai));
  var row2=mk('div','row');row2.appendChild(mkBtn(DC.veRieng,'',function(){veRieng(l);}));var del2=mkBtn(DEN.chu.xoa,'sm lnk');row2.appendChild(del2);box.appendChild(row2);
  del2.addEventListener('click',function(){row2.hidden=true;var cf=mk('div','row');cf.appendChild(mk('span','how','Xóa vĩnh viễn đèn này?'));cf.appendChild(mkBtn('Xóa','primary sm',function(){removeLantern(l);}));cf.appendChild(mkBtn('Giữ lại','sm',function(){cf.remove();row2.hidden=false;}));box.appendChild(cf);});
  return;}
 if(l.khong&&DC){box.appendChild(mk('p','how',DC.khongBay));l.khong=false;}
 if(l.vis==='shared'){if(l.signals.length){var sg=mk('div','sig');sg.appendChild(mk('b','','Tín hiệu gửi đến bạn (mô phỏng)'));l.signals.forEach(function(s){sg.appendChild(mk('div','',s.text+' · '+s.when));});box.appendChild(sg);}
  else box.appendChild(mk('p','how','Chưa có tín hiệu. Đèn có thể cần một lúc để tìm được người lắng nghe. Bạn sẽ chỉ biết rằng ai đó đã phản hồi, không biết là ai.'));}
 if(l.vis==='review')box.appendChild(mk('p','how',l.hold?'Mình nghe thấy bạn đang rất nặng lòng. Lồng đèn không thay được một người ở bên cạnh. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhắn một người bạn tin tưởng ngay bây giờ. Đèn này sẽ do người thật xem trước khi ai khác thấy.':'Đèn chia sẻ luôn được kiểm duyệt trước khi người khác thấy. Ở bản mẫu, việc duyệt được mô phỏng sau vài giây.'));
 if(l.vis!=='private')inboxSection(l,box);
 var row=mk('div','row');
 var bv=null;
 if(l.vis==='private'){if(DEN){box.appendChild(mk('p','den-am',DEN.chu.sauKhiTha));row.appendChild(mkBtn(DEN.chu.ngoiLai,'primary',function(){closePanels();focusLantern(l,MOB?14:11);interact();}));bv=DEN.bai[l.type]||null;}
  else box.appendChild(mk('p','how','Đèn của bạn chỉ lưu trên máy này, chưa ai khác thấy. Chia sẻ sẽ mở khi có người kiểm duyệt thật.'));}
 else row.appendChild(mkBtn('Chuyển về riêng tư','',function(){makePrivate(l);}));
 var del=mkBtn(DEN?DEN.chu.xoa:'Xóa đèn',DEN?'sm lnk':'');row.appendChild(del);box.appendChild(row);
 if(bv){var da=mk('a','den-doc');da.href='/kien-thuc/bai-viet/'+bv.slug;da.appendChild(mk('small','',DEN.chu.docThem));da.appendChild(mk('b','',bv.ten+' →'));box.appendChild(da);}
 del.addEventListener('click',function(){row.hidden=true;var cf=mk('div','row');cf.appendChild(mk('span','how','Xóa vĩnh viễn đèn này?'));cf.appendChild(mkBtn('Xóa','primary sm',function(){removeLantern(l);}));cf.appendChild(mkBtn('Giữ lại','sm',function(){cf.remove();row.hidden=false;}));box.appendChild(cf);});}
function catchRandom(){var pool=lanterns.filter(function(l){return !l.hidden&&!l.mine&&l!==curL;}),that=pool.filter(function(l){return l.real;});if(that.length&&Math.random()<.7)pool=that;if(!pool.length)return;showLantern(pool[Math.floor(Math.random()*pool.length)].id,true);}
$('btnCatch').addEventListener('click',function(){trk('sky_den_nhan');catchRandom();});
/* lifecycle */
function clearTimers(l){l.timers.forEach(clearTimeout);l.timers=[];}
function setGlow(l){l.glBase=VIS_GLOW[l.vis];}
function makePrivate(l){clearTimers(l);l.vis='private';setGlow(l);l.signals=[];moveTo(l,homePos(),3.5,{curve:.1},function(){});showLantern(l.id,false);renderMine();updateCount();toast('Đèn đã chuyển về riêng tư. Chỉ mình bạn thấy.');}
function removeLantern(l){if(l.srv&&DC){var sv=l.srv;api('/api/den','DELETE',{id:sv.id,khoa:sv.khoa}).then(function(j){if(j&&j.ok){l.srv=null;removeLantern(l);toast(DC.xoaChung);}else toast(DC.goLoi);}).catch(function(){toast(DC.goLoi);});return;}
 clearTimers(l);l.removed=true;setTimeout(saveMine,0);scene.remove(l.g);l.mat.dispose();lanterns.splice(lanterns.indexOf(l),1);delete lanternById[l.id];moves=moves.filter(function(m){return m.l!==l;});if(curL===l){curL=null;cam.follow=null;}
 var box=$('lanternView');box.innerHTML='';box.appendChild(mk('p','','Đã xóa đèn. Nội dung không còn trong Khoảng trời chung.'));renderMine();updateCount();}
function renderMine(){var mine=lanterns.filter(function(l){return l.mine;}),list=$('mineList');list.innerHTML='';
 if(!mine.length){list.appendChild(mk('p','how','Bạn chưa thả chiếc đèn nào. Bấm “Thả đèn” để gửi điều bạn muốn nói vào vũ trụ.'));}
 mine.forEach(function(l){var bt=mk('button','mine-item');bt.type='button';var st=(l.srv&&DC?DC.nhanMine[l.vis==='shared'?'bay':'cho']:{private:'Riêng tư',review:l.hold?'Chờ người duyệt':'Chờ duyệt',shared:'Đã chia sẻ'}[l.vis])+(l.vis==='shared'&&(l.signals.length||(l.sig&&l.sig.length))?' · có tín hiệu':'')+(l.inbox.some(function(t){return t.unread;})?' · có lời nhắn':'');
  bt.appendChild(mk('span','mi-t',l.text.length>46?l.text.slice(0,46)+'…':l.text));bt.appendChild(mk('span','mi-s',TYPES[l.type].name+' · '+st));bt.addEventListener('click',function(){showLantern(l.id,true);});list.appendChild(bt);});}
/* composer */
var typePick=0;
(function(){var box=$('typeBox');TYPES.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t.name;b.setAttribute('aria-pressed',i===0);b.addEventListener('click',function(){typePick=i;[].forEach.call(box.children,function(c,j){c.setAttribute('aria-pressed',j===i);});$('lqInput').placeholder=t.ph;});box.appendChild(b);});$('lqInput').placeholder=TYPES[0].ph;})();
function openComposer(){curL=null;cam.follow=null;openPanel('pCompose');cam.gt.set(0,PAD_Y+2,0);cam.gd=MOB?34:30;cam.gph=1.28;setTimeout(function(){try{$('lqInput').focus({preventScroll:true});}catch(e){}},350);}
$('btnCompose').addEventListener('click',openComposer);
$('btnLater').addEventListener('click',function(){closePanels();});
$('btnMine').addEventListener('click',function(){if(panelOpen==='pMine'){closePanels();return;}curL=null;cam.follow=null;renderMine();openPanel('pMine');});
$('btnGuide').addEventListener('click',function(){if(panelOpen==='pGuide'){closePanels();return;}openPanel('pGuide');});
/* ---------- Du hành Tinh hà: chỉ tải khi người xem bấm ---------- */
var TH=null,thBusy=false;
function thFadeEl(){var f=$('thFade');if(!f){f=document.createElement('div');f.id='thFade';($('app')||document.body).appendChild(f);}return f;}
function thFade(on){var f=thFadeEl();f.style.transition='opacity '+(on?.9:1.6)+'s ease';f.style.opacity=on?'1':'0';}
function startTinhHa(){
 if(CD&&CD.active)CD.stop();
 if(thBusy||(TH&&TH.active))return;thBusy=true;trk('sky_tinh_ha');
 closePanels();intro.on=false;if(mode==='planet')exitPlanet();
 var w=$('welcome');if(w)w.hidden=true;
 /* khởi hành: lùi ra xa, đèn và tiểu hành tinh nhỏ dần */
 cam.follow=null;cam.rate=.2;cam.gt.set(0,6,0);cam.gd=900;cam.gph=1.22;
 var t0=performance.now(),wait=REDUCE?300:3400;
 import('./tinh-ha').then(function(m){
  var go=function(){thFade(true);setTimeout(function(){
   try{TH=m.createTinhHa(THREE,{renderer:renderer,REDUCE:REDUCE,LITE:LITE,MOB:MOB,trk:trk,fade:thFade,onExit:endTinhHa});TH.start();}
   catch(e){thBusy=false;TH=null;thFade(false);toast('Chưa mở được Tinh hà trên máy này.');return;}
   setTimeout(function(){thFade(false);thBusy=false;},250);},950);};
  setTimeout(go,Math.max(0,wait-(performance.now()-t0)));
 }).catch(function(){thBusy=false;toast('Chưa tải được Tinh hà. Bạn thử lại sau nhé.');});
}
function endTinhHa(dest){
 thFade(true);
 setTimeout(function(){
  try{if(TH)TH.dispose();}catch(e){}TH=null;
  /* bỏ #tinh-ha / #lui-ra-xa khỏi địa chỉ để bấm lại link hoặc tải lại trang không tự chạy lại */
  try{if(/(^|[#&])(tinh-ha|lui-ra-xa|doi-goc-nhin)\b/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);}catch(e){}
  renderer.setClearColor(0x050918,1);renderer.shadowMap.needsUpdate=true;
  /* trở về: từ xa bay dần vào nhà */
  cam.d=900;cam.gd=900;
  if(dest==='planet'){enterPlanet();}else if(dest==='earth'&&BODY_BY['trai-dat']){visitBody(BODY_BY['trai-dat']);}else{cam.rate=.22;cam.follow=null;cam.gt.set(0,6,0);cam.gd=HOME_D;cam.gph=1.36;}
  lastInteract=performance.now();
  setTimeout(function(){thFade(false);},120);
 },950);
}
function startLuiRaXa(){
 if(CD&&CD.active)CD.stop();
 if(thBusy||(TH&&TH.active))return;thBusy=true;trk('sky_lui_ra_xa');
 closePanels();intro.on=false;if(mode==='planet')exitPlanet();
 var w=$('welcome');if(w)w.hidden=true;
 import('./lui-ra-xa').then(function(m){thFade(true);setTimeout(function(){
   try{TH=m.createLuiRaXa(THREE,{renderer:renderer,REDUCE:REDUCE,LITE:LITE,MOB:MOB,trk:trk,fade:thFade,onExit:endTinhHa});TH.start();}
   catch(e){thBusy=false;TH=null;thFade(false);toast('Chưa mở được phần này trên máy này.');return;}
   setTimeout(function(){thFade(false);thBusy=false;},250);},900);
 }).catch(function(){thBusy=false;toast('Chưa tải được. Bạn thử lại sau nhé.');});
}
/* ---------- Đổi góc nhìn (Hằng duyệt 11/12/2026), mã riêng ở doi-goc-nhin.js, chữ ở OPTS.doiGoc ---------- */
function startDoiGocNhin(){
 if(!OPTS.doiGoc)return;
 if(CD&&CD.active)CD.stop();if(VH&&VH.active)VH.stop();
 if(thBusy||(TH&&TH.active))return;thBusy=true;trk('sky_doi_goc');
 closePanels();intro.on=false;if(mode==='planet')exitPlanet();
 var w=$('welcome');if(w)w.hidden=true;
 import('./doi-goc-nhin').then(function(m){thFade(true);setTimeout(function(){
   try{TH=m.createDoiGocNhin(THREE,{renderer:renderer,REDUCE:REDUCE,LITE:LITE,MOB:MOB,trk:trk,fade:thFade,chu:OPTS.doiGoc,onExit:dgExit});TH.start();}
   catch(e){thBusy=false;TH=null;thFade(false);toast('Chưa mở được phần này trên máy này.');return;}
   setTimeout(function(){thFade(false);thBusy=false;},250);},900);
 }).catch(function(){thBusy=false;toast('Chưa tải được. Bạn thử lại sau nhé.');});
}
function dgExit(dest){
 if(dest==='lui'){thFade(true);setTimeout(function(){try{if(TH)TH.dispose();}catch(e){}TH=null;try{if(/(^|[#&])doi-goc-nhin\b/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);}catch(e){}startLuiRaXa();},950);return;}
 endTinhHa(dest);
}
(function(){var b=$('btnRiver');if(b)b.addEventListener('click',startTinhHa);})();
window.addEventListener('hashchange',function(){if(STOPPED)return;if(/(^|[#&])tinh-ha\b/.test(location.hash))startTinhHa();else if(/(^|[#&])lui-ra-xa\b/.test(location.hash))startLuiRaXa();else if(/(^|[#&])doi-goc-nhin\b/.test(location.hash))startDoiGocNhin();});
if(/(^|[#&])doi-goc-nhin\b/.test(location.hash)){setTimeout(function(){var w=$('welcome');if(w)w.hidden=true;startDoiGocNhin();},2600);}
if(/(^|[#&])lui-ra-xa\b/.test(location.hash)){setTimeout(function(){var w=$('welcome');if(w)w.hidden=true;startLuiRaXa();},2600);}
if(/(^|[#&])tinh-ha\b/.test(location.hash)){setTimeout(function(){var w=$('welcome');if(w)w.hidden=true;startTinhHa();},2600);}
$('btnHome').addEventListener('click',function(){closePanels();cam.follow=null;if(mode==='planet'){camHomePlanet();}else{cam.gt.set(0,6,0);cam.gd=HOME_D;cam.gph=1.36;}interact();});
$('btnSpin').addEventListener('click',function(){cam.spin=!cam.spin;this.setAttribute('aria-pressed',cam.spin);});
$('lqInput').addEventListener('input',function(){$('lqCount').textContent=this.value.length+'/240';});
if(DEN){$('visNote').textContent=DEN.chu.chiMinhBan;$('safeNote').textContent=DEN.chu.anToan;}

$('pCompose').addEventListener('submit',function(e){
 e.preventDefault();var msg=$('composeMsg'),v=vetText($('lqInput').value,10);
 if(v.err){msg.textContent=v.err;return;}
 var care=v.care,wantShare=document.querySelector('input[name=vis]:checked').value==='shared',cbc=$('denChung'),wantChung=!!(CHUNG&&cbc&&cbc.checked);if(cbc)cbc.checked=false;
 var o={id:'m'+(++lanternSeq),type:typePick,text:v.txt,ago:'vừa thả',mine:true,vis:'private',hold:care&&wantShare,allowMsg:wantShare&&$('allowMsg').checked};
 var l=makeLantern(o,new V3(0,PAD_Y+.7,0));l.ign=0;l.sc=1;l.t=Date.now();setGlow(l);saveMine();
 /* đo đợt thử 14/12: chỉ ghi là đã thả và loại đèn (số thứ tự), không bao giờ gửi chữ trong đèn */trk('sky_den_tha');trk('sky_den_tha_loai_'+typePick);
 $('lqInput').value='';$('lqCount').textContent='0/240';msg.textContent='';closePanels();
 curL=l;focusLantern(l,MOB?16:13);cam.gph=1.0;cam.gth+=.5;
 toast('Đèn đang được thắp sáng…');
 /* gửi ngay lúc bấm, không chờ đèn bay xong, để đóng trang sớm vẫn không mất */
 if(wantChung&&!care)guiChung(l);
 var home=homePos();
 l.timers.push(setTimeout(function(){
  cam.gd=MOB?18:14;cam.gph=1.15;
  moveTo(l,home,5.5,{curve:.2,rise:.25},function(){
   /* chia sẻ chưa mở: đèn luôn ở riêng tư trên máy này */
   showLantern(l.id,false);if(!DEN)toast('Đèn riêng tư của bạn đang bay quanh tiểu hành tinh. Chỉ mình bạn thấy.');
   if(care&&wantChung)toast(DC.chamSoc+(DEN?' '+DEN.chu.emailCau:''));
   else if(care&&!wantShare)toast('Mình nghe thấy bạn đang rất nặng lòng. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhắn một người bạn tin tưởng ngay bây giờ.'+(DEN?' '+DEN.chu.emailCau:''));
   renderMine();updateCount();});},2000));
 renderMine();updateCount();});

/* F1 (Hằng duyệt 11/12/2026): đèn riêng tư được lưu trong trình duyệt, tải lại vẫn còn */
var DEN_KEY='vu_tru_den_v1';
function saveMine(){try{var a=lanterns.filter(function(l){return l.mine&&!l.removed;}).map(function(l){return {id:l.id,type:l.type,text:l.text,t:l.t||Date.now(),srv:l.srv||undefined,vis:l.srv?l.vis:undefined};});localStorage.setItem(DEN_KEY,JSON.stringify(a.slice(-60)));}catch(e){}}
(function(){var a=null;try{a=JSON.parse(localStorage.getItem(DEN_KEY)||'null');}catch(e){}if(!Array.isArray(a))return;
 a.forEach(function(o){if(!o||typeof o.text!=='string'||!TYPES[o.type])return;var n=parseInt(String(o.id).replace(/\D/g,''),10)||0;if(n>lanternSeq)lanternSeq=n;var d=new Date(o.t||Date.now());
  var l=makeLantern({id:'m'+n,type:o.type,text:o.text.slice(0,240),ago:(DEN?DEN.chu.thaNgay:'')+d.getDate()+'/'+(d.getMonth()+1),mine:true,vis:'private'},homePos());l.t=o.t;
  if(o.srv&&typeof o.srv.id==='string'&&typeof o.srv.khoa==='string'){l.srv={id:o.srv.id,khoa:o.srv.khoa};l.vis=o.vis==='shared'?'shared':'review';}setGlow(l);});
 renderMine();updateCount();})();
/* ---------- Bầu trời đèn chung, Bước 1 (Hằng chọn 20/12/2026) ----------
   Chỉ bật khi máy chủ báo bat:true. Đèn chỉ lên máy chủ khi người thả tự tích ô; mặc định vẫn riêng tư trên máy.
   Đèn của người khác chỉ hiện sau khi người duyệt cho bay. Không gửi gì lên Clarity ngoài tên sự kiện. */
var DC=DEN&&DEN.chung?DEN.chung:null,CHUNG=false,TUDO=false,MA_THU='';
try{var mq=/[?&]thu=([A-Za-z0-9_-]{4,64})/.exec(location.search);if(mq)localStorage.setItem('vu_tru_thu',mq[1]);MA_THU=localStorage.getItem('vu_tru_thu')||'';}catch(e){}
function api(path,method,body){var hd={};if(body)hd['content-type']='application/json';if(MA_THU)hd['x-thu-nghiem']=MA_THU;return fetch(path,{method:method||'GET',headers:hd,body:body?JSON.stringify(body):undefined,cache:'no-store'}).then(function(r){return r.json().catch(function(){return {};}).then(function(j){j=j||{};j._s=r.status;return j;});});}
function batChung(){CHUNG=true;var vn=$('visNote');if(!vn||$('denChung'))return;var lb=mk('label','opt'),cb=document.createElement('input');cb.type='checkbox';cb.id='denChung';lb.appendChild(cb);var sp=mk('span','');sp.appendChild(mk('b','',DC.chonChung));sp.appendChild(mk('span','how',TUDO?DC.tuDo.chonChungGiai:DC.chonChungGiai));lb.appendChild(sp);vn.parentNode.insertBefore(lb,vn);vn.textContent=DC.ghiChuRieng;
 var gp=document.querySelector('#pGuide > p');if(gp&&DC.huongDanMoDau)gp.textContent=nfc(TUDO?DC.tuDo.huongDanMoDau:DC.huongDanMoDau);
 var uls=document.querySelectorAll('#pGuide ul'),qu=uls[uls.length-1];if(qu&&DC.huongDanQuyen){qu.innerHTML='';(TUDO?DC.tuDo.huongDanQuyen:DC.huongDanQuyen).forEach(function(x){var li=mk('li','');li.appendChild(mk('b','',x[0]));li.appendChild(document.createTextNode(' '+nfc(x[1])));qu.appendChild(li);});}}
function themDenThat(list){var cuaMinh={};lanterns.forEach(function(l){if(l.mine&&l.srv)cuaMinh[l.srv.id]=1;});/* đèn của chính mình không hiện thêm lần nữa như đèn người lạ */
 var moi=[];list.forEach(function(o){if(!o||typeof o.text!=='string'||!TYPES[o.type]||lanternById['c'+o.id]||cuaMinh[o.id])return;var d=new Date(o.t);var l=makeLantern({id:'c'+o.id,type:o.type,text:o.text.slice(0,240),ago:DC.nguoiAnDanh+d.getDate()+'/'+(d.getMonth()+1)},farPos(28,110));l.real=o.id;moi.push(l);});updateCount();return moi;}
function guiChung(l){
 trk('sky_den_chung');
 api('/api/den','POST',{type:l.type,text:l.text,dongY:true}).then(function(j){
  if(j.id&&j.khoa){l.srv={id:j.id,khoa:j.khoa};l.vis=j.st==='bay'?'shared':'review';if(l.vis==='shared')l.sig=[];setGlow(l);saveMine();renderMine();updateCount();toast(j.st==='bay'?DC.tuDo.daGui:DC.daGui);if(curL===l)showLantern(l.id,false);return;}
  if(j.loi==='cham-soc'){toast(DC.chamSoc+(DEN?' '+DEN.chu.emailCau:''));return;}
  toast(DC.loiNoiDung[j.loi]?DC.loiNoiDung[j.loi]+' '+DC.guiLoi:(j._s===429?DC.nhieuQua:DC.guiLoi));
 }).catch(function(){toast(DC.guiLoi);});}
function veRieng(l){var sv=l.srv;if(!sv)return;api('/api/den','DELETE',{id:sv.id,khoa:sv.khoa}).then(function(j){if(!(j&&j.ok)){toast(DC.goLoi);return;}l.srv=null;l.sig=null;l.vis='private';setGlow(l);saveMine();renderMine();updateCount();showLantern(l.id,false);toast(DC.daVeRieng);}).catch(function(){toast(DC.goLoi);});}
var HN_CAP=null,HCT_BUSY=false,HCT_LUC=0;
/* nhe: gọi từ vòng tải định kỳ thì cách nhau ít nhất 30 giây, để không tốn lượt Redis */
function hoiCuaToi(nhe){var mine=lanterns.filter(function(l){return l.mine&&l.srv;});if(!mine.length||HCT_BUSY)return;if(nhe&&Date.now()-HCT_LUC<30000)return;HCT_BUSY=true;HCT_LUC=Date.now();
 api('/api/den/hanh-dong','POST',{loai:'cua-toi',ds:mine.map(function(l){return {id:l.srv.id,khoa:l.srv.khoa};})}).then(function(j){HCT_BUSY=false;var doi=false;
  (j.den||[]).forEach(function(d){var l=null;mine.forEach(function(x){if(x.srv&&x.srv.id===d.id)l=x;});if(!l)return;var truoc=JSON.stringify([l.vis,l.sig,l.so,l.bao]);
   if(d.st==='bay'){l.vis='shared';l.sig=Array.isArray(d.sig)?d.sig:[];l.so=d.so||null;l.bao=Array.isArray(d.bao)?d.bao:[];}else if(d.st==='cho')l.vis='review';else{l.khong=d.st==='khong';l.srv=null;l.vis='private';l.so=null;l.bao=null;}
   if(JSON.stringify([l.vis,l.sig,l.so,l.bao])!==truoc){doi=true;setGlow(l);}});
  if(doi){saveMine();renderMine();if(curL&&curL.mine&&panelOpen==='pLantern')showLantern(curL.id,false);}
  if(HN_CAP)HN_CAP();}).catch(function(){HCT_BUSY=false;});}
setTimeout(function(){if(!DC||STOPPED)return;api('/api/den').then(function(j){if(STOPPED||!j||!j.bat)return;TUDO=!!j.tuDo;batChung();themDenThat(j.den||[]);hoiCuaToi();if(TUDO&&DC.chat)moChat();
 var kp=/[#&]khoi-phuc=([A-Za-z0-9_-]{24})/.exec(location.hash);if(kp)moKhoiPhuc(kp[1]);
 /* đèn mới của người khác bay lên khi đang xem, không cần tải lại trang */
 (function lai(){setTimeout(function(){if(STOPPED)return;if(document.hidden){lai();return;}api('/api/den').then(function(k){if(k&&k.bat){var moi=themDenThat(k.den||[]);if(moi.length&&DC.rieng){var l=moi[0];toast(DC.rieng.denMoi,function(){showLantern(l.id,true);});}}lai();}).catch(function(){lai();});},45000);})();
}).catch(function(){});},1800);
/* ---------- Góc trò chuyện chung (bản thử nghiệm tự do, Hằng chọn 20/12/2026) ----------
   Tin thật của người thật, hiện ngay. Không có tin mẫu, không có số người online. */
var CT=null,MO_RIENG=null,RIENG_CHO=null;
var LUU_O=['sky_planet_v1','vu_tru_den_v1','vu_tru_so_v1','vu_tru_biet_danh','vu_tru_chat_cua_toi','vu_tru_rieng_v1','vu_tru_rieng_chu','vu_tru_rieng_doc','vu_tru_cam_xuc'];
function luuGoi(){var g={};LUU_O.forEach(function(k){try{var v=localStorage.getItem(k);if(v)g[k]=v;}catch(e){}});return g;}
/* gộp bản lưu vào máy này: không xóa gì đang có */
function luuGop(g){function doc(k,mac){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?mac:v;}catch(e){return mac;}}function moi(k,mac){try{var v=JSON.parse(g[k]||'null');return v==null?mac:v;}catch(e){return mac;}}function ghi(k,v){try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));}catch(e){}}
 if(g.sky_planet_v1)ghi('sky_planet_v1',g.sky_planet_v1);if(g.vu_tru_biet_danh)ghi('vu_tru_biet_danh',g.vu_tru_biet_danh);
 var den=doc('vu_tru_den_v1',[]),dm=moi('vu_tru_den_v1',[]);if(Array.isArray(den)&&Array.isArray(dm)){var co={},max=0;den.forEach(function(o){if(o){co[(o.srv&&o.srv.id)||(o.text+'|'+o.t)]=1;var n=parseInt(String(o.id).replace(/\D/g,''),10)||0;if(n>max)max=n;}});
  dm.forEach(function(o){if(!o||co[(o.srv&&o.srv.id)||(o.text+'|'+o.t)])return;o.id='m'+(++max);den.push(o);});ghi('vu_tru_den_v1',den.slice(-60));}
 [['vu_tru_rieng_v1','cid'],['vu_tru_so_v1',null],['vu_tru_chat_cua_toi',null]].forEach(function(x){var a=doc(x[0],[]),b=moi(x[0],[]);if(!Array.isArray(a)||!Array.isArray(b))return;var co={};a.forEach(function(o){co[JSON.stringify(x[1]&&o?o[x[1]]:o)]=1;});b.forEach(function(o){if(!co[JSON.stringify(x[1]&&o?o[x[1]]:o)])a.push(o);});ghi(x[0],a);});
 ['vu_tru_rieng_chu','vu_tru_rieng_doc','vu_tru_cam_xuc'].forEach(function(k){var a=doc(k,{}),b=moi(k,{});if(!a||typeof a!=='object'||!b||typeof b!=='object')return;for(var i in b)if(!(i in a))a[i]=b[i];ghi(k,a);});
 ghi('sky_welcome_v1','1');}
function moKhoiPhuc(token){var L=DC&&DC.luu;if(!L)return;var bo=function(){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}};
 var wl=$('welcome'),wlMo=wl&&!wl.hidden;if(wlMo)wl.hidden=true;var box=mk('section','luu-mo');box.setAttribute('role','dialog');box.setAttribute('aria-label',L.moTieuDe);box.appendChild(mk('h2','',L.moTieuDe));var p=mk('p','',L.moDangTai);box.appendChild(p);$('app').appendChild(box);
 api('/api/den/luu','POST',{loai:'lay',token:token}).then(function(j){if(!j||!j.goi){p.textContent=L.moHet;box.appendChild(mkBtn(L.moHuy,'sm',function(){box.remove();bo();if(wlMo)wl.hidden=false;}));return;}
  var g=j.goi,ten=L.tenMacDinh,nd=0,nr=0;try{ten=JSON.parse(g.sky_planet_v1||'{}').name||ten;}catch(e){}try{nd=(JSON.parse(g.vu_tru_den_v1||'[]')||[]).length;}catch(e){}try{nr=(JSON.parse(g.vu_tru_rieng_v1||'[]')||[]).length+Object.keys(JSON.parse(g.vu_tru_rieng_chu||'{}')||{}).length;}catch(e){}
  p.textContent=L.moGiai.replace('{ten}',ten).replace('{den}',nd).replace('{rieng}',nr);var r=mk('div','row');
  r.appendChild(mkBtn(L.moNut,'primary',function(){luuGop(g);try{localStorage.setItem('vu_tru_luu',token);}catch(e){}trk('sky_khoi_phuc');bo();location.reload();}));
  r.appendChild(mkBtn(L.moHuy,'sm',function(){box.remove();bo();if(wlMo)wl.hidden=false;}));box.appendChild(r);}).catch(function(){p.textContent=L.moHet;box.appendChild(mkBtn(L.moHuy,'sm',function(){box.remove();bo();if(wlMo)wl.hidden=false;}));});}
function moChat(){if(CT||STOPPED)return;var C=DC.chat,host=$('pLantern').parentNode;
 var a=-1;try{a=parseInt(localStorage.getItem('vu_tru_biet_danh'),10);}catch(e){}if(!(a>=0&&a<24)){a=Math.floor(Math.random()*24);try{localStorage.setItem('vu_tru_biet_danh',String(a));}catch(e){}}
 var fab=mk('button','ib glass');fab.id='chatFab';fab.type='button';fab.title=C.nut;fab.setAttribute('aria-label',C.nut);fab.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><i class="dot" id="chatDot" hidden></i><i id="chatSo" hidden></i><span class="fl">'+C.nut+'</span>';
 var box=mk('section','chatbox');box.id='pChat';box.hidden=true;box.setAttribute('aria-label',C.tieuDe);
 var hd=mk('header',''),h2=mk('h2','',C.tieuDe);hd.appendChild(h2);var who=mk('small','',C.banLa+'…');hd.appendChild(who);
 var R=DC.rieng,H=R?DC.homNay:null,tabs=mk('div','ctabs'),tabC=mk('button','on',R?R.tabChung:''),tabR=mk('button','',R?R.tab:''),tabH=mk('button','',H?H.tab:'');tabC.type=tabR.type=tabH.type='button';tabs.appendChild(tabC);tabs.appendChild(tabR);if(H)tabs.appendChild(tabH);if(R)hd.appendChild(tabs);var cl=mk('button','x','×');cl.type='button';cl.setAttribute('aria-label','Thu nhỏ');hd.appendChild(cl);box.appendChild(hd);
 var log=mk('div','');log.id='chatLog';log.setAttribute('role','log');log.setAttribute('aria-live','polite');box.appendChild(log);
 var fm=document.createElement('form');fm.id='chatForm';fm.autocomplete='off';var tlb=mk('div','tlbar');tlb.id='chatTl';tlb.hidden=true;fm.appendChild(tlb);var inp=document.createElement('input');inp.id='chatIn';inp.maxLength=140;inp.placeholder=nfc(C.goi);inp.setAttribute('aria-label','Tin nhắn');fm.appendChild(inp);var sb=mkBtn(C.gui,'primary sm');sb.type='submit';fm.appendChild(sb);var er=mk('p','');er.id='chatErr';er.setAttribute('role','alert');fm.appendChild(er);box.appendChild(fm);
 host.insertBefore(fab,$('pLantern'));host.insertBefore(box,$('pLantern'));
 var mineIds=[];try{mineIds=JSON.parse(localStorage.getItem('vu_tru_chat_cua_toi')||'[]');}catch(e){}if(!Array.isArray(mineIds))mineIds=[];
 CT={a:a,tin:[],ids:{},mine:{},an:{},open:false,lastSeen:0,timer:null,busy:false,v:'chung',cid:null,moi:null,tl:null,pick:null,cx:{},ten:''};
 try{CT.cx=JSON.parse(localStorage.getItem('vu_tru_cam_xuc')||'{}')||{};}catch(e){CT.cx={};}
 mineIds.forEach(function(id){if(typeof id==='string')CT.mine[id]=1;});
 function render(){var cungView=CT.vTruoc===CT.v,cuon=log.scrollTop;if(CT.v==='hn'&&!cungView)CT.hnTruoc=HN.xem;CT.vTruoc=CT.v;tabC.classList.toggle('on',CT.v==='chung');if(R)h2.textContent=CT.v==='chung'?C.tieuDe:CT.v==='hn'&&H?H.tieuDe:R.tab;tabR.classList.toggle('on',CT.v!=='chung'&&CT.v!=='hn');tabH.classList.toggle('on',CT.v==='hn');
  if(CT.v==='hn'&&H){tlb.hidden=true;fm.hidden=true;var oE=log.querySelector('.luu-f input');if(cungView&&oE&&(oE.value||document.activeElement===oE))return;/* đang gõ email: không vẽ lại */hnVe();log.scrollTop=cungView?cuon:0;return;}
  inp.maxLength=CT.v==='chung'?140:300;inp.placeholder=nfc(CT.v==='chung'||!R?C.goi:R.goi);
  if(CT.v!=='chung'){tlb.hidden=true;rgVe();if(CT.v==='ds'&&cungView)log.scrollTop=cuon;return;}if(CT.tl)tlb.hidden=false;fm.hidden=false;renderChung();}
 function luuCx(){try{var ks=Object.keys(CT.cx);if(ks.length>400)ks.slice(0,ks.length-400).forEach(function(k){delete CT.cx[k];});localStorage.setItem('vu_tru_cam_xuc',JSON.stringify(CT.cx));}catch(e){}}
 function camXucHang(m){var row=mk('div','cxr'),so=m.cx||[0,0,0,0],any=false;
  C.camXuc.forEach(function(e,k){var n=so[k]||0;if(!n)return;any=true;var on=!!CT.cx[m.id+':'+k],b=mk('button','cxc'+(on?' on':''),e+(C.hienSo?' '+n:''));b.type='button';b.title=C.camXucTen[k];b.setAttribute('aria-label',C.camXucTen[k]+(on?' (bạn đã thả)':''));b.addEventListener('click',function(){thaCx(m,k);});row.appendChild(b);});
  var add=mk('button','cxc them',CT.pick===m.id?'×':'☺＋');add.type='button';add.title=C.themCamXuc;add.setAttribute('aria-label',C.themCamXuc);add.addEventListener('click',function(){CT.pick=CT.pick===m.id?null:m.id;render();});row.appendChild(add);
  if(CT.pick===m.id){var pk=mk('div','cxp');C.camXuc.forEach(function(e,k){var b=mk('button','',e);b.type='button';b.title=C.camXucTen[k];b.setAttribute('aria-label',C.camXucTen[k]);b.addEventListener('click',function(){CT.pick=null;thaCx(m,k);});pk.appendChild(b);});row.appendChild(pk);}
  if(!any)row.classList.add('rong');return row;}
 function thaCx(m,k){var key=m.id+':'+k;if(CT.cx[key]){render();return;}CT.cx[key]=1;luuCx();m.cx=(m.cx||[0,0,0,0]).slice();m.cx[k]=(m.cx[k]||0)+1;render();api('/api/chat','POST',{loai:'cam-xuc',id:m.id,k:k}).catch(function(){});trk('sky_chat_cam_xuc');}
 function datTraLoi(m){CT.tl=m;tlb.innerHTML='';tlb.appendChild(mk('span','',C.dangTraLoi+'@'+(CT.mine[m.id]?'Bạn':m.ten)+': '+m.text.slice(0,50)));var x=mk('button','x2','×');x.type='button';x.setAttribute('aria-label',C.boTraLoi);x.addEventListener('click',boTraLoi);tlb.appendChild(x);tlb.hidden=false;inp.focus();}
 function boTraLoi(){CT.tl=null;tlb.hidden=true;tlb.innerHTML='';}
 function renderChung(){var near=log.scrollHeight-log.scrollTop-log.clientHeight<80;log.innerHTML='';
  if(RG.chua&&R){var cb=mk('button','cbar','🔔 '+RG.chua+R.tinMoi+' · '+R.tab);cb.type='button';cb.addEventListener('click',function(){CT.v='ds';render();});log.appendChild(cb);}
  log.appendChild(mk('p','cnote',C.ghiChu));
  if(!CT.tin.length)log.appendChild(mk('p','cnote',C.trong));
  CT.tin.forEach(function(m){var me=!!CT.mine[m.id],gone=!!CT.an[m.id],toi=!!(m.tl&&CT.mine[m.tl.id]&&!me),d=mk('div','cm'+(me?' me':'')+(gone?' gone':'')+(toi?' nhac':''));var w=mk('div','who');w.appendChild(mk('span','',me?'Bạn · '+m.ten:m.ten));
   if(!gone&&C.traLoi){var tr=mk('button','rp tr',C.traLoi);tr.type='button';tr.addEventListener('click',function(){datTraLoi(m);});w.appendChild(tr);}
   if(!me&&!gone){var rp=mk('button','rp',C.baoCao);rp.type='button';rp.addEventListener('click',function(){CT.an[m.id]=1;render();api('/api/chat','POST',{loai:'bao-cao',id:m.id}).catch(function(){});toast(C.daAn);});w.appendChild(rp);}
   d.appendChild(w);
   if(m.tl&&!gone){var q=mk('div','tlq');q.appendChild(mk('b','','↩ '+(CT.mine[m.tl.id]?'Bạn':m.tl.ten)));q.appendChild(document.createTextNode(' '+m.tl.text));d.appendChild(q);}
   var tx=mk('div','tx');if(gone)tx.textContent=C.daAn;else{if(m.tl)tx.appendChild(mk('span','at','@'+(CT.mine[m.tl.id]?CT.ten||'Bạn':m.tl.ten)+' '));tx.appendChild(document.createTextNode(m.text));}d.appendChild(tx);
   if(!gone&&C.camXuc)d.appendChild(camXucHang(m));
   log.appendChild(d);});
  if(near||CT.tin.length<8)log.scrollTop=log.scrollHeight;}
 function tai(){if(R)rgTai();if(H&&!document.hidden)hoiCuaToi(true);if(CT.busy||document.hidden)return;CT.busy=true;api('/api/chat').then(function(j){CT.busy=false;if(!j||!j.bat)return;var moi=false;
   if(!CT.ten&&Array.isArray(j.bietDanh)&&j.bietDanh[CT.a]){CT.ten=j.bietDanh[CT.a];who.textContent=nfc(C.banLa+CT.ten);}
   var byId={};CT.tin.forEach(function(x){byId[x.id]=x;});var traLoiToi=null;
   (j.tin||[]).forEach(function(m){if(!CT.ids[m.id]){CT.ids[m.id]=1;CT.tin.push(m);if(!CT.mine[m.id]&&m.t>CT.lastSeen){moi=true;if(m.tl&&CT.mine[m.tl.id]&&CT.lastSeen)traLoiToi=m;}}else if(byId[m.id]){/* máy chủ trả bản giữ vài giây ở CDN: không để số cảm xúc vừa bấm tụt lại */var o=byId[m.id].cx;byId[m.id].cx=o&&m.cx?m.cx.map(function(n,i){return Math.max(n,o[i]||0);}):(m.cx||o);}});
   if(traLoiToi&&C.coNguoiTraLoi&&!(CT.open&&CT.v==='chung'))toast(C.coNguoiTraLoi.replace('{ten}',traLoiToi.ten),function(){CT.v='chung';dat(true);});
   if(CT.tin.length>120)CT.tin=CT.tin.slice(-120);CT.tin.sort(function(x,y){return x.t-y.t;});
   if(CT.open&&CT.v==='chung'){CT.lastSeen=Date.now();render();}else if(moi&&CT.lastSeen)$('chatDot').hidden=false;
   if(!CT.lastSeen)CT.lastSeen=Date.now();if(H)hnHuy();}).catch(function(){CT.busy=false;});}
 function lich(){clearTimeout(CT.timer);CT.timer=setTimeout(function(){if(STOPPED)return;tai();lich();},CT.open?6000:20000);}
 function dat(on){CT.open=on;if(on)CT.vTruoc=null;if(W<=720){if(on)openPanel('pChat');else if(panelOpen==='pChat')closePanels();}else{/* máy tính: thẻ bên phải và khung trò chuyện không chồng lên nhau */if(on&&panelOpen)closePanels();box.hidden=!on;}
  if(on){if(CT.v==='chung')$('chatDot').hidden=true;CT.lastSeen=Date.now();render();tai();if(CT.v!=='hn')log.scrollTop=log.scrollHeight;trk('sky_chat_mo');}lich();}
 /* điện thoại: khung chat là một thẻ như các thẻ khác; máy tính: khung chat đứng riêng ở góc */
 if(W<=720&&PANELS.indexOf('pChat')<0)PANELS.push('pChat');
 fab.addEventListener('click',function(){dat(!(CT.open&&!box.hidden));});
 cl.addEventListener('click',function(){dat(false);});
 fm.addEventListener('submit',function(e){e.preventDefault();er.textContent='';var v=inp.value.trim();if(CT.v!=='chung'){rgGui(v);return;}if(v.length<2){er.textContent=C.loi.ngan;return;}
  sb.disabled=true;var gui={text:v,a:CT.a};if(CT.tl)gui.tl=CT.tl.id;api('/api/chat','POST',gui).then(function(j){sb.disabled=false;
   if(j.id){inp.value='';CT.mine[j.id]=1;mineIds.push(j.id);try{localStorage.setItem('vu_tru_chat_cua_toi',JSON.stringify(mineIds.slice(-50)));}catch(e){}CT.ids[j.id]=1;CT.tin.push({id:j.id,t:j.t,ten:CT.ten,text:v.replace(/\s+/g,' '),tl:j.tl});boTraLoi();render();log.scrollTop=log.scrollHeight;trk('sky_chat_gui');return;}
   if(j.loi==='cham-soc'){er.textContent=C.chamSoc+(DEN?' '+DEN.chu.emailCau:'');return;}
   er.textContent=C.loi[j.loi]||C.loi.loi;}).catch(function(){sb.disabled=false;er.textContent=C.loi.loi;});});
 /* ----- trò chuyện riêng theo đèn: người nhận đèn nhắn cho người thả, hai người trò chuyện riêng, ẩn danh ----- */
 var RG={khach:[],doc:{},cuoc:[],chua:0,daBao:-1,busy:false,chuC:{}};
 try{RG.chuC=JSON.parse(localStorage.getItem('vu_tru_rieng_chu')||'{}')||{};}catch(e){RG.chuC={};}
 try{RG.khach=JSON.parse(localStorage.getItem('vu_tru_rieng_v1')||'[]');}catch(e){}if(!Array.isArray(RG.khach))RG.khach=[];
 try{RG.doc=JSON.parse(localStorage.getItem('vu_tru_rieng_doc')||'{}')||{};}catch(e){RG.doc={};}
 function rgLuu(){try{localStorage.setItem('vu_tru_rieng_v1',JSON.stringify(RG.khach.slice(-40)));localStorage.setItem('vu_tru_rieng_doc',JSON.stringify(RG.doc));localStorage.setItem('vu_tru_rieng_chu',JSON.stringify(RG.chuC));}catch(e){}}
 /* chủ đèn dùng khóa riêng của từng cuộc trò chuyện (vẫn vào được khi đèn đã bay đi, nếu hai người giữ liên lạc) */
 function rgAuth(c){if(c.vai==='chu')return c.khoaC?{khoaC:c.khoaC}:{khoaDen:rgKhoaDen(c.den)};return {khoa:rgKhoaKhach(c.cid)};}
 function rgGan(b,c){var a=rgAuth(c);for(var k in a)b[k]=a[k];b.cid=c.cid;return b;}
 function rgChu(){return lanterns.filter(function(l){return l.mine&&l.srv&&l.vis==='shared';}).map(function(l){return {id:l.srv.id,khoa:l.srv.khoa};});}
 function rgKhoaDen(id){var k=null;lanterns.forEach(function(l){if(l.mine&&l.srv&&l.srv.id===id)k=l.srv.khoa;});return k;}
 function rgKhoaKhach(cid){var k=null;RG.khach.forEach(function(x){if(x.cid===cid)k=x.khoa;});return k;}
 function rgToi(c){return c.vai==='chu'?'c':'k';}
 function rgCuoi(c){return c.tin.length?c.tin[c.tin.length-1].t:0;}
 function rgChuaDoc(c){var me=rgToi(c),sn=RG.doc[c.cid]||0;return c.chan?0:c.tin.filter(function(m){return m.ai!==me&&m.t>sn;}).length;}
 function rgTim(cid){var f=null;RG.cuoc.forEach(function(c){if(c.cid===cid)f=c;});return f;}
 function rgHuy(){var n=0;RG.cuoc.forEach(function(c){n+=rgChuaDoc(c);});RG.chua=n;var tong=n+(HN&&HN.moi||0),so=$('chatSo');so.hidden=!tong;so.textContent=tong>9?'9+':String(tong);fab.classList.toggle('co-tin',tong>0);
  tabR.textContent=R.tab;if(n){var em=mk('em','',String(n));tabR.appendChild(em);}if(H){tabH.textContent=H.tab;if(HN&&HN.moi)tabH.appendChild(mk('em','',String(HN.moi)));}fab.setAttribute('aria-label',C.nut+(tong?' · '+tong+R.tinMoi:''));}
 function rgTai(){var chu=rgChu(),chuC=Object.keys(RG.chuC).map(function(cid){return {cid:cid,khoa:RG.chuC[cid]};});if(RG.busy||document.hidden||(!chu.length&&!RG.khach.length&&!chuC.length))return;RG.busy=true;
  api('/api/den/rieng','POST',{loai:'doc',chu:chu,chuC:chuC.slice(-60),khach:RG.khach.map(function(x){return {cid:x.cid,khoa:x.khoa};})}).then(function(j){RG.busy=false;if(!j||!Array.isArray(j.cuoc))return;
   var conC={};j.cuoc.forEach(function(c){if(c.khoaC)conC[c.cid]=c.khoaC;});RG.chuC=conC;rgLuu();
   RG.cuoc=j.cuoc.sort(function(x,y){return rgCuoi(y)-rgCuoi(x);});var truoc=RG.chua;rgHuy();if(H)hnHuy();
   var dangXem=CT.open&&CT.v==='cuoc';
   if(RG.chua>Math.max(truoc,RG.daBao)&&!dangXem){toast(R.coTin,function(){MO_RIENG(null);});trk('sky_rieng_co_tin');}
   RG.daBao=RG.chua;if(CT.open&&CT.v!=='moi')render();if(curL&&curL.mine&&curL.srv&&panelOpen==='pLantern')showLantern(curL.id,false);}).catch(function(){RG.busy=false;});}
 function rgVe(){log.innerHTML='';
  if(CT.v==='ds'){fm.hidden=true;log.appendChild(mk('p','cnote',R.ghiChu));
   /* tín hiệu của đèn mình cũng báo về đây (Hằng duyệt 21/12/2026) */
   if(H)denChung().forEach(function(l){var tb=mk('button','mine-item rg-tom');tb.type='button';tb.appendChild(mk('span','mi-t',R.tomTatDen));tb.appendChild(mk('span','rg-den','“'+l.text.slice(0,60)+'”'));tb.appendChild(mk('span','mi-s',soDen(l)));tb.addEventListener('click',function(){CT.v='hn';render();});log.appendChild(tb);});
   if(!RG.cuoc.length)log.appendChild(mk('p','cnote',R.trong));
   RG.cuoc.forEach(function(c){var n=rgChuaDoc(c),g=c.giu||{},bt=mk('button','mine-item'+(n?' rg-moi':''));bt.type='button';
    bt.appendChild(mk('span','mi-t',(g.toi&&g.ben?R.giuNhan+' ':'')+(c.vai==='chu'?R.choDenCuaBan.replace('{ten}',c.ten):R.banNhan.replace('{ten}',c.tenChu||R.nguoiThaThuong))));bt.appendChild(mk('span','rg-den','“'+c.denText+'”'));
    var cu=c.tin[c.tin.length-1];bt.appendChild(mk('span','mi-s',(n?n+R.tinMoi+' · ':'')+(g.ben&&!g.toi&&!c.chan?R.giuNhan+' '+R.giuMoiNhan+' · ':'')+(c.chan?R.daChan:(cu?cu.text.slice(0,70):''))));
    bt.addEventListener('click',function(){CT.v='cuoc';CT.cid=c.cid;render();});log.appendChild(bt);});return;}
  var c=CT.v==='cuoc'?rgTim(CT.cid):null;if(CT.v==='cuoc'&&!c){CT.v='ds';rgVe();return;}
  var bk=mk('button','back',R.quayLai);bk.type='button';bk.addEventListener('click',function(){CT.v='ds';render();});log.appendChild(bk);
  var benKia=c?(c.vai==='chu'?c.ten:(c.tenChu||R.nguoiThaThuong)):R.nguoiThaThuong;log.appendChild(mk('p','rg-voi',R.voi.replace('{ten}',benKia)));
  log.appendChild(mk('p','rg-den','“'+(c?c.denText:CT.moi.text)+'”'));if(c&&c.denHet)log.appendChild(mk('p','cnote',R.denDaBay));
  log.appendChild(mk('p','cnote',c&&c.vai==='chu'?R.nhacChu:R.nhacKhach));
  var toi=c?rgToi(c):'k';
  (c?c.tin:[]).forEach(function(m){var me=m.ai===toi,d=mk('div','cm'+(me?' me':''));d.appendChild(mk('div','who',me?R.ban+(CT.ten?' · '+CT.ten:''):(c.vai==='chu'?c.ten:(c.tenChu||R.nguoiTha))));d.appendChild(mk('div','tx',m.text));log.appendChild(d);});
  fm.hidden=!!(c&&c.chan);
  if(c&&c.chan)log.appendChild(mk('p','cnote',R.daChan));
  else if(c&&c.tin.length&&R.giuNut){var g=c.giu||{},gw=mk('div','rg-giu'),ten=c.vai==='chu'?c.ten:(c.tenChu||R.nguoiThaThuong);
   var datGiu=function(bat){api('/api/den/rieng','POST',rgGan({loai:'giu',bat:bat},c)).then(function(j){if(j&&j.giu){c.giu=j.giu;render();trk(bat?'sky_giu_lien_lac':'sky_bo_giu_lien_lac');}else toast(C.loi.loi);}).catch(function(){toast(C.loi.loi);});};
   if(g.toi&&g.ben){gw.appendChild(mk('p','',R.giuCa2));gw.appendChild(mkBtn(R.giuBo,'sm lnk',function(){datGiu(false);}));}
   else if(g.toi){gw.appendChild(mk('p','',R.giuCho.replace('{ten}',ten)));gw.appendChild(mkBtn(R.giuBo,'sm lnk',function(){datGiu(false);}));}
   else if(g.ben){gw.appendChild(mk('p','',R.giuMoi.replace('{ten}',ten.charAt(0).toUpperCase()+ten.slice(1))));gw.appendChild(mkBtn(R.giuDongY,'primary sm',function(){datGiu(true);}));gw.appendChild(mk('p','how',R.giuGiai));}
   else{gw.appendChild(mkBtn(R.giuNut,'sm',function(){datGiu(true);}));gw.appendChild(mk('p','how',R.giuGiai));}
   log.appendChild(gw);}
  if(c&&!c.chan){var rr=mk('div','row');rr.appendChild(mkBtn(c.vai==='chu'?R.chan:R.baoCao,'sm',function(){
    var b=rgGan({loai:'chan'},c);
    api('/api/den/rieng','POST',b).catch(function(){});
    if(c.vai==='chu')c.chan=true;else{RG.khach=RG.khach.filter(function(x){return x.cid!==c.cid;});RG.cuoc=RG.cuoc.filter(function(x){return x!==c;});rgLuu();}
    rgHuy();toast(R.daChanToast);CT.v='ds';render();}));log.appendChild(rr);}
  if(c){var cu2=rgCuoi(c);if((RG.doc[c.cid]||0)<cu2){RG.doc[c.cid]=cu2;rgLuu();rgHuy();RG.daBao=RG.chua;}}
  log.scrollTop=log.scrollHeight;}
 function rgGui(v){if(v.length<2){er.textContent=C.loi.ngan;return;}var c=CT.v==='cuoc'?rgTim(CT.cid):null,b;
  if(CT.v==='moi')b={loai:'mo',den:CT.moi.den,text:v,a:CT.a};
  else if(c)b=rgGan({loai:'gui',text:v,a:CT.a},c);
  else return;
  sb.disabled=true;api('/api/den/rieng','POST',b).then(function(j){sb.disabled=false;
   if(j.cid&&j.khoa&&j.tin){RG.khach.push({cid:j.cid,khoa:j.khoa,den:CT.moi.den});var nc={cid:j.cid,den:CT.moi.den,vai:'khach',ten:'',denText:CT.moi.text.slice(0,90),denType:0,chan:false,giu:{toi:false,ben:false},tin:[j.tin]};RG.cuoc.unshift(nc);RG.doc[j.cid]=j.tin.t;rgLuu();inp.value='';CT.v='cuoc';CT.cid=j.cid;CT.moi=null;render();trk('sky_rieng_mo');return;}
   if(j.tin&&c){c.tin.push(j.tin);RG.doc[c.cid]=j.tin.t;rgLuu();inp.value='';render();trk('sky_rieng_gui');return;}
   if(j.loi==='cham-soc'){er.textContent=C.chamSoc+(DEN?' '+DEN.chu.emailCau:'');return;}
   if(j.loi==='het'){er.textContent=R.het;return;}
   er.textContent=C.loi[j.loi]||C.loi.loi;}).catch(function(){sb.disabled=false;er.textContent=C.loi.loi;});}
 if(R){
  tabC.addEventListener('click',function(){CT.v='chung';$('chatDot').hidden=true;CT.lastSeen=Date.now();render();});
  tabR.addEventListener('click',function(){if(CT.v==='chung'||CT.v==='hn')CT.v='ds';render();rgTai();});
  if(H)tabH.addEventListener('click',function(){CT.v='hn';render();hoiCuaToi();trk('sky_hom_nay');});
  MO_RIENG=function(den,text){var c=null;if(den)RG.cuoc.forEach(function(x){if(x.den===den&&x.vai==='khach'&&!c)c=x;});
   if(c){CT.v='cuoc';CT.cid=c.cid;}else if(den){CT.v='moi';CT.moi={den:den,text:String(text||'')};}else CT.v='ds';
   dat(true);setTimeout(function(){if(CT.v!=='ds')inp.focus();},300);};
  RIENG_CHO=function(id){var so=0,moi=0;RG.cuoc.forEach(function(c){if(c.den===id&&c.vai==='chu'){so++;moi+=rgChuaDoc(c);}});return {so:so,moi:moi};};
 }
 /* ----- Hôm nay của bạn: trung tâm thông báo (Hằng duyệt 21/12/2026). Con số chỉ người thả đèn thấy. ----- */
 function denChung(){return lanterns.filter(function(l){return l.mine&&l.srv&&l.vis==='shared';});}
 function soDen(l){var so=l.so||{doc:0,s:[]},p=[H.daDoc.replace('{n}',so.doc||0)];REACT.forEach(function(r,k){var n=(so.s||[])[k]||0;if(n)p.push(r.label+' '+n);});
  if(RIENG_CHO){var rq=RIENG_CHO(l.srv.id);if(rq.so)p.push(H.tinRieng.replace('{n}',rq.so)+(rq.moi?H.tinRiengMoi.replace('{n}',rq.moi):''));}return p.join(' · ');}
 function luc(t){var d=(Date.now()-t)/60000;if(d<1)return H.vuaXong;if(d<60)return Math.floor(d)+H.phutTruoc;if(d<1440)return Math.floor(d/60)+H.gioTruoc;var x=new Date(t);return x.getDate()+'/'+(x.getMonth()+1);}
 function suKien(){var ev=[];
  denChung().forEach(function(l){(l.bao||[]).forEach(function(b){if(H.suKien[b.k])ev.push({t:b.t,text:H.suKien[b.k].replace('{den}',l.text.slice(0,32)+(l.text.length>32?'…':'')),loai:'den',l:l});});});
  CT.tin.forEach(function(m){if(m.tl&&CT.mine[m.tl.id]&&!CT.mine[m.id]&&!CT.an[m.id])ev.push({t:m.t,text:H.traLoi.replace('{ten}',m.ten).replace('{text}',m.text.slice(0,60)),loai:'tl'});});
  RG.cuoc.forEach(function(c){if(c.chan)return;var me=rgToi(c),ten=c.vai==='chu'?c.ten:(c.tenChu||R.nguoiThaThuong);c.tin.filter(function(m){return m.ai!==me;}).slice(-3).forEach(function(m){ev.push({t:m.t,text:H.nhanRieng.replace('{ten}',ten).replace('{text}',m.text.slice(0,60)),loai:'rieng',c:c});});});
  return ev.sort(function(x,y){return y.t-x.t;});}
 var HN={xem:0,daBao:0,moi:0,truoc:0};try{HN.xem=parseInt(localStorage.getItem('vu_tru_hom_nay_xem'),10)||0;}catch(e){}
 /* số mới trên nút: tín hiệu và lời trả lời chưa xem (tin riêng mới đã tính ở tab Tin nhắn riêng) */
 function hnHuy(){if(!H)return;var n=0;suKien().forEach(function(e){if(e.loai!=='rieng'&&e.t>HN.xem)n++;});HN.moi=n;rgHuy();}
 function hnVe(){log.innerHTML='';var dauNgay=new Date();dauNgay.setHours(0,0,0,0);dauNgay=dauNgay.getTime();var ev=suKien(),xemTruoc=CT.hnTruoc!=null?CT.hnTruoc:HN.xem;
  HN.xem=Date.now();try{localStorage.setItem('vu_tru_hom_nay_xem',String(HN.xem));}catch(e){}
  log.appendChild(mk('p','cnote',H.ghiChu));
  var nTin=0,nRieng=0,nTl=0;ev.forEach(function(e){if(e.t<dauNgay)return;if(e.loai==='den')nTin++;else if(e.loai==='rieng')nRieng++;else nTl++;});
  log.appendChild(mk('p','hn-tom',H.homNayCo.replace('{tin}',nTin).replace('{rieng}',nRieng).replace('{tl}',nTl)));
  var cx=0;CT.tin.forEach(function(m){if(CT.mine[m.id]&&m.cx)m.cx.forEach(function(x){cx+=x||0;});});if(cx)log.appendChild(mk('p','hn-tom',H.camXucToi.replace('{n}',cx)));
  log.appendChild(mk('b','hn-h',H.denCuaBan));var ds=denChung();
  if(!ds.length)log.appendChild(mk('p','cnote',H.chuaCoDen));
  ds.forEach(function(l){var bt=mk('button','mine-item');bt.type='button';bt.appendChild(mk('span','rg-den','“'+l.text.slice(0,70)+(l.text.length>70?'…':'')+'”'));bt.appendChild(mk('span','mi-s',soDen(l)));bt.addEventListener('click',function(){dat(false);showLantern(l.id,true);});log.appendChild(bt);});
  log.appendChild(mk('b','hn-h',H.hoatDong));
  if(!ev.length)log.appendChild(mk('p','cnote',H.chuaCoGi));
  ev.slice(0,20).forEach(function(e){var bt=mk('button','hn-ev'+(e.t>xemTruoc?' moi':''));bt.type='button';bt.appendChild(mk('span','',e.text));bt.appendChild(mk('small','',luc(e.t)));
   bt.addEventListener('click',function(){if(e.loai==='den'){dat(false);showLantern(e.l.id,true);}else if(e.loai==='rieng'){CT.v='cuoc';CT.cid=e.c.cid;render();}else{CT.v='chung';render();}});log.appendChild(bt);});
  if(DC.luu)log.appendChild(luuHop());
  hnHuy();}
 /* ----- Bước 2: lưu tiểu hành tinh qua email, không tài khoản ----- */
 var L=DC.luu,LU={token:'',cuoi:'',moForm:false};try{LU.token=localStorage.getItem('vu_tru_luu')||'';}catch(e){}
 function luuHop(){var w=mk('div','luu');w.appendChild(mk('b','hn-h',L.tieuDe));
  if(LU.token&&!LU.moForm){w.appendChild(mk('p','how',L.daLuu));w.appendChild(mkBtn(L.guiLai,'sm lnk',function(){LU.moForm=true;render();}));return w;}
  w.appendChild(mk('p','how',L.giai));var f=document.createElement('form');f.className='luu-f';f.noValidate=true;var e=document.createElement('input');e.type='email';e.placeholder=L.goi;e.setAttribute('aria-label',L.goi);e.autocomplete='email';f.appendChild(e);
  var nb=mkBtn(L.nut,'primary sm');nb.type='submit';f.appendChild(nb);var er=mk('p','msgwarn');er.setAttribute('role','alert');w.appendChild(f);w.appendChild(er);
  f.addEventListener('submit',function(ev){ev.preventDefault();var v=e.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent=L.loi['email-sai'];return;}
   er.textContent='';nb.disabled=true;nb.textContent=L.dangGui;api('/api/den/luu','POST',{loai:'tao',email:v,goi:luuGoi()}).then(function(j){nb.disabled=false;nb.textContent=L.nut;
    if(j&&j.ok&&j.token){LU.token=j.token;LU.cuoi=JSON.stringify(luuGoi());LU.moForm=false;try{localStorage.setItem('vu_tru_luu',j.token);}catch(x){}e.value='';e.blur();toast(L.daGui);trk('sky_luu_email');render();return;}
    er.textContent=L.loi[j&&j.loi]||L.loi.loi;}).catch(function(){nb.disabled=false;nb.textContent=L.nut;er.textContent=L.loi.loi;});});
  return w;}
 /* máy đã lưu: tự cập nhật bản lưu khi có thay đổi, để link luôn mở ra bản mới nhất */
 function luuCapNhat(){if(!L||!LU.token||document.hidden&&!LU.roi)return;var g=luuGoi(),js=JSON.stringify(g);if(js===LU.cuoi)return;LU.cuoi=js;
  api('/api/den/luu','POST',{loai:'capnhat',token:LU.token,goi:g}).then(function(j){if(j&&j.loi==='het'){LU.token='';try{localStorage.removeItem('vu_tru_luu');}catch(e){}}}).catch(function(){LU.cuoi='';});}
 if(L){setInterval(function(){if(!STOPPED)luuCapNhat();},60000);document.addEventListener('visibilitychange',function(){if(document.hidden){LU.roi=true;luuCapNhat();LU.roi=false;}});}
 if(H)HN_CAP=function(){var maxT=0;denChung().forEach(function(l){(l.bao||[]).forEach(function(b){if(b.t>maxT)maxT=b.t;});});
  if(HN.daBao&&maxT>HN.daBao&&!(CT.open&&CT.v==='hn')){toast(H.toastTinHieu,function(){CT.v='hn';dat(true);});trk('sky_tin_hieu_moi');}
  var coMoi=maxT>HN.daBao;HN.daBao=Math.max(HN.daBao,maxT||1);hnHuy();if(coMoi&&CT.open&&CT.v==='hn')render();};
 tai();lich();if(H)hoiCuaToi();}
/* ---------- my planet ---------- */
/* ===== inner planet: data, state, camera modes (data and symbol meanings unchanged) ===== */
var D0={t1:{name:'Gắn bó',full:'Gắn bó và mô thức quan hệ',zone:'tam',shape:'Cây cầu',done:true,level:'Vừa',lv:.9,cert:'Vừa',cr:1.45,text:'Kết quả hiện tại gợi ý bạn có thể nhạy cảm với dấu hiệu xa cách trong quan hệ, và có lúc muốn được trấn an nhanh. Đây là một cách nhìn để bạn tự kiểm lại, không phải kết luận.',scope:'Đo: cách bạn phản ứng khi gần gũi hoặc xa cách. Không đo: chẩn đoán hay nguyên nhân thời thơ ấu.'},
 t4:{name:'Cảm xúc',full:'Thời tiết cảm xúc',zone:'tam',shape:'Hồ nước',done:false,level:'Chưa có',lv:.7,cert:'Chưa có',cr:1.4,text:'Mảnh ghép này nhìn vào cách bạn đón nhận và xử lý cảm xúc. Mở xong, sương quanh hồ sẽ tan.',scope:'Sẽ đo: cách bạn thường xử lý cảm xúc. Sẽ không đo: trầm cảm hay lo âu.'},
 t2:{name:'Tính cách',full:'Chân dung tính cách',zone:'tri',shape:'Tinh thể',done:true,level:'Cao ở tính tò mò',lv:1.25,cert:'Cao',cr:1.1,text:'Kết quả hiện tại gợi ý bạn có thể thiên về tò mò và thích thử điều mới, ít nhất ở thời điểm làm bài.',scope:'Đo: xu hướng tự thấy ở năm chiều tính cách. Không đo: năng lực hay giá trị của một con người.'},
 t3:{name:'Giá trị',full:'La bàn giá trị',zone:'tri',shape:'Ngọn hải đăng',done:true,level:'Vừa',lv:.9,cert:'Thấp',cr:1.9,text:'Sự tự chủ và việc học hỏi có vẻ quan trọng với bạn khi phải chọn. Điểm gần ngưỡng giữa nên vòng quanh chân còn rộng và mờ.',scope:'Đo: điều bạn coi trọng khi chọn. Không đo: điều bạn nên coi trọng.'},
 t5:{name:'Tư duy',full:'Lăng kính tư duy',zone:'tri',shape:'Đài quan sát',done:false,level:'Chưa có',cert:'Chưa có',lv:.8,cr:1.4,text:'Mảnh ghép này nhìn vào cách bạn đặt câu hỏi và ra quyết định, dựa trên các bài Tư duy phản biện.',scope:'Sẽ đo: thói quen suy nghĩ. Sẽ không đo: trí thông minh, không có điểm IQ.'},
 th:{name:'Cơ thể',full:'Nhịp cơ thể',zone:'than',shape:'Dãy núi',done:false,locked:true,level:'Chưa có',cert:'Chưa có',lv:1,cr:1.4,text:'Vùng này chưa có mảnh ghép nào. AIMIND sẽ mở khi sẵn sàng, và bản đồ vẫn dùng được khi thiếu vùng này.',scope:'Bản đồ không bắt bạn mở đủ mọi vùng.'}};
var ORDER=['t1','t4','t2','t3','t5','th'],D={};
function updateMapProg(){var e=$('mapProg');if(!e)return;var op=ORDER.filter(function(i){return D[i]&&D[i].done;}).map(function(i){return D[i].name;});
 e.textContent=op.length?'Bạn đã mở '+op.length+' trên 6 mảnh ghép: '+op.join(', ')+'. Mảnh ghép chưa mở vẫn nằm trong sương. Bạn không cần mở đủ.':'Mỗi mảnh ghép là một phần của bản đồ. Làm bài nào thì mảnh ghép của bài đó mở ra, ví dụ Bản đồ nội tâm mở mảnh ghép Gắn bó, Thời tiết cảm xúc mở mảnh ghép Cảm xúc.';}
var ZN={tam:{n:'Tâm',c:'#8b7cff'},tri:{n:'Trí',c:'#3fa0d0'},than:{n:'Thân',c:'#f2975a'}};
function unlockData(id){var d=D[id];d.done=true;d.locked=false;d.level='Vừa';d.cert='Thấp';d.cr=1.9;d.post='vừa mở, viền còn mờ';d.text='Sương đã tan. Đây là lần đầu bạn mở mảnh ghép này nên vòng sáng dưới chân còn rộng; làm lại sau '+(id==='t1'?'30 ngày':(id==='t4'||id==='th')?'7 ngày':'vài tuần')+' sẽ cho thấy rõ hơn.';}
var demoState='all';
function setDemo(st,inst){demoState=st;D=JSON.parse(JSON.stringify(D0));
 if(st==='all'){['t4','t5','th'].forEach(unlockData);}
 else if(st==='new'){ORDER.forEach(function(id){D[id].done=false;});D.th.locked=false;D.th.text='Mảnh ghép Cơ thể nhìn vào cách cơ thể bạn đang nói với bạn. Mở xong, sương quanh dãy núi sẽ tan.';D.th.scope='Sẽ đo: tín hiệu cơ thể bạn tự thấy. Sẽ không đo: tình trạng sức khỏe hay chẩn đoán.';}
 newUser=st==='new';if(LABEL)labelDraw();applyState(inst);}
function applyState(inst){ORDER.forEach(function(id){var o=LM[id],d=D[id];if(!o)return;o.fogT=d.done?0:1;o.ringT=d.done?.45:0;o.scT=1;o.rT=o.rad*1.3;if(inst){o.fogOp=o.fogT;o.ringOp=o.ringT;o.sc=1;o.rS=o.rT;}});
 updateMapProg();}
function updateMapProg_x(){var tot=ORDER.filter(function(i){return !D[i].locked;}).length,n=ORDER.filter(function(i){return D[i].done;}).length,e=$('mapProg');if(e)e.textContent=n+' trên '+tot+' mảnh ghép đã mở. Mảnh ghép chưa mở vẫn nằm trong sương, bạn không cần mở đủ.';}
var pfill=new THREE.DirectionalLight(L(0xffe4c8),0);scene.add(pfill,pfill.target);
var LST={t2:0,t3:3.4,t5:6.8,t1:4.6,t4:0,th:0};
function LBS(){return MOB?3.1:1.5;}
var ILB={},LBW=new THREE.Vector3();
function setLbl(k){Object.keys(ILB).forEach(function(z){ILB[z].scale.set(5.2*k,1.7*k,1);});}
function islTex(txt,col){var c=document.createElement('canvas');c.width=260,c.height=86;var x=c.getContext('2d');x.clearRect(0,0,260,86);x.fillStyle='rgba(10,16,40,.78)';var w=244,h=60,px=8,py=13,r=30;x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath();x.fill();x.lineWidth=3;x.strokeStyle=col;x.stroke();
 x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.font='700 30px "Be Vietnam Pro",system-ui,sans-serif';x.fillText(txt,130,44);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function makeLabels(){if(ILB.tam)return;var grp={tam:['t1','t4'],tri:['t2','t3','t5'],than:['th']};
 Object.keys(grp).forEach(function(z){var ids=grp[z].filter(function(i){return LM[i];});if(!ids.length)return;var par=LM[ids[0]].g.parent,px=0,py=0,pz=0;ids.forEach(function(i){var p=LM[i].g.position;px+=p.x;py+=p.y;pz+=p.z;});px/=ids.length;py/=ids.length;pz/=ids.length;
  var m=new THREE.SpriteMaterial({map:islTex(ZN[z].n.toUpperCase(),ZN[z].c),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}),sp=new THREE.Sprite(m);sp.scale.set(5.2*LBS(),1.7*LBS(),1);sp.renderOrder=30;sp.position.set(px,py+7.5,pz);par.add(sp);ILB[z]=sp;});}
function landTick(t,dt){var f=Math.min(1,dt*.8);pfill.position.copy(camera.position).add(new V3(0,6,0));pfill.intensity+=((mode==='planet'?.2:0)-pfill.intensity)*Math.min(1,dt*2);
 ORDER.forEach(function(id){var o=LM[id];if(!o)return;
  o.fogOp+=(o.fogT-o.fogOp)*f*.8;o.ringOp+=(o.ringT-o.ringOp)*f;o.sc+=(o.scT-o.sc)*f*.7;o.rS+=(o.rT-o.rS)*f*.7;
  o.fog.visible=o.fogOp>.015;
  if(o.fog.visible){var u=1+.55*(1-o.fogOp);o.fogSp.forEach(function(s){var q=s.userData,a=q.a+t*.06*(1+q.ph*.1);s.position.set(Math.cos(a)*q.rr,q.by+Math.sin(t*.4+q.ph)*.12,Math.sin(a)*q.rr);s.scale.set(q.z*u,q.z*.75*u,1);s.material.opacity=o.fogOp*(.82+.1*Math.sin(t*.5+q.ph));});}
  var k=(id==='t1'||id==='t4')?1:o.sc;o.inner.scale.setScalar(k);
  o.ring.material.opacity=o.ringOp*(.8+.2*Math.sin(t*1.2+o.rad));o.ring.visible=o.ringOp>.01;o.ring.scale.set(o.rS,o.rS,1);});/* nhãn TÂM/TRÍ/THÂN mờ đi khi đang mở thẻ, hoặc khi camera đến quá gần làm chữ to chiếm cả màn hình, để không đè lên tiêu đề */var lbOn=mode==='planet'&&!panelOpen,lbK=2*Math.tan(camera.fov*Math.PI/360);Object.keys(ILB).forEach(function(z){var sp=ILB[z],mt=sp.material,lbT=0;if(lbOn){var f=sp.scale.y/(Math.max(.1,camera.position.distanceTo(sp.getWorldPosition(LBW)))*lbK);lbT=Math.max(0,Math.min(1,(.13-f)/.04));}mt.opacity+=(lbT-mt.opacity)*Math.min(1,dt*6);ILB[z].visible=mode==='planet'&&mt.opacity>.02;});}
function wrapTo(c,tg){return c+Math.atan2(Math.sin(tg-c),Math.cos(tg-c));}
function setMode(m){mode=m;var P=m==='planet';$('brandH').textContent=P?'Tiểu hành tinh của tôi':'Khoảng trời chung';
 $('btnPlanet').title=$('btnPlanet').ariaLabel=P?'Đến khoảng trời chung':'Trở về tiểu hành tinh';$('btnPlanet').setAttribute('aria-label',$('btnPlanet').title);$('btnPlanet').classList.toggle('on',P);
 $('btnMap').hidden=!P;
 var h=$('hint');h.textContent=P?(MOB?'Kéo để xoay · chụm để phóng to · chạm vào một công trình để đọc':'Kéo để xoay · cuộn để phóng to · chạm vào một công trình để đọc mảnh ghép nội tâm'):(MOB?'Kéo để xoay · chụm để phóng to · chạm vào một chiếc đèn để đọc':'Kéo để xoay · cuộn để phóng to · chạm vào một chiếc đèn để đọc');
 hintGone=false;t0ms=performance.now();updateCount();}
var _uc=updateCount;updateCount=function(){if(mode==='planet')$('count').textContent='Thế giới nội tâm của riêng bạn';else _uc();};
function planetD(){return MOB?140:68;}
function camHomePlanet(){cam.rate=.5;cam.follow=null;cam.gt.set(0,0,0);cam.gd=planetD();cam.gph=1.0;cam.gth=wrapTo(cam.th,0);}
function enterPlanet(){if(mode==='planet')return;closePanels();intro.on=false;setMode('planet');cam.rate=.38;cam.follow=null;cam.gt.set(0,0,0);cam.gd=planetD();cam.gph=1.0;cam.gth=wrapTo(cam.th,0);
 if(OPTS.chao)setTimeout(function(){if(mode==='planet'&&!panelOpen)openHello();},1400);else toast(newUser?'Đây là tiểu hành tinh của bạn. Phần chưa mở vẫn nằm trong sương, và sương sẽ tan dần khi bạn làm bài test.':'Chạm vào một công trình để đọc mảnh ghép nội tâm của nó.');}
function exitPlanet(){if(mode!=='planet')return;closePanels();setMode('sky');cam.rate=.38;cam.follow=null;cam.gt.set(0,6,0);cam.gd=HOME_D;cam.gph=1.36;}
function focusLandmark(id,open){var o=LM[id];if(!o)return;cam.follow=null;cam.rate=.5;
 var v=new V3(o.pos.x*.35,0,1).normalize().multiplyScalar(.62).addScaledVector(UPV,.78).normalize();
 cam.gt.set(o.pos.x,o.pos.y+1.2,o.pos.z);cam.gd=clamp(o.rad*3.6+6,11,20)+(MOB?5:0);
 cam.gth=wrapTo(cam.th,Math.atan2(v.x,v.z));cam.gph=clamp(Math.acos(v.y),.6,1.4);interact();
 if(open)renderPiece(id);}
var _ray=new THREE.Raycaster();
function pickLandmark(x,y){_ray.setFromCamera(new THREE.Vector2(x/W*2-1,-(y/H)*2+1),camera);var best=null,bt=1e9,pt=new V3();
 ORDER.forEach(function(id){var o=LM[id];if(!o)return;var sp=new THREE.Sphere(o.pos.clone().add(new V3(0,o.rad*.6,0)),o.r*(MOB?1.3:1.1)*(id==='t4'?1.1:1));if(_ray.ray.intersectSphere(sp,pt)){var d=pt.distanceTo(camera.position);if(d<bt){bt=d;best=id;}}});return best;}
/* ---- piece + map panels ---- */
var SITE='',READ={"t1": [["4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "4 kiểu gắn bó trong tình yêu: vì sao người cần gần, người cần xa"], ["tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi", "Vì sao mình cứ yêu cùng một kiểu người?"], ["tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau", "Bạn có đang yêu theo cách ba mẹ từng yêu nhau?"]], "t4": [["cam-xuc-bi-kim-nen-di-dau", "Kìm nén cảm xúc: nghiên cứu nói gì và bạn có thể thử gì"], ["ngon-ngu-co-the-khi-tam-tri-tu-choi", "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể"], ["tai-sao-khoc-khong-phai-yeu-duoi", "Khóc có phải yếu đuối không? Khi nào khóc xong thấy nhẹ lòng"]], "t2": [["biet-minh-va-hieu-minh", "Biết mình và hiểu mình: vì sao biết rồi mà vẫn như cũ"], ["mo-thuc-noi-tam-co-ban", "9 mô thức nội tâm: vì sao mình cứ phản ứng như cũ"], ["khi-ban-thay-minh-trong-nhieu-mo-thuc", "Thấy mình trong nhiều mô thức Enneagram: vì sao và chọn thế nào?"]], "t3": [["hanh-phuc-that-su-den-tu-dau", "Hạnh phúc đến từ đâu? Điều nghiên cứu mới nhất nói với người hay chờ đợi"], ["thiet-lap-muc-tieu-bang-khoa-hoc-nao", "Thiết lập mục tiêu: vì sao quyết tâm nhiều mà vẫn bỏ dở"], ["ranh-gioi-khong-phai-lanh-lung", "Ranh giới là gì? Vì sao nói rõ không phải là lạnh lùng"]], "t5": [["tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", "Tư duy phản biện là gì? Nghĩ kỹ mà không nghi ngờ mọi thứ"], ["khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", "Thiên kiến xác nhận: khi lý lẽ đi bảo vệ điều mình đã tin"], ["tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", "Quan sát và diễn giải: kiểm tra câu chuyện trong đầu mình"]], "th": [["he-than-kinh-dang-bao-ve-ban", "Hệ thần kinh khi căng thẳng: vì sao cơ thể phản ứng trước bạn"], ["giac-ngu-va-suc-khoe-tam-than", "Giấc ngủ và sức khỏe tâm thần: mối liên hệ hai chiều"], ["ngon-ngu-co-the-khi-tam-tri-tu-choi", "Cơ thể báo gì khi bạn nói mình ổn? Lắng nghe cảm giác cơ thể"]]};
function trk(n){try{if(typeof window.clarity==='function')window.clarity('event',n);}catch(e){}}
function renderPiece(id){var d=D[id],z=ZN[d.zone],box=$('pieceView');box.innerHTML='';
 var b=mk('span','badge',z.n);b.style.background=z.c;box.appendChild(b);
 box.appendChild(mk('h2','',d.full));box.appendChild(mk('p','',d.text));
 var kv=mk('div','pk');var s1=mk('div');s1.innerHTML='<b>Kết quả:</b> ';s1.appendChild(document.createTextNode(d.done?d.level:'chưa có'));kv.appendChild(s1);
 var s2=mk('div');s2.innerHTML='<b>Ghi chú:</b> ';s2.appendChild(document.createTextNode(d.done?d.cert:'chưa có'));kv.appendChild(s2);
 kv.appendChild(mk('div','','Trên tiểu hành tinh: '+d.shape.toLowerCase()+(d.done?'. Mảnh ghép này đã mở nên không còn sương.':'. Đang trong sương vì chưa mở.')));
 box.appendChild(kv);
 if(id==='t1'&&CNT){var bw=mk('div','pbars');bw.appendChild(mk('h3','','Các xu hướng trong câu trả lời của bạn'));KEYS.slice().sort(byCnt).forEach(function(k){var row=mk('div','pbar'),hd=mk('div','pbh');var nm=mk('b','',ARCHD[k].s);hd.appendChild(nm);hd.appendChild(mk('span','',MUC(k)));row.appendChild(hd);var tr=mk('span','mb'),fi=mk('span');fi.style.width=DAI(k)+'%';tr.appendChild(fi);row.appendChild(tr);bw.appendChild(row);});box.appendChild(bw);}
 box.appendChild(mk('p','how',d.scope)).style.marginTop='10px';
 var r=mk('div','row'),bt=mk('button','btn'+((id==='t1'||id==='t4'||MG[id])&&!d.done?' primary':''),id==='t1'?(d.done?'Làm lại Bản đồ nội tâm':'Làm Bản đồ nội tâm để mở mảnh ghép này'):id==='t4'?(d.done?'Xem lại kết quả':'Làm Thời tiết cảm xúc để mở mảnh ghép này'):MG[id]?(d.done?'Xem lại kết quả':'Làm '+MG[id].bai+' để mở mảnh ghép này'):'Sắp mở');bt.type='button';if(id!=='t1'&&id!=='t4'&&!MG[id])bt.disabled=true;
 bt.addEventListener('click',function(){if(id==='t4'){trk('sky_m02_mo');location.href=SITE+(d.done&&MGDONE.t4?MGDONE.t4.link:M02URL+(d.done?'/ket-qua':'?from=universe'));return;}if(MG[id]){trk('sky_manh_ghep_mo');location.href=SITE+(d.done&&MGDONE[id]?MGDONE[id].link:MG[id].url);return;}location.href=SITE+'/kham-pha/ban-do-noi-tam';});r.appendChild(bt);
 var bk=mk('button','btn sm','Mở bản đồ nội tâm');bk.type='button';bk.addEventListener('click',openMap);r.appendChild(bk);box.appendChild(r);
 var rd=READ[id];if(rd){var rm=mk('div','readmore');rm.appendChild(mk('h3','','Đọc tiếp'));
  rd.forEach(function(x){var a=document.createElement('a');a.href=SITE+'/kien-thuc/bai-viet/'+x[0];a.target='_blank';a.rel='noopener';a.textContent=x[1];a.addEventListener('click',function(){trk('sky_read_more');});rm.appendChild(a);});
  var lib=document.createElement('a');lib.className='all';lib.href=SITE+'/thu-vien';lib.target='_blank';lib.rel='noopener';lib.textContent='Xem cả Thư viện →';lib.addEventListener('click',function(){trk('sky_library');});rm.appendChild(lib);box.appendChild(rm);}
 openPanel('pPiece');}
function openMap(){var list=$('mapList');list.innerHTML='';
 [['tam',['t1','t4']],['tri',['t2','t3','t5']],['than',['th']]].forEach(function(g){var z=ZN[g[0]],h=mk('div','mgrp',z.n.toUpperCase());h.style.color=z.c;list.appendChild(h);
  g[1].forEach(function(id){var d=D[id],b=mk('button','mrow');b.type='button';var i=mk('i');i.style.background=z.c;b.appendChild(i);var w=mk('div');w.appendChild(mk('b','',d.name));w.appendChild(mk('small','',d.done?('Đã mở · '+(id==='t1'?namedText():(MGDONE[id]?MGDONE[id].ket:'đã làm bài'))):(d.shape+' · chưa mở')));b.appendChild(w);b.appendChild(mk('span','',d.done?'Đã mở':(d.locked?'Sắp mở':'Mở được')));
   b.addEventListener('click',function(){focusLandmark(id,true);});list.appendChild(b);});});
 var cr=$('cardRow');cr.innerHTML='';
 if(HAS){cr.appendChild(mkBtn('Lưu thẻ ảnh','primary sm',function(){makeCard(function(bl){if(!bl){toast('Chưa tạo được ảnh. Bạn thử lại sau nhé.');return;}var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='tieu-hanh-tinh-aimind.png';document.body.appendChild(a);a.click();a.remove();toast('Đã tạo thẻ ảnh. Nếu trình duyệt mở ảnh ra, bạn chạm giữ để lưu.');});}));
  if(navigator.clipboard&&window.ClipboardItem)cr.appendChild(mkBtn('Sao chép ảnh','sm',function(){makeCard(function(bl){if(!bl)return;navigator.clipboard.write([new ClipboardItem({'image/png':bl})]).then(function(){toast('Đã sao chép ảnh.');},function(){toast('Trình duyệt chưa cho sao chép ảnh. Bạn dùng nút Lưu thẻ ảnh nhé.');});});}));}
 else{cr.appendChild(mkBtn('Làm Bản đồ nội tâm để mở mảnh ghép Gắn bó','primary sm',function(){location.href=SITE+'/kham-pha/ban-do-noi-tam';}));}
 updateMapProg();openPanel('pMap');}
function makeCard(cb){try{var oS=renderer.getSize(new THREE.Vector2()),oPR=renderer.getPixelRatio(),oP=camera.position.clone(),oQ=camera.quaternion.clone(),oA=camera.aspect;
 renderer.setPixelRatio(1);renderer.setSize(960,670,false);camera.aspect=960/670;camera.updateProjectionMatrix();camera.position.set(0,24,40);camera.lookAt(0,1,0);setLbl(2.1);Object.keys(ILB).forEach(function(z){ILB[z].visible=true;ILB[z].material.opacity=1;});renderer.render(scene,camera);
 var W0=1080,H0=1440,c=document.createElement('canvas');c.width=W0;c.height=H0;var x=c.getContext('2d'),F='"Be Vietnam Pro",system-ui,sans-serif';
 var g=x.createLinearGradient(0,0,0,H0);g.addColorStop(0,'#0f1c2e');g.addColorStop(1,'#192B43');x.fillStyle=g;x.fillRect(0,0,W0,H0);
 x.textAlign='left';x.fillStyle='#B99A61';x.font='600 26px '+F;x.fillText('AIMIND UNIVERSE',64,84);
 x.fillStyle='#fff';x.font='700 64px '+F;x.fillText('Bản đồ nội tâm',64,164);
 x.fillStyle='#D8C59A';var ph='Mảnh ghép Gắn bó: '+namedText(),co=32;do{x.font='500 '+co+'px '+F;co--;}while(co>19&&x.measureText(ph).width>952);x.fillText(ph,64,216);
 var src=renderer.domElement,sw=src.width,sh=src.height,bw=952,bh=660,r=bw/bh,cw=sw,ch=sw/r;if(ch>sh){ch=sh;cw=sh*r;}
 var snap=document.createElement('canvas');snap.width=960;snap.height=670;snap.getContext('2d').drawImage(renderer.domElement,0,0);
 setLbl(LBS());renderer.setPixelRatio(oPR);renderer.setSize(oS.x,oS.y,false);camera.aspect=oA;camera.updateProjectionMatrix();camera.position.copy(oP);camera.quaternion.copy(oQ);
 x.save();x.beginPath();if(x.roundRect)x.roundRect(64,250,bw,bh,28);else x.rect(64,250,bw,bh);x.clip();x.drawImage(snap,0,0,960,670,64,250,bw,bh);x.restore();
 x.fillStyle='#94A3B8';x.font='500 24px '+F;if(CNT){x.fillText('Các xu hướng của mảnh ghép Gắn bó',64,950);var y=1000;KEYS.slice().sort(byCnt).forEach(function(k){var on=NAMED.indexOf(k)>=0;x.fillStyle=on?'#fff':'#CBD5E1';x.font=(on?'700':'500')+' 30px '+F;x.fillText(ARCHD[k].s,64,y);x.textAlign='right';x.fillStyle=on?'#ffd27a':'#CBD5E1';x.font='500 26px '+F;x.fillText(MUC(k),1016,y);x.textAlign='left';x.fillStyle='rgba(255,255,255,.12)';x.fillRect(64,y+12,952,6);x.fillStyle=on?'#ffd27a':'#8fa4ff';x.fillRect(64,y+12,952*DAI(k)/100,6);y+=58;});}
 else{x.fillText('6 xu hướng trong mảnh ghép Gắn bó và mô thức quan hệ',64,950);}
 x.fillStyle='#94A3B8';x.font='400 24px '+F;x.fillText('Các mảnh ghép khác mở khi bạn làm bài của chúng.',64,1366);x.fillText('Gợi ý tại thời điểm làm bài, không phải chẩn đoán.',64,1400);x.fillStyle='#B99A61';x.textAlign='right';x.fillText('aimind.com.vn',1016,1388);
 c.toBlob(function(b){cb(b);},'image/png');}catch(e){try{renderer.setPixelRatio(oPR);renderer.setSize(oS.x,oS.y,false);camera.aspect=oA;camera.updateProjectionMatrix();camera.position.copy(oP);camera.quaternion.copy(oQ);setLbl(LBS());}catch(e2){}cb(null);}}
$('btnMap').addEventListener('click',function(){if(panelOpen==='pMap'){closePanels();return;}openMap();});
$('btnRename').addEventListener('click',openPlanet);
$('btnPlanet').addEventListener('click',function(){if(mode==='planet')exitPlanet();else enterPlanet();});
[].forEach.call(document.querySelectorAll('input[name=demo]'),function(r){r.addEventListener('change',function(){if(!this.checked)return;setDemo(this.value);toast(this.value==='new'?'Giả lập: người mới chưa làm test. Tiểu hành tinh vẫn đầy đủ, các vùng còn trong sương. Bạn vẫn thả và nhận đèn bình thường.':(this.value==='part'?'Giả lập: mới làm 3 bài. Các mảnh ghép còn lại đang trong sương.':'Giả lập: đã làm đủ 6 bài. Sương đã tan hết.'));});});

var ARCHD={"lo-au": {"n": "Xu hướng Lo Âu", "s": "Lo Âu", "t": "Bạn gắn kết sâu sắc và có thể nhạy cảm với dấu hiệu xa cách", "d": "Kết quả hiện tại gợi ý rằng bạn có thể coi trọng sự gắn kết và nhạy cảm với những thay đổi trong mối quan hệ. Khi chưa nhận được phản hồi hoặc cảm thấy khoảng cách, bạn có thể cần thêm sự xác nhận để cảm thấy yên tâm."}, "ne-tranh": {"n": "Xu hướng Né Tránh", "s": "Né Tránh", "t": "Nhu cầu về không gian có thể giúp bạn giữ cảm giác an toàn và tự chủ", "d": "Kết quả hiện tại gợi ý rằng bạn có thể trân trọng sự độc lập và không gian cá nhân. Khi cảm thấy áp lực hoặc quá gần, bạn có xu hướng lùi lại để tự bảo vệ, ngay cả khi vẫn mong muốn kết nối."}, "kiem-soat": {"n": "Xu hướng Kiểm Soát", "s": "Kiểm Soát", "t": "Sự chuẩn bị kỹ có thể giúp bạn cảm thấy vững vàng trước điều chưa chắc chắn", "d": "Kết quả hiện tại gợi ý rằng bạn có thể đặt tiêu chuẩn cao, coi trọng kế hoạch và muốn hạn chế rủi ro. Khi mọi việc không rõ ràng hoặc lệch khỏi dự kiến, bạn có thể thấy khó thư giãn."}, "hy-sinh": {"n": "Xu hướng Hy Sinh", "s": "Hy Sinh", "t": "Bạn quan tâm đến người khác và đôi khi để nhu cầu của mình lại phía sau", "d": "Kết quả hiện tại gợi ý rằng bạn có thể quan tâm sâu sắc đến nhu cầu của người khác và sẵn sàng giúp đỡ. Trong một số tình huống, việc nói 'không' hoặc ưu tiên bản thân có thể khiến bạn không thoải mái."}, "tu-huy": {"n": "Xu hướng Tự Cản Mình", "s": "Tự Cản Mình", "t": "Bạn có thể chững lại hoặc đổi hướng khi điều mình muốn trở nên quan trọng", "d": "Kết quả hiện tại gợi ý rằng bạn có thể trì hoãn, mất đà, khó duy trì điều mình muốn hoặc làm gián đoạn tiến trình khi nó trở nên quan trọng. Nguyên nhân có thể khác nhau và cần được xem như một giả thuyết để tiếp tục quan sát."}, "can-bang": {"n": "Xu hướng Cân Bằng", "s": "Cân Bằng", "t": "Bạn thường xem tình huống thế nào rồi mới chọn cách đáp lại", "d": "Kết quả hiện tại gợi ý rằng bạn đã chọn nhiều cách phản ứng tương đối linh hoạt hoặc phù hợp với hoàn cảnh. Điều này không có nghĩa bạn không có những xu hướng khác; chúng vẫn có thể xuất hiện rõ hơn trong từng bối cảnh cụ thể."}},PMAP={t1:'lo-au',t4:'ne-tranh',t5:'kiem-soat',t3:'hy-sinh',th:'tu-huy',t2:'can-bang'},KEYS=['lo-au','ne-tranh','kiem-soat','hy-sinh','tu-huy','can-bang'],MAXS={'lo-au':47,'ne-tranh':41,'kiem-soat':37,'hy-sinh':36,'tu-huy':30,'can-bang':25};
/* Bản 12 câu: DAI = độ dài thanh (số lần chọn / 8), không hiện số (29/12: "Giữ thanh, bỏ con số"); MUC = chữ chỉ mức. CNT = số lần chọn mỗi xu hướng; NAMED = các xu hướng được gọi tên;
   STAT = 'mot' | 'song-song' | 'nhieu' | 'cu' (kết quả bản 20 câu cũ: chỉ còn tên, không còn số). */
function DAI(k){return CNT?Math.round(CNT[k]/8*100):0;}
function DAU(){return CNT?KEYS.filter(function(k){return CNT[k]===CNT[DOMK];}):[];}
function MUC(k){return CNT[k]===CNT[DOMK]?'nổi bật nhất':NAMED.indexOf(k)>=0?'cũng có mặt':CNT[k]>0?'ít hơn':'không chọn';}
var HAS=false,CNT=null,NAMED=null,STAT=null,DOMK=null,SECK=null,LBL={};
function byCnt(x,y){var ix=NAMED.indexOf(x),iy=NAMED.indexOf(y);if(ix>=0||iy>=0)return(ix<0?99:ix)-(iy<0?99:iy);return CNT[y]-CNT[x];}
function namedText(){var n=NAMED.map(function(k){return ARCHD[k].s;}),o=n.slice(1),t=o.length>1?o.slice(0,-1).join(', ')+' và '+o[o.length-1]:o[0];
 var dau=DAU();if(dau.length>1)return(dau.length>2?'nhiều':'hai')+' xu hướng ngang nhau, '+dau.map(function(k){return ARCHD[k].s;}).join(', ').replace(/, ([^,]*)$/,' và $1');
 return STAT==='mot'||STAT==='cu'||!o.length?'nổi bật nhất là '+n[0]:'nổi bật nhất lúc này là '+n[0]+', cùng với '+t;}
function setCounts(arr,order){var c={},sum=0;for(var i=0;i<KEYS.length;i++){var v=+arr[i];if(!(v>=0&&v<=8&&Math.floor(v)===v))return false;c[KEYS[i]]=v;sum+=v;}if(sum!==12)return false;
 var best=Math.max.apply(null,KEYS.map(function(k){return c[k];})),close=KEYS.filter(function(k){return c[k]>=best-1;});
 var ord=(order||[]).filter(function(k,i,a){return close.indexOf(k)>=0&&a.indexOf(k)===i;});
 if(ord.length!==close.length)ord=close.slice().sort(function(x,y){return c[y]-c[x]||Math.random()-.5;});
 /* một điểm bắt đầu (14/12): nhiều lựa chọn nhất, hòa thì ưu tiên xu hướng khác Cân Bằng */
 var lead=ord.filter(function(k){return c[k]===best;}).sort(function(x,y){return(x==='can-bang')-(y==='can-bang');})[0];ord=[lead].concat(ord.filter(function(k){return k!==lead;}));
 CNT=c;NAMED=ord;STAT=close.length===1?'mot':(close.length===2?'song-song':'nhieu');DOMK=ord[0];SECK=ord[1];HAS=true;return true;}
function setLegacy(dom,sec){CNT=null;NAMED=[dom];STAT='cu';DOMK=dom;SECK=sec;HAS=true;}
var SOON='Mảnh ghép này sắp mở. AIMIND đang chuẩn bị bài Bản đồ nội tâm cho mảnh ghép này; sương quanh đây sẽ tan khi bạn làm bài đó.';
var M02DONE=false;try{var m2=JSON.parse(localStorage.getItem('aimind_m02_result')||'null');M02DONE=!!(m2&&m2.moduleId==='M02'&&m2.version==='3'&&Array.isArray(m2.responses));}catch(e){}
var M02URL='/kham-pha/thoi-tiet-cam-xuc';
/* 4 bài khám phá (14/12): mỗi bài mở đúng mảnh ghép của nó. Trang kết quả lưu tóm tắt vào aimind_manh_ghep_v1 trên máy này. */
var MG={t2:{bai:'Chân dung tính cách',url:'/kham-pha/chan-dung-tinh-cach',scope:'Đo: xu hướng bạn tự thấy ở năm chiều tính cách. Không đo: năng lực hay giá trị của một con người.'},
 t3:{bai:'La bàn giá trị',url:'/kham-pha/la-ban-gia-tri',scope:'Đo: điều bạn coi trọng khi phải chọn. Không đo: điều bạn nên coi trọng.'},
 t5:{bai:'Lăng kính tư duy',url:'/kham-pha/lang-kinh-tu-duy',scope:'Đo: thói quen suy nghĩ khi đặt câu hỏi và ra quyết định. Không đo: trí thông minh, không có điểm IQ.'},
 th:{bai:'Nhịp cơ thể',url:'/kham-pha/nhip-co-the',scope:'Đo: tín hiệu cơ thể bạn tự thấy. Không đo: tình trạng sức khỏe hay chẩn đoán.'}};
var MGDONE={};try{var mg4=JSON.parse(localStorage.getItem('aimind_manh_ghep_v1')||'null');var v4=mg4&&mg4.t4;if(v4&&typeof v4.ket==='string'&&typeof v4.link==='string'&&/^\/kham-pha\/thoi-tiet-cam-xuc\/ket-qua\?r=[0-4x]{12}(?:[0-4x]{3})?$/.test(v4.link))MGDONE.t4=v4;}catch(e){}try{var mgs=JSON.parse(localStorage.getItem('aimind_manh_ghep_v1')||'null');if(mgs&&typeof mgs==='object'){Object.keys(MG).forEach(function(k){var v=mgs[k];if(v&&typeof v.ket==='string'&&typeof v.link==='string'&&/^\/kham-pha\/[a-z-]+\/ket-qua\?r=[A-Za-z0-9_-]+$/.test(v.link))MGDONE[k]=v;});}}catch(e){}
function applyTest(){ORDER.forEach(function(id){var d=D[id];d.cr=1.3;
 if(id==='t1'){d.full='Gắn bó và mô thức quan hệ';d.locked=false;
  if(HAS){d.done=true;d.text=ARCHD[DOMK].d;
   if(CNT){var ten=function(k){return ARCHD[k].s;},dau=DAU(),kem=NAMED.filter(function(k){return dau.indexOf(k)<0;});d.level=(dau.length>1?(dau.length>2?'Nhiều':'Hai')+' xu hướng đang ngang nhau: '+dau.map(ten).join(', '):(STAT==='mot'?'Nổi bật nhất: ':'Nổi bật nhất lúc này: ')+ten(DOMK))+(kem.length?' · Cũng có mặt: '+kem.map(ten).join(', '):'');d.cert='Xem 6 xu hướng ở bên dưới';d.scope='Bản đồ gợi ý xu hướng nổi bật trong 12 câu bạn vừa trả lời, tại thời điểm làm bài. Không chẩn đoán và không gắn nhãn con người bạn.';}
   else{d.level='Nổi bật nhất: '+ARCHD[DOMK].s;d.cert='Làm lại Bản đồ nội tâm để xem đủ 6 xu hướng';d.scope='Bản đồ gợi ý xu hướng nổi bật trong câu trả lời của bạn, tại thời điểm làm bài. Không chẩn đoán và không gắn nhãn con người bạn.';}}
  else{d.done=false;d.level='Chưa có';d.cert='Chưa có';d.text='Mảnh ghép này nhìn vào cách bạn gắn bó và phản ứng khi gần gũi hoặc xa cách. Làm Bản đồ nội tâm (khoảng 5 phút, 12 câu) để mở mảnh ghép này.';d.scope='Đo: xu hướng nổi bật trong cách bạn gắn bó và hành xử trong quan hệ. Không đo: chẩn đoán hay nguyên nhân thời thơ ấu.';}}
 else if(id==='t4'){d.full='Thời tiết cảm xúc';d.locked=false;d.scope='Đo: cách bạn thường xử lý cảm xúc. Không đo: trầm cảm hay lo âu.';
  if(M02DONE||MGDONE.t4){d.done=true;d.level=MGDONE.t4?MGDONE.t4.ket:'Đã làm Thời tiết cảm xúc';d.cert='Mở trang kết quả để đọc lại';d.text='Sương quanh hồ đã tan. Thời tiết cảm xúc nhìn lại 7 ngày gần đây, nên 7 ngày sau bạn có thể làm lại để thấy trời đã đổi thế nào.';}
  else{d.done=false;d.level='Chưa có';d.cert='Chưa có';d.text='Mảnh ghép này nhìn vào cách bạn đón nhận và xử lý cảm xúc trong 7 ngày gần đây. 15 câu, 4 phút, không cần email. Làm xong, sương quanh hồ sẽ tan.';}}
 else if(MG[id]){var mg=MG[id],v=MGDONE[id];d.full=mg.bai;d.locked=false;d.scope=mg.scope;
  if(v){d.done=true;d.level=v.ket;d.cert='Mở trang kết quả để đọc lại';d.text='Sương quanh '+d.shape.toLowerCase()+' đã tan. Kết quả là gợi ý tại thời điểm làm bài; khoảng 7 ngày nữa bạn có thể làm lại để xem đã đổi thế nào.';}
  else{d.done=false;d.level='Chưa có';d.cert='Chưa có';d.text='Làm '+mg.bai+' để mở mảnh ghép này. Không cần email. Làm xong, sương quanh '+d.shape.toLowerCase()+' sẽ tan.';}}
 else{d.done=false;d.locked=true;d.level='Chưa có';d.cert='Chưa có';d.text=SOON;d.scope='Bạn không cần mở đủ mọi mảnh ghép. Bản đồ vẫn dùng được khi thiếu mảnh ghép này.';}});
 updateMapProg();if(typeof makeLabels==='function')makeLabels();}
setDemo('new',true);
var TEST=null,ARCH={'lo-au':'Xu hướng Lo Âu','ne-tranh':'Xu hướng Né Tránh','kiem-soat':'Xu hướng Kiểm Soát','hy-sinh':'Xu hướng Hy Sinh','tu-huy':'Xu hướng Tự Cản Mình','can-bang':'Xu hướng Cân Bằng'};
try{var hn=/[#&]n=([0-9-]+)((?:\.[a-z-]+)*)/.exec(location.hash);if(hn&&setCounts(hn[1].split('-'),hn[2].split('.').slice(1)))TEST={dominant:DOMK,secondary:SECK};}catch(e){}
/* link cũ (bản 20 câu): #p=% hoặc #r=tên. Vẫn mở được nhưng không hiện số */
try{var hp=!TEST&&/[#&]p=([0-9-]+)/.exec(location.hash);if(hp){var pa=hp[1].split('-');if(pa.length===6){var po=KEYS.slice().sort(function(x,y){return(+pa[KEYS.indexOf(y)]||0)-(+pa[KEYS.indexOf(x)]||0);});setLegacy(po[0],po[1]);TEST={dominant:DOMK,secondary:SECK};}}}catch(e){}
try{var hm=!TEST&&/[#&]r=([a-z-]+)(?:\.([a-z-]+))?/.exec(location.hash);if(hm&&ARCH[hm[1]]){setLegacy(hm[1],ARCH[hm[2]]?hm[2]:undefined);TEST={dominant:hm[1],secondary:SECK};}}catch(e){}
try{if(!TEST){var tr=null;try{tr=JSON.parse(sessionStorage.getItem('aimind_test_result')||'null');}catch(e1){}if(!tr){try{tr=JSON.parse(localStorage.getItem('aimind_test_result')||'null');}catch(e2){}}if(tr&&ARCH[tr.dominant]&&tr.scores){if(tr.version===2){if(setCounts(KEYS.map(function(k){return tr.scores[k];}),tr.top))TEST=tr;}else{setLegacy(tr.dominant,tr.secondary);TEST=tr;}}}}catch(e){}
applyTest();applyState(true);var MGANY=Object.keys(MGDONE).length>0;if(TEST||MGANY){newUser=false;labelDraw();}
var MANH=null;try{var mh=/[#&]manh=(t1|t2|t3|t4|t5|th)\b/.exec(location.hash);if(mh)MANH=mh[1];}catch(e){}
setMode('sky');
/* #den=m3: khách vừa thả đèn ở trang chủ. Đưa thẳng tới chiếc đèn đó, không chặn bằng lời chào (như link từ bài test). Đèn không còn trên máy thì vào như thường. */
var DEN_TOI=null;try{var hd=/[#&]den=(m[0-9]+)\b/.exec(location.hash);if(hd&&lanternById[hd[1]]&&lanternById[hd[1]].mine)DEN_TOI=hd[1];}catch(e){}
/* G2 (11/12): lần đầu vào, chỉ giữ nút Về trang chủ; các nút khác hiện dần sau khi khách đi xong hoặc bỏ qua chuyến đầu */
var DAU_CHO=false;
(function(){var seen=false;try{seen=localStorage.getItem('sky_welcome_v1')==='1';}catch(e){}
 /* 21/12: người mới đặt tên tiểu hành tinh trước khi làm gì khác. Người cũ chưa có tên cũng được hỏi một lần. Link từ bài test thì không chặn. */
 var DT=DEN&&DEN.datTen,canTen=!!DT&&!ownName;
 if(TEST||MANH||DEN_TOI||/tieu-hanh-tinh/.test(location.hash)||(seen&&!canTen))return;
 var wn=$('wName');if(!canTen&&wn)wn.hidden=true;
 if(canTen&&seen){$('wNameLb').textContent=DT.chaoLai;}
 DAU_CHO=true;$('app').classList.add('dau');setTimeout(function(){var w=$('welcome');DAU_CHO=false;w.hidden=false;
  var inp=$('wNameIn'),msg=$('wNameMsg'),gi=-1;
  if(canTen){$('wNameGoi').onclick=function(){gi=(gi+1+Math.floor(Math.random()*(DT.goiY.length-1)))%DT.goiY.length;inp.value=DT.goiY[gi];msg.textContent='';inp.focus();};inp.oninput=function(){msg.textContent='';};
   inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();$('welcomeFree').click();}};if(!MOB)setTimeout(function(){inp.focus();},400);}
  var datTen=function(){if(!canTen)return true;var n=inp.value.trim().replace(/\s+/g,' ');if(!n){msg.textContent=DT.thieu;inp.focus();return false;}
   var v=vetText(n,1);if(v.err){msg.textContent=DT.sai;inp.focus();return false;}ownName=n.slice(0,24);savePlanet();if(LABEL)labelDraw();trk('sky_dat_ten');return true;};
  var seenW=function(){w.hidden=true;try{localStorage.setItem('sky_welcome_v1','1');}catch(e){}};
  $('welcomeGo').onclick=function(){if(!datTen())return;seenW();startChuyenDau();};
  $('welcomeFree').onclick=function(){if(!datTen())return;seenW();if(canTen)toast(DT.daDat.replace('{ten}',ownName));trk('sky_tu_do');};},2200);})();
if(DEN_TOI){setTimeout(function(){try{intro.on=false;cam.rate=.3;showLantern(DEN_TOI,true);}catch(e){}},1800);}
else if(MANH){setTimeout(function(){try{enterPlanet();setTimeout(function(){try{focusLandmark(MANH,true);}catch(e2){}},1200);}catch(e){}},900);}
else if(TEST||/(^|[#&])tieu-hanh-tinh/.test(location.hash)){setTimeout(function(){try{enterPlanet();if(TEST)toast('Bản đồ nội tâm của bạn: '+namedText()+'. Đây là kết quả gợi ý để bạn tự quan sát, không phải kết luận.');}catch(e){}},900);}

function openPlanet(){curL=null;cam.follow=null;$('planetName').value=ownName;/* Rà soát 12/12 điểm 5: chưa có cộng đồng nên ẩn ô "Cho người khác thấy tên", tên chỉ mình bạn thấy */var pp=$('planetPub');pp.checked=false;var pl=pp.closest('label');if(pl)pl.style.display='none';$('planetMsg').textContent='';openPanel('pPlanet');}

$('pPlanet').addEventListener('submit',function(e){e.preventDefault();var n=$('planetName').value.trim(),msg=$('planetMsg');
 if(n){var v=vetText(n,1);if(v.err){msg.textContent='Hãy bỏ số điện thoại, email, đường dẫn hay tên thật khỏi tên tiểu hành tinh.';return;}}
 ownName=n;ownPub=$('planetPub').checked;savePlanet();labelDraw();toast(n?'Đã đặt tên tiểu hành tinh của bạn là “'+n+'”.'+(ownPub?' Người khác sẽ thấy tên này, không thấy danh tính.':' Tên này chỉ mình bạn thấy.'):'Đã xóa tên tiểu hành tinh.');});
/* ---------- loop ---------- */
var tipEl=$('tipEl'),lastT=0,frame=0,slow=0,adapt=!window.__SKY_NOADAPT;
function resize(){W=window.innerWidth;H=window.innerHeight;renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();updateOffsets();}
function onResize(){if(!STOPPED)resize();}window.addEventListener('resize',onResize);resize();
var tmpV=new V3(),hintGone=false,t0ms=performance.now();
function tick(ms){
 if(STOPPED)return;requestAnimationFrame(tick);var t=ms/1000,dt=Math.min(.05,Math.max(0,t-lastT));lastT=t;frame++;if(frame<4||frame%20===0)renderer.shadowMap.needsUpdate=true;
 /* adaptive resolution */
 if(adapt&&frame>30){if(dt>.034)slow++;else slow=Math.max(0,slow-1);if(slow>40&&PR>.8){PR=Math.max(.8,PR-.2);renderer.setPixelRatio(PR);starU.uPR.value=PR;renderer.setSize(W,H,false);slow=0;}}
 starU.uT.value=t;
 if(TH&&TH.active){TH.frame(dt);return;}
 /* intro */
 if(intro.on){intro.t+=dt;if(intro.t>.3&&mode==='sky')cam.gd=HOME_D;if(intro.t>5.5)intro.on=false;}
 if(mode==='planet'&&!cam.follow&&!intro.on&&cam.gd>205)exitPlanet(true);
 /* moves */
 for(var i=moves.length-1;i>=0;i--){var m=moves[i];if(m.t0===null)m.t0=t;var u=clamp((t-m.t0)/m.dur,0,1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,a=1-e;
  m.l.g.position.set(a*a*m.from.x+2*a*e*m.ctrl.x+e*e*m.to.x,a*a*m.from.y+2*a*e*m.ctrl.y+e*e*m.to.y,a*a*m.from.z+2*a*e*m.ctrl.z+e*e*m.to.z);
  if(m.tick)m.tick(u);
  if(u>=1){m.l.base.copy(m.to);m.l.moving=false;moves.splice(i,1);if(m.done)m.done();}}
 /* lanterns */
 var sel=curL;
 lanterns.forEach(function(l){if(l.hidden)return;var p=l.ph,g=l.g;
  if(l.ign<1)l.ign=Math.min(1,l.ign+dt/1.9);
  if(!l.moving&&l.ign>=1){var b=l.base,dd=1+l.dist*.004;g.position.set(b.x+Math.sin(t*.21+p)*1.0*dd,b.y+Math.sin(t*.33+p*1.3)*.8*dd,b.z+Math.cos(t*.19+p)*1.0*dd);}
  else if(!l.moving&&l.ign<1){g.position.set(l.base.x,l.base.y+l.ign*.5,l.base.z);}
  l.dist=g.position.distanceTo(camera.position);var far=l.dist>LOD_FAR;if(far!==l.far){l.far=far;l.det.forEach(function(d){d.visible=!far;});};
  var sc=clamp(l.dist/36,1,7.5)*2.0,isSel=sel===l,ig=l.ign<1?sstep(0,1,l.ign):1;
  sc*=(.55+.45*ig)*(isSel?1.18+.04*Math.sin(t*3):1)*(1+l.pulse*.25);
  g.scale.setScalar(sc);g.rotation.y=t*.12+p;l.inner.rotation.z=Math.sin(t*.5+p)*.08;l.inner.rotation.x=Math.cos(t*.43+p*2)*.06;
  l.strm.forEach(function(s,k){s.rotation.z=Math.sin(t*1.3+p+k)*.14;s.rotation.x=Math.cos(t*1.1+p+k*2)*.12;});
  l.pulse=Math.max(0,l.pulse-dt*.35);
  var fl=1+.05*Math.sin(t*7+p)+.04*Math.sin(t*13.3+p*2),br=(l.glBase+(isSel?.28:0)+l.pulse*.5)*ig;if(l.vis==='review'&&l.mine)br*=.82+.18*Math.sin(t*2.6);
  l.mat.uniforms.uBr.value=Math.min(1.35,br*.9+.2+.0*ig)*fl;l.mat.uniforms.uT.value=t;
  l.halo.material.opacity=Math.min(.7,(.2+.2*l.glBase+(isSel?.18:0)+l.pulse*.3)*ig*fl);l.halo2.material.opacity=.07*ig*(.6+l.glBase*.6)+(isSel?.05:0);
  l.fs.material.opacity=.75*ig*fl;l.fs.scale.setScalar(.62*GLOW_K*(1+(l.ign<1?(1-l.ign)*1.3:0)));l.flameM.scale.set(ig,1.7*ig,ig);});
 /* point light on focus */
 if(sel&&!sel.hidden){lampLight.position.copy(sel.g.position);lampLight.intensity+=((MOB?1.5:2.4)*(sel.ign>=1?1:sel.ign)-lampLight.intensity)*Math.min(1,dt*4);lampLight.distance=Math.max(30,sel.g.scale.x*14);}else lampLight.intensity*=Math.max(0,1-dt*4);
 /* planet mode visibility + inner planet */
 var showOthers=(mode==='sky'||cam.d>105);
 planets.forEach(function(p){if(p!==INNER)p.visible=showOthers;});
 lanterns.forEach(function(l){if(!l.hidden)l.g.visible=showOthers||l.mine;});
 FX.update(t,dt);landTick(t,dt);
 /* planets */
 planets.forEach(function(p){var u=p.userData;if(!u.own&&p.visible){p.position.y=u.by+Math.sin(t*.28+u.ph)*(.4+u.R*.04);p.rotation.y=t*.012+u.ph;}if(u.deb)u.deb.rotation.y=t*.06+u.ph;});
 nebs.forEach(function(n,i){n.material.rotation+=dt*.002*(i%2?1:-1);});if(BODY_TICK)BODY_TICK(t,dt);
 /* camera */
 var idleT=(performance.now()-lastInteract)/1000;
 if(cam.spin&&!REDUCE&&!panelOpen&&!cam.follow&&idleT>4&&!intro.on)cam.gth+=dt*.018;
 updateCamera(dt,t);
 skyMesh.position.copy(camera.position);starFar.position.copy(camera.position);starBand.position.copy(camera.position);
 /* label */
 var od=camera.position.length();LABEL.s.material.opacity=(mode==='sky'?sstep(24,46,od)*.9:0)*((panelOpen==='pCompose'||panelOpen==='pPlanet')?0:1);var ls=od*.05;LABEL.s.scale.set(ls*5.3,ls,1);
 /* hover */
 if(mouse.dirty&&frame%3===0){mouse.dirty=false;if(mouse.x>=0&&!mouse.t&&!downInfo){var h=pickLantern(mouse.x,mouse.y,false);canvas.classList.toggle('hot',!!h);if(h){tipEl.hidden=false;tipEl.textContent=TYPES[h.type].name+(h.mine?' · của bạn':h.real?' · một người ẩn danh':' · đèn mẫu của AIMIND');tipEl.style.left=mouse.x+'px';tipEl.style.top=mouse.y+'px';}else tipEl.hidden=true;}else{tipEl.hidden=true;canvas.classList.remove('hot');}}
 /* hint fade */
 if(!hintGone&&(t>14||(lastInteract>t0ms+400&&t>3)))hintGone=true;$('hint').style.opacity=(hintGone||panelOpen)?0:1;
 renderer.render(scene,camera);}
if(MOB)$('hint').textContent='Kéo để xoay · chụm để phóng to · chạm vào một chiếc đèn để đọc';
updateCount();renderMine();
/* first frames, then reveal */
requestAnimationFrame(function(){performance.mark('vu-tru:first-frame');camera.position.set(0,0,0);requestAnimationFrame(function(t0){performance.mark('vu-tru:second-frame');lastT=t0/1000;lastInteract=performance.now();requestAnimationFrame(tick);setTimeout(function(){$('loader').classList.add('off');setTimeout(buildBodies,700);setTimeout(buildVuon,1100);},150);setTimeout(function(){var l=$('loader');if(l)l.hidden=true;},2000);});});

/* ---------- GĐ1b: Mặt Trời, Trái Đất, Mặt Trăng ---------- */
/* Dựng sau khi người xem đã chạm được (không làm chậm lúc mở). Nội dung thẻ đến từ OPTS.bodies. */
var BODY_TICK=null,BODIES=[],BODY_BY={};
var SUN_DIR=new V3(-78,58,-20).normalize(),SUN_POS=SUN_DIR.clone().multiplyScalar(470);
/* B2: mặt phẳng quỹ đạo nằm nghiêng 35° so với hướng nhìn từ tiểu hành tinh, để các hành tinh trải ra quanh Mặt Trời chứ không che nhau */
var OB_E1=new V3().crossVectors(SUN_DIR,new V3(0,1,0)).normalize(),OB_E2=new V3().crossVectors(OB_E1,SUN_DIR).normalize().multiplyScalar(Math.cos(.61)).addScaledVector(SUN_DIR,-Math.sin(.61)).normalize();
function orbitPos(r,a){return SUN_POS.clone().addScaledVector(OB_E1,r*Math.cos(a)).addScaledVector(OB_E2,r*Math.sin(a));}
/* [id, tên, bán kính quỹ đạo, góc, bán kính hành tinh, màu tạm, ảnh, độ nghiêng trục] */
var HANH_TINH=[['sao-thuy','Sao Thủy',88,2.2,4.5,0x9a8f86,'sao-thuy.jpg',0],['sao-kim','Sao Kim',140,3.0,11,0xe0c48a,'sao-kim.jpg',0],['trai-dat','Trái Đất',198,3.75],
 ['sao-hoa','Sao Hỏa',255,4.45,7,0xc0603a,'sao-hoa.jpg',.44],['sao-moc','Sao Mộc',340,5.2,26,0xc9a77f,'sao-moc.jpg',.05],['sao-tho','Sao Thổ',430,5.95,22,0xd8c08a,'sao-tho.jpg',.47],
 ['sao-thien-vuong','Sao Thiên Vương',510,.4,16,0x9fd6dc,'sao-thien-vuong.jpg',1.7],['sao-hai-vuong','Sao Hải Vương',585,1.15,15.5,0x4f6fd8,'sao-hai-vuong.jpg',.49]];
var EARTH_POS=orbitPos(198,3.75);
/* Quỹ đạo: chu kỳ thật tính bằng năm Trái Đất (NASA); thời gian tăng tốc, 1 năm Trái Đất = QD_NAM giây */
var CHU_KY={'sao-thuy':.2408,'sao-kim':.6152,'trai-dat':1,'sao-hoa':1.8809,'sao-moc':11.862,'sao-tho':29.457,'sao-thien-vuong':84.02,'sao-hai-vuong':164.8};
var QD=OPTS.quyDao||null,QD_NAM=QD?QD.namTraiDatGiay:0;
function qdAngle(a0,P,t){return (REDUCE||!QD_NAM)?a0:a0+Math.PI*2*t/(QD_NAM*P);}
function sphereTex(W2,H2,fn){var c=document.createElement('canvas');c.width=W2;c.height=H2;var x=c.getContext('2d'),im=x.createImageData(W2,H2),d=im.data;
 for(var j=0;j<H2;j++){var lat=(j/(H2-1)-.5)*Math.PI;for(var i=0;i<W2;i++){var lon=i/W2*Math.PI*2,cx=Math.cos(lat)*Math.cos(lon),cy=Math.sin(lat),cz=Math.cos(lat)*Math.sin(lon),col=fn(cx,cy,cz,lat),k=(j*W2+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;}}
 x.putImageData(im,0,0);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function bodyLabel(txt){var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:islTex(txt,'#ffe2a6'),transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false}));sp.renderOrder=8;return sp;}
var ANH='/vu-tru/anh/';
function texLoad(file,cb){new THREE.TextureLoader().load(ANH+file,function(t){if(STOPPED)return;t.encoding=THREE.sRGBEncoding;try{t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());}catch(e){}cb(t);});}
function setMap(mat,file){texLoad(file,function(t){t.encoding=THREE.LinearEncoding;mat.uniforms.map.value=t;mat.uniforms.uHas.value=1;});}
/* Hành tinh được chính Mặt Trời chiếu sáng: mặt hướng về Mặt Trời là ban ngày, mặt kia là ban đêm */
var LIT_V='varying vec2 vUv;varying vec3 vN;varying vec3 vW;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
var LIT_F='precision highp float;uniform sampler2D map;uniform float uHas;uniform vec3 uCol;uniform vec3 uSun;uniform float uRim;uniform float uCloud;varying vec2 vUv;varying vec3 vN;varying vec3 vW;'+
 'void main(){vec3 N=normalize(vN);vec3 L=normalize(uSun-vW);vec3 V=normalize(cameraPosition-vW);float d=dot(N,L);float lit=.06+1.05*smoothstep(-.08,.35,d)*(.55+.45*max(d,0.));'+
 'vec4 tx=texture2D(map,vUv);vec3 base=uHas>.5?tx.rgb:uCol;float fr=pow(1.-clamp(dot(N,V),0.,1.),3.);vec3 c=base*lit+vec3(.32,.58,1.)*fr*uRim*smoothstep(-.2,.4,d);'+
 'if(uCloud>.5){gl_FragColor=vec4(vec3(1.)*lit,uHas*tx.r*.92);}else gl_FragColor=vec4(c,1.);}';
function litMat(col,rim,cloud){return new THREE.ShaderMaterial({uniforms:{map:{value:null},uHas:{value:0},uCol:{value:new THREE.Color(col)},uSun:{value:SUN_POS},uRim:{value:rim||0},uCloud:{value:cloud?1:0}},vertexShader:LIT_V,fragmentShader:LIT_F,transparent:!!cloud,depthWrite:!cloud});}
function buildBodies(){if(STOPPED||!OPTS.bodies||!OPTS.bodies.length||BODIES.length)return;
 var info={};OPTS.bodies.forEach(function(b){info[b.id]=b;});
 function clearSpace(pos,r){planets.forEach(function(p){if(!p.userData.own&&p.position.distanceTo(pos)<p.userData.R+r)p.visible=false;});}
 function add(id,mesh,R,lblOff,ten){var inf=info[id]||(ten?{id:id,ten:ten,chuaCoThe:true}:null);if(!inf)return null;var lb=bodyLabel(inf.ten);lb.scale.set(R*1.25,R*.42,1);var b={id:id,m:mesh,R:R,lb:lb,lo:lblOff,info:inf};scene.add(mesh);scene.add(lb);BODIES.push(b);BODY_BY[id]=b;return b;}
 /* Mặt Trời: nằm đúng hướng nắng đang chiếu lên tiểu hành tinh */
 /* Mặt Trời: ảnh bề mặt thật + lớp plasma chuyển động (nhiễu 3D trong shader), tối dần ở rìa như Mặt Trời thật */
 var SUN_F='precision highp float;uniform sampler2D map;uniform float uHas;uniform float uT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying vec3 vP;'+
  'float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}'+
  'float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}'+
  'float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<'+(LITE?2:(MOB?3:4))+';i++){s+=a*n3(p);p=p*2.07+vec3(1.7,9.2,3.1);a*=.5;}return s;}'+
  'void main(){vec3 p=normalize(vP);float t=uT;vec3 q=p*3.2+vec3(t*.05,-t*.035,t*.04);float w=fb(q+fb(q*1.6+t*.03)*1.4);'+
  'vec2 uv=vUv+vec2(w-.5,(w-.5)*.6)*.012;vec3 tx=uHas>.5?texture2D(map,uv).rgb:vec3(1.,.62,.2);'+
  'float g=fb(p*14.+vec3(0.,t*.12,t*.08));float spot=smoothstep(.70,.80,fb(p*2.4+vec3(7.,t*.01,2.)));'+
  'vec3 c=tx*(.75+.55*w)*(.86+.3*g);c*=1.-.55*spot;c+=vec3(.45,.22,.03)*smoothstep(.55,.8,w);'+
  'vec3 V=normalize(cameraPosition-vW);float mu=clamp(dot(normalize(vN),V),0.,1.);c*=.45+.55*pow(mu,.45);c+=vec3(1.,.45,.08)*pow(1.-mu,3.)*.55;'+
  'gl_FragColor=vec4(c*vec3(1.12,1.,.9),1.);}';
 var sunMat=new THREE.ShaderMaterial({uniforms:{map:{value:null},uHas:{value:0},uT:{value:0}},vertexShader:'varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying vec3 vP;void main(){vUv=uv;vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:SUN_F});
 setMap(sunMat,'mat-troi-1k.jpg');
 var sun=new THREE.Mesh(new THREE.SphereGeometry(40,48,28),sunMat);sun.position.copy(SUN_POS);
 var sg1=glow(0xffc36b,200,.55,true),sg2=glow(0xff9a3c,290,.22,true);sg1.material.fog=false;sg2.material.fog=false;sun.add(sg1);sun.add(sg2);
 clearSpace(SUN_POS,110);add('mat-troi',sun,40,-52);
 /* Trái Đất: biển, lục địa, mây; được nắng chiếu nên có ngày và đêm */
 var earth=new THREE.Mesh(new THREE.SphereGeometry(12,48,32),litMat(0x2f5f9e,.9));earth.position.copy(EARTH_POS);earth.rotation.z=.41;
 /* Ảnh bề mặt thật (Solar System Scope, CC BY 4.0, dựa trên dữ liệu NASA); tải sau khi vũ trụ đã mở */
 setMap(earth.material,(MOB||LITE)?'trai-dat-1k.jpg':'trai-dat-2k.jpg');
 var clouds=null;if(!LITE){clouds=new THREE.Mesh(new THREE.SphereGeometry(12.2,48,32),litMat(0xffffff,0,true));earth.add(clouds);setMap(clouds.material,'may-1k.jpg');}
 var atm=glow(0x6fb4ff,34,.32,true);earth.add(atm);
 function clearOrbit(r,w){var n=Math.ceil(Math.PI*2*r/w);for(var q=0;q<n;q++)clearSpace(orbitPos(r,q/n*Math.PI*2),w);}
 clearSpace(EARTH_POS,70);if(QD_NAM&&!REDUCE)clearOrbit(198,70);add('trai-dat',earth,12,-17);
 /* Mặt Trăng: quay quanh Trái Đất, luôn quay cùng một mặt về phía Trái Đất */
 var moon=new THREE.Mesh(new THREE.SphereGeometry(3.4,32,20),litMat(0x8d8b88,0));setMap(moon.material,'mat-trang-1k.jpg');
 add('mat-trang',moon,3.4,-6);
 var MOON_D=30;
 var PL=[],OM=new THREE.LineBasicMaterial({color:0xffe2a6,transparent:true,opacity:.12,depthWrite:false,fog:false});
 HANH_TINH.forEach(function(h,k){var op=[];for(var q=0;q<160;q++)op.push(orbitPos(h[2],q/160*Math.PI*2));var ol=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(op),OM);ol.renderOrder=-5;scene.add(ol);
  if(h[0]==='trai-dat')return;
  var R=h[4],pos=orbitPos(h[2],h[3]);
  var m=new THREE.Mesh(new THREE.SphereGeometry(R,R>15?48:32,R>15?32:20),litMat(h[5],h[0]==='sao-kim'||h[0]==='sao-hai-vuong'||h[0]==='sao-thien-vuong'?.35:0));m.position.copy(pos);m.rotation.z=h[7];
  if(h[0]==='sao-tho'){var ri=R*1.25,ro=R*2.2,rg=new THREE.RingGeometry(ri,ro,96,1),ps=rg.attributes.position,uv=rg.attributes.uv,tv=new V3();for(var q2=0;q2<ps.count;q2++){tv.fromBufferAttribute(ps,q2);uv.setXY(q2,(tv.length()-ri)/(ro-ri),.5);}
   var rm=new THREE.MeshBasicMaterial({color:0xe8d6b0,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false,fog:false});var ring=new THREE.Mesh(rg,rm);ring.rotation.x=Math.PI/2;m.add(ring);
   texLoad('vanh-sao-tho.png',function(t){rm.map=t;rm.needsUpdate=true;});}
  clearSpace(pos,R*2.4+20);if(QD_NAM&&!REDUCE)clearOrbit(h[2],R*2.4+20);add(h[0],m,R,-R-4,h[1]);PL.push({m:m,sp:.02+.03/(k+1),r:h[2],a0:h[3],P:CHU_KY[h[0]]||1});
  setTimeout(function(){if(!STOPPED)setMap(m.material,h[6]);},1200+k*150);});
 BODY_TICK=function(t){earth.rotation.y=t*.05;if(!REDUCE)sunMat.uniforms.uT.value=t;sun.rotation.y=REDUCE?0:t*.01;if(clouds&&!REDUCE)clouds.rotation.y=t*.012;for(var pi=0;pi<PL.length;pi++){var pp=PL[pi];pp.m.rotation.y=REDUCE?0:t*pp.sp;if(QD_NAM&&!REDUCE)pp.m.position.copy(orbitPos(pp.r,qdAngle(pp.a0,pp.P,t)));}
  if(QD_NAM&&!REDUCE)earth.position.copy(orbitPos(198,qdAngle(3.75,1,t)));
  /* Mặt Trăng: một vòng 27,3 ngày, cùng tỉ lệ tăng tốc */var a=REDUCE?.8:(QD_NAM?t*Math.PI*2/(QD_NAM*27.32/365.25):t*.035);var EP=earth.position;moon.position.set(EP.x+Math.cos(a)*MOON_D,EP.y+Math.sin(a)*MOON_D*.18,EP.z+Math.sin(a)*MOON_D);moon.rotation.y=-a+Math.PI/2;
  for(var i=0;i<BODIES.length;i++){var b=BODIES[i];var dd=b.m.position.distanceTo(camera.position),sc=Math.max(b.R*1.2,dd*.075);b.lb.scale.set(sc,sc*.33,1);b.lb.position.set(b.m.position.x,b.m.position.y-b.R-sc*.25,b.m.position.z);b.lb.material.opacity=sstep(b.R*2.2,b.R*4.5,dd)*(panelOpen==='pBody'?0:1)*(b.id==='mat-trang'?1-sstep(220,300,dd):1);}};
 BODY_TICK(0);renderer.shadowMap.needsUpdate=true;
 try{var gh=/[#&]ghe=([a-z-]+)/.exec(location.hash);if(gh&&BODY_BY[gh[1]]){var w=$('welcome');if(w)w.hidden=true;setTimeout(function(){visitBody(BODY_BY[gh[1]]);},300);}}catch(e){}}
function pickBody(x,y,touch){var best=null,bd=1e9,f=H/(2*Math.tan(camera.fov*Math.PI/360));
 BODIES.forEach(function(b){var s=scr(b.m.position);if(s.z>1||s.z<-1)return;var dist=b.m.position.distanceTo(camera.position),pr=b.R/dist*f,d=Math.hypot(s.x-x,s.y-y);if(d<Math.max(pr*1.1,touch?38:26)&&d<bd){bd=d;best=b;}});return best;}
function visitBody(b){closePanels();if(mode==='planet')setMode('sky');intro.on=false;cam.rate=.3;cam.gd=clamp(b.R*4.6,14,200);cam.gt.copy(b.m.position);
 if(b.id!=='mat-troi'){var sd=SUN_POS.clone().sub(b.m.position).normalize().multiplyScalar(.8).addScaledVector(OB_E1,.5).add(new V3(0,.25,0)).normalize();var nth=Math.atan2(sd.x,sd.z);while(nth-cam.th>Math.PI)nth-=Math.PI*2;while(nth-cam.th<-Math.PI)nth+=Math.PI*2;cam.gth=nth;cam.gph=clamp(Math.acos(sd.y),.35,2.6);} /* nhìn từ phía có nắng: thấy rõ mặt ban ngày */
 cam.follow=b.id!=='mat-troi'?{g:b.m,body:true}:null;interact();trk('sky_body_'+b.id);
 setTimeout(function(){if(b.info.chuaCoThe)toast(b.info.ten+'. Kích thước đã được phóng to để dễ nhìn.');else showBody(b.id);if(b.id==='mat-trang')cam.follow={g:b.m,body:true};},REDUCE?100:1100);}
var SO_KEY='vu_tru_so_v1';
function readNotes(){try{var a=JSON.parse(localStorage.getItem(SO_KEY)||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}}
function writeNotes(a){try{localStorage.setItem(SO_KEY,JSON.stringify(a.slice(0,50)));return true;}catch(e){return false;}}
function noteForm(bodyId,after){var f=mk('form','');f.autocomplete='off';var ta=document.createElement('textarea');ta.maxLength=140;ta.rows=3;ta.placeholder='Một dòng cho riêng bạn (tối đa 140 ký tự)';ta.setAttribute('aria-label','Điều bạn muốn ghi lại');f.appendChild(ta);
 f.appendChild(mk('p','how','Chỉ lưu trên máy này, không gửi đi đâu. Đừng ghi tên thật, số điện thoại hay email.'));var r=mk('div','row'),bt=mk('button','btn primary sm','Ghi lên tiểu hành tinh');bt.type='submit';r.appendChild(bt);f.appendChild(r);
 f.addEventListener('submit',function(e){e.preventDefault();var v=nfc(ta.value).replace(/\s+/g,' ').trim().slice(0,140);if(!v){ta.focus();return;}var a=readNotes();a.unshift({t:v,b:bodyId||null,at:Date.now()});if(writeNotes(a)){trk('sky_note_saved');ta.value='';if(after)after();toast('Đã ghi lên tiểu hành tinh của bạn.');}else toast('Trình duyệt này chưa cho lưu. Bạn thử tắt chế độ ẩn danh nhé.');});return f;}
/* Thẻ thiên thể có 3 lớp, người xem tự chọn đi sâu tới đâu: 1 Khám phá, 2 Hiểu sâu, 3 Chiêm nghiệm */
var NOTE_ART='Các liên hệ giữa thiên thể và thế giới nội tâm trong AIMIND là biểu tượng nghệ thuật, không phải chiêm tinh học hay những khẳng định về ảnh hưởng của thiên thể đối với tâm lý con người.';
var NOTE_SCALE='Trong vũ trụ này, kích thước và khoảng cách của các thiên thể đã được điều chỉnh để dễ ngắm. Ngoài đời, chúng xa nhau hơn rất nhiều.';
function setBodyMini(on){BODY_MINI=!!on;var pb=$('pBody');if(!pb)return;pb.classList.toggle('mini',BODY_MINI);var mt=$('bodyMini');if(mt){mt.textContent=BODY_MINI?'▴':'▾';mt.setAttribute('aria-label',BODY_MINI?'Mở rộng thẻ':'Thu gọn thẻ');mt.setAttribute('aria-expanded',BODY_MINI?'false':'true');}updateOffsets();}
function showBody(id,lop){var b=BODY_BY[id];if(!b)return;var d=b.info;if(lop===3&&!d.anDu)lop=2;var box=$('bodyView');box.innerHTML='';if(!lop)setBodyMini(false);lop=lop||1;box.onclick=function(e){if(BODY_MINI&&!(e.target&&e.target.id==='bodyMini')){setBodyMini(false);}};
 var pb0=$('pBody');if(pb0&&!$('bodyMini')){var mt=mk('button','x mini-t','▾');mt.id='bodyMini';mt.type='button';mt.addEventListener('click',function(){setBodyMini(!BODY_MINI);});pb0.insertBefore(mt,pb0.firstChild);setBodyMini(BODY_MINI);}
 function go(n){return function(){trk('sky_layer_'+n);showBody(id,n);var pb=$('pBody');if(pb)pb.scrollTop=0;};}
 function layerBtn(n,t,sub){var bt=mk('button','btn lay');bt.type='button';bt.appendChild(mk('b','',t));bt.appendChild(mk('small','',sub));bt.addEventListener('click',go(n));return bt;}
 function srcLine(list){var src=mk('p','src','Nguồn: ');var seen={};list.forEach(function(n){if(!n||seen[n.url])return;seen[n.url]=1;if(src.childNodes.length>1)src.appendChild(document.createTextNode(' · '));var sa=document.createElement('a');sa.href=n.url;sa.target='_blank';sa.rel='noopener';sa.textContent=n.ten;src.appendChild(sa);});return src;}
 if(lop>1){var bk=mk('button','back','‹ '+d.ten);bk.type='button';bk.addEventListener('click',go(1));box.appendChild(bk);}
 else{var bg=mk('span','badge',d.ten);bg.style.background='#ffd27a';box.appendChild(bg);}
 var lays=mk('div','layers');
 if(lop===1){box.appendChild(mk('h2','',d.cauHoi));box.appendChild(mk('p','fact',d.suThat));box.appendChild(srcLine([d.nguon]));
   if(id==='trai-dat'){var lx=mk('button','btn lay lx-in');lx.type='button';lx.appendChild(mk('b','','Lùi ra xa →'));lx.appendChild(mk('small','','Trái Đất nhỏ bé đến đâu giữa vũ trụ?'));lx.addEventListener('click',function(){startLuiRaXa();});box.appendChild(lx);}
   if(OPTS.doiGoc&&(id==='trai-dat'||id==='mat-trang')){var dgb=mk('button','btn lay lx-in');dgb.type='button';dgb.appendChild(mk('b','',OPTS.doiGoc.nut));dgb.appendChild(mk('small','',OPTS.doiGoc.nutPhu));dgb.addEventListener('click',function(){startDoiGocNhin();});box.appendChild(dgb);}
  lays.appendChild(layerBtn(2,'Hiểu sâu hơn','Khoa học, nguồn gốc và hiện tượng liên quan'));if(d.anDu)lays.appendChild(layerBtn(3,'Từ vũ trụ, nhìn về mình','Liên hệ với đời sống, tự hỏi và ghi lại'));box.appendChild(lays);}
 else if(lop===2){box.appendChild(mk('h2','','Hiểu sâu'));box.appendChild(mk('p','fact',d.suThatSau||d.suThat));(d.hieuSau||[]).forEach(function(t){box.appendChild(mk('p','fact',t));});
  box.appendChild(srcLine([d.nguon,d.nguonSau]));box.appendChild(mk('p','lbl2 note-scale',NOTE_SCALE));if(d.anDu){lays.appendChild(layerBtn(3,'Từ vũ trụ, nhìn về mình','Liên hệ với đời sống, tự hỏi và ghi lại'));box.appendChild(lays);}}
 else{box.appendChild(mk('h2','','Từ vũ trụ, nhìn về mình'));box.appendChild(mk('p','lbl2',NOTE_ART));
  var mr=mk('div','mirror');mr.appendChild(mk('p','',d.anDu));mr.appendChild(mk('p','q',d.tuSoi));box.appendChild(mr);if(d.loiAm)box.appendChild(mk('p','warm',d.loiAm));
  var wr=mk('div','');var tg=mk('button','btn sm','Ghi lại một dòng cho mình');tg.type='button';tg.addEventListener('click',function(){tg.remove();wr.appendChild(noteForm(id,function(){wr.innerHTML='';wr.appendChild(mk('p','how','Dòng này đã nằm trên tiểu hành tinh của bạn.'));}));var t2=wr.querySelector('textarea');if(t2)t2.focus();});
  wr.style.marginTop='12px';wr.appendChild(tg);box.appendChild(wr);
  if(d.baiDoc){var rm=mk('div','readmore');rm.appendChild(mk('h3','','Đọc tiếp'));var a=document.createElement('a');a.href=SITE+'/kien-thuc/bai-viet/'+d.baiDoc.slug;a.target='_blank';a.rel='noopener';a.textContent=d.baiDoc.tieuDe;a.addEventListener('click',function(){trk('sky_read_more');});rm.appendChild(a);box.appendChild(rm);}}
 var hm=mk('div','row');var bh=mk('button','btn sm ghost','Về tiểu hành tinh của tôi');bh.type='button';bh.addEventListener('click',function(){closePanels();cam.follow=null;setMode('sky');enterPlanet();});hm.appendChild(bh);box.appendChild(hm);
 if(panelOpen!=='pBody')openPanel('pBody');}
function renderNotes(){var box=$('helloNotes');box.innerHTML='';var a=readNotes();
 box.appendChild(noteForm(null,renderNotes));
 if(!a.length)return;var w=mk('div','notes');w.appendChild(mk('h3','','Những dòng bạn đã ghi'));
 a.forEach(function(n,i){var row=mk('div','note'),sp=mk('span','',n.t);var nm=n.b&&BODY_BY[n.b]?BODY_BY[n.b].info.ten:'';try{sp.appendChild(mk('small','',(nm?'Ghi khi ghé '+nm+' · ':'')+new Date(n.at).toLocaleDateString('vi-VN')));}catch(e){}
  var x=mk('button','','×');x.type='button';x.setAttribute('aria-label','Xoá dòng này');x.addEventListener('click',function(){var b=readNotes();b.splice(i,1);writeNotes(b);renderNotes();});row.appendChild(sp);row.appendChild(x);w.appendChild(row);});box.appendChild(w);}
function openHello(){var c=OPTS.chao;if(!c||(CD&&CD.active))return;$('helloTitle').textContent=c.tieuDe;$('helloText').textContent=c.than;$('helloWarm').textContent=c.am||'';$('helloHint').textContent=BODIES.length?c.goiY:'';renderNotes();openPanel('pHello');trk('sky_hello');}
(function(){function wire(id,key,val){var el=$(id);if(!el)return;el.checked=val;el.addEventListener('change',function(){try{localStorage.setItem(key,el.checked?'1':'0');}catch(e){}trk('sky_opt_'+key+'_'+(el.checked?'on':'off'));setTimeout(function(){location.reload();},250);});}
 wire('optCalm','vu_tru_it_dong',OPT_CALM);wire('optGap','vu_tru_gap',(function(){try{return localStorage.getItem('vu_tru_gap')!=='0';}catch(e){return true;}})());wire('optLite','vu_tru_nhe',LITE);})();
/* ---------- Đi tới, vị trí hiện tại, gợi ý (nhóm CLARITY) ---------- */
var GO_IMG='/vu-tru/anh/di-toi/',PLACE=null;
function solarView(){closePanels();if(mode==='planet')setMode('sky');intro.on=false;cam.follow=null;cam.rate=.3;cam.gt.copy(SUN_POS);var v=new V3(0,6,0).sub(SUN_POS).normalize();v.y+=.35;v.normalize();cam.gth=wrapTo(cam.th,Math.atan2(v.x,v.z));cam.gph=clamp(Math.acos(v.y),.35,2.6);cam.gd=MOB?1250:1000;interact();}
function skyView(){closePanels();if(mode==='planet'){exitPlanet();return;}intro.on=false;cam.follow=null;cam.rate=.3;cam.gt.set(0,6,0);cam.gd=HOME_D;cam.gph=1.36;interact();}
function nearBody(){var best=null;BODIES.forEach(function(b){if(cam.gt.distanceTo(b.m.position)<b.R*1.6&&cam.gd<Math.max(b.R*10,60))best=b;});return best;}
function curPlace(){if(mode==='planet')return 'planet';if(BODIES.length&&(nearBody()||cam.gt.distanceTo(SUN_POS)<120))return 'solar';return 'sky';}
function updPlace(){if(TH&&TH.active)return;var p=curPlace(),b=p==='solar'?nearBody():null,key=p+(b?':'+b.id:'');if(key===PLACE)return;PLACE=key;
 var h=$('brandH');h.textContent=p==='planet'?'Tiểu hành tinh của tôi':p==='solar'?(b?b.info.ten:'Hệ Mặt Trời'):'Khoảng trời chung';h.setAttribute('aria-label','Bạn đang ở: '+h.textContent);updateCount();}
var _uc2=updateCount;updateCount=function(){if(PLACE&&PLACE.indexOf('solar')===0)$('count').textContent=PLACE==='solar'?(QD_NAM&&!REDUCE?QD.chuTongQuan:'Chạm vào một thiên thể để khám phá'):(QD_NAM&&!REDUCE?QD.chuGan:'Hệ Mặt Trời');else _uc2();};
setInterval(function(){if(!STOPPED)updPlace();},400);
/* nút "Về góc nhìn ban đầu": về góc nhìn chuẩn của nơi đang đứng */
(function(){var b=$('btnHome'),nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);nb.addEventListener('click',function(){var p=curPlace();if(p==='planet'){closePanels();camHomePlanet();interact();}else if(p==='solar')solarView();else skyView();trk('sky_reset_view');});})();
var GO=[
 {id:'planet',ten:'Tiểu hành tinh của tôi',mo:'Trở về thế giới của mình',img:'tieu-hanh-tinh.jpg',go:function(){if(mode==='planet')camHomePlanet();else enterPlanet();}},
 {id:'sky',ten:'Khoảng trời chung',mo:'Ngắm những chiếc đèn đang bay',img:'khoang-troi-chung.jpg',go:skyView},
 {id:'solar',ten:'Hệ Mặt Trời',mo:'Khám phá những điều chưa biết',img:'he-mat-troi.jpg',go:solarView,need:function(){return BODIES.length>0;}},
 {id:'vh',ten:(OPTS.vong?OPTS.vong.chu.nut:''),mo:(OPTS.vong?OPTS.vong.chu.moTa:''),img:'he-mat-troi.jpg',go:function(){startVong();},need:function(){return !!OPTS.vong&&BODIES.length>0;}},
 {id:'lx',ten:'Lùi ra xa',mo:'Nhìn thế giới từ một góc nhìn khác',img:'lui-ra-xa.jpg',go:function(){startLuiRaXa();}},
 {id:'th',ten:'Du hành Tinh hà',mo:'Thưởng ngoạn dòng sông sao',img:'tinh-ha.jpg',go:function(){startTinhHa();}}];
function renderGo(){updPlace();var p=curPlace();$('goNow').textContent='Bạn đang ở: '+$('brandH').textContent;var L=$('goList');L.innerHTML='';
 GO.forEach(function(g){if(g.need&&!g.need())return;var bt=mk('button','go-it');bt.type='button';var im=document.createElement('img');im.src=GO_IMG+g.img;im.alt='';im.width=46;im.height=46;bt.appendChild(im);
  var tx=mk('span','tx');tx.appendChild(mk('b','',g.ten));tx.appendChild(mk('small','',g.mo));bt.appendChild(tx);
  if(g.id===p){bt.appendChild(mk('span','now','Hiện tại'));bt.setAttribute('aria-current','location');}
  bt.addEventListener('click',function(){trk('sky_go_'+g.id);closePanels();g.go();});L.appendChild(bt);});}
$('btnGo').addEventListener('click',function(){if(panelOpen==='pGo'){closePanels();return;}tipDone(2);renderGo();openPanel('pGo');setTimeout(function(){var f=$('goList').querySelector('button');if(f)try{f.focus({preventScroll:true});}catch(e){}},60);});
/* ba gợi ý, mỗi lúc một cái, bỏ qua được, không hiện lại khi đã làm */
var TIPS=['Kéo để nhìn quanh','Chạm vào một hành tinh để khám phá','Bấm “Đi tới” để chọn nơi bạn muốn đến'],tipStage=0,tipWait=performance.now()+2500;
try{tipStage=+localStorage.getItem('vu_tru_goi_y')||0;}catch(e){}
function tipDone(n){if(tipStage!==n)return;tipStage=n+1;try{localStorage.setItem('vu_tru_goi_y',String(tipStage));}catch(e){}$('tipBox').hidden=true;tipWait=performance.now();}
$('tipX').addEventListener('click',function(){tipDone(tipStage);});
(function(){var c=$('gl'),d=null;c.addEventListener('pointerdown',function(e){d={x:e.clientX,y:e.clientY};});c.addEventListener('pointermove',function(e){if(d&&Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>14){tipDone(0);d=null;}});window.addEventListener('pointerup',function(){d=null;});})();
var _vb=visitBody;visitBody=function(b){tipDone(1);_vb(b);};
setInterval(function(){var box=$('tipBox');if(STOPPED)return;if(tipStage>=TIPS.length){box.hidden=true;$('hint').style.visibility='';return;}
 $('hint').style.visibility='hidden';if(tipStage===1&&!BODIES.length){tipDone(1);return;}
 var w=$('welcome'),busy=!!panelOpen||(TH&&TH.active)||thBusy||(CD&&CD.active)||(w&&!w.hidden)||performance.now()-tipWait<1800;
 if(busy){box.hidden=true;return;}$('tipTx').textContent=TIPS[tipStage];box.hidden=false;},400);
/* ---------- Chuyến du hành đầu tiên (U-04 màn chào + U-07), mã riêng ở chuyen-dau.js ---------- */
var CD=null,cdBusy=false,cdDrag=false;
(function(){var c=$('gl'),d=null;c.addEventListener('pointerdown',function(e){d={x:e.clientX,y:e.clientY};});c.addEventListener('pointermove',function(e){if(d&&Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>14){cdDrag=true;d=null;}});window.addEventListener('pointerup',function(){d=null;});})();
/* 14/12: chọn chiếc đèn và chỗ đặt máy quay sao cho máy quay nằm ngoài mọi tiểu hành tinh (kể cả tiểu hành tinh của mình, bán kính 29)
   và không có tiểu hành tinh nào chắn giữa máy quay và đèn. Trước đây máy quay có lúc nằm sát mép đá, trên điện thoại cả màn hình chỉ còn một mảng tím. */
function cdLanternView(){var c=[];lanterns.forEach(function(l){if(l.hidden||l.mine)return;var dd=l.g.position.length();if(dd>26)c.push({l:l,dd:dd});});c.sort(function(a,b){return a.dd-b.dd;});
 var cp=new V3(),seg=new V3(),q=new V3();
 function clear(lp,d,th,ph){var sp=Math.sin(ph);cp.set(lp.x+d*sp*Math.sin(th),lp.y+d*Math.cos(ph),lp.z+d*sp*Math.cos(th));
  for(var i=0;i<planets.length;i++){var pl=planets[i],R=pl.userData.R||0;if(pl.position.distanceTo(cp)<R*1.3+4)return false;
   seg.copy(lp).sub(cp);var len=seg.length();seg.normalize();var t=clamp(q.copy(pl.position).sub(cp).dot(seg),0,len);q.copy(cp).addScaledVector(seg,t);if(q.distanceTo(pl.position)<R*1.1+1)return false;}return true;}
 for(var k=0;k<c.length&&k<8;k++){var lp=c[k].l.g.position,base=Math.atan2(-lp.x,-lp.z);
  var tries=[[0,1.72],[.7,1.72],[-.7,1.72],[1.4,1.6],[-1.4,1.6],[Math.PI,1.5]];
  for(var j=0;j<tries.length;j++){for(var dd=14;dd>=10;dd-=4){if(clear(lp,dd,base+tries[j][0],tries[j][1]))return {l:c[k].l,d:dd,th:base+tries[j][0],ph:tries[j][1]};}}}
 var f=cdLantern();if(!f)return null;var p=f.g.position;return {l:f,d:14,th:Math.atan2(p.x,p.z),ph:1.5};}
function cdLantern(){var best=null,bd=1e9;lanterns.forEach(function(l){if(l.hidden||l.mine)return;var dd=l.g.position.length();if(dd>26&&dd<bd){bd=dd;best=l;}});return best;}
function cdGo(n){closePanels();intro.on=false;cam.spin=false;
 if(n===0){cdDrag=false;if(mode==='planet')camHomePlanet();else enterPlanet();}
 else if(n===1){if(mode==='planet')setMode('sky');var v=cdLanternView();cam.rate=.3;if(v){focusLantern(v.l,v.d);cam.gth=wrapTo(cam.th,v.th);cam.gph=v.ph;}/* G5: nhìn từ phía trong ra và hơi ngước lên, đèn nổi trên nền trời sao thay vì bị các đảo đá che */else{cam.gt.set(0,6,0);cam.gd=HOME_D;cam.gph=1.36;}}
 else if(n===2){if(mode==='planet')setMode('sky');var e=BODY_BY['trai-dat'];cam.follow=e?{g:e.m,body:true}:null;cam.rate=.3;
  if(e){cam.gt.copy(e.m.position);cam.gd=e.R*(MOB?9:7);var sd=SUN_POS.clone().sub(e.m.position).normalize().multiplyScalar(.8).addScaledVector(OB_E1,.5).add(new V3(0,.25,0)).normalize();cam.gth=wrapTo(cam.th,Math.atan2(sd.x,sd.z));cam.gph=clamp(Math.acos(sd.y),.35,2.6);}
  else{cam.gt.set(0,6,0);cam.gd=HOME_D;}}
 else{if(mode==='planet')setMode('sky');cam.follow=null;cam.rate=.22;cam.gt.set(0,6,0);cam.gd=MOB?520:440;cam.gph=.85;}/* G5: nhìn từ trên cao, toàn cảnh không bị một tiểu hành tinh gần che */
 interact();}
function startChuyenDau(){if(cdBusy||(CD&&CD.active)||thBusy||(TH&&TH.active))return;cdBusy=true;trk('sky_cd_bat_dau');
 var w=$('welcome');if(w)w.hidden=true;
 import('./chuyen-dau').then(function(m){cdBusy=false;if(!CD)CD=m.createChuyenDau({REDUCE:REDUCE,trk:trk,go:cdGo,
   done:function(n){if(n===0)return cdDrag;if(n===1)return panelOpen==='pLantern';if(n===2)return panelOpen==='pBody'||!BODY_BY['trai-dat'];return false;},
   panelOpen:function(){return panelOpen;},startTinhHa:startTinhHa,lui:function(){startLuiRaXa();},luiLabel:DEN?DEN.luiChuyenDau:'',chu:DEN?DEN.chuyenDau:null,end:function(){closePanels();skyView();}});
  CD.start();}).catch(function(){cdBusy=false;toast('Chưa tải được chuyến du hành. Bạn thử lại sau nhé.');});}
setInterval(function(){if(STOPPED)return;var w=$('welcome'),on=DAU_CHO||(w&&!w.hidden)||!!(CD&&CD.active)||cdBusy||!!(VH&&VH.active)||vhBusy;$('app').classList.toggle('dau',on);},300);
/* ---------- Một vòng Hệ Mặt Trời (Hằng duyệt 11/12/2026), mã riêng ở vong-he-mat-troi.js, chữ ở OPTS.vong ---------- */
var VONG=OPTS.vong||null,VH=null,vhBusy=false;
function vhGo(n){closePanels();intro.on=false;cam.spin=false;var ids=VONG.diem;
 if(n>=ids.length){solarView();return;}
 var b=BODY_BY[ids[n]];if(!b)return;if(mode==='planet')setMode('sky');cam.follow=b.id!=='mat-troi'?{g:b.m,body:true}:null;cam.rate=.3;cam.gt.copy(b.m.position);cam.gd=clamp(b.R*4.6,14,200)*(MOB?1.9:1.5);
 var sd=b.id==='mat-troi'?new V3(0,6,0).sub(SUN_POS).normalize().add(new V3(0,.35,0)).normalize():SUN_POS.clone().sub(b.m.position).normalize().multiplyScalar(.8).addScaledVector(OB_E1,.5).add(new V3(0,.25,0)).normalize();
 cam.gth=wrapTo(cam.th,Math.atan2(sd.x,sd.z));cam.gph=clamp(Math.acos(sd.y),.35,2.6);interact();}
function startVong(){if(!VONG||!BODIES.length||vhBusy||(VH&&VH.active)||(CD&&CD.active)||cdBusy||thBusy||(TH&&TH.active))return;vhBusy=true;trk('sky_vh_bat_dau');
 var diem=VONG.diem.filter(function(id){return BODY_BY[id]&&BODY_BY[id].info&&BODY_BY[id].info.cauHoi;}).map(function(id){var inf=BODY_BY[id].info;return {id:id,ten:inf.ten,loi:inf.cauHoi};});
 import('./vong-he-mat-troi').then(function(m){vhBusy=false;if(VH)VH.dispose();VH=m.createVongHMT({REDUCE:REDUCE,trk:trk,chu:VONG.chu,diem:diem,go:vhGo,
   done:function(n){return panelOpen==='pBody';},panelOpen:function(){return panelOpen;},lui:function(){startLuiRaXa();},end:function(){closePanels();}});
  VH.start();}).catch(function(){vhBusy=false;toast('Chưa tải được chuyến đi. Bạn thử lại sau nhé.');});}
(function(){var g=$('btnVhGuide'),pb=$('btnVh');if(!VONG){if(g)g.hidden=true;if(pb)pb.hidden=true;return;}
 if(g)g.addEventListener('click',function(){closePanels();startVong();});
 if(pb)pb.addEventListener('click',function(){startVong();});
 setInterval(function(){if(STOPPED)return;if(g)g.hidden=!BODIES.length;if(!pb)return;var tb=$('tipBox'),show=BODIES.length>0&&PLACE==='solar'&&!panelOpen&&!(VH&&VH.active)&&!vhBusy&&!(TH&&TH.active)&&!thBusy&&!(CD&&CD.active)&&(!tb||tb.hidden)&&!$('app').classList.contains('dau');pb.hidden=!show;},400);})();
/* 14/12: nút ở lời chào gọi là "Chuyến đầu tiên" để không trùng tên với "Đi một vòng Hệ Mặt Trời" */
(function(){var g=$('welcomeGo');if(g&&DEN&&DEN.chuyenDau&&g.firstChild&&g.firstChild.nodeType===3)g.firstChild.nodeValue=DEN.chuyenDau.nutLoiChao;})();
(function(){var b=$('btnCdAgain');if(b)b.addEventListener('click',function(){closePanels();startChuyenDau();});})();
/* F5 (Hằng duyệt 11/12/2026): đứng yên khoảng 30 giây lúc tự do khám phá thì gợi ý nhẹ một lần */
(function(){if(!DEN||!DEN.goiY||!VONG)return;var t0=0,done=false,iv=setInterval(function(){if(STOPPED||done){clearInterval(iv);return;}
 var w=$('welcome'),now=performance.now(),ok=mode==='sky'&&!panelOpen&&BODIES.length>0&&!(w&&!w.hidden)&&!$('app').classList.contains('dau')&&!(CD&&CD.active)&&!cdBusy&&!(VH&&VH.active)&&!vhBusy&&!(TH&&TH.active)&&!thBusy&&!(GG&&GG.active())&&$('skyToast').hidden;
 if(!ok){t0=0;return;}if(!t0)t0=now;if(now-Math.max(t0,lastInteract)>DEN.goiY.giay*1000){done=true;clearInterval(iv);trk('sky_goi_y_dung_yen');toast(DEN.goiY.loi,function(){startVong();});}},1000);})();
/* ---------- Vườn giữa (B++, chị Hằng duyệt 11/12/2026). Dựng sau khi đã chạm được, nội dung chữ từ OPTS.vuon ---------- */
var VG=null,VG_BUSY=false,VUON=OPTS.vuon||null,VG_KEY='vu_tru_vuon_v1';
function vuonState(){var d=VUON.macDinh,s=null;try{s=JSON.parse(localStorage.getItem(VG_KEY)||'null');}catch(e){}
 var mau=(s&&s.mau)||d.mau,mon=(s&&Array.isArray(s.mon))?s.mon:d.mon;
 var m=VUON.mau.filter(function(x){return x.id===mau;})[0]||VUON.mau[0];
 mon=mon.filter(function(id,i,a){return a.indexOf(id)===i&&VUON.mon.some(function(x){return x.id===id;});}).slice(0,VUON.toiDa);
 return {mau:m.id,hex:m.hex,mon:mon};}
function applyVuon(){if(!VG)return;var s=vuonState();VG.set({ground:parseInt(s.hex.slice(1),16),items:s.mon});}
function buildVuon(cb){if(STOPPED||!VUON||!INNER)return;if(VG){if(cb)cb();return;}if(VG_BUSY)return;VG_BUSY=true;
 import('./vuon-giua').then(function(m){VG_BUSY=false;if(STOPPED||VG)return;try{VG=m.createVuon(THREE,{REDUCE:REDUCE,LITE:LITE});INNER.add(VG.root);applyVuon();FX.list.push(function(t){if(VG)VG.frame(t);});}catch(e){VG=null;}if(cb)cb();}).catch(function(){VG_BUSY=false;});}
function renderVuon(){var v=$('vuonView');if(!v||!VUON)return;v.innerHTML='';var c=VUON.chu,s=vuonState();
 v.appendChild(mk('h2','',c.tieuDe));v.appendChild(mk('p','how',c.moTa));
 v.appendChild(mk('h3','',c.mauDat));var sw=mk('div','vg-sw');
 VUON.mau.forEach(function(m){var on=m.id===s.mau,b=mk('button','vg-c'+(on?' on':''));b.type='button';b.style.setProperty('--c',m.hex);b.setAttribute('aria-pressed',on?'true':'false');b.appendChild(mk('i',''));b.appendChild(mk('span','',m.ten));
  b.addEventListener('click',function(){saveVuon({mau:m.id,mon:s.mon});});sw.appendChild(b);});v.appendChild(sw);
 v.appendChild(mk('h3','',c.chonMon+' ('+c.daChon+' '+s.mon.length+')'));var ch=mk('div','vg-ch');
 VUON.mon.forEach(function(m){var on=s.mon.indexOf(m.id)>=0,b=mk('button','vg-m'+(on?' on':''),(on?'✓ ':'')+m.ten);b.type='button';b.setAttribute('aria-pressed',on?'true':'false');if(!on&&s.mon.length>=VUON.toiDa)b.disabled=true;
  b.addEventListener('click',function(){var mon=s.mon.slice(),i=mon.indexOf(m.id);if(i>=0)mon.splice(i,1);else if(mon.length<VUON.toiDa)mon.push(m.id);saveVuon({mau:s.mau,mon:mon});});ch.appendChild(b);});v.appendChild(ch);
 v.appendChild(mk('p','how',c.thuTu));v.appendChild(mk('p','how',c.ghiChu));
 var row=mk('div','vg-row'),r=mk('button','vg-reset',c.datLai),x=mk('button','vg-done',c.xong);r.type=x.type='button';
 r.addEventListener('click',function(){try{localStorage.removeItem(VG_KEY);}catch(e){}applyVuon();renderVuon();trk('sky_vuon_dat_lai');});x.addEventListener('click',function(){closePanels();});
 row.appendChild(r);row.appendChild(x);v.appendChild(row);}
function saveVuon(o){try{localStorage.setItem(VG_KEY,JSON.stringify({mau:o.mau,mon:o.mon}));}catch(e){}applyVuon();renderVuon();trk('sky_vuon_doi');}
function openVuon(){if(!VUON)return;var go=function(){buildVuon(function(){renderVuon();openPanel('pVuon');cam.follow=null;cam.gt.set(0,MOB?1.4:2.2,0);cam.gd=MOB?24:15;cam.gph=MOB?.92:.95;trk('sky_vuon_mo');});};
 if(mode!=='planet'){enterPlanet();setTimeout(go,700);}else go();}
(function(){if(!VUON)return;['btnVuonHello','btnVuonGuide'].forEach(function(id){var b=$(id);if(!b)return;b.textContent=nfc(VUON.chu.nut);b.hidden=false;b.addEventListener('click',function(){closePanels();openVuon();});});})();
/* ---------- Trải nghiệm 03: Cuộc gặp tình cờ, mã riêng ở gap-go.js (chỉ tải khi tới lúc gặp) ---------- */
var GG=null,GG_DONE=false,GG_ROAM=0,GAP=OPTS.gap||null,GAP_ON=true;
try{GAP_ON=localStorage.getItem('vu_tru_gap')!=='0';GG_DONE=sessionStorage.getItem('vu_tru_gap_da')==='1';}catch(e){}
if(!GAP){var _og=$('optGap');if(_og&&_og.parentNode)_og.parentNode.hidden=true;}
var GG_AT=GAP?GAP.nhip.choGiay+Math.random()*GAP.nhip.themNgauNhienGiay:0;
function ggBusy(){var w=$('welcome');return !!panelOpen||!!(TH&&TH.active)||thBusy||!!(CD&&CD.active)||cdBusy||!!(VH&&VH.active)||vhBusy||(w&&!w.hidden)||document.hidden;}
function ggStart(){GG_DONE=true;try{sessionStorage.setItem('vu_tru_gap_da','1');}catch(e){}
 /* thuyền chỉ ghé khi người xem đang ở gần vườn giữa, để thấy rõ chiếc thuyền */
 var kind=(mode==='planet'&&VG&&cam.d<34)?'thuyen':'sao';
 import('./gap-go').then(function(m){if(STOPPED||ggBusy())return;
  if(!GG){GG=m.createGapGo(THREE,{data:GAP,REDUCE:REDUCE,scene:scene,camera:camera,scr:scr,mk:mk,trk:trk,openPanel:openPanel,closePanels:closePanels,panelOpen:function(){return panelOpen;},view:function(){return $('gapView');},vuon:function(){return VG;}});
   var lt=performance.now();FX.list.push(function(){var n=performance.now(),d=Math.min(.1,(n-lt)/1000);lt=n;if(GG)GG.frame(d);});}
  GG.start(kind);}).catch(function(){});}
if(GAP&&GAP_ON)setInterval(function(){if(STOPPED)return;
 if(GG&&GG.active()&&((TH&&TH.active)||(CD&&CD.active)||(VH&&VH.active))){GG.stop();return;}
 if(GG_DONE)return;if(ggBusy())return;GG_ROAM+=1;if(GG_ROAM>=GG_AT)ggStart();},1000);
(function(){if(!QD_NAM||REDUCE)return;var g=$('pGuide');if(!g)return;var opt=$('optCalm');var h=opt&&opt.closest('label');var p=mk('p','how',QD.huongDan);if(h&&h.previousElementSibling)h.parentNode.insertBefore(p,h.previousElementSibling);else g.appendChild(p);})();
window.__sky={startDoiGocNhin:function(){startDoiGocNhin();},startVong:function(){startVong();},vong:function(){return VH;},gapGo:function(){return GG;},startGap:function(k){GG_DONE=false;GG_ROAM=GG_AT;if(k==='thuyen'&&mode!=='planet')return;ggStart();},openVuon:function(){openVuon();},vuon:function(){return VG;},chuyenDau:function(){return CD;},startChuyenDau:function(){startChuyenDau();},curPlace:function(){return curPlace();},solarView:function(){solarView();},tinhHa:function(){return TH;},startTinhHa:startTinhHa,startLuiRaXa:startLuiRaXa,renderer:renderer,scene:scene,camera:camera,bodies:BODIES,visitBody:function(id){if(BODY_BY[id])visitBody(BODY_BY[id]);},openHello:openHello,enterPlanet:enterPlanet,renderPiece:renderPiece,inner:INNER,LM:LM,focus:focusLandmark,mob:MOB,cam:cam,showLantern:showLantern,lanterns:lanterns,planets:planets,openComposer:openComposer,THREE:THREE};
return function stop(){STOPPED=true;window.removeEventListener('resize',onResize);try{delete window.__sky;}catch(e){}try{renderer.dispose();}catch(e){}};
}
