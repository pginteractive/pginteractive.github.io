let rng=Math.random;                // tohumlu evler üretilirken geçici olarak değişir
// Sahne: apartman, kusurlar, örtüler, insanlar. Oyun kuralları game.js içinde.
const $=i=>document.getElementById(i),R=(a=1,b)=>b===undefined?rng()*a:a+rng()*(b-a);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const D=2.75,H=4.2,FL=4.55;           // oda yarı derinliği, iç yükseklik, kat yüksekliği
const SPOTS=[
 {k:'crack', n:'Duvar çatlağı', cat:'wall',p:[-2.2,2.6,-D],c:120},
 {k:'mold',  n:'Rutubet',       cat:'wall',p:[1.7,3.05,-D],c:90},
 {k:'window',n:'Kırık cam',     cat:'win', p:[-.3,2.65,-D],c:60},
 {k:'rot',   n:'Çürük zemin',   cat:'floor',p:[-1.5,0,.7],c:180},
 {k:'plank', n:'Fırlak parke',  cat:'floor',p:[1.95,0,1.5],c:40},
 {k:'leak',  n:'Akan tavan',    cat:'ceil',p:[.5,H,.7],c:250},
 {k:'outlet',n:'Bozuk priz',    cat:'low', p:[1.0,.75,-D],c:110},
 {k:'mouse', n:'Fare deliği',   cat:'low', p:[-2.35,.35,-D],c:70},
 {k:'pipe',  n:'Patlak boru',   cat:'low', p:[2.5,1.1,-D],c:160}];
const SI={};SPOTS.forEach((s,i)=>SI[s.k]=i);const at=k=>SPOTS[SI[k]].p;
// oda planları: arka duvardaki yerler x olarak; çürük zemin ve akan tavan döşeme karosuna oturur
const PLANS=[
 {crack:-2.2,window:-.3,mold:1.7, mouse:-2.35,sofa:-.65,outlet:1,  pipe:2.5, rot:-1.5,plank:1.95,leak:.5},
 {crack:2.2, window:.3, mold:-1.6,mouse:2.35, sofa:.65, outlet:-1, pipe:-2.5,rot:1.5, plank:-1.95,leak:-.5},
 {crack:.15, window:-1.9,mold:1.6,mouse:-.85,sofa:.85, outlet:-2.3,pipe:2.55,rot:-.5, plank:-1.95,leak:1.5},
 {crack:-.1, window:1.85,mold:-1.7,mouse:.75,sofa:-.95,outlet:2.3, pipe:-2.55,rot:.5, plank:1.95,leak:-1.5}];
let PL=PLANS[0];const setPlan=i=>{PL=PLANS[i]||PLANS[0];SPOTS.forEach(s=>s.p[0]=PL[s.k])};
const COVERS={wall:['Yara bandı','Poster','Tablo'],win:['Gazete','Çarşaf','Kadife perde'],floor:['Karton','Yoga matı','Kilim'],ceil:['Kova','Süs vazosu','Avize'],low:['Yara bandı','Saksı','Komodin']};
const PRICE=[0,.4,1.5,5];            // örtü fiyatları, bin ₺: yara bandı 400 ₺, en iyisi 5.000 ₺

const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(56,1,.5,420);
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance',logarithmicDepthBuffer:true});
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const hemi=new THREE.HemisphereLight('#fff4e0','#7a6a8c',1.0),sun=new THREE.DirectionalLight('#fff0d0',1.25);
sun.position.set(-5,9,13);sun.target.position.set(0,1,0);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-9,right:9,top:12,bottom:-12,near:1,far:40});sun.shadow.bias=-.002;sun.shadow.normalBias=.05;
scene.add(hemi,sun,sun.target);

