import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {makeGravo} from './gravo.js';
/* The 3D building. Everything is modelled here in code: one corridor of connected rooms running along -z. */
const $=id=>document.getElementById(id),$$=s=>[...document.querySelectorAll(s)];
const HOTS=window.HOTS,noTour=()=>window.noTour?.(),PEOPLE=window.PEOPLE,DIGOL=window.DIGOL;
if(!PEOPLE||!DIGOL){console.error('About tour data missing');noTour();}else{start().catch(e=>{console.error(e);noTour();});}

async function start(){
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=$('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene();S.background=new T.Color('#b9cbe6');S.fog=new T.Fog('#b9cbe6',30,75);
const cam=new T.PerspectiveCamera(55,1,.05,140);
const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const hemi=new T.HemisphereLight('#ffffff','#8b7a66',.9);S.add(hemi);
const sun=new T.DirectionalLight('#fff4e4',1.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:40});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
const bar=v=>$('bar').firstChild.style.width=v+'%';bar(20);
await document.fonts.load('700 60px Archivo').catch(()=>{});await document.fonts.load('500 30px "Host Grotesk"').catch(()=>{});

/* ---------- textures drawn on canvas ---------- */
const tex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const wood=(a,b)=>(x,w,h)=>{const n=8;for(let i=0;i<n;i++){const y=i*h/n;x.fillStyle=i%2?a:b;x.fillRect(0,y,w,h/n);for(let k=0;k<70;k++){x.strokeStyle=`rgba(80,52,28,${.03+rnd()*.07})`;x.lineWidth=1+rnd()*2;const yy=y+rnd()*h/n,xx=rnd()*w;x.beginPath();x.moveTo(xx,yy);x.bezierCurveTo(xx+60,yy+3,xx+120,yy-3,xx+200,yy);x.stroke()}x.fillStyle='rgba(60,40,20,.25)';x.fillRect(0,y,w,1.5);x.fillRect(rnd()*w,y,1.5,h/n)}};
const speck=(base,amt,joint)=>(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){x.fillStyle=`rgba(${rnd()>.5?255:30},${rnd()>.5?255:30},${rnd()>.5?255:40},${rnd()*amt})`;x.fillRect(rnd()*w,rnd()*h,2,2)}if(joint){x.strokeStyle=joint;x.lineWidth=3;x.strokeRect(0,0,w,h)}};
const gmPath=(()=>{const p=$$('#gm path').map(e=>new Path2D(e.getAttribute('d')));return(x,cx,cy,w,white)=>{x.save();x.translate(cx-w/2,cy-w*.143);x.scale(w/1000,w/1000);x.fillStyle=white?'#fff':'#1d4ed8';x.fill(p[0],'evenodd');x.fillStyle='#10b981';x.fill(p[1],'evenodd');x.restore()}})();
const F=(s,w=700,f='Archivo')=>`${w} ${s}px ${f==='m'?'ui-monospace,Menlo,Consolas,monospace':f+',system-ui,sans-serif'}`;

/* ---------- materials ---------- */
const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.7,metalness:0,...o});
const mats={
 oak:M('#fff',{map:tex(512,512,wood('#c99d6c','#c09262'),[5,14]),roughness:.45}),
 deskwood:M('#fff',{map:tex(512,256,wood('#d3ab7c','#cda272')),roughness:.4}),
 walnut:M('#fff',{map:tex(512,512,wood('#5d412c','#543a27'),[2,2]),roughness:.35}),
 carpet:M('#fff',{map:tex(256,256,speck('#8d93a0',.18),[10,10]),roughness:1}),
 dfloor:M('#fff',{map:tex(512,512,speck('#2b303b',.12,'#1d212a'),[8,9]),roughness:.25,metalness:.1}),
 stone:M('#fff',{map:tex(512,512,speck('#e4e2dd',.1,'#c9c6bf'),[2,3])}),
 pave:M('#fff',{map:tex(512,512,speck('#a7a7a6',.16,'#88888a'),[18,14]),roughness:.9}),
 white:M('#f3f3f1'),ceil:M('#fbfbfa',{roughness:.95,emissive:'#ffffff',emissiveIntensity:.14}),
 wall:M('#ebeae6',{roughness:.9}),navy:M('#17233d',{roughness:.6}),dark:M('#232936',{roughness:.55}),dceil:M('#171b24',{roughness:.9}),
 black:M('#15171c',{roughness:.35,metalness:.3}),metal:M('#c7cad0',{metalness:.85,roughness:.28}),alu:M('#aeb3bb',{metalness:.9,roughness:.33}),
 frame:M('#2a2f3a',{metalness:.6,roughness:.4}),blue:M('#1d4ed8',{roughness:.45}),green:M('#10b981',{roughness:.5}),leaf:M('#3f7a4d',{roughness:.8}),leaf2:M('#57955c',{roughness:.8}),pot:M('#4a4d55'),
 fabric:M('#323a4d',{roughness:.95}),fabric2:M('#1d4ed8',{roughness:.9}),sofa:M('#c9c5bd',{roughness:1}),
 lamp:new T.MeshBasicMaterial({color:'#fff8ea'}),lampB:new T.MeshBasicMaterial({color:'#5b8cff'}),
 glass:new T.MeshPhysicalMaterial({color:'#cfe4f2',transparent:true,opacity:.14,roughness:.04,metalness:.2,clearcoat:1,envMapIntensity:2,depthWrite:false,side:T.DoubleSide}),
};
/* ---------- builder: static pieces are merged per material so the whole building stays light ---------- */
const buckets=new Map(),zone=z=>Math.floor(-z/17);
const E=new T.Euler(),Q=new T.Quaternion(),m4=new T.Matrix4(),one=new T.Vector3(1,1,1),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let base=new T.Matrix4();
function add(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){
 m4.compose(V(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),one).premultiply(base);
 const g=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(m4);
 const c=V().setFromMatrixPosition(m4),k=mat.uuid+'|'+zone(c.z);
 if(!buckets.has(k))buckets.set(k,{mat,list:[]});buckets.get(k).list.push(g);
}
const boxC=new Map();const G=(k,f)=>{if(!boxC.has(k))boxC.set(k,f());return boxC.get(k)};
const box=(w,h,d,mat,x,y,z,ry=0,rx=0,rz=0)=>add(G(`b${w},${h},${d}`,()=>new T.BoxGeometry(w,h,d)),mat,x,y,z,rx,ry,rz);
const rbox=(w,h,d,r,mat,x,y,z,ry=0,rx=0,rz=0)=>add(G(`r${w},${h},${d},${r}`,()=>new RoundedBoxGeometry(w,h,d,2,r)),mat,x,y,z,rx,ry,rz);
const cyl=(a,b,h,mat,x,y,z,rx=0,rz=0,s=16)=>add(G(`c${a},${b},${h},${s}`,()=>new T.CylinderGeometry(a,b,h,s)),mat,x,y,z,rx,0,rz);
const sph=(r,mat,x,y,z)=>add(G(`s${r}`,()=>new T.SphereGeometry(r,20,14)),mat,x,y,z);
const at=(x,y,z,ry,fn)=>{const old=base;base=old.clone().multiply(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),one));fn();base=old};
/* a flat textured panel that stays its own object */
const panel=(w,h,map,x,y,z,ry=0,lit=false)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),lit?new T.MeshStandardMaterial({map,roughness:.6}):new T.MeshBasicMaterial({map,toneMapped:false}));m.position.set(x,y,z);m.rotation.y=ry;S.add(m);return m};

/* ---------- furniture ---------- */
function chair(x,z,ry,mat=mats.fabric){at(x,0,z,ry,()=>{
 rbox(.5,.09,.48,.04,mat,0,.48,0);rbox(.46,.56,.07,.035,mat,0,.86,.25,0,.1);box(.06,.25,.04,mats.black,0,.6,.25);
 cyl(.03,.03,.34,mats.metal,0,.28,0);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;box(.3,.035,.045,mats.black,Math.cos(a)*.15,.09,Math.sin(a)*.15,-a);sph(.035,mats.black,Math.cos(a)*.3,.045,Math.sin(a)*.3)}
 for(const s of[-1,1]){box(.05,.04,.3,mats.black,s*.29,.68,.04);box(.03,.18,.03,mats.black,s*.29,.58,.08)}})}
