// Görsel cila: arka ışık, tavan pervazı, havada toz, pencereden düşen gün ışığı, kaldırımda güvercinler, nefes alan insanlar.
const rimL=new THREE.DirectionalLight('#cfe0ff',.4);rimL.position.set(7,6,-9);scene.add(rimL);
sun.shadow.mapSize.set(2048,2048);
const beamTex=tex('beam',64,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,244,214,.9)');g.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=g;c.fillRect(0,0,64,128);const h=c.createLinearGradient(0,0,64,0);h.addColorStop(0,'rgba(0,0,0,1)');h.addColorStop(.2,'rgba(0,0,0,0)');h.addColorStop(.8,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,1)');c.globalCompositeOperation='destination-out';c.fillStyle=h;c.fillRect(0,0,64,128)});
const poolTex=tex('pool',128,128,c=>{const g=c.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,240,200,.85)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
const addMat=m=>new THREE.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:2});
function pigeon(par,x,y,z,s){const g=live(G(par,x,y,z));g.scale.setScalar(s);const b=M(sph(.2,12),'#8f93a3',0,.2,0,g);b.scale.set(1.35,1,1);M(sph(.11,10),'#5bb59a',.17,.3,0,g).scale.set(1,.6,1.1);
 const h=g.hd=live(G(g,.27,.36,0));M(sph(.1,10),'#6c7182',0,0,0,h);M(new THREE.ConeGeometry(.035,.12,8),'#e9b44c',.12,-.01,0,h).rotation.z=-1.57;for(const s of[-1,1])M(sph(.022,6),'#15121c',.06,.03,s*.07,h);
 M(rb(.22,.06,.12,.03),'#6c7182',-.27,.24,0,g).rotation.z=.4;for(const s of[-1,1])M(cyl(.015,.015,.14,5),'#e07a5f',0,.04,s*.06,g);g.ph=R(6);return g}
function polishWorld(){if(!world)return;const an=Math.min(8,ren.capabilities.getMaxAnisotropy());world.traverse(o=>{const ms=o.material?[].concat(o.material):[];ms.forEach(m=>{if(m.map&&m.map.anisotropy!=an){m.map.anisotropy=an;m.map.needsUpdate=true}})});
 // tavan pervazı ve yan süpürgelikler
 M(box(6,.16,.16),'#fff6ea',0,H-.08,-D+.08,world);for(const s of[-1,1]){M(box(.06,.22,D*2),'#fff6ea',s*2.97,.11,0,world);M(box(.12,.14,D*2),'#fff6ea',s*2.94,H-.07,0,world)}
 // pencere ışığı: duvardan yere eğik bir hüzme ve yerde ışık lekesi
 const wx=PL.window,bm=W.beam=live(new THREE.Mesh(new THREE.BufferGeometry(),addMat(beamTex)));const p=[wx-.7,3.35,-D+.12, wx+.7,3.35,-D+.12, wx+1.3,.02,-D+2.6, wx-.1,.02,-D+2.6];
 bm.geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));bm.geometry.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));bm.geometry.setIndex([0,2,1,0,3,2]);bm.castShadow=false;bm.renderOrder=5;world.add(bm);
 const pl=W.pool=live(M(new THREE.PlaneGeometry(2.2,1.5),addMat(poolTex),wx+.6,.03,-D+2.4,world));pl.renderOrder=5;pl.material.polygonOffset=true;pl.material.polygonOffsetFactor=-4;pl.rotation.x=-1.57;pl.castShadow=false;
 // havada süzülen toz
 const n=40,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=R(-2.8,2.8);pos[i*3+1]=R(.3,H-.3);pos[i*3+2]=R(-D+.3,D-.3)}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3));W.dust=live(new THREE.Points(dg,new THREE.PointsMaterial({color:'#fff3d0',size:.07,transparent:true,opacity:.5,depthWrite:false})));world.add(W.dust);
 // kaldırımda güvercinler
 if(W.ext&&TH!==HOUSES[7]){const y0=GY();W.birds=[pigeon(W.ext,-3.4,y0,D+2.3,1.7),pigeon(W.ext,-2.6,y0,D+2.9,1.5),pigeon(W.ext,3.6,y0,D+2.5,1.6)];W.birds[1].rotation.y=2.6;W.birds[2].rotation.y=3.4}}