const mats={};
const mat=(c,o)=>{let k=c;if(o)for(const q in o)k+=q+(o[q]&&o[q].uuid||o[q]);return mats[k]||(mats[k]=new THREE.MeshStandardMaterial({color:c,roughness:.85,...o}))};
const live=o=>{o.userData.live=1;return o};
// aynı malzemeli sabit parçaları tek parçada birleştirir (telefonda çizim yükü için); live işaretliler ayrı kalır
function flat(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),B=new Map(),del=[],m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),v=new THREE.Vector3();
 const go=o=>{for(const c of o.children){if(c.userData.live||!c.visible)continue;if(c.isMesh){const g=c.geometry,L=Array.isArray(c.material)?g.groups.map(q=>[c.material[q.materialIndex],q.start,q.count]):[[c.material,0,(g.index||g.attributes.position).count]];m4.multiplyMatrices(inv,c.matrixWorld);for(const[mt,st,n]of L){const k=mt.uuid+c.castShadow;if(!B.has(k))B.set(k,{mt,cs:c.castShadow,p:[],n:[],u:[]});const b=B.get(k),A=g.attributes;n3.getNormalMatrix(m4);for(let i=st;i<st+n;i++){const j=g.index?g.index.getX(i):i;v.fromBufferAttribute(A.position,j).applyMatrix4(m4);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(A.normal,j).applyMatrix3(n3).normalize();b.n.push(v.x,v.y,v.z);A.uv?b.u.push(A.uv.getX(j),A.uv.getY(j)):b.u.push(0,0)}}del.push(c)}if(c.children.length)go(c)}};go(root);
 del.forEach(c=>{const keep=c.children.filter(q=>q.userData.live);keep.forEach(q=>root.attach(q));c.parent&&c.parent.remove(c);c.geometry.dispose()});
 for(const b of B.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));const o=M(g,b.mt,0,0,0,root);o.castShadow=b.cs}return root}
const M=(g,m,x=0,y=0,z=0,par)=>{const o=new THREE.Mesh(g,typeof m=='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;par&&par.add(o);return o};
const G=(par,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);par&&par.add(g);return g};
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),sph=(r,a=20)=>new THREE.SphereGeometry(r,a,a*.7|0),cyl=(a,b,h,n=20)=>new THREE.CylinderGeometry(a,b,h,n),capg=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14);
function rb(w,h,d,r=.08){const s=new THREE.Shape(),x=w/2-r,y=h/2-r,b=Math.min(r,d*.4)*.6;r-=b*.5;
 s.absarc(x-b*.5,y-b*.5,r,0,Math.PI/2);s.absarc(-x+b*.5,y-b*.5,r,Math.PI/2,Math.PI);s.absarc(-x+b*.5,-y+b*.5,r,Math.PI,Math.PI*1.5);s.absarc(x-b*.5,-y+b*.5,r,Math.PI*1.5,Math.PI*2);
 const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b*.5,bevelThickness:b,bevelSegments:2,curveSegments:5});g.translate(0,0,-d/2+b);return g}
const tx={};
function tex(id,w,h,f){if(tx[id])return tx[id];const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return tx[id]=t}
const decal=(w,h,t,par,x,y,z,o={})=>{const m=M(new THREE.PlaneGeometry(w,h),mat('#fff',{map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...o}),x,y,z,par);m.castShadow=false;return m};