const code=(hue=0)=>tex(640,400,(x,w,h)=>{x.fillStyle='#0f1626';x.fillRect(0,0,w,h);x.fillStyle='#1b2439';x.fillRect(0,0,w,34);x.fillRect(0,34,120,h);['#ff6b5e','#ffc14d','#35c76f'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(18+i*20,17,6,0,7);x.fill()});
 const cs=['#7da6ff','#c9d4ee','#4fd1a5','#f2b56b','#b99cff'];for(let i=0;i<8;i++){x.fillStyle='#3a465f';x.fillRect(16,52+i*30,60+rnd()*35,9)}
 for(let r=0;r<15;r++){let xx=145+((r+hue)%4)*22;x.fillStyle='#46536f';x.fillRect(128,49+r*23,8,8);for(let k=0;k<1+rnd()*3;k++){const ww=30+rnd()*90;x.fillStyle=cs[(r+k+hue)%5];x.fillRect(xx,48+r*23,ww,10);xx+=ww+12}}});
const codes=[0,1,2,3].map(i=>new T.MeshBasicMaterial({map:code(i),toneMapped:false}));
const appM=new T.MeshBasicMaterial({toneMapped:false,map:tex(640,400,(x,w,h)=>{x.fillStyle='#f6f7fa';x.fillRect(0,0,w,h);x.fillStyle='#1d4ed8';x.fillRect(0,0,w,56);x.fillStyle='#fff';x.font=F(26);x.fillText('Student project',24,37);for(let i=0;i<3;i++){x.fillStyle='#fff';x.fillRect(24+i*202,80,188,110);x.fillStyle=['#10b981','#1d4ed8','#0e1626'][i];x.fillRect(40+i*202,100,90,14);x.fillRect(40+i*202,130,140,36)}x.fillStyle='#fff';x.fillRect(24,210,592,164);x.strokeStyle='#1d4ed8';x.lineWidth=5;x.beginPath();[0,1,2,3,4,5,6,7].forEach(i=>x.lineTo(48+i*77,350-i*14-rnd()*40));x.stroke()})});
const plane=G('pl',()=>new T.PlaneGeometry(1,1));
const screen=(w,h,mat,x,y,z,ry=0,rx=0)=>{const g=plane.clone().scale(w,h,1);add(g,mat,x,y,z,rx,ry,0)};
function laptop(x,y,z,ry,mat){at(x,y,z,ry,()=>{rbox(.36,.018,.25,.006,mats.alu,0,.009,0);box(.3,.002,.11,mats.black,0,.019,-.02);box(.1,.002,.06,mats.metal,0,.019,.08);
 at(0,.018,-.122,0,()=>{rbox(.36,.24,.01,.004,mats.alu,0,.115,-.028,0,-.24);screen(.33,.21,mat,0,.1165,-.0218,0,-.24)})})}
function monitor(x,y,z,ry,mat,w=.62){const h=w*.6;at(x,y,z,ry,()=>{rbox(w,h,.025,.008,mats.black,0,h/2+.13,0);screen(w-.03,h-.03,mat,0,h/2+.13,.014);box(.05,.16,.02,mats.alu,0,.09,-.02);cyl(.11,.12,.012,mats.alu,0,.006,-.02)})}
function desk(x,z,ry,w=1.5){at(x,0,z,ry,()=>{rbox(w,.045,.75,.012,mats.deskwood,0,.75,0);for(const s of[-1,1]){box(.05,.73,.05,mats.white,s*(w/2-.08),.365,-.3);box(.05,.73,.05,mats.white,s*(w/2-.08),.365,.3);box(.05,.04,.62,mats.white,s*(w/2-.08),.7,0)}box(w-.16,.3,.02,mats.white,0,.55,-.33)})}
function station(x,z,ry,i){desk(x,z,ry);at(x,0,z,ry,()=>{monitor(-.18,.772,-.17,.06,codes[i%4]);if(i%2)laptop(.45,.773,0,-.35,i%3?codes[(i+1)%4]:appM);else monitor(.48,.772,-.14,-.3,codes[(i+2)%4],.46);
 rbox(.4,.02,.13,.006,mats.black,-.18,.782,.16);rbox(.06,.022,.1,.01,mats.black,.13,.784,.17);cyl(.035,.03,.09,i%2?mats.white:mats.blue,-.62,.82,.12);box(.16,.025,.22,i%3?mats.blue:mats.green,.62,.79,.2,.2)})}
function plant(x,z,s=1){at(x,0,z,0,()=>{cyl(.24*s,.18*s,.42*s,mats.pot,0,.21*s,0);for(let i=0;i<70;i++){const a=rnd()*6.28,r=rnd()*.36*s,y=(.55+rnd()*.85)*s;add(G('lf'+s,()=>new T.SphereGeometry(.11*s,8,6).scale(1,.18,.55)),i%3?mats.leaf:mats.leaf2,Math.cos(a)*r,y,Math.sin(a)*r,rnd()-.5,rnd()*6,rnd()-.5)}cyl(.015,.02,.8*s,mats.walnut,0,.75*s,0)})}

/* ---------- people: scanned-style human avatars, posed and dressed beforehand (people.js) ---------- */
const TL=new T.TextureLoader(),loadT=async u=>{const t=await TL.loadAsync(u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const PT={};await Promise.all(Object.entries(PEOPLE.tex).map(async([k,o])=>{PT[k]={};await Promise.all(Object.entries(o).map(async([n,u])=>PT[k][n]=await loadT(u)))}));
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const PG={};for(const[k,d]of Object.entries(PEOPLE.geo)){const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)),v=>v/1000),3));
 g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(new Int8Array(bytes(d.n)),v=>v/127),3));
 g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(bytes(d.u)),2,true));
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)),1));d.g.forEach(a=>g.addGroup(...a));PG[k]=g}
const PM={};const pmats=(av,key)=>PM[av+key]||=[
 new T.MeshStandardMaterial({map:PT[av][key],roughness:.82}),
 new T.MeshStandardMaterial({map:PT[av].head,roughness:.62}),
 new T.MeshStandardMaterial({map:PT[av].hair,roughness:.7,alphaTest:.35,side:T.DoubleSide})];
let pn=0;const worn={},outfit=av=>{const n=Object.keys(PT[av]).filter(k=>/^o\d/.test(k)).length;return'o'+((worn[av]=(worn[av]??-1)+1)%n)};
/* he stands (or sits) facing -z; av picks a face, tee a uniform: 'g' Gradmy, 'd' Digol */
function person(x,z,ry,av,pose='down',tee=''){
 const m=new T.Mesh(PG[av+'_'+pose],pmats(av,tee?'tee_'+tee:outfit(av)));m.castShadow=true;m.matrixAutoUpdate=false;
 m.matrix.compose(V(x,0,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),one).premultiply(base);S.add(m)}
const SITTERS=['m2','f1','f4','m1','f1','m2','f4','m1','f4','m2'];const sitter=()=>SITTERS[pn++%SITTERS.length];

function backpack(x,z,ry,mat){at(x,0,z,ry,()=>{rbox(.3,.4,.15,.07,mat,0,1.2,.17);rbox(.22,.18,.06,.03,mats.black,0,1.11,.25);for(const s of[-1,1])box(.04,.34,.03,mats.black,s*.11,1.34,.09)})}

/* ---------- shell of a room ---------- */
function room(z0,z1,floor,wall,ceil,{lamps=true,windows=true}={}){const d=z0-z1,c=(z0+z1)/2;
 box(14,.1,d,floor,0,-.05,c);box(14,.1,d,ceil,0,4.05,c);
 for(const s of[-1,1]){if(windows&&s>0){box(.16,.75,d,wall,7,.375,c);box(.16,.6,d,wall,7,3.7,c);for(let z=z1;z<=z0+.01;z+=d/6)box(.09,2.7,.07,mats.frame,7,2.05,z);box(.03,2.65,d,mats.glass,7,2.05,c);
    panel(d+8,6,city,11,2.2,c,-Math.PI/2)}else box(.16,4,d,wall,s*7,2,c);box(.05,.1,d,mats.frame,s*6.9,.05,c)}
 if(lamps)for(let z=z0-2;z>z1+1;z-=3.6)for(const x of[-3.6,0,3.6]){box(1.7,.03,.34,mats.lamp,x,3.985,z);box(1.78,.05,.42,mats.metal,x,4.01,z)}}
