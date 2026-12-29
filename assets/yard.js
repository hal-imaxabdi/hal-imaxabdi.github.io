import * as THREE from 'three';
const $=s=>document.querySelector(s),canvas=$('#gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// id, label, colour, ink, [length,height,depth], [x,y], tilt, text, button
const std=[260,106,104];
const DATA=[
['about','ABOUT ME','#9FC2FF','#071233',std,[590,488],.05,'Hi, I’m Halima.','Backend and application security.','Read about me'],
['work','PROJECTS','#2F55FF','#fff',[430,158,140],[690,621],0,'Projects','Things I built and secured.','View projects'],
['experience','EXPERIENCE','#F4F7FF','#0B1F4D',std,[1045,645],-.07,'Experience','Backend, AI and systems internships.','View experience'],
['skills','SKILLS','#5B7CFF','#fff',std,[335,643],.08,'Skills','Languages, backend and security tools.','View skills'],
['certs','CERTIFICATES','#1D3A99','#fff',std,[1220,535],-.2,'Certificates','Certificates and writing.','View certificates'],
['contact','SAY HELLO','#C9DCFF','#071233',std,[875,483],-.16,'Say hello','Open to software and security roles.','Contact me']];
await document.fonts.load('900 40px Archivo').catch(()=>{});
const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;
const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(0,1,0,-1,1,4000);cam.position.z=2000;
scene.add(new THREE.AmbientLight(0xffffff,1.9));
const sun=new THREE.DirectionalLight(0xffffff,1.3);sun.position.set(-.4,1,.8);scene.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6});
const box=(w,h,d,m,x=0,y=0,z=0,p=scene)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
function label(text,ink,L,H){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*H/L);
const x=c.getContext('2d');let f=c.height*.34;x.font=`900 ${f}px Archivo`;f*=Math.min(1,860/x.measureText(text).width);
x.font=`900 ${f}px Archivo`;x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,c.height/2);
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const boxes=DATA.map(([id,name,col,ink,[L,H,D],[x,y],tilt,title,text,cta],i)=>{
const g=new THREE.Group(),m=mat(col),dark=mat('#071233'),rib=mat(new THREE.Color(col).multiplyScalar(.82));
box(L,H,6,dark,0,0,-D/2,g);
for(const s of [-1,1]){box(L,6,D,m,0,s*(H/2-3),0,g);box(6,H,D,m,s*(L/2-3),0,0,g);
for(let r=-L/2+18;r<L/2-10;r+=18)box(7,3,D-8,rib,r,s*(H/2+1),0,g)}
const doors=[-1,1].map(s=>{const h=new THREE.Group();h.position.set(s*(L/2),0,D/2);g.add(h);
box(L/2,H,5,m,-s*L/4,0,0,h);for(let r=14;r<L/2-6;r+=18)box(6,H-10,3,rib,-s*r,0,3,h);return h});
const tag=new THREE.Mesh(new THREE.PlaneGeometry(L,H),new THREE.MeshBasicMaterial({map:label(name,ink,L,H),transparent:true}));tag.position.z=D/2+8;g.add(tag);
const home=new THREE.Vector3(x,-y,i*4);g.position.copy(home);g.rotation.set(.2,-.18,tilt);scene.add(g);
const b={id,g,L,H,D,tag,doors,home,tilt,title,text,cta,t:0,goal:0};g.traverse(o=>o.userData.b=b);return b});
const steel=mat('#C9D6F5'),rail=box(6000,10,10,steel),cable=box(4,1,4,steel),grip=box(90,14,30,steel);
let V,open=null;
function layout(){const w=innerWidth,h=innerHeight,tall=w/h<1;
const k=tall?w/1150:Math.min(w/1440,h/900);
const tx=w/2-(tall?775:720)*k,ty=tall?h-w*.2-720*k:h-900*k;
V={w,h,k,left:-tx/k,top:ty/k,cx:(w/2-tx)/k};
Object.assign(cam,{left:V.left,right:V.left+w/k,top:V.top,bottom:V.top-h/k});cam.updateProjectionMatrix();
R.setSize(w,h,false);rail.position.set(V.cx,V.top-100/k,-200)}
addEventListener('resize',layout);layout();
function pick(b){open=open===b?null:b;boxes.forEach(x=>x.goal=x===open?1:0);shown=false}
let shown=false;
addEventListener('sheetclosed',()=>{if(open&&shown)pick(open)});
const ray=new THREE.Raycaster(),p=new THREE.Vector2();
const hit=e=>{p.set(e.clientX/V.w*2-1,1-e.clientY/V.h*2);ray.setFromCamera(p,cam);return ray.intersectObjects(boxes.map(b=>b.g))[0]?.object.userData.b};
canvas.onclick=e=>{const b=hit(e)||open;if(b)pick(b)};
canvas.onpointermove=e=>canvas.style.cursor=hit(e)?'pointer':'default';
addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!$('#sheet').open)pick(open)});
const ease=t=>t*t*(3-2*t);let last=performance.now();
R.setAnimationLoop(now=>{const dt=Math.min(.05,(now-last)/1000);last=now;let active=null;
for(const b of boxes){b.t=still?b.goal:THREE.MathUtils.clamp(b.t+(b.goal?dt:-dt)*2,0,1);
const m=ease(Math.min(1,b.t/.65)),d=ease(Math.max(0,(b.t-.65)/.35));
const s=Math.min(V.w*.88,640)/(b.L*V.k);
const to=new THREE.Vector3(V.cx,V.top-V.h*.4/V.k,400);
b.g.position.lerpVectors(b.home,to,m);b.g.rotation.set(.2*(1-m),-.18*(1-m),b.tilt*(1-m));b.g.scale.setScalar(1+(s-1)*m);
b.doors[0].rotation.y=-2.1*d;b.doors[1].rotation.y=2.1*d;b.tag.visible=d<.05;
if(b.t>0)active=b}
cable.visible=grip.visible=!!active;
if(active){const q=active.g.position,y=q.y+active.H/2*active.g.scale.y,r=rail.position.y;
grip.position.set(q.x,y+7,q.z);cable.position.set(q.x,(r+y)/2,q.z);cable.scale.y=Math.max(1,r-y)}
if(open&&open.t===1&&!shown){shown=true;location.hash=open.id}
$('.hint').hidden=!!open;
R.render(scene,cam)});