// --- dokular
const T={
 wall:()=>rep('wall'+TY,256,256,(c)=>{const[a,b,d]=TH.wall;c.fillStyle=a;c.fillRect(0,0,256,256);c.fillStyle=b;
  if(TI==0){for(let i=0;i<4;i++)c.fillRect(i*64,0,32,256);c.fillStyle=d;for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.beginPath();c.arc(x*64+48,y*64+(x%2)*32+16,5,0,7);c.fill()}}
  if(TI==1){for(let i=0;i<26;i++)c.fillRect((i*83)%256,(i*59)%256,30+(i*17)%60,10+(i*11)%40);c.fillStyle=d;c.fillRect(0,0,256,2);c.fillRect(0,0,2,256);c.fillRect(60,120,14,20);c.fillRect(190,40,18,12)}
  if(TI==2)for(let y=0;y<6;y++)for(let x=-1;x<4;x++){c.fillStyle=(x+y)%3?b:'#dcb272';c.fillRect(x*72+(y%2)*36+2,y*43+2,69,40)}
  if(TI==3)for(let i=0;i<8;i++){c.fillStyle=i%2?b:a;c.fillRect(i*32,0,32,256);c.fillStyle=d;c.fillRect(i*32,0,2,256)}
  if(TI==5)for(let i=0;i<40;i++){c.fillStyle=i%3?b:d+'55';c.fillRect((i*71)%256,(i*47)%256,24+(i*11)%30,8+(i*5)%12)}
  if(TI==6)for(let i=0;i<46;i++){c.fillStyle=i%2?b:d+'66';c.beginPath();c.ellipse((i*83)%256,(i*59)%256,16+(i*7)%26,5+(i*3)%8,.1,0,7);c.fill()}
  if(TI==7)for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=b;c.fillRect(x*64+3,y*64+3,58,58);c.fillStyle=d;for(const[q,w]of[[9,9],[55,9],[9,55],[55,55]]){c.beginPath();c.arc(x*64+q,y*64+w,2.6,0,7);c.fill()}}
  if(TI==4){c.strokeStyle=d;c.lineWidth=2.5;for(let y=-1;y<3;y++)for(let x=0;x<3;x++)for(let q=1;q<4;q++){c.beginPath();c.arc(x*128,y*128+128,q*21,Math.PI,0);c.stroke()}}},3,2),
 wood:i=>tex('wood'+TY+i,128,176,(c)=>{c.fillStyle=TH.wood[i];c.fillRect(0,0,128,176);for(let k=0;k<4;k++){c.fillStyle=`rgba(${k%2?255:60},${k%2?220:30},${k%2?160:0},.10)`;c.fillRect(k*32,0,32,176);c.fillStyle=TH.wood[3];c.fillRect(k*32,0,2,176);c.fillRect(k*32,(k*67+i*30)%176,32,2)}}),
 tile:()=>tex('tile'+TY,128,128,(c)=>{c.fillStyle=TH.tile[0];c.fillRect(0,0,128,128);c.fillStyle=TH.tile[1];for(let y=0;y<4;y++)for(let x=0;x<4;x++)c.fillRect(x*32+2,y*32+2,28,28)}),
 sky:()=>tex('sky',128,128,(c)=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'#58b7e8');g.addColorStop(1,'#d5f1f4');c.fillStyle=g;c.fillRect(0,0,128,128);c.fillStyle='#fff';for(const[x,y,r]of[[30,50,14],[46,44,18],[64,52,13],[96,80,12],[110,76,15]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillStyle='#6d8f9c';c.fillRect(8,100,26,28);c.fillRect(40,90,22,38);c.fillRect(84,104,34,24)}),
 crack:()=>tex('crack',256,320,(c)=>{const br=(x,y,a,l,w)=>{if(w<1.5)return;c.lineWidth=w;c.beginPath();c.moveTo(x,y);for(let i=0;i<l;i++){x+=Math.cos(a)*14+Math.sin(i*9.1+x)*7;y+=Math.sin(a)*14;c.lineTo(x,y);if(i%3==1)br(x,y,a+(i%2?.9:-.9),3,w*.5)}c.stroke()};c.lineCap='round';c.lineJoin='round';for(const[s,o]of[['#ffd9c4',4],['#4a1f1a',0]]){c.strokeStyle=s;br(128+o,6+o,1.6,21,15)}c.fillStyle='#b04a32';c.fillRect(120,150,42,20);c.fillRect(98,174,38,18)}),
 mold:()=>tex('mold',256,256,(c)=>{for(let i=0;i<90;i++){const a=i*2.4,r=Math.sqrt(i)*11,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r*.85;c.fillStyle=['#2f4a2ccc','#4b6b39bb','#1f2f22cc','#7b8f4daa'][i%4];c.beginPath();c.arc(x,y,19-r*.11+(i*7%5),0,7);c.fill()}}),
 glass:()=>tex('glass',200,200,(c)=>{c.fillStyle='#10202c';c.beginPath();for(let i=0;i<14;i++){const a=i/14*6.283,r=i%2?16:38;c.lineTo(110+Math.cos(a)*r,96+Math.sin(a)*r)}c.fill();c.lineWidth=4;for(const[s,o]of[['#24404e',0],['#fff',3]]){c.strokeStyle=s;for(let i=0;i<9;i++){const a=i*.7;c.beginPath();c.moveTo(110+Math.cos(a)*34+o,96+Math.sin(a)*34);c.lineTo(110+Math.cos(a+.15)*75+o,96+Math.sin(a+.15)*75);c.lineTo(110+Math.cos(a)*140+o,96+Math.sin(a)*140);c.stroke()}}}),
 rot:()=>tex('rot',256,256,(c)=>{c.fillStyle='#5b3417';c.beginPath();c.ellipse(128,128,120,112,0,0,7);c.fill();c.fillStyle='#160b08';c.beginPath();for(let i=0;i<22;i++){const a=i/22*6.283,r=i%2?56:96;c.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r*.9)}c.fill();c.fillStyle='#8a5a2c';c.save();c.translate(120,130);c.rotate(.5);c.fillRect(-84,-9,120,16);c.restore()}),
 poster:()=>tex('poster'+TY,200,260,(c)=>{const g=c.createLinearGradient(0,0,0,260);g.addColorStop(0,['#5a2a82','#1f6f5a','#8c2f1c','#1f4f8a','#1c1a2e','#2b62a8','#7a3f5c','#05060f'][TI]);g.addColorStop(.6,['#ff7a59','#c6e05a','#ffb84d','#9fe0f0','#e0559a','#ffe08a','#ffb08a','#8f6fe0'][TI]);g.addColorStop(.61,'#1d4e89');g.addColorStop(1,'#12305a');c.fillStyle=g;c.fillRect(0,0,200,260);c.fillStyle='#ffd326';c.beginPath();c.arc(100,156,46,Math.PI,0);c.fill();for(let i=0;i<6;i++)c.fillRect(100-40+i*6,166+i*11,80-i*12,4);c.fillStyle='#fff';c.font='900 46px Rubik,sans-serif';c.textAlign='center';c.fillText(['HUZUR','VİZE','SABIR','DENİZ','ZEN','ESİNTİ','KAYA','ZIPLA'][TI],100,62,180)}),
 paint:()=>tex('paint',256,200,(c)=>{c.fillStyle='#9fd0df';c.fillRect(0,0,256,200);c.fillStyle='#6f8fa8';c.beginPath();c.moveTo(0,130);c.lineTo(80,40);c.lineTo(140,110);c.lineTo(190,60);c.lineTo(256,130);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(80,40);c.lineTo(62,62);c.lineTo(82,58);c.lineTo(98,62);c.fill();c.fillStyle='#4c8a4a';c.fillRect(0,124,256,76);c.fillStyle='#4aa3c7';c.beginPath();c.ellipse(150,170,80,18,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(150,164,16,8,0,0,7);c.fill();c.fillRect(160,144,5,20);c.fillStyle='#d92f24';c.fillRect(30,110,34,28);c.fillStyle='#7c2d1a';c.beginPath();c.moveTo(24,110);c.lineTo(47,90);c.lineTo(70,110);c.fill()}),
 kilim:()=>tex('kilim',256,192,(c)=>{c.fillStyle='#a51d2d';c.fillRect(0,0,256,192);c.fillStyle='#17305a';c.fillRect(14,14,228,164);c.fillStyle='#d92f24';c.fillRect(26,26,204,140);for(let i=0;i<3;i++){const x=62+i*66;for(const[r,s]of[[38,'#ffd326'],[28,'#17305a'],[17,'#fff'],[8,'#d92f24']]){c.fillStyle=s;c.beginPath();c.moveTo(x,96-r*1.4);c.lineTo(x+r*.8,96);c.lineTo(x,96+r*1.4);c.lineTo(x-r*.8,96);c.fill()}}c.fillStyle='#ffd326';for(let i=0;i<16;i++){c.fillRect(i*16+3,4,8,6);c.fillRect(i*16+3,182,8,6)}}),
 news:()=>tex('news',256,256,(c)=>{c.fillStyle='#e9e6dc';c.fillRect(0,0,256,256);c.fillStyle='#22222a';c.font='900 34px Rubik,sans-serif';c.fillText('EMLAK',12,40);c.font='700 20px Rubik,sans-serif';c.fillText('Fiyatlar uçtu',130,36);c.fillStyle='#8e8b84';c.fillRect(12,56,110,80);c.fillStyle='#55555c';for(let i=0;i<22;i++){c.fillRect(134,58+i*9,108,3);if(i>9)c.fillRect(12,58+i*9,108,3)}}),
 sheet:()=>tex('sheet',128,128,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,128,128);c.fillStyle='#ee7fa5';for(let y=0;y<5;y++)for(let x=0;x<5;x++){c.beginPath();c.arc(x*28+(y%2)*14+6,y*28+8,7,0,7);c.fill()}}),
 stain:()=>tex('stain',128,128,(c)=>{c.fillStyle='#5fb6d8bb';c.beginPath();c.ellipse(64,64,60,52,0,0,7);c.fill();c.fillStyle='#b9e6f5bb';c.beginPath();c.ellipse(50,52,22,12,0,0,7);c.fill()})
};