/* a glazed wall with an open doorway in the middle */
function partition(z,solid){for(const s of[-1,1]){const cx=s*4.25;
  if(solid){box(5.5,4,.18,solid,cx,2,z)}else{box(5.46,3.9,.03,mats.glass,cx,1.98,z);for(const x of[1.5,3.3,5.1,6.9])box(.07,4,.1,mats.frame,s*x,2,z);box(5.5,.09,.1,mats.frame,cx,.045,z);box(5.5,.05,.06,mats.frame,cx,2.95,z)}
  box(.14,3.1,.26,solid?mats.metal:mats.frame,s*1.57,1.55,z)}
 box(3.3,.14,.26,solid?mats.metal:mats.frame,0,3.12,z);box(3,.82,.14,solid||mats.wall,0,3.6,z)}
const city=tex(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9dbcea');g.addColorStop(1,'#eef3fb');x.fillStyle=g;x.fillRect(0,0,w,h);for(let l=0;l<2;l++)for(let i=0;i<34;i++){const bw=30+rnd()*60,bh=70+rnd()*(180+l*40),bx=rnd()*w;x.fillStyle=l?'#7f95b8':'#b4c4df';x.fillRect(bx,h-bh,bw,bh);x.fillStyle='rgba(255,255,255,.35)';for(let yy=h-bh+8;yy<h;yy+=16)for(let xx=bx+5;xx<bx+bw-8;xx+=12)x.fillRect(xx,yy,6,8)}});
const night=tex(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1530');g.addColorStop(1,'#24406f');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<46;i++){const bw=28+rnd()*60,bh=60+rnd()*260,bx=rnd()*w;x.fillStyle=rnd()>.5?'#0c1326':'#131d36';x.fillRect(bx,h-bh,bw,bh);for(let yy=h-bh+8;yy<h;yy+=14)for(let xx=bx+4;xx<bx+bw-6;xx+=11)if(rnd()>.62){x.fillStyle=rnd()>.8?'#8fb4ff':'#ffd9a0';x.fillRect(xx,yy,4,6)}}});
const DG={};await Promise.all(['light','dark'].map(async k=>{const i=new Image();i.src=window.DIGOL[k];await i.decode();DG[k]=i}));
/* the Digol logo, w wide, centred on cx,cy */
const dgLogo=(x,cx,cy,w,k='dark')=>x.drawImage(DG[k],cx-w/2,cy-w/DIGOL.ratio/2,w,w/DIGOL.ratio);
const words=(w,h,draw)=>tex(w,h,(x,W,H)=>{x.textAlign='center';x.textBaseline='middle';draw(x,W,H)});
bar(40);

/* ---------- 1. outside ---------- */
box(40,.1,24,mats.pave,0,-.08,12);box(3.6,.02,12,mats.stone,0,-.02,6);
for(const s of[-1,1]){
 box(.7,7.6,.7,mats.stone,s*9,3.8,.15);box(.5,4.2,.5,mats.stone,s*2.05,2.1,.2);
 /* ground-floor glazing */
 box(6.6,3.9,.04,mats.glass,s*5.45,2,0);for(const x of[2.2,3.9,5.6,7.3,8.7])box(.06,4,.09,mats.frame,s*x,2,0);box(6.6,.12,.12,mats.frame,s*5.45,.06,0);
 box(2,.55,.8,mats.dark,s*3.6,.27,1.3);for(let i=0;i<60;i++)sph(.13,i%2?mats.leaf:mats.leaf2,s*3.6+(rnd()-.5)*1.7,.6+rnd()*.18,1.3+(rnd()-.5)*.55);
 plant(s*8,2.4,1.5);cyl(.05,.05,2.4,mats.frame,s*5.6,1.2,6);sph(.13,mats.lamp,s*5.6,2.46,6)}
box(18.6,.5,1.9,mats.navy,0,4.35,.55);box(4,.03,.2,mats.lamp,0,4.085,1.2);box(.35,.9,.2,mats.stone,0,3.6,-.02);
box(3.6,1.2,.1,mats.stone,0,3.7,0);
/* upper floors */
for(let y=4.6;y<9;y+=2.1){box(18,.28,.3,mats.stone,0,y,0);for(let x=-8.4;x<=8.41;x+=2.1){box(.07,2,.1,mats.frame,x,y+1.1,0)}box(18,1.85,.04,M('#6f8fc4',{metalness:.85,roughness:.12,envMapIntensity:1.6}),0,y+1.1,-.08)}
box(19,.4,1,mats.navy,0,8.95,0);
panel(5.2,1.35,words(1040,270,(x,W,H)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,W,H,40);x.fill();gmPath(x,W/2,H/2-6,700);x.fillStyle='#0e1626';x.font=F(30,600,'Host Grotesk');x.fillText('TECH  •  LEARN  •  GROW',W/2,H-34)}),0,5.45,1.56);
box(5.3,1.45,.06,mats.metal,0,5.45,1.5);
panel(30,12,tex(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ea4de');g.addColorStop(1,'#dfe8f6');x.fillStyle=g;x.fillRect(0,0,w,h)}),0,5,-90);
/* the two glass doors, hinged at the sides */
const doors=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*1.8,0,0);S.add(g);
 const part=(w,h,d,m,x,y)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(-s*x,y,0);b.castShadow=m!==mats.glass;g.add(b)};
 part(1.68,2.9,.03,mats.glass,.9,1.52);part(.08,3,.08,mats.frame,.04,1.5);part(.07,3,.08,mats.frame,1.76,1.5);part(1.8,.09,.08,mats.frame,.9,2.98);part(1.8,.14,.08,mats.frame,.9,.08);part(.04,.85,.16,mats.metal,1.6,1.2);return{g,s}});
box(3.6,.1,.16,mats.frame,0,3.06,0);

/* ---------- reception ---------- */
room(-.1,-7,mats.oak,mats.wall,mats.ceil,{windows:false});
at(-5.45,0,-2.1,.95,()=>{rbox(2.8,1.05,.75,.05,mats.white,0,.52,0);box(2.9,.05,.85,mats.walnut,0,1.07,0);box(2.6,.06,.02,mats.blue,0,.18,.385);monitor(.5,1.095,-.1,Math.PI,codes[0],.5);person(.3,-.75,Math.PI,'f4')});
box(.12,3,3.2,mats.navy,-6.86,1.8,-4);panel(2.6,1,words(780,300,(x,W,H)=>{x.fillStyle='#17233d';x.fillRect(0,0,W,H);gmPath(x,W/2,H/2-25,620,true);x.fillStyle='#cdd7ee';x.font=F(30,500,'Host Grotesk');x.fillText('Building Skills. Creating Confidence.',W/2,H-45)}),-6.79,2.2,-4,Math.PI/2);
at(4.6,0,-3.6,-Math.PI/2,()=>{rbox(2.2,.35,.85,.08,mats.sofa,0,.3,0);rbox(2.2,.55,.22,.08,mats.sofa,0,.72,.36);for(const s of[-1,1])rbox(.2,.5,.85,.07,mats.sofa,s*1.18,.5,0)});

const statement=(title,text,col)=>tex(880,1000,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle=col;x.fillRect(0,0,W,20);x.textAlign='left';x.textBaseline='alphabetic';
 gmPath(x,200,110,270);x.fillStyle='#0e1626';x.font=F(92);x.fillText(title,64,285);x.fillStyle=col;x.fillRect(66,320,120,10);x.fillStyle='#27344f';x.font=F(49,500,'Host Grotesk');
 let line='',y=420;for(const w of text.split(' ')){if(x.measureText(line+w).width>W-128){x.fillText(line,64,y);line='';y+=66}line+=w+' '}x.fillText(line,64,y)});
for(const[sx,t]of[[-1,statement('Our vision','A future where every talented student and fresh graduate gets the right mentorship, modern tech skills, and real project experience to step into a rewarding IT career with confidence.','#1d4ed8')],
 [1,statement('Our mission','To bridge the gap between classroom theory and industry reality by giving students and freshers step-by-step mentorship, practical AI-ready training, and real project experience they can proudly stand behind.','#10b981')]]){
 at(sx*2.55,0,-6,0,()=>{box(2.2,2.5,.1,mats.navy,0,1.62,-.04);box(2.36,.2,.5,mats.stone,0,.1,0)});const p=panel(2.08,2.36,t,sx*2.55,1.62,-6,0);p.translateZ(.04)}plant(6,-1.4,1.2);plant(-6,-6,1.3);

/* ---------- 2. classroom: the front of the class is the left wall ---------- */
partition(-7);room(-7,-23,mats.carpet,mats.wall,mats.ceil);
let n=0;for(const z of[-10.2,-13,-15.8,-18.6])for(const x of[-2.6,2.5,4.7]){if(x<0&&(z===-13||z===-15.8)){}
  station(x,z,Math.PI/2,n);chair(x+.72,z,Math.PI/2);if(n%5!==4)person(x+.72,z,Math.PI/2,sitter(),'sit');n++}