const bw0=buildWorld;buildWorld=function(...a){const r=bw0.apply(this,a);try{polishWorld()}catch(e){console.warn(e)}return r};
// telefon titreşimi: sarsıntılarda, sayaçta, satışta
const vib=p=>{if(best.novib)return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};let pS=0;
const step0=step;step=function(dt){step0(dt);if(!world)return;
 const day=Math.max(0,Math.min(1,(sun.intensity-.5)/.75)),cov=st&&st.cov&&st.cov[SI.window];
 if(W.beam){W.beam.material.opacity=(cov?.04:.2)*day;W.pool.material.opacity=(cov?.08:.45)*day}
 if(W.dust){const a=W.dust.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+dt*.05;if(y>H-.2)y=.3;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(time*.6+i)*dt*.04)}a.needsUpdate=true;W.dust.material.opacity=.2+.35*day;W.dust.visible=cam.position.z<25}
 if(W.broom){W.broom.rotation.x=.5+Math.sin(time*4.5)*.45;W.nese.rotation.y=.5+Math.sin(time*.5)*.25}
 if(W.birds)W.birds.forEach((b,i)=>{if(b.fly){b.fly+=dt;b.position.y+=dt*(2+b.fly*4);b.position.x+=dt*b.dx;b.rotation.z=Math.sin(time*30)*.2;if(b.fly>3)b.visible=false;return}const t=time+b.ph,k=t%4;b.hd.rotation.z=k<.6?-Math.abs(Math.sin(k*10))*.9:Math.sin(t*1.3)*.15;b.position.y=GY()+(k>3.2&&k<3.5?Math.sin((k-3.2)/.3*Math.PI)*.25:0)});
 const gw=mats['#ffd98aemissive#ffd98aemissiveIntensity0.55'],sw=mats['#ffe2a0emissive#ffe2a0emissiveIntensity0.35'];if(gw)gw.emissiveIntensity=.55+(1-day)*1.7;if(sw)sw.emissiveIntensity=.35+(1-day)*1.2;
 if(shake>pS+.1)vib(Math.min(120,Math.round(shake*220)));pS=shake;
 W.folks.forEach((f,i)=>{if(f.b&&Math.abs(f.b.scale.x-1)<.001)f.b.scale.y=1+Math.sin(time*2.2+i)*.012;if(f.head)f.head.rotation.z=Math.sin(time*.9+i*1.7)*.06})};
polishWorld();
if(window.__ev)__ev.step=step; // test kancası da yeni adımı kullansın
// uygulama arka plana geçince oyun ve ses durur, sayaç işlemez
document.addEventListener('visibilitychange',()=>{if(document.hidden){paused=true;try{ac&&ac.suspend()}catch(e){}}else{paused=false;try{ac&&ac.resume()}catch(e){}}});

// gün ekranında küçük canlılık: kapıcı Neşe kapının önünü süpürür, güvercinlere dokununca havalanırlar
const hub0=hub;hub=function(...a){const r=hub0.apply(this,a);try{cameo()}catch(e){console.warn(e)}return r};
function cameo(){const K=best.K;if(!K||!W.ext||K.day%2||st.type==7)return;const y=GY(),p=W.nese=person(KAST.nese.o);p.position.set(-1.9,y,D+1.4);p.rotation.y=.5;world.add(p);
 const bm=W.broom=live(G(p,.55,1.1,.45));M(cyl(.08,.08,1.8,8),'#a8743a',0,-.35,0,bm);M(rb(.8,.4,.22,.06),'#e0b43c',0,-1.3,0,bm);bm.rotation.z=-.2;p.arms[1].rotation.z=.9}
$('c').addEventListener('pointerdown',e=>{if(!W.birds||!['list','eve','morn'].includes(st.mode))return;const v=new THREE.Vector3();let hit=0;
 W.birds.forEach(b=>{if(b.fly)return;b.getWorldPosition(v);const[x,y]=scr(v);if(Math.hypot(x-e.clientX,y-e.clientY)<60)hit=1});
 if(hit){W.birds.forEach((b,i)=>{if(!b.fly){b.fly=.01+i*.08;b.dx=(i%2?1:-1)*R(1.5,3)}});for(let i=0;i<6;i++)beep(R(900,1500),.04,'triangle',.05,R(600,1000),i*.05);vib(15)}},{passive:true});

// dokunduğun yerde küçük bir halka: telefonda dokunuşun algılandığını gösterir
$('c').addEventListener('pointerdown',e=>{if(!$('skip').hidden||!['tour','hide','list'].includes(st.mode))return;const r=document.createElement('span');r.className='rp';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),500)},{passive:true});

// telefonun geri tuşu ya da Esc: açık telefonu/defteri kapatır, oyundan çıkmaz
const ovl=['phone','book'];new MutationObserver(()=>{const op=ovl.some(i=>!$(i).hidden),hs=history.state&&history.state.ov;try{if(op&&!hs)history.pushState({ov:1},'');else if(!op&&hs)history.back()}catch(e){}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
addEventListener('popstate',()=>{PH.stopSnake();ovl.forEach(i=>{if(!$(i).hidden){$(i).hidden=true;if(i=='phone'&&best.K)ring(best.K)}})});
addEventListener('keydown',e=>{if(e.key=='Escape'&&ovl.some(i=>!$(i).hidden))history.back()});

// telefon her ekranda (ara sahneler hariç) duruyor; çık ve ses düğmeleri telefonun içinde
$('ph').onclick=()=>phone();
const step1=step;step=function(dt){if(!$('phone').hidden&&ticking)left+=dt; // telefon açıkken süre durur
 step1(dt);const v=!$('skip').hidden||!$('book').hidden;if($('ph').hidden!=v)$('ph').hidden=v;if(st&&st.mode!='list'){const em=$('ph').querySelector('em');if(!em.hidden)em.hidden=true;$('ph').classList.remove('hint')}};if(window.__ev)__ev.step=step;

// gün rozetine dokununca telefonda takvim açılır
$('dy').style.cursor='pointer';$('dy').onclick=()=>{if(best.K)phone('cal')};

// açılış ekranı: oyun hazır olunca kaybolur
requestAnimationFrame(()=>setTimeout(()=>{const b=$('boot');if(b){b.classList.add('gone');setTimeout(()=>b.remove(),600)}},300));