// --- insanlar
function person({helmet,antenna,hat,shades,phones,skin='#f0b48c',top='#3d5a98',leg='#2b2b3d',hair='#2a1c18',stache,bald,scarf,apron}={}){
 const g=live(new THREE.Group()),b=live(G(g));g.b=b;g.legs=[];g.arms=[];g.eyes=[];
 for(const s of[-1,1]){const l=live(G(b,s*.19,.55,0));M(capg(.14,.3),leg,0,-.25,0,l);M(rb(.28,.16,.42,.07),'#1a1420',0,-.48,.07,l);g.legs.push(l);
  const a=live(G(b,s*.46,1.32,0));M(capg(.12,.42),top,0,-.28,0,a);M(sph(.14,12),skin,0,-.6,0,a);a.rotation.z=s*.18;g.arms.push(a)}
 const t=M(capg(.4,.5),top,0,1.02,0,b);t.scale.z=.85;
 if(apron)M(rb(.5,.6,.06),'#fff',0,.95,.36,b);
 const h=g.head=live(G(b,0,1.98,0));M(sph(.45),skin,0,0,0,h).scale.set(1,1.05,.95);M(sph(.1,12),skin,0,-.04,.44,h);
 for(const s of[-1,1]){const e=live(G(h,s*.17,.1,.36));M(sph(.11,12),'#fff',0,0,0,e);M(sph(.055,10),'#15121c',0,0,.085,e);g.eyes.push(e);M(sph(.1,10),skin,s*.45,0,0,h);M(rb(.2,.05,.06,.02),hair,s*.17,.27,.4,h).rotation.z=s*-.15}
 if(stache)for(const s of[-1,1]){const m=M(capg(.075,.16),hair,s*.13,-.19,.41,h);m.rotation.z=s*1.15}
 g.mouth=live(M(sph(.08,12),'#6d1f22',0,-.3,.36,h));g.mouth.scale.set(1.2,.35,.5);
 if(scarf){// başörtüsü: yüzü açık bırakan kapüşon, alında kenar, çenede bağ, arkada sarkan uç
  const hd=new THREE.SphereGeometry(.57,24,16,Math.PI/2+.85,Math.PI*2-1.7,0,Math.PI*.82),m=M(hd,mat(scarf,{side:2}),0,.03,-.02,h);m.scale.set(1,1.08,1);
  M(sph(.11,10),scarf,.0,-.5,.28,h);M(capg(.07,.22),scarf,.08,-.66,.26,h).rotation.z=.4;M(new THREE.ConeGeometry(.32,.55,12),scarf,0,-.42,-.33,h).rotation.x=.35}
 else if(bald){const m=M(new THREE.TorusGeometry(.4,.1,8,20,Math.PI*1.1),hair,0,.02,-.06,h);m.rotation.set(1.57,0,-Math.PI*.05);m.rotation.x=-1.57}
 else{const m=M(new THREE.SphereGeometry(.48,20,12,0,7,0,1.35),hair,0,.04,-.04,h);m.rotation.x=-.35}
 if(hat){M(cyl(.43,.46,.24,22),hat,0,.36,-.05,h);M(cyl(.36,.36,.05,22,1),'#1c1a2e',0,.3,.16,h).scale.set(1,1,1.2)}
 if(shades)for(const s of[-1,1])M(rb(.27,.2,.08,.06),'#15121c',s*.16,.1,.47,h);
 if(phones){M(new THREE.TorusGeometry(.5,.05,8,22,3.14),'#ffd326',0,.05,0,h);for(const s of[-1,1])M(cyl(.17,.17,.12,16),'#ffd326',s*.48,0,0,h).rotation.z=1.57}
 if(antenna)for(const s of[-1,1]){M(cyl(.025,.025,.5,6),skin,s*.2,.62,0,h).rotation.z=-s*.35;M(sph(.08,10),'#ffd326',s*.29,.86,0,h)}
 if(helmet){const m=live(M(sph(.66,20),mat('#dff2ff',{transparent:true,opacity:.28,roughness:.05}),0,.03,0,h));m.castShadow=false;M(new THREE.TorusGeometry(.4,.08,8,22),'#e9ecf2',0,-.48,0,h).rotation.x=1.57}
 [b,h,...g.legs,...g.arms,...g.eyes].forEach(flat);W.folks&&W.folks.push(g);return g}