/* whiteboard */
box(.08,2.05,4.5,mats.alu,-6.89,1.95,-12.2);box(.2,.05,4.3,mats.alu,-6.8,.92,-12.2);
panel(4.35,1.9,words(1300,570,(x,W,H)=>{x.fillStyle='#fbfcfe';x.fillRect(0,0,W,H);x.lineWidth=5;x.textAlign='left';x.fillStyle='#17233d';x.font=F(44);x.fillText('How a web app works',40,55);
 const bx=(a,b,c,d,t,col)=>{x.strokeStyle=col;x.strokeRect(a,b,c,d);x.fillStyle=col;x.textAlign='center';x.font=F(32,600);x.fillText(t,a+c/2,b+d/2);x.textAlign='left'};
 bx(40,130,210,90,'Browser','#1d4ed8');bx(360,130,210,90,'API','#0d8f66');bx(680,130,210,90,'Database','#b4532a');
 x.strokeStyle='#17233d';for(const[a,b]of[[250,360],[570,680]]){x.beginPath();x.moveTo(a+6,175);x.lineTo(b-6,175);x.lineTo(b-24,162);x.moveTo(b-6,175);x.lineTo(b-24,188);x.stroke()}
 x.fillStyle='#17233d';x.font=F(32,500,'m');['function total(items) {','  let sum = 0;','  for (const i of items)','    sum += i.price;','  return sum;','}'].forEach((t,i)=>x.fillText(t,40,300+i*44));
 x.font=F(34,600);['Notes','1. Break the problem down','2. Plan before you type','3. Test with real input','4. Read the error message'].forEach((t,i)=>{x.fillStyle=i?'#38445c':'#1d4ed8';x.fillText(t,700,300+i*52)});
 x.strokeStyle='#b4532a';x.strokeRect(960,60,300,160);x.font=F(28,600);x.fillStyle='#b4532a';x.fillText('Client ↔ Server',990,110);x.fillText('request / response',990,165)}),-6.84,1.95,-12.2,Math.PI/2);
/* projector and screen */
const projC=document.createElement('canvas');projC.width=960;projC.height=600;const projX=projC.getContext('2d'),projT=new T.CanvasTexture(projC);projT.colorSpace=T.SRGBColorSpace;
const SRC=["// today: build a to-do list","const tasks = [];","","function addTask(title) {","  tasks.push({ title, done: false });","  render();","}","","function render() {","  list.innerHTML = '';","  tasks.forEach(showTask);","}","","addTask('Plan the screen');","addTask('Write the code');"].join('\n');
const drawProj=k=>{const x=projX;x.fillStyle='#0f1626';x.fillRect(0,0,960,600);x.fillStyle='#1b2439';x.fillRect(0,0,960,52);x.fillStyle='#cdd7ee';x.font=F(24,500,'m');x.fillText('todo.js',28,35);x.font=F(27,500,'m');
 SRC.slice(0,k).split('\n').forEach((l,i)=>{x.fillStyle='#4b5874';x.fillText(String(i+1).padStart(2),18,98+i*33);x.fillStyle=l.startsWith('//')?'#6f8a78':/^(const|function)/.test(l)?'#7da6ff':'#e3e9f8';x.fillText(l,82,98+i*33)});projT.needsUpdate=true};
drawProj(SRC.length);
box(.09,2.35,3.55,mats.black,-6.9,2.1,-17.2);panel(3.4,2.12,projT,-6.83,2.1,-17.2,Math.PI/2);
rbox(.5,.18,.42,.04,mats.white,-3.9,3.55,-17.2);cyl(.025,.025,.4,mats.metal,-3.9,3.83,-17.2);cyl(.06,.06,.06,mats.black,-4.17,3.55,-17.2,0,Math.PI/2);
/* instructor */
box(2.3,.06,8,mats.walnut,-5.75,.03,-14.7);
person(-5.6,-14.7,-Math.PI/2-.5,'m1','point','g');
desk(-5,-20.4,.9,1.3);laptop(-5,.773,-20.4,-2.2,codes[2]);
box(2.4,.8,.04,mats.white,-5.9,3.05,-20.9,Math.PI/2);panel(1.5,.5,words(600,200,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);gmPath(x,W/2,H/2,480)}),-6.9,3.45,-14.7,Math.PI/2);
for(const z of[-9,-21])box(1.6,.12,.3,mats.white,6.8,3.55,z,Math.PI/2);plant(6,-21.8,1.3);plant(-6.2,-8,1.1);

/* ---------- 3. practical work and mentorship ---------- */
partition(-23);room(-23,-40,mats.oak,mats.wall,mats.ceil);
/* working on their own */
for(let i=0;i<3;i++){const z=-25.6-i*2.3;station(-5.7,z,Math.PI/2,i+1);chair(-4.95,z,Math.PI/2);person(-4.95,z,Math.PI/2,sitter(),'sit')}
/* mentor beside a student */
station(-2.8,-31.2,0,2);chair(-2.8,-30.45,0);person(-2.8,-30.45,0,'f4','sit');person(-2.05,-30.5,.55,'m1','lean','g');
/* team round a table */
const table=(x,z,r=1)=>{cyl(r,r,.05,mats.deskwood,x,.76,z,0,0,40);cyl(.07,.07,.72,mats.metal,x,.38,z);cyl(.45,.5,.03,mats.metal,x,.02,z)};
table(3.6,-27.2);[[0,1.15],[2.1,1.15],[4.2,1.15]].forEach(([a,r],i)=>{const x=3.6+Math.sin(a)*r,z=-27.2+Math.cos(a)*r;chair(x,z,a,mats.fabric2);person(x,z,a,['m2','m1','f4'][i],'sit');laptop(3.6+Math.sin(a)*.55,.785,-27.2+Math.cos(a)*.55,a,i?codes[i]:appM)});
/* mentor reviewing a project */
table(3,-32.4,.75);chair(3.95,-32.4,Math.PI/2);person(3.95,-32.4,Math.PI/2,'m2','sit');laptop(3.2,.785,-32.4,Math.PI/2,appM);person(2.1,-32.55,-Math.PI/2+.25,'f1','hold','g');
/* presentation */
box(2.9,1.75,.08,mats.black,4.2,1.95,-38.9);panel(2.74,1.6,words(960,560,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#1d4ed8';x.fillRect(0,0,W,120);x.fillStyle='#fff';x.font=F(52);x.fillText('Project demo',W/2,62);x.fillStyle='#17233d';x.font=F(34,600);x.fillText('Attendance app · built by the team',W/2,190);['Plan','Build','Test','Present'].forEach((t,i)=>{x.fillStyle=i===3?'#10b981':'#e8edf8';x.beginPath();x.roundRect(60+i*218,270,186,170,22);x.fill();x.fillStyle=i===3?'#fff':'#17233d';x.fillText(t,153+i*218,355)})}),4.2,1.95,-38.85);
person(2.45,-38,Math.PI+.35,'m2','point');backpack(2.45,-38,Math.PI+.35,mats.navy);
for(const[i,x]of[3.3,4.5,5.7].entries()){chair(x,-36,0);person(x,-36,0,['f4','m2','f1'][i],'sit')}
/* glass board for discussion */
box(.05,1.7,2.4,mats.glass,-6.2,1.6,-35.6);for(const z of[-34.4,-36.8])box(.07,2.5,.07,mats.frame,-6.2,1.25,z);
person(-5.4,-35,Math.PI/2-.4,'m2','point');person(-5,-36.4,Math.PI/2+.5,'f4','hold');backpack(-5.4,-35,Math.PI/2-.4,mats.blue);backpack(-5,-36.4,Math.PI/2+.5,mats.green);
plant(6.1,-24.3,1.3);plant(-6,-38.8,1.4);plant(1.9,-39.3,1);
bar(62);

/* ---------- 4. Digol office ---------- */
partition(-40,mats.dark);
box(3,.02,.2,mats.lampB,0,3.02,-39.86);
panel(2.3,.34,words(920,136,(x,W,H)=>{x.fillStyle='#232936';x.fillRect(0,0,W,H);dgLogo(x,W/2,H/2,H*.88*DIGOL.ratio)}),0,3.55,-39.9);
room(-40,-55,mats.dfloor,mats.dark,mats.dceil,{lamps:false,windows:false});
/* night view through a glass wall on the right */
panel(15,4,night,6.88,2,-47.5,-Math.PI/2);for(let z=-40.5;z>-55;z-=2.4)box(.09,4,.08,mats.black,6.8,2,z);
for(const x of[-4.5,4.5]){box(.08,.02,13,mats.lamp,x,3.99,-47.5)}
box(5.6,3.3,.06,mats.walnut,0,1.72,-54.87);box(5.6,.03,.02,mats.lampB,0,3.4,-54.83);
const digolSign=words(1200,460,(x,W,H)=>{x.fillStyle='#101625';x.fillRect(0,0,W,H);dgLogo(x,W/2,H/2,W*.62)});
panel(3.9,1.5,digolSign,0,2.3,-54.83);
at(0,0,-49.3,0,()=>{rbox(2.5,.07,1.05,.02,mats.walnut,0,.75,0);for(const s of[-1,1])box(.08,.72,.92,mats.black,s*1.1,.36,0);
 cyl(.045,.04,.1,mats.white,-.62,.84,.18);box(.24,.03,.32,mats.black,.66,.8,.08,-.18);box(.012,.012,.2,mats.metal,.66,.822,.08,-.3);
 cyl(.11,.12,.015,mats.black,-.95,.793,-.25);cyl(.012,.012,.5,mats.black,-.95,1.05,-.25);box(.3,.03,.07,mats.black,-.84,1.3,-.25);box(.24,.008,.05,mats.lamp,-.82,1.282,-.25)});
chair(0,-50.35,Math.PI,mats.black);
/* the laptop, larger than life by a touch so it reads well */
const MAC={x:0,y:.787,z:-49.3,w:.62,h:.388,tilt:-.2};
rbox(.68,.024,.45,.01,mats.alu,MAC.x,.797,MAC.z+.06);box(.58,.003,.22,mats.black,MAC.x,.81,MAC.z+.02);box(.2,.002,.12,mats.metal,MAC.x,.81,MAC.z+.21);
for(let r=0;r<5;r++)for(let c=0;c<13;c++)box(.035,.003,.032,mats.dark,MAC.x-.264+c*.044,.812,MAC.z-.065+r*.043);
const lid=new T.Group();lid.position.set(MAC.x,.81,MAC.z-.165);lid.rotation.x=MAC.tilt;S.add(lid);
{const back=new T.Mesh(new RoundedBoxGeometry(.68,.43,.014,2,.006),mats.alu);back.position.set(0,.215,-.009);back.castShadow=true;lid.add(back);
 const bez=new T.Mesh(new T.PlaneGeometry(.664,.416),mats.black);bez.position.set(0,.215,0);lid.add(bez)}
const scr=new T.Mesh(new T.PlaneGeometry(MAC.w,MAC.h),new T.MeshBasicMaterial({toneMapped:false,map:words(640,400,(x,W,H)=>{x.fillStyle='#0b1220';x.fillRect(0,0,W,H);dgLogo(x,W/2,H/2,W*(innerWidth<innerHeight?.27:.5))})}));scr.position.set(0,.217,.002);lid.add(scr);
plant(-5.8,-41.5,1.5);plant(5.9,-54,1.2);
const warm=new T.PointLight('#ffd2a0',5,7,1.6);warm.position.set(-1,2,-49);const cool=new T.PointLight('#4d7dff',9,9,1.6);cool.position.set(0,3,-53.6);S.add(warm,cool);

/* ---------- 6. the connection ---------- */
box(14,4,.18,mats.dark,0,2,-55);room(-55,-68,mats.oak,mats.wall,mats.ceil,{windows:false});
const list=(title,items,col,logo)=>words(640,860,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle=col;x.fillRect(0,0,W,16);if(logo)gmPath(x,W/2,120,420);else dgLogo(x,W/2,122,330,'light');
 items.forEach((t,i)=>{const y=290+i*108;x.strokeStyle='#dbe0ea';x.lineWidth=2;x.beginPath();x.moveTo(60,y-52);x.lineTo(W-60,y-52);x.stroke();x.fillStyle='#17233d';x.font=F(40,600,'Host Grotesk');x.fillText(t,W/2,y)})});
for(const[x,ry,t]of[[-2.5,.34,list('GRADMY',['Learning','Technical Skills','Mentorship','Practical Projects','Career Development'],'#1d4ed8',true)],[2.5,-.34,list('DIGOL',['Technology','Innovation','Software Development','Digital Solutions','Real-World Execution'],'#10b981')]]){
 at(x,0,-64,ry,()=>{box(2.1,2.75,.14,mats.navy,0,1.6,-.02);box(2.4,.22,.7,mats.stone,0,.11,0)});const p=panel(1.95,2.62,t,x,1.6,-64,ry);p.translateZ(.06)}
const curve=new T.CatmullRomCurve3([V(-2.5,2.95,-63.8),V(-1.2,3.5,-63.5),V(0,3.25,-63.3),V(1.2,3.5,-63.5),V(2.5,2.95,-63.8)]);
const curve2=new T.CatmullRomCurve3([V(-2,.5,-63.6),V(-.8,.9,-63),V(0,.75,-62.9),V(.8,.9,-63),V(2,.5,-63.6)]);
const linkM=M('#1d4ed8',{emissive:'#1d4ed8',emissiveIntensity:.5,roughness:.3});
for(const c of[curve,curve2])S.add(new T.Mesh(new T.TubeGeometry(c,60,.022,10),linkM));
const beads=[...Array(10)].map((_,i)=>{const b=new T.Mesh(new T.SphereGeometry(.05,14,10),new T.MeshBasicMaterial({color:i%2?'#10b981':'#8fb4ff'}));S.add(b);return{b,c:i<5?curve:curve2,o:i/5}});
cyl(.5,.62,.5,mats.stone,0,.25,-63);const gem=new T.Mesh(new T.IcosahedronGeometry(.36,0),new T.MeshPhysicalMaterial({color:'#8fb4ff',metalness:.3,roughness:.08,clearcoat:1,transparent:true,opacity:.85}));gem.position.set(0,2.5,-63);S.add(gem);
plant(-6,-57,1.3);plant(6,-57,1.3);

/* ---------- 7. final room ---------- */
partition(-68);room(-68,-82,mats.oak,mats.wall,mats.ceil);box(14,4,.2,mats.navy,0,2,-82);box(13,.04,.04,mats.lampB,0,3.55,-81.86);
panel(3.6,1.3,words(1080,390,(x,W,H)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,W,H,30);x.fill();gmPath(x,W/2,H/2,760)}),-2.5,2.35,-81.85);panel(3.45,1.32,digolSign,2.5,2.35,-81.85);
for(const s of[-1,1]){at(s*3.9,0,-77.6,s*.25,()=>{desk(0,0,0,1.8);monitor(-.3,.772,-.1,0,codes[1]);laptop(.45,.773,.05,-.3,appM);chair(0,.8,0)});plant(s*6,-80.6,1.7);
 at(s*5.6,0,-72.5,-s*Math.PI/2,()=>{rbox(2.2,.35,.85,.08,mats.sofa,0,.3,0);rbox(2.2,.55,.22,.08,mats.sofa,0,.72,.36)})}
person(-1.75,-76.6,Math.PI+.16,'m1','hold','g');person(1.75,-76.6,Math.PI-.16,'f1','down','d');

/* ---------- merge ---------- */
for(const{mat,list:l}of buckets.values()){const geo=mergeGeometries(l,false);l.forEach(g=>g.dispose());const m=new T.Mesh(geo,mat);const flat=mat===mats.ceil||mat===mats.dceil||mat===mats.glass||mat.isMeshBasicMaterial;m.castShadow=!flat&&mat!==mats.wall&&mat!==mats.stone&&mat!==mats.navy&&mat!==mats.dark;m.receiveShadow=!mat.isMeshBasicMaterial&&mat!==mats.glass;S.add(m)}
bar(82);