// --- daire
let world,W={};                     // W: sahnedeki hareketli parçalar
function slab(par,y,wood,lv){const t=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++){const m=M(box(1,.35,D/2),[mat('#d9cdbb'),mat('#d9cdbb'),mat('#fff',{map:wood==2?floorTex((r+c)%3):wood?T.wood((r+c)%3):T.tile()}),mat('#e9dfd0'),mat('#efe6d8'),mat('#efe6d8')],c-2.5,y-.175,-D+D/4+r*D/2,par);if(lv&&r==2&&lv(c-2.5))live(m);t.push(m)}return t}
function shell(par,y,back,side){
 M(box(6,H,.2),back,0,y+H/2,-D-.1,par).castShadow=false;
 for(const s of[-1,1])M(box(.25,FL,D*2),side,s*3.125,y+H/2-.1,0,par).castShadow=false}
let RT=0;                           // oda tipi: 0 salon, 1 mutfak, 2 yatak odası
function buildWorld(ti=0,plan=0,room=0){RT=room;TY=ti;TH=HOUSES[ti];TI=TH.base??ti;setPlan(plan);
 if(world){scene.remove(world);world.traverse(o=>o.geometry&&o.geometry.dispose())}
 W={folks:[]};world=G(scene);
 T.tile();const tt=rep('tile'+TY,128,128,null,4,3);
 shell(world,0,mat('#fff',{map:T.wall()}),TH.side);shell(world,FL,mat('#fff',{map:tt}),TH.up);shell(world,-FL,...TH.low);
 W.floor=slab(world,0,2,x=>Math.abs(x-PL.rot)<.1);W.ceil=slab(world,FL,0,x=>Math.abs(x-PL.leak)<1.1);slab(world,-FL,1);slab(world,FL*2,0);
 exterior();props();
 // süpürgelik, pencere
 M(box(6,.22,.08),'#fff6ea',0,.11,-D+.04,world);
 const wn=W.wn=G(world,PL.window,2.65,-D+.04);M(rb(1.75,1.75,.14),'#fff6ea',0,0,0,wn);W.pane=live(M(box(1.5,1.5,.05),new THREE.MeshBasicMaterial({map:TI==7?skyTex():T.sky()}),0,0,.07,wn));M(box(.07,1.5,.07),'#fff6ea',0,0,.1,wn);M(box(1.5,.07,.07),'#fff6ea',0,0,.1,wn);M(rb(2,.12,.35),'#fff6ea',0,-.92,.14,wn);
 // koltuk
 furnish(W.sofa=live(G(world,PL.sofa,0,-1.75)));roomWall();
 // sağlam priz, boru
 W.plate=live(M(rb(.4,.4,.06),'#fff',PL.outlet,.75,-D+.04,world));for(const x of[-.08,.08])M(cyl(.035,.035,.03,10),'#333',x,0,.04,W.plate).rotation.x=1.57;
 W.pipe=M(cyl(.12,.12,H),'#b9c2c6',PL.pipe,H/2,-D+.2,world);for(const y of[.5,2,3.5])M(cyl(.17,.17,.12),'#8d989d',PL.pipe,y,-D+.2,world);
 // üst komşu: banyo
 const tb=W.tub=live(G(world,PL.leak,FL,.7));const tg=M(capg(.55,1.1),'#fff',0,.5,0,tb);tg.rotation.z=1.57;tg.scale.set(1,1,.9);M(rb(2.35,.12,1.1,.05),'#f7fbfc',0,.85,0,tb);M(box(1.9,.1,.8),'#79cfe6',0,.88,0,tb);
 for(let i=0;i<14;i++)M(sph(R(.1,.2),10),'#fff',R(-.85,.85),.95,R(-.3,.35),tb);
 flat(tb);const m=W.bather=person({top:'#f0b48c',...TH.bath});m.position.set(-.35,-.25,0);m.legs.forEach(l=>l.visible=false);m.arms[1].rotation.z=2.5;tb.add(m);
 M(sph(.16,12),'#ffd326',.6,1.02,.2,tb);M(sph(.1,10),'#ffd326',.66,1.22,.22,tb);flat(tb);
 M(cyl(.05,.05,5.6,8),'#f4ede0',0,FL+3.5,-1.4,world).rotation.z=1.57;for(let i=0;i<6;i++)M(cyl(.16,.2,2.4,10),i%2?'#ff8fb1':'#ffd0de',-2.7+i*.28,FL+2.3,-1.4,world);
 M(rb(1,1.2,.1),'#dff6fb',2,FL+2.4,-D+.1,world);M(rb(1.2,.3,.7,.1),'#fff',2,FL+1.1,-2.3,world);M(cyl(.12,.18,1,12),'#fff',2,FL+.5,-2.3,world);
 // alt komşu: teyze ve televizyon
 const ay=-FL;const ar=G(world,1.7,ay,-.6);M(rb(1.4,.5,1.1,.15),'#d35b3a',0,.5,0,ar);M(rb(1.4,1.5,.35,.2),'#e0694a',0,1,-.45,ar);for(const x of[-.7,.7])M(rb(.3,.8,1.1,.14),'#c24d2e',x,.6,0,ar);ar.rotation.y=-.5;
 const a=W.aunt=person(TH.nb);a.position.set(1.65,ay+.15,-.35);a.rotation.y=-.6;a.legs.forEach(l=>l.rotation.x=-1.3);world.add(a);
 const tv=G(world,-2.2,ay,-.9);M(rb(1.3,.7,.8),'#6b3f20',0,.35,0,tv);M(rb(1.2,.95,.7,.12),'#2c2a33',0,1.2,0,tv);W.tv=live(M(box(.95,.68,.05),new THREE.MeshBasicMaterial({color:'#9be7ff'}),0,1.22,.35,tv));tv.rotation.y=.75;
 const lg=M(box(3.4,.05,2.2),mat('#fff',{map:T.kilim()}),-.3,ay+.03,.9,world);
 M(cyl(.02,.02,.9,6),'#333',-.2,ay+H-.45,0,world);M(new THREE.ConeGeometry(.5,.4,20,1,true),mat('#ffd326',{side:2,emissive:'#a87500'}),-.2,ay+H-1,0,world);
 W.def={};W.cov={};flat(world)}