/* ---------- camera path: [scroll position, eye, look-at] ---------- */
const OFF=3.6;
/* after the doors: left to the Gradmy logo wall & reception desk, then Vision, then Mission, then on inside */
const at_desk=[[-0.9,1.68,-0.65],[-5.7,1.60,-3.25]];
const at_v=[[-2.55,1.65,-2.75],[-2.55,1.62,-6]],at_m=[[2.55,1.65,-2.75],[2.55,1.62,-6]];
const HELLO=[[-3.6,...at_desk],[-2.75,...at_desk],[-2.1,...at_v],[-1.5,...at_v],[-1.0,...at_m],[-.55,...at_m]];
const K=[
 [0,[0,1.65,-2.6],[0,1.5,-10]],[.5,[0,1.65,-3.4],[-1.2,1.5,-10]],
 [1.3,[.2,2.35,-8],[-2.2,.9,-15]],
 [2.1,[.9,2.05,-12],[-7,1.6,-13.2]],[2.7,[.9,2.05,-13],[-7,1.6,-13.8]],
 [3.4,[.6,2.1,-16.2],[-7,1.7,-16.6]],
 [3.9,[0,1.8,-21.4],[0,1.4,-28]],
 [4.6,[.4,2.45,-24.2],[-.8,.7,-32]],[5.4,[.2,2.2,-26.8],[-3,.9,-31.5]],
 [6.1,[-.2,2.2,-29],[3.4,.9,-33]],[6.6,[.1,2,-32.5],[3.4,1.2,-38]],
 [7,[0,1.7,-39],[0,1.6,-46]],
 [7.7,[0,2,-43],[0,1.45,-52]],[8.3,[0,1.7,-46.2],[0,1.3,-50.5]],
 [9,[0,1.3,-48.15],[0,1,-49.5]],
 [9.8,null,null],[13.2,null,null],
 /* a straight cut, hidden behind the page as it fades: no flying back out of the laptop */
 [13.21,[0,1.85,-55.6],[0,1.65,-64]],[14.3,[0,1.85,-55.7],[0,1.65,-64]],[14.9,[0,2,-55.9],[0,1.65,-64]],[15.8,[0,2,-56.3],[0,1.65,-64]],
 [16.3,[0,1.8,-66],[0,1.8,-78]],[17,[0,1.8,-70.4],[0,1.6,-82]],[17.8,[0,1.9,-70.4],[0,.3,-80]]];
const END=K[K.length-1][0];
/* the eye position that puts the laptop screen square in front */
lid.updateMatrixWorld(true);const sc=scr.getWorldPosition(V()),nrm=V(0,0,1).applyQuaternion(scr.getWorldQuaternion(new T.Quaternion()));
for(const k of K)if(k[0]===9.8||k[0]===13.2){k[1]=sc.clone().addScaledVector(nrm,.6).toArray();k[2]=sc.toArray()}
const PATH=[...HELLO,...K].map(([t,p,l])=>({t,p:V(...p),l:V(...l)}));
const pathAt=(t,p,l)=>{let i=0;while(i<PATH.length-2&&PATH[i+1].t<t)i++;const a=PATH[i],b=PATH[i+1];let u=Math.min(1,Math.max(0,(t-a.t)/(b.t-a.t)));u=u*u*(3-2*u);p.lerpVectors(a.p,b.p,u);l.lerpVectors(a.l,b.l,u)};
const CH=[['Reception',-OFF],['Vision',-2.1],['Classroom',2.1],['Mentorship',5],['Digol office',7.9],['Digol Technologies',10.3],['Connection',15.2],['Start here',17.8]];

/* ---------- hotspots ---------- */
const HS=[['pc',[-2.8,1.3,-10.2],1,3.2,[-.6,1.75,-9.6],[-2.7,1,-10.2],'Computer'],
 ['board',[-6.8,2.5,-11],1.4,3.2,[-3,2,-12.2],[-7,1.9,-12.2],'Whiteboard'],
 ['proj',[-6.8,3.1,-17.2],1.8,3.7,[-2.8,2.2,-17.2],[-7,2.05,-17.2],'Projector'],
 ['teach',[-5.6,2.05,-14.7],1.6,3.3,[-2.7,1.8,-13.6],[-6.3,1.4,-14.9],'Instructor'],
 ['m1',[-4.95,1.75,-27.9],4.3,6,[-2.2,1.9,-26.6],[-5.7,1,-28],'01 Tasks'],
 ['m2',[-2.3,2,-30.6],4.3,6.4,[-.7,1.8,-28.8],[-2.6,1.1,-31],'02 Mentor'],
 ['m3',[3.6,1.95,-27.2],4.2,6,[1,2.1,-25],[3.6,.9,-27.3],'03 Teamwork'],
 ['m4',[3.6,2.95,-38.7],4.6,6.8,[1.6,1.9,-33.8],[3.7,1.5,-38.6],'04 Build']].map(([id,p,a,b,eye,look,label])=>{
  const el=document.createElement('button');el.className='hs';el.setAttribute('aria-label',HOTS[id][0]);el.innerHTML='<i></i><span></span>';el.lastChild.textContent=label;$('hsw').append(el);
  const hit=new T.Mesh(new T.SphereGeometry(.6,8,6),new T.MeshBasicMaterial({visible:false}));hit.position.set(p[0],p[1]-.55,p[2]);S.add(hit);
  const h={id,p:V(...p),a,b,eye:V(...eye),look:V(...look),el,hit};hit.userData.h=h;el.onclick=()=>open(h);return h});
let focus=null,fk=0,focusAt=0;const fEye=V(),fLook=V();
function open(h){focus=h;focusAt=scrollY;fEye.copy(h.eye);fLook.copy(h.look);const i=$('info');i.querySelector('h3').textContent=HOTS[h.id][0];i.querySelector('p').textContent=HOTS[h.id][1];i.classList.add('on');i.querySelector('button').focus({preventScroll:true})}
const shut=()=>{focus=null;$('info').classList.remove('on')};
$('info').querySelector('button').onclick=shut;addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
$$('[data-hs]').forEach(b=>b.onclick=()=>open(HS.find(h=>h.id===b.dataset.hs)));
const ray=new T.Raycaster(),ptr=new T.Vector2();let down=null;
cv.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
const pick=e=>{ptr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(ptr,cam);return ray.intersectObjects(HS.filter(h=>t>h.a&&t<h.b).map(h=>h.hit),false)[0]?.object.userData.h};
cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const h=entered&&pick(e);h?open(h):shut()});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')cv.style.cursor=entered&&pick(e)?'pointer':''});

/* ---------- size, scroll, progress ---------- */
let W=1,H=1,unit=1;
const size=()=>{const y=scrollY/unit;W=innerWidth;H=innerHeight;unit=H*.85;const a=W/H;R.setPixelRatio(Math.min(devicePixelRatio,W<700?1.4:1.6));R.setSize(W,H,false);cam.aspect=a;
 cam.fov=a<1?Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)/a)*180/Math.PI):52;cam.updateProjectionMatrix();$('space').style.height=((END+OFF)*unit+H)+'px';if(entered)scrollTo({top:y*unit,behavior:'instant'})};
let entered=false,enterT=0,t=-OFF,cur=0;
addEventListener('resize',()=>size());
CH.forEach(([name,at_])=>{const b=document.createElement('button');b.innerHTML='<span></span><i></i>';b.firstChild.textContent=name;b.setAttribute('aria-label',name);b.onclick=()=>{shut();if(!entered)enterNow();scrollTo({top:(at_+OFF)*unit,behavior:'instant'})};$('prog').append(b)});
const enterNow=()=>{entered=true;enterT=9;door=1;document.body.classList.remove('locked');$('intro').style.opacity=0;$('intro').style.visibility='hidden'};
let door=0;
$('enter').onclick=()=>{if(entered||enterT)return;enterT=.001;$('intro').style.opacity=0;setTimeout(()=>$('intro').style.visibility='hidden',500)};

/* ---------- the laptop page ---------- */
const mac=$('mac'),slides=$$('#mac .sl').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b})),cards=$$('.card').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b}));
/* the CSS matrix that lays a W x H box over any four screen points */
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const tmp=V();
/* the camera flies to the laptop until its screen fills the view, square on; nothing leaves the laptop */
const mid=V(),out=V(),there=V();
function toScreen(k){scr.updateWorldMatrix(true,false);mid.setFromMatrixPosition(scr.matrixWorld);out.set(0,0,1).transformDirection(scr.matrixWorld);
 const tv=Math.tan(cam.fov*Math.PI/360),d=Math.min(MAC.h/(2*tv),MAC.w/(2*tv*cam.aspect))*.94;
 eye.lerp(there.copy(mid).addScaledVector(out,d),k);look.lerp(mid,Math.min(1,k*1.6))}
/* once the screen covers everything, its pages fade in where it already is */
function placeMac(){const on=t>9.95&&t<13.8;mac.style.display=on?'block':'none';if(!on)return;
 mac.style.opacity=t<11?sm(9.95,10.25,t):1-sm(13.22,13.8,t);mac.style.pointerEvents=t>10.1&&t<13.22?'auto':'none';
 for(const s of slides)s.e.classList.toggle('on',t>=s.a&&t<s.b)}

/* ---------- Gravo shows the way ---------- */
const gravo=await makeGravo(),gg=new T.Group();gg.add(gravo.root);S.add(gg);
gg.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=false}});
const blob=new T.Mesh(new T.CircleGeometry(.34,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false}));S.add(blob);
const bubble=$('say');
/* his way through the building, always a few steps ahead: [scroll position, x, z]. Every leg was routed round the furniture, walls and people. */
const WAY=[[-3.6,-4.45,-4.35],[-2.75,-4.45,-4.35],[-2.1,-1.125,-5.525],[-1.5,-1.125,-5.525],[-1.0,1.125,-5.525],[-0.55,1.125,-5.525],[-0.457,0.875,-5.775],[0.0,0.75,-6.9],[0.5,0.1,-8.8],[1.2,-0.7,-12.2],[1.6,-0.8,-14.35],[2.1,-3.9,-14.35],[2.8,-4.1,-14.6],[3.4,-4.1,-17.6],[3.65,-4.0,-20.2],[3.85,-0.6,-22.6],[4.6,0.65,-29.2],[5.4,-0.75,-31.6],[6.1,2.0,-30.8],[6.267,1.425,-32.475],[6.6,1.45,-36.0],[6.799,0.975,-39.475],[7.0,0.7,-43.0],[7.7,-0.5,-47.6],[8.102,-1.675,-48.525],[8.15,-1.65,-48.7],[8.311,-1.675,-50.075],[8.356,-1.375,-50.325],[8.4,-1.0,-50.3],[9.6,-0.95,-50.7],[12.9,-0.95,-50.7],[13.21,0.0,-61.8],[15.4,0.025,-62.125],[15.484,1.625,-62.225],[15.604,3.825,-62.875],[15.626,4.075,-63.225],[15.661,4.225,-63.875],[15.68,4.125,-64.225],[15.829,1.825,-65.925],[15.9,0.6,-66.5],[16.5,0.35,-72.5],[17.2,0.0,-76.4],[17.8,0.0,-78.0]];
const WAY_TALL=[[-3.6,-4.6,-4.3],[-2.75,-4.6,-4.3],[-2.1,-1.95,-5.3],[-1.5,-1.95,-5.3],[-1.0,3.15,-5.3],[-0.55,3.15,-5.3],[-0.276,1.125,-5.275],[-0.213,0.875,-5.575],[0.0,0.75,-6.9],[0.5,0.1,-8.8],[1.2,-0.7,-12.2],[1.6,-0.8,-14.35],[1.785,-1.125,-12.525],[1.908,-2.075,-11.725],[2.1,-4.0,-11.8],[2.8,-4.0,-12.1],[3.4,-4.0,-16.8],[3.65,-4.0,-20.2],[3.85,-0.6,-22.6],[4.6,0.0,-30.0],[5.4,-1.3,-31.2],[6.1,1.5,-32.3],[6.6,1.45,-36.0],[6.799,0.975,-39.475],[7.0,0.7,-43.0],[7.7,-0.6,-48.2],[7.999,-1.475,-48.325],[8.107,-1.675,-48.575],[8.15,-1.65,-48.7],[8.289,-1.675,-50.075],[8.4,-0.8,-50.9],[9.6,-0.8,-50.9],[12.9,-0.8,-50.7],[13.21,0.0,-61.8],[15.4,0.025,-62.125],[15.484,1.625,-62.225],[15.604,3.825,-62.875],[15.626,4.075,-63.225],[15.661,4.225,-63.875],[15.68,4.125,-64.225],[15.829,1.825,-65.925],[15.9,0.6,-66.5],[16.5,0.35,-72.5],[17.2,0.0,-76.4],[17.8,0.0,-78.0]];
/* [from, what he says, pose while he stands] */
const SAY=[[-9,"Hi, I'm Gravo! Tap Enter and I'll show you around.",'hi'],
 [-3.6,"Welcome to Gradmy! Let's start the tour.",'hi'],[-2.4,"Next up, our vision.",'show'],[-1.25,"And this is our mission.",'show'],
 [-.35,"Follow me, let's go inside!",'hi'],[1,"This is our classroom.",'show'],[2.3,"Classes here are hands-on.",'point'],
 [3.6,"Come, meet the mentors.",'hi'],[4.6,"Stuck? A mentor sits with you.",'show'],[5.8,"Teams build real projects together.",'point'],
 [6.7,"This way to the Digol office.",'hi'],[8.3,"Let's open the laptop.",'show'],
 [13.2,"Gradmy teaches, Digol builds.",'cheer'],[15.7,"One last stop, come on!",'hi'],[16.9,"Your turn. Let's build your career!",'cheer']];
const route=(s,tall)=>{const W_=tall?WAY_TALL:WAY;let i=0;while(i<W_.length-2&&W_[i+1][0]<s)i++;const a=W_[i],b=W_[i+1],u=Math.min(1,Math.max(0,(s-a[0])/(b[0]-a[0]||1)));return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]};
/* walk at most `go` metres along the route from `from` towards `to`, so he never cuts a corner through furniture */
const along=(from,to,go,tall)=>{let s=from,p=route(s,tall);const step=Math.sign(to-from)*.01;while(go>0&&Math.abs(to-s)>1e-6){const n=Math.abs(to-s)<=.01?to:s+step,q=route(n,tall),d=Math.hypot(q[0]-p[0],q[1]-p[1]);s=n;p=q;go-=d}return s};
let gs=-OFF,speed=0,was=null;
let line=-1,posed='',phase=0;
function guide(dt){const tall=W<H,goal=entered?Math.min(END,scrollY/unit-OFF):-9;
 /* he sets off a little before the camera does */
 const lead=!tall&&goal>-.7&&goal<8?.25:0,[x,z]=entered?route(goal+lead,tall):[1.15,1.1],size=tall&&t<-.6&&entered?.48:.62+.16*sm(16.5,17.6,t);
 const to=goal+lead;let moving=false,dx=0,dz=0;
 /* far behind, or through the one solid wall: hop across */
 const jump=line<0||calm||!entered||was!==entered||Math.abs(to-gs)>2.4||(gs<13.05)!==(to<13.05);was=entered;
 if(jump){const far=Math.hypot(x-gg.position.x,z-gg.position.z);gs=entered?to:-OFF;speed=0;if(far>1.5&&!calm&&line>=0)gravo.play('hop');gg.position.set(x,0,z)}
 else{const left=Math.abs(to-gs);speed+=((left>.004?Math.min(4.2,.9+left*5):0)-speed)*Math.min(1,dt*6);
  if(left>.004){gs=along(gs,to,speed*dt,tall);const[nx,nz]=route(gs,tall);dx=nx-gg.position.x;dz=nz-gg.position.z;const d=Math.hypot(dx,dz);gg.position.set(nx,0,nz);moving=d>.004;phase+=d*2.6}}
 let i=0;while(i<SAY.length-1&&(entered?t:-9)>=SAY[i+1][0])i++;
 if(i!==line){line=i;bubble.textContent=SAY[i][1];if(!calm)bubble.animate([{translate:'0 14px',opacity:0},{translate:'0 -3px',opacity:1,offset:.7},{translate:'0 0'}],{duration:360,easing:'ease-out'});gravo.talk=1.6;posed=''}
 if(moving){gravo.walk(phase,1);posed=''}else if(posed!==SAY[i][2]){posed=SAY[i][2];gravo.set(posed)}
 const want=moving?Math.atan2(dx,dz):Math.atan2(cam.position.x-gg.position.x,cam.position.z-gg.position.z);let turn=want-gg.rotation.y;turn=Math.atan2(Math.sin(turn),Math.cos(turn));gg.rotation.y+=turn*(calm?1:Math.min(1,dt*(moving?10:5)));
 gg.scale.setScalar(size);blob.scale.setScalar(size);blob.position.set(gg.position.x,.012,gg.position.z);gravo.update(calm?0:dt);
 tmp.set(gg.position.x,1.72*size,gg.position.z).project(cam);
 const inMac=t>9.3&&t<13.4,vis=!inMac&&!focus&&!(t>9.1&&t<13.4)&&!enterT0()&&!(W<700&&t>13.4&&t<15.7)&&tmp.z<1&&Math.abs(tmp.x)<1.05&&Math.abs(tmp.y)<1.1;
 bubble.style.opacity=vis?1:0;if(vis){const bw=bubble.offsetWidth,beside=W<H&&entered&&t<-.6,/* phone: next to him, off the boards */
  bx=Math.min(W-bw-10,Math.max(10,(tmp.x+1)/2*W-(beside?bw+46*size*2:bw/2))),by=Math.max(70,(1-tmp.y)/2*innerHeight+(beside?34:-bubble.offsetHeight-6));bubble.style.transform=`translate(${bx}px,${by}px)`}}