function addDefect(i){const s=SPOTS[i],[x,y,z]=s.p,g=W.def[s.k]=G(world,x,y,z);
 if(s.k=='crack')decal(1.15,1.5,T.crack(),g,0,0,.02);
 if(s.k=='mold')decal(1.6,1.5,T.mold(),g,0,0,.02);
 if(s.k=='window')decal(1.5,1.5,T.glass(),g,0,0,.15);
 if(s.k=='rot')decal(1.5,1.5,T.rot(),g,0,.02,0).rotation.x=-1.57;
 if(s.k=='plank'){if(x<0)g.rotation.y=Math.PI;g.p=G(g,.5,.05,0);const m=M(rb(1.3,.09,.34,.03),'#d8954f',-.6,0,0,g.p);g.p.rotation.z=-.42;decal(1.1,.4,T.rot(),g,0,.02,0).rotation.x=-1.57}
 if(s.k=='leak'){const m=M(sph(.5),mat('#9ccbd6',{roughness:.3}),0,0,0,g);m.scale.set(1.2,.5,1);decal(1.3,1.3,T.stain(),g,0,-H+.025,0).rotation.x=-1.57}
 if(s.k=='outlet'){W.plate.visible=false;M(rb(.36,.36,.04),'#1d1820',0,0,.02,g);const p=M(rb(.4,.4,.06),'#f3ead8',.16,-.32,.16,g);p.rotation.z=.6;['#d92f24','#2f6fd9','#ffd326'].forEach((c,k)=>{const m=M(new THREE.TorusGeometry(.17,.022,6,12,2.6),c,.05+k*.05,-.1,.08,g);m.rotation.z=-1+k*.3});decal(.9,.9,T.mold(),g,0,.15,.015,{color:'#222',opacity:.55})}
 if(s.k=='mouse'){const m=M(new THREE.CircleGeometry(.36,24),'#120b12',0,0,.09,g);M(box(.72,.36,.01),'#120b12',0,-.17,.085,g);for(const e of[-.1,.1])M(sph(.05,10),mat('#fff',{emissive:'#fff6a0'}),e,-.05,.1,g)}
 if(s.k=='pipe'){decal(.55,.8,T.mold(),g,0,0,.34,{color:'#d97a3a'});M(sph(.09,10),'#3a1c10',0,0,.31,g);decal(1.2,.9,T.stain(),g,-.2,-1.07,.7).rotation.x=-1.57}
 if(!['plank','window','leak'].includes(s.k))flat(g);live(g);return g}