const enterT0=()=>!entered&&enterT>0;

/* ---------- loop ---------- */
let lift=0;
const eye=V(),look=V(),outEye=V(),outLook=V(0,2.5,0),p=V(),l=V();let last=performance.now(),time=0,lastSun=99,typed=-1,paused=false;
addEventListener('plain',()=>{paused=$('plain').classList.contains('on');document.body.classList.toggle('locked',paused||!entered);if(!paused)last=performance.now()});
function frame(now){requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(paused||document.hidden)return;time+=dt;
 const goal=entered?Math.min(END,scrollY/unit-OFF):-OFF;t=calm||Math.abs(goal-t)>2.5?goal:t+(goal-t)*(1-Math.exp(-dt*5));
 if(focus&&(Math.abs(scrollY-focusAt)>60||t<focus.a-.6||t>focus.b+.6))shut();
 outEye.set(W<H?0:2.6,1.7,W<H?13.5:12);
 if(!entered){
  if(enterT){enterT+=calm?9:dt;door=sm(0,1.5,enterT);
   const u=sm(.9,4.2,enterT),mid=V(0,1.65,2.4);
   if(u<.55){const v=u/.55;eye.lerpVectors(outEye,mid,v);look.lerpVectors(outLook,V(0,1.6,-6),v)}else{const v=(u-.55)/.45;eye.lerpVectors(mid,PATH[0].p,v);look.lerpVectors(V(0,1.6,-6),PATH[0].l,v)}
   if(u>=1){entered=true;document.body.classList.remove('locked');scrollTo({top:0,behavior:'instant'});t=-OFF}
  }else{const u=calm?0:sm(0,6,time);eye.copy(outEye).lerp(V(outEye.x*.8,1.68,outEye.z-1.6),u);look.copy(outLook);if(W>=H)look.x=-1.2}
 }else{pathAt(t,eye,look);
  fk+=((focus?1:0)-fk)*(calm?1:1-Math.exp(-dt*4));if(fk>.001){eye.lerp(fEye,fk);look.lerp(fLook,fk)}}
 doors.forEach(d=>d.g.rotation.y=d.s*door*1.75*(entered?1:1));
 const zoom=entered&&t<13.21?sm(9.1,10,t):0;if(zoom>0)toScreen(zoom);
 cam.position.copy(eye);cam.lookAt(look);
 /* on wide screens, slide the picture right so the long connection text has its own space */
 const shift=W>900?Math.round(W*.16*sm(14,14.6,t)*(1-sm(15.9,16.4,t))):0;/* phones: lift the picture so the room and Gravo stay above the text card */
 const raise=W<H&&entered&&cards.some(c=>t>=c.a&&t<=c.b)&&!(t>9&&t<13.8)&&t<16.6?1:0;lift=t>9&&t<13.8||calm?raise:lift+(raise-lift)*(1-Math.exp(-dt*4));
 const up=Math.round(innerHeight*.18*lift);
 if(shift||up)cam.setViewOffset(W,innerHeight,-shift,up,W,innerHeight);else if(cam.view?.enabled)cam.clearViewOffset();cam.updateMatrixWorld();
 /* the office is darker than the academy */
 const dk=sm(38.5,42,-eye.z)*(1-sm(53,56.5,-eye.z));
 hemi.intensity=.95-dk*.6;sun.intensity=1.7-dk*1.35;S.environmentIntensity=.55-dk*.28;
 const sz=eye.z>-1?0:Math.round((eye.z-5)/8)*8;if(sz!==lastSun||door<1&&enterT){lastSun=sz;sun.position.set(-5,14,sz+8);sun.target.position.set(0,0,sz);R.shadowMap.needsUpdate=true}
 /* live things */
 const k=calm?SRC.length:Math.floor(time*14)%(SRC.length+40);if(t>.8&&t<4&&k!==typed&&Math.min(k,SRC.length)!==Math.min(typed,SRC.length)){typed=k;drawProj(Math.min(k,SRC.length))}
 beads.forEach(b=>b.b.position.copy(b.c.getPointAt((b.o+(calm?0:time*.09))%1)));if(!calm){gem.rotation.y=time*.4;gem.position.y=2.5+Math.sin(time)*.05}
 /* page */
 for(const c of cards)c.e.classList.toggle('on',entered&&!focus&&t>=c.a&&t<=c.b);
 for(const h of HS){const show=entered&&!focus&&t>h.a&&t<h.b;tmp.copy(h.p).project(cam);const x=(tmp.x+1)/2*W,y=(1-tmp.y)/2*innerHeight;const vis=show&&tmp.z<1&&x>24&&x<W-30&&y>70&&y<innerHeight-30&&!(W<700&&y>innerHeight*.55);h.el.style.display=vis?'grid':'none';if(vis)h.el.style.transform=`translate(${x}px,${y}px)`}
 const ci=CH.reduce((b,c,i)=>Math.abs(c[1]-t)<Math.abs(CH[b][1]-t)?i:b,0);if(ci!==cur){$('prog').children[cur].removeAttribute('aria-current');cur=ci}$('prog').children[cur].setAttribute('aria-current','true');
 const inMac=t>9.5&&t<13.3;$('prog').style.opacity=inMac?.0:1;$('prog').style.pointerEvents=inMac?'none':'';
 $('hint').textContent=t<-2.4?'Scroll to see our vision':t<-1.25?'Scroll to see our mission':t<0?'Scroll to go inside':'Scroll to continue';$('hint').style.opacity=entered&&!focus&&(t<-.6||(t>10&&t<10.6))?1:0;
 guide(dt);
 placeMac();
 if(!(t>9.98&&t<12.9&&entered))R.render(S,cam)}
size();cam.position.set(2.6,1.7,12);cam.lookAt(outLook);
R.compile(S,cam);R.shadowMap.needsUpdate=true;R.render(S,cam);bar(100);window.built=true;
window.__tour={blocks:()=>{const X0=-7.5,Z0=-92,NX=300,NZ=2160,g=new Uint8Array(NX*NZ),a=V(),b=V(),c=V(),p=V();S.updateMatrixWorld(true);
 const skip=new Set([gg,blob,...doors.map(d=>d.g)]),go=o=>{if(skip.has(o))return;if(o.isMesh&&o.visible){const P=o.geometry.attributes.position,I=o.geometry.index,n=I?I.count:P.count;
  for(let i=0;i<n;i+=3){[a,b,c].forEach((v,k)=>v.fromBufferAttribute(P,I?I.getX(i+k):i+k).applyMatrix4(o.matrixWorld));
   if(Math.max(a.y,b.y,c.y)<.07||Math.min(a.y,b.y,c.y)>1)continue;const N=Math.min(400,Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/.04)+1);
   for(let u=0;u<=N;u++)for(let w=0;w<=N-u;w++){p.set(0,0,0).addScaledVector(a,u/N).addScaledVector(b,w/N).addScaledVector(c,1-(u+w)/N);if(p.y<.07||p.y>1)continue;
    const x=Math.floor((p.x-X0)/.05),z=Math.floor((p.z-Z0)/.05);if(x>=0&&x<NX&&z>=0&&z<NZ)g[z*NX+x]=1}}}
  o.children.forEach(go)};go(S);
 const bb=new T.Box3().setFromObject(gg),sz=bb.getSize(V());let out='';for(let i=0;i<g.length;i++)out+=g[i];return{g:out,size:[sz.x,sz.y,sz.z],scale:gg.scale.x}},gravo:()=>{const v=V(gg.position.x,.5,gg.position.z).project(cam);return[+t.toFixed(2),+gg.position.x.toFixed(2),+gg.position.z.toFixed(2),+v.x.toFixed(2),+v.y.toFixed(2),+v.z.toFixed(3)]},get t(){return t},scroll:v=>scrollTo({top:(v+OFF)*unit,behavior:'instant'}),enter:enterNow,open:id=>open(HS.find(h=>h.id===id))};
requestAnimationFrame(frame);setTimeout(()=>$('load').classList.add('bye'),250);
}