function addCover(i,t){const s=SPOTS[i],[x,y,z]=s.p,g=W.cov[s.k]=G(world,x,y,z);g.t=t;const own=THEMED[TI]&&THEMED[TI][s.cat+t];if(own){if(s.cat=='low'){g.position.y=0;g.position.z+=.55}own[1](g);flat(g);return live(g)}
 const tape=(n,h)=>{for(let k=0;k<n;k++){const b=G(g,(k%2?.12:-.12),(k-(n-1)/2)*h,.2+k*.01);b.rotation.z=k%2?.5:-.5;M(rb(1,.27,.05,.1),'#eec199',0,0,0,b);M(rb(.3,.25,.06,.03),'#f8dcc0',0,0,.01,b)}};
 if(s.cat=='wall'){if(t==1)tape(5,.25);if(t==2){const m=decal(1.2,1.55,T.poster(),g,0,0,.07);m.castShadow=true}if(t==3){M(rb(1.65,1.35,.12),'#c9962e',0,0,.1,g);decal(1.4,1.1,T.paint(),g,0,0,.17)}}
 if(s.cat=='win'){if(t==1)for(const[a,b,r]of[[-.4,.35,.08],[.4,.3,-.1],[-.3,-.4,-.06],[.42,-.38,.12]])decal(.95,.9,T.news(),g,a,b,.2+a*.02).rotation.z=r;
  if(t==2){const m=decal(1.9,1.95,T.sheet(),g,0,-.05,.22);m.castShadow=true}
  if(t==3){M(cyl(.05,.05,2.5,10),'#c9962e',0,1.1,.3,g).rotation.z=1.57;for(let k=0;k<9;k++)M(cyl(.12,.16,2.1,10),k%2?'#8c1531':'#a91c3d',-.96+k*.24,.02,.28,g)}}
 if(s.cat=='floor'){if(t==1)M(rb(1.6,.05,1.3,.03),'#c79a63',0,.05,0,g).rotation.set(0,.12,0);
  if(t==2){M(box(1.55,.05,1.1),'#8d5bd1',0,.05,0,g);const m=M(cyl(.12,.12,1.1,12),'#7a49bf',.75,.14,0,g);m.rotation.x=1.57}
  if(t==3){M(box(1.95,.05,1.5),[mat('#a51d2d'),mat('#a51d2d'),mat('#fff',{map:T.kilim()}),mat('#a51d2d'),mat('#a51d2d'),mat('#a51d2d')],0,.05,0,g);for(const a of[-1,1])for(let k=0;k<9;k++)M(box(.14,.03,.05),'#fff',a*1.03,.04,-.64+k*.16,g)}}
 if(s.cat=='ceil'){if(t<3){g.position.y=0;if(t==1){M(cyl(.42,.3,.65,20),'#2f6fd9',0,.33,0,g);M(cyl(.38,.38,.03,20),'#9ccbd6',0,.6,0,g);M(new THREE.TorusGeometry(.4,.025,6,20,3.14),'#ddd',0,.64,0,g).rotation.x=-.5}
   else{M(sph(.38),'#e8f2ff',0,.4,0,g).scale.y=1.1;M(cyl(.2,.16,.35,16),'#2f6fd9',0,.88,0,g);M(new THREE.TorusGeometry(.36,.04,6,24),'#2f6fd9',0,.42,0,g).rotation.x=1.57;['#ff8fb1','#ffd326','#fff','#ff6b4a'].forEach((c,k)=>{const a=k*1.6;M(cyl(.02,.02,.7,6),'#3f7f3a',Math.cos(a)*.1,1.25,Math.sin(a)*.1,g).rotation.z=-Math.cos(a)*.3;M(sph(.16,10),c,Math.cos(a)*.24,1.6+k*.06,Math.sin(a)*.2,g)})}}
  else{M(cyl(.65,.5,.18,24),'#c9962e',0,-.12,0,g);M(cyl(.03,.03,.6,8),'#c9962e',0,-.5,0,g);M(new THREE.TorusGeometry(.6,.05,8,28),'#c9962e',0,-.85,0,g).rotation.x=1.57;for(let k=0;k<8;k++){const a=k*.785;M(sph(.12,12),mat('#fff6cf',{emissive:'#ffca55'}),Math.cos(a)*.6,-.72,Math.sin(a)*.6,g);M(new THREE.ConeGeometry(.06,.24,8),'#dff6ff',Math.cos(a)*.6,-1.03,Math.sin(a)*.6,g).rotation.x=3.14}}}
 if(s.cat=='low'){if(t==1)tape(s.k=='pipe'?4:3,.2);g.children.forEach(c=>{if(s.k=='pipe')c.position.z+=.18});
  if(t>1){g.position.y=0;g.position.z+=.55}
  if(t==2){M(cyl(.42,.3,.6,20),'#c4552d',0,.3,0,g);M(cyl(.46,.46,.12,20),'#d4643a',0,.6,0,g);for(let k=0;k<11;k++){const a=k*2.4,l=G(g,0,.6,0);l.rotation.set(Math.sin(a)*.65,0,Math.cos(a)*.55);const m=M(sph(.2,10),k%2?'#3f8f45':'#52a757',0,.62+(k%4)*.13,0,l);m.scale.set(.8,2.2,.35);m.rotation.y=a}}
  if(t==3){M(rb(1,1.05,.6,.06),'#7a4522',0,.58,0,g);for(const a of[.34,.8]){M(rb(.84,.38,.06,.04),'#935730',0,a,.3,g);M(sph(.05,10),'#ffd326',0,a,.36,g)}M(cyl(.1,.16,.35,12),'#2f9c95',0,1.28,0,g);M(new THREE.ConeGeometry(.3,.35,20,1,true),mat('#fff3d0',{side:2,emissive:'#b98a35'}),0,1.6,0,g)}}
 flat(g);live(g);return g}

// kat yüksekliği: satılık daire hep y=0'da; zemin aşağıda, çatı yukarıda. lv: dairenin altındaki ekstra kat sayısı
let TY=0,NLV=0;const LV=()=>NLV,GY=()=>-FL*(2+LV()),TOP=()=>FL*(2+((TH&&TH.xu)||0)-LV());
