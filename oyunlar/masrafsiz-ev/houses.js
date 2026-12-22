// Ev tipleri ve dış cephe. Yeni ev eklemek için HOUSES listesine bir kayıt yaz (en çok 8: ev kodunda 3 bit yer var).
const HOUSES=[
 {n:'Huzur Apartmanı',m:1,wall:['#f2987e','#f6a98f','#e07f66'],side:'#d9765c',wood:['#b8743c','#c27d43','#ad6b35','#6e3f1c'],tile:['#8fd0d8','#a9dfe5'],up:'#6fb9c2',low:['#8a6fb0','#6f5796'],sofa:['#2f9c95','#38aaa2','#2a8d87','#ffd326'],
  fac:'#17646d',trim:'#f4ede0',sky:['#4fb0e6','#d9f2f2'],land:'#7a9a5c',shops:['BAKKAL','EMLAK'],van:'#e8772e',
  bath:{bald:1,stache:1,hair:'#6b6670'},nb:{scarf:'#ff8fb1',top:'#5c8f4e',apron:1},hi:'Hoş geldin evladım, çay?',
  ad:[['Güneş alan cephe','Güneşi çatıdaki depo alıyor'],['Sessiz sokak','Gece üçle beş arası'],['Masrafsız','Çay parası size ait']]},
 {n:'Vize Öğrenci Evi',m:.6,wall:['#b9bdb8','#c6cac4','#8f9590'],side:'#9aa09b',wood:['#a88d6c','#b39875','#9c8262','#5f4c38'],tile:['#e6c84f','#f0d768'],up:'#c9ab35',low:['#4d7a86','#3a626d'],sofa:['#7a4a8c','#8c57a0','#6b3f7c','#8ee04e'],
  fac:'#a3a49c',trim:'#e8772e',sky:['#8aa9c4','#f2dcc2'],land:'#8c8f86',shops:['KOKOREÇ','FOTOKOPİ'],van:'#4d9a4a',
  bath:{hair:'#c2571f'},nb:{top:'#d92f24',hair:'#1f1a30',phones:1},hi:'Kanka not var mı?',
  ad:[['Okula yakın','Bisikletle iki saat'],['Eşyalı','Eski kiracı almaya korktu'],['Enerjik bina','Altta bas gitar çalınıyor']]},
 {n:'Taş Konak Dairesi',m:1.5,wall:['#e3bd83','#ecc992','#b98d52'],side:'#c99d62',wood:['#b5583a','#c06242','#a64f33','#6d2d1b'],tile:['#5f9fae','#78b4c1'],up:'#4b8492',low:['#a5503c','#86402f'],sofa:['#a51d2d','#b82636','#8c1726','#f0b23c'],
  fac:'#d9ad6a',trim:'#f3dcaa',sky:['#3f9bd8','#f7e2b8'],land:'#c9a062',shops:['BAKIRCI','KAHVE'],van:'#2f6fd9',
  bath:{bald:1,stache:1,hair:'#2a1c18'},nb:{top:'#3f4a5c',hat:'#4b3b30',stache:1,hair:'#ddd6cf'},hi:'Gel yeğenim, mırra içek.',
  ad:[['Tarihî doku','Sıva da o devirden kalma'],['Kalın taş duvar','Telefon çekmiyor'],['Yazın serin','Ocakta da serin']]},
 {n:'Martı Yalısı',m:3,wall:['#dfeaf0','#eef5f8','#9fbccb'],side:'#a9c4d2',wood:['#d8bd92','#e2c99f','#cdb084','#8f7450'],tile:['#2f6f9c','#3c80af'],up:'#255a80',low:['#e0a24a','#bd8536'],sofa:['#1f3f73','#284c88','#193462','#e9573f'],
  fac:'#b23a35',trim:'#fff8ec',sky:['#5cc0ea','#e4f7f5'],land:'#2f93bf',sea:1,shops:['KAYIKHANE','İSKELE'],van:'#1f3f73',
  bath:{bald:1,hair:'#fff'},nb:{top:'#f4f4f4',hat:'#fff',stache:1,hair:'#e8e4df'},hi:'Hoş geldin tayfa!',
  ad:[['Denize sıfır','Bazen eksi yarım metre'],['Martı sesiyle uyanın','Sabah dörtte'],['Tekneyle ulaşım','Çünkü yol yok']]},
 {n:'Bulut Rezidans',m:2.3,wall:['#4a4468','#544d75','#d8b25c'],side:'#3b3656',wood:['#ded9e2','#e9e5ec','#d3cdd9','#a9a1b3'],tile:['#26263a','#34344c'],up:'#1e1e30',low:['#2f7f78','#256560'],sofa:['#e6dfd3','#f3ede3','#d6cdbf','#e0559a'],
  fac:'#3a5f8f',trim:'#cfd8e6',sky:['#4a3f8f','#ff9d7a'],land:'#55506e',shops:['LOBİ','VALE'],van:'#2b2b3d',
  bath:{hair:'#17121c',shades:1},nb:{top:'#2b2b3d',hair:'#8a4a22',shades:1},hi:'Randevunuz var mıydı?',
  ad:[['Akıllı ev','Kapıyı canı isterse açıyor'],['Panoramik asansör','Arada durur, manzara izlersin'],['Makul aidat','Kira kadar']]},
 {n:'Değirmen Dairesi',m:1.8,wall:['#f3efe4','#e6dfcf','#c9bfa8'],side:'#cfc6b3',wood:['#9a6a3a','#a87643','#8c5e31','#553718'],tile:['#7fa8d8','#98bbe2'],up:'#5e88ba',low:['#c98a4b','#a66f38'],sofa:['#2b62a8','#3672bd','#225290','#ffe08a'],
  fac:'#ddd5c2',trim:'#2b62a8',sky:['#62b8e8','#fbeec5'],land:'#d9b84e',tall:2.6,shops:['FIRIN','UN DEPOSU'],van:'#8c5e31',
  bath:{bald:1,stache:1,hair:'#e8e4df'},nb:{scarf:'#fff',top:'#2b62a8',apron:1},hi:'Un var, çörek yapalım mı?',
  ad:[['Rüzgâr alan ev','Bazen rüzgâr evi alıyor'],['Kendi elektriği var','Rüzgâr çıkarsa'],['Döner manzara','Bulaşık da dönüyor']]},
 {n:'Peri Bacası Dairesi',m:2.6,wall:['#e6b795','#edc4a5','#c98f6c'],side:'#cf9c78',wood:['#c98f6c','#d39b78','#bd8462','#8c5a3d'],tile:['#c4624a','#d07860'],up:'#a14e39',low:['#6d5a8c','#584873'],sofa:['#d1822f','#e0943f','#b86f22','#6d3f8c'],
  fac:'#dcae88',trim:'#f0cfae',sky:['#7a6fc0','#ffc9a3'],land:'#d09a72',tall:2.4,shops:['ÇÖMLEKÇİ','BALONCU'],van:'#c4442f',
  bath:{hat:'#c4442f',stache:1,hair:'#3a2418'},nb:{top:'#c4624a',scarf:'#ffd326',apron:1},hi:'Testi kırıyorum, eğil!',
  ad:[['Doğal yalıtım','Matkap işlemiyor'],['Balon manzaralı','Balondakiler de seni görüyor'],['Milyon yıllık kaya','Tadilatı da o zamandan']]},
 {n:'Ay Dairesi',m:4,wall:['#dfe3ea','#eceff4','#9aa3b2'],side:'#b4bccb',wood:['#8a93a6','#959eb0','#7f889b','#59617a'],tile:['#e0559a','#ea72ae'],up:'#b53f7a',low:['#3b5a4c','#2d473b'],sofa:['#e8772e','#f58b45','#cf6420','#5fe0ff'],
  fac:'#d6dae3',trim:'#e8772e',sky:['#05060f','#2a2350'],land:'#a7a9b4',space:1,g:.25,shops:['OKSİJEN','KRATER KAFE'],van:'#e8e8ee',
  bath:{helmet:1,hair:'#2a1c18',stache:1},nb:{skin:'#7fd06a',top:'#6d3f8c',bald:1,hair:'#7fd06a',antenna:1},hi:'Bip bop. Çay?',
  ad:[['Şehir gürültüsünden uzak','384 bin kilometre kadar'],['Hafif ev','Çünkü yer çekimi yok gibi'],['Dünya manzaralı','Gitmek kısmen mümkün']]}];
// yeni binalar: mevcut bir stilin üstüne kendi renkleri ve kat sayısı. xu: standart 4 kattan fazlası
HOUSES[0].xu=1;HOUSES[1].xu=1;HOUSES[4].xu=2;
HOUSES.push(
 {...HOUSES[4],base:4,n:'Gökdelen Plaza',m:3.4,xu:6,fac:'#3d6b8f',trim:'#e8eef3',sky:['#4aa3e3','#e6f3fb'],shops:['KAFE','BANKA'],van:'#3d6b8f',hi:'Hoş geldiniz, kartınızı okutun.',
  ad:[['Şehir manzarası','Sisli günler hariç'],['7/24 güvenlik','Güvenlik görevlisi uyuyor'],['Akıllı bina','Kapı bazen açılmıyor']]},
 {...HOUSES[4],base:4,n:'Lale Rezidans',m:2.2,xu:4,fac:'#7d4a7a',trim:'#f6e9f2',sky:['#7fb4e6','#fbe3ef'],shops:['ÇİÇEKÇİ','KUAFÖR'],van:'#7d4a7a',hi:'Rezidansımıza hoş geldiniz.',
  ad:[['Havuzlu site','Havuz kışın kurbağalara ait'],['Kapalı otopark','Araba sığarsa'],['Peyzajlı bahçe','Çim plastik']]},
 {...HOUSES[1],base:1,n:'Kooperatif Blok',m:.8,xu:2,fac:'#a7adb3',trim:'#f2c14e',sky:['#93b4cc','#eef2f5'],shops:['TERZİ','FIRIN'],van:'#f2c14e',hi:'Kooperatif aidatını kim verecek?',
  ad:[['Uygun fiyat','Sebebi var'],['Toplu taşımaya yakın','Otobüs salonun önünden geçer'],['Geniş daire','Duvarlar ince']]},
 {...HOUSES[0],base:0,n:'Bahçeli Site',m:1.2,xu:1,fac:'#e9d9b8',trim:'#8a5a34',sky:['#5ab4e8','#e8f6e4'],shops:['MANAV','ECZANE'],van:'#4f7d4b',hi:'Bahçeye çiçek dikiyorum, hoş geldin.',
  ad:[['Bahçe içinde','Bahçe komşunun'],['Çocuk parkı','Salıncak gıcırdıyor'],['Doğayla iç içe','Karıncalar da öyle düşünüyor']]});

let TH=HOUSES[0],TI=0;

const rep=(id,w,h,f,rx,ry)=>{const k=id+'|'+rx.toFixed(2)+ry.toFixed(2);if(tx[k])return tx[k];const t=tex(id,w,h,f).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.needsUpdate=true;return tx[k]=t};
const facMat=(w,h)=>mat('#fff',{map:rep('fac'+TY,256,256,c=>{const F=TH.fac;c.fillStyle=F;c.fillRect(0,0,256,256);const a=(v,x,y,w,h)=>{c.fillStyle=v;c.fillRect(x,y,w,h)};
 if(TI==0)for(let y=0;y<16;y++)for(let x=0;x<16;x++)a(['#1c717b','#1a6a74','#20798a','#1a6a74'][(x*3+y*5+x*y)%4],x*16+1,y*16+1,14,14);
 if(TI==1){for(let i=0;i<60;i++)a(`rgba(${i%2?255:40},${i%2?255:40},${i%2?250:50},.07)`,(i*67)%256,(i*101)%256,20+(i*13)%50,6+(i*7)%30);a('#7d7f78',0,0,256,4);a('#7d7f78',126,0,4,256);for(const x of[20,108,148,236])for(const y of[24,232]){c.fillStyle='#74766f';c.beginPath();c.arc(x,y,4,0,7);c.fill()}}
 if(TI==2)for(let y=0;y<6;y++)for(let x=-1;x<4;x++){const o=(y%2)*36;a(['#dcb272','#e4bd80','#cfa15e','#d9ab69'][(x+5+y*3)%4],x*72+o+2,y*43+2,68,39);a('#ffffff22',x*72+o+2,y*43+2,68,4)}
 if(TI==3)for(let y=0;y<12;y++){a(y%2?'#b94039':'#ad3631',0,y*21.4,256,20);a('#7e231f',0,y*21.4+19,256,2.4)}
 if(TI==4)for(let y=0;y<4;y++)for(let x=0;x<4;x++){const g=c.createLinearGradient(x*64,y*64,x*64+64,y*64+64);g.addColorStop(0,['#6d93c4','#f0a58c','#54789f','#8f7fb8'][(x+y*3)%4]);g.addColorStop(1,'#2e4f7c');c.fillStyle=g;c.fillRect(x*64+3,y*64+3,58,58)}
 if(TI==5)for(let i=0;i<26;i++)a(i%3?'#d0c6b0':'#b9ad94',(i*97)%250,(i*61)%250,16+(i*7)%16,8+(i*5)%8);
 if(TI==6)for(let i=0;i<9;i++){c.fillStyle=i%2?'#d0a07a':'#e6bd9a';c.fillRect(0,i*29,256,16);for(let q=0;q<6;q++){c.beginPath();c.ellipse((q*47+i*31)%256,i*29+16,26,5,0,0,7);c.fill()}}
 if(TI==7)for(let y=0;y<2;y++)for(let x=0;x<2;x++){a('#c9cfdb',x*128+4,y*128+4,120,120);a('#aab2c2',x*128+4,y*128+118,120,6);c.fillStyle='#8b93a5';for(const[p,q]of[[14,14],[114,14],[14,110],[114,110],[64,14],[64,110]]){c.beginPath();c.arc(x*128+p,y*128+q,4,0,7);c.fill()}}},w/4,h/4)});
const signTex=(t,bg,fg)=>tex('sg'+t+bg,512,112,c=>{c.fillStyle=bg;c.fillRect(0,0,512,112);c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(8,8,496,96);c.fillStyle=fg;c.font='900 66px Rubik,sans-serif';c.textAlign='center';c.fillText(t,256,80,470)});
const glow=(c,o=.5)=>mat(c,{emissive:c,emissiveIntensity:o});

function windowAt(par,x,y,z,lit,w=1.9,h=2.3){const g=G(par,x,y,z),gl=lit?glow('#ffd98a',.55):mat(TI==4?'#8fb4da':'#2c5470',{roughness:.25});
 if(TI==7){const q=Math.max(w,h)*.5;M(new THREE.TorusGeometry(q,.18,10,28),TH.trim,0,0,.06,g);M(cyl(q,q,.12,28),gl,0,0,.02,g).rotation.x=1.57;M(sph(q*.16,8),'#fff',-q*.4,q*.4,.1,g).scale.z=.2;return g}
 if(TI==2||TI==6){const arch=(w,h,d,m,z)=>{const s=new THREE.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2-w/2);s.absarc(0,h/2-w/2,w/2,0,Math.PI);const e=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14});M(e,m,0,0,z,g)};arch(w,h+.3,.16,TH.trim,0);arch(w-.4,h-.1,.04,gl,.16);for(let i=-1;i<2;i++)M(box(.05,h-.5,.05),'#3c2a1c',i*.35,-.2,.24,g)}
 else if(TI==4){M(rb(w+.5,h+.6,.1,.04),TH.trim,0,0,0,g);M(box(w+.3,h+.4,.1),gl,0,0,.04,g);M(box(.06,h+.4,.1),TH.trim,0,0,.07,g)}
 else{M(rb(w,h,.14),TH.trim,0,0,0,g);M(box(w-.3,h-.3,.1),gl,0,0,.05,g);M(box(.07,h-.3,.1),TH.trim,0,0,.07,g);M(box(w-.3,.07,.1),TH.trim,0,.2,.07,g);M(rb(w+.3,.14,.5),TH.trim,0,-h/2,.2,g);
  if(TI==3||TI==5)for(const s of[-1,1])for(let i=0;i<2;i++)M(rb(.5,h/2-.08,.08,.03),TI==5?'#2b62a8':'#2f6b58',s*(w/2+.28),(i-.5)*h/2,.06,g);
  if(TI==0&&lit)for(let i=0;i<3;i++){M(cyl(.16,.12,.25,12),'#c4552d',-.6+i*.6,-h/2+.2,.3,g);M(sph(.2,10),i%2?'#ff8fb1':'#52a757',-.6+i*.6,-h/2+.45,.3,g)}
  if(TI==1&&!lit){M(rb(.9,.55,.4,.05),'#e8e8e4',.3,-h/2-.4,.25,g);M(cyl(.2,.2,.05,16),'#555',.12,-h/2-.4,.46,g).rotation.x=1.57}}
 return g}
function balcony(par,x,y,z){const g=G(par,x,y,z);M(rb(3.4,.2,1.2,.05),TH.trim,0,0,.6,g);
 if(TI==4||TI==7){const m=M(box(3.4,.95,.06),mat('#bfe0f5',{transparent:true,opacity:.45,roughness:.1}),0,.55,1.15,g);m.castShadow=false;M(box(3.4,.07,.1),TH.trim,0,1.05,1.15,g);return g}
 M(rb(3.4,.1,.12,.03),TH.trim,0,1.05,1.12,g);for(let i=0;i<12;i++)TI==2?M(cyl(.07,.1,.9,10),TH.trim,-1.6+i*.291,.55,1.12,g):M(box(.06,.95,.06),TI==3?TH.trim:'#2b3440',-1.6+i*.291,.55,1.12,g);return g}
function tree(x,y,z,k=1){const g=G(W.ext,x,y,z);g.scale.setScalar(k);M(cyl(.16,.25,2.4,10),'#6b4326',0,1.2,0,g);for(const[a,b,c,r]of[[0,3.1,0,1.1],[-.75,2.6,.2,.8],[.8,2.7,-.1,.85],[.1,3.9,0,.75]])M(sph(r,14),TI==2?'#7f9a45':'#4d9a4a',a,b,c,g);return g}

function exterior(){const E=W.ext=G(world),y0=GY(),t=TOP(),lv=LV(),fa=-1-lv,fb=Math.round(t/FL)-1,hh=t-y0,cy=(t+y0)/2,trim=TH.trim,Z=D-.15;
 for(const s of[-1,1]){const x=s*5.375;M(box(4.25,hh,.3),facMat(4.25,hh),x,cy,Z,E).userData.keep=1;for(let f=fa;f<=fb;f++)windowAt(E,x,f*FL+2.2,D,(f+s+4+40)%3==0);
  if(TI==0||TI==1)for(let f=fa;f<=fb+1;f++)M(box(4.35,.22,.5),trim,x,f*FL-.18,D,E);
  if(TI==2||TI==3||TI==7)M(rb(.5,hh,.5,.06),trim,s*7.35,cy,Z,E)}
 // satılık dairenin altında ve üstünde kalan ekstra katların orta cephesi
 for(let f=fa;f<=fb;f++){if(f>=-1&&f<=1)continue;const g=G(E,0,f*FL-.18,D+.12);g.userData.keep=1;M(box(6.5,FL,.2),facMat(6.5,FL),0,FL/2,0,g);windowAt(g,0,2.45,.1,(f+40)%3==1,2.6,3);balcony(g,0,.6,.1);if(TI<2)M(box(6.5,.22,.4),trim,0,0,.1,g)}
 // zemin kat
 M(box(6.5,FL-.35,.3),facMat(6.5,FL),0,y0+(FL-.35)/2,Z,E);
 M(rb(2,3.1,.2,.1),trim,0,y0+1.55,D+.04,E);M(rb(1.6,2.75,.14,.06),TI==3?'#2f6b58':TI==4?'#8fb4da':'#5a2f1c',0,y0+1.38,D+.16,E);M(sph(.09,10),'#ffd326',.55,y0+1.35,D+.28,E);M(rb(2.8,.3,1.2,.05),'#cfc6b6',0,y0+.15,D+.6,E);
 const nm=M(box(3.4,.74,.12),[mat(trim),mat(trim),mat(trim),mat(trim),mat('#fff',{map:signTex(TH.n.toLocaleUpperCase('tr'),'#1c1a2e','#ffd326')}),mat(trim)],0,y0+3.62,D+.12,E);
 TH.shops.forEach((t,i)=>{const x=i?5.1:-5.1;M(rb(3.5,2.5,.14,.05),trim,x,y0+1.5,D+.03,E);M(box(3.2,2.2,.1),glow('#ffe2a0',.35),x,y0+1.5,D+.08,E);for(let k=0;k<5;k++)M(rb(.4,R(.3,.8),.2,.04),['#d92f24','#4d9a4a','#ffd326','#2f6fd9','#fff'][k],x-1.2+k*.6,y0+.8,D+.2,E);
  M(box(3.6,.79,.14),[0,1,2,3,4,5].map(q=>q==4?mat('#fff',{map:signTex(t,i?'#17646d':'#d92f24','#fff')}):mat('#fff')),x,y0+3.6,D+.14,E);for(let k=0;k<8;k++){const a=M(rb(.45,.08,1.1,.02),k%2?'#fff':i?'#17646d':'#d92f24',x-1.58+k*.45,y0+2.95,D+.55,E);a.rotation.x=.45}});
 signature(E);
 // çatı
 if(TI==0||TI==1){M(rb(15.4,.7,.5,.08),trim,0,t+.35,Z,E);for(const x of[-5,-2.2,4.6]){const d=G(E,x,t+.7,1);M(cyl(.05,.05,1,8),'#777',0,.5,0,d);const p=M(new THREE.SphereGeometry(.75,18,8,0,7,0,.9),mat('#e9eef0',{side:2}),0,1.2,0,d);p.rotation.set(-1.9,0,.3)}
  if(TI==0)for(const x of[.4,2.4]){M(cyl(.45,.45,1.5,16),'#dfe6e8',x,t+1.9,.6,E).rotation.z=1.57;M(box(1.5,1.5,.08),'#1e3a66',x,t+1.15,1.2,E).rotation.x=-.6}
  if(TI==1){for(let k=0;k<5;k++)M(box(.9,.8,.05),['#ff8fb1','#fff','#ffd326','#2f6fd9','#8ee04e'][k],-1+k*1.15,t+1.5,1.5,E);M(cyl(.02,.02,6.4,5),'#333',1.3,t+1.95,1.5,E).rotation.z=1.57;
   decal(3.9,1.9,tex('graf',400,200,c=>{c.lineJoin='round';c.textAlign='center';c.font='900 100px Rubik,sans-serif';c.translate(200,120);c.rotate(-.06);c.lineWidth=26;c.strokeStyle='#1c1a2e';c.strokeText('KALDIM',0,0,370);c.lineWidth=10;c.strokeStyle='#fff';c.strokeText('KALDIM',0,0,370);const g=c.createLinearGradient(0,-80,0,10);g.addColorStop(0,'#ffd326');g.addColorStop(1,'#e0559a');c.fillStyle=g;c.fillText('KALDIM',0,0,370)}),E,-5.35,-.1,D+.3)}}
 if(TI==2){M(rb(15.5,.5,.8,.08),trim,0,t+.25,Z,E);for(let k=0;k<11;k++)M(rb(.8,.8,.5,.1),'#d9ad6a',-7+k*1.4,t+.8,Z,E);M(new THREE.SphereGeometry(2.1,24,12,0,7,0,1.57),'#e8c384',0,t+.9,0,E);M(cyl(.06,.06,1,8),'#c9962e',0,t+3.4,0,E)}
 if(TI==3){const s=new THREE.Shape();s.moveTo(-8.4,0);s.lineTo(8.4,0);s.lineTo(4.6,2.9);s.lineTo(-4.6,2.9);const r=M(new THREE.ExtrudeGeometry(s,{depth:3,bevelEnabled:false}),'#c65a3a',0,t+.3,0,E);M(rb(16.6,.35,3.6,.08),trim,0,t+.2,1.6,E);for(let k=0;k<3;k++)for(let q=0;q<14-k*2;q++)M(cyl(.12,.12,.9,8),'#d66b48',-(13-k*2)*.5*1.05+q*1.05,t+.9+k*.85,3.02,E);M(rb(1,1.6,1,.06),'#8c3f2c',3,t+3.5,1,E)}
 if(TI>4)W.blades=null;
 if(TI==5){for(const s of[-1,1])for(let k=0;k<9;k++)M(sph(R(.35,.6),10),k%2?'#d8cfba':'#c5baa2',s*(7.3+R(.3)),y0+.3+k*R(.5,.7),Z,E);M(rb(15.6,.5,.8,.08),trim,0,t+.25,Z,E);M(new THREE.ConeGeometry(5.6,4.4,28),'#8c5e31',0,t+2.7,-1.5,E);for(let k=0;k<3;k++)M(new THREE.TorusGeometry(4.9-k*1.5,.09,6,30),'#6e4722',0,t+1.15+k*1.2,-1.5,E).rotation.x=1.57;
  const b=W.blades=live(G(E,0,t+3,D+.9));M(cyl(.45,.45,1,16),'#553718',0,0,-.3,b).rotation.x=1.57;M(cyl(.14,.2,3.6,10),'#553718',0,0,-2,b).rotation.x=1.57;for(let k=0;k<4;k++){const w=G(b);w.rotation.z=k*1.571+.4;M(box(.14,4,.14),'#6e4722',0,2,0,w);M(box(1,3,.05),'#fff8ec',.58,2.4,0,w);for(let q=0;q<4;q++)M(box(1.05,.07,.1),'#6e4722',.55,1.1+q*.85,.02,w)}flat(b)}
 if(TI==6){for(const s of[-1,1])for(let k=0;k<13;k++)M(sph(R(1,1.7),14),['#dcae88','#d3a27b','#e6bd9a'][k%3],s*(7.4+Math.sin(k*1.3)*.5),y0+.5+k*1.45,Z-.9,E).scale.z=.55;
  M(cyl(6.4,8,1.6,26),'#d3a27b',0,t+.7,-1.6,E);M(cyl(4.4,6.4,1.8,26),'#dcae88',0,t+2.3,-1.6,E);const c=M(new THREE.ConeGeometry(6,3.6,26),'#6f4b3a',0,t+4.9,-1.6,E);M(cyl(6,5.4,.5,26),'#5d3d2f',0,t+3,-1.6,E);for(const x of[-2.4,0,2.4])M(cyl(.5,.5,.2,16),'#3c2a22',x,t+1.9,3.3+(x?-.35:0),E).rotation.x=1.4}
 if(TI==7){M(rb(15.4,.7,.6,.1),trim,0,t+.35,Z,E);M(new THREE.SphereGeometry(3,26,14,0,7,0,1.57),mat('#bfe8ff',{transparent:true,opacity:.55,roughness:.1}),-2.6,t+.6,0,E);for(const x of[-3.8,-2.4,-1.4])M(sph(.7,12),'#52a757',x,t+1.2,.6,E);M(cyl(.1,.16,2.6,10),'#8b93a5',4.4,t+1.9,.5,E);const p=M(new THREE.SphereGeometry(1.3,20,10,0,7,0,1),mat('#f4f6fa',{side:2}),4.4,t+3.6,.5,E);p.rotation.set(-2,0,.5);W.lamp=live(M(sph(.2,12),glow('#5fe0ff',1),0,t+1.1,D,E))}
 if(TI==4){M(rb(15.4,1,.6,.1),trim,0,t+.5,Z,E);M(cyl(2.4,2.4,.3,28),'#55506e',-1.5,t+1.1,0,E);M(cyl(.08,.12,3.4,8),'#ddd',5,t+2.6,1,E);W.lamp=live(M(sph(.2,12),glow('#ff3b2e',1),5,t+4.4,1,E))}
 // açılan ön cephe: her kat, bebek evi gibi soldan menteşeli
 W.front=[-1,0,1].map(f=>{const p=live(G(E,-3.25,f*FL-.18,D+.12)),g=G(p,3.25,0,0);M(box(6.5,FL,.2),facMat(6.5,FL),0,FL/2,0,g);windowAt(g,0,2.45,.1,f==0,2.6,3);balcony(g,0,.6,.1);if(TI<2)M(box(6.5,.22,.4),trim,0,.02,.1,g);
  if(f==0){const b=M(box(2.9,.75,.05),[0,1,2,3,4,5].map(q=>q==4?mat('#fff',{map:signTex('SATILIK','#d92f24','#fff')}):mat('#d92f24')),0,1.15,1.35,g)}
  for(const s of[-1,1])if(TI!=4&&TI!=7)M(cyl(.16,.13,.3,12),'#c4552d',s*1.3,.85,.7,g),M(sph(.32,12),s>0?'#52a757':'#ff8fb1',s*1.3,1.2,.7,g);const fm=flat(p);fm.traverse(o=>{if(o.isMesh)o.castShadow=false});return fm});
 // sokak ya da deniz
 M(box(90,.4,70),TH.land,0,y0-.5,-24,E);
 if(TH.sea){W.sea=M(box(90,.3,40),mat('#2f93bf',{roughness:.25}),0,y0-.6,D+21.5,E);M(rb(16,.5,2.2,.05),'#cdb084',0,y0-.12,D+1.3,E);for(let k=0;k<7;k++)M(cyl(.16,.16,1.4,10),'#7c5f3a',-7.2+k*2.4,y0-.3,D+2.3,E);for(let k=0;k<9;k++)M(box(R(1.5,3),.04,.14),'#bfe8f2',R(-14,14),y0-.43,D+R(4,13),E)}
 else if(TH.space){for(let k=0;k<26;k++){const q=R(.6,2.2),x=R(-26,26),z=D+R(2.6,13);const m=M(new THREE.TorusGeometry(q,q*.22,8,22),'#b9bbc6',x,y0-.3,z,E);m.rotation.x=1.57;m.scale.z=.6;M(cyl(q*.9,q*.9,.04,20),'#878a98',x,y0-.28,z,E)}M(rb(3.4,.16,7,.05),'#c3c8d4',0,y0-.15,D+3.6,E);const f=G(E,8.4,y0,D+1.5);M(cyl(.06,.06,3.4,8),'#fff',0,1.7,0,f);M(box(1.7,1,.05),[0,1,2,3,4,5].map(q=>q==4?mat('#fff',{map:signTex('KİRALIK','#17646d','#fff')}):mat('#17646d')),.9,2.8,0,f)}
 else{M(box(90,.3,3.2),'#cfc6b6',0,y0-.15,D+1.6,E);M(box(90,.3,40),'#4a4a58',0,y0-.42,D+23.2,E);for(let k=0;k<14;k++)M(box(1.8,.03,.25),'#f4ede0',-26+k*4,y0-.26,D+7,E);if(TI==5){for(let k=0;k<60;k++){const x=R(-24,24);if(Math.abs(x)<8.6)continue;const z=R(-6,1.5),w=G(E,x,y0-.3,z);M(cyl(.04,.05,1.5,5),'#c79f35',0,.75,0,w);M(capg(.1,.35),'#ecc95a',0,1.65,0,w)}}else if(TI==6){for(const[x,z,k]of[[-11.5,-3,1.1],[-15,-7,1.5],[12,-4,1.3],[16,-8,1.7]]){M(cyl(.9*k,1.7*k,6*k,16),'#d8a982',x,y0+3*k,z,E);M(new THREE.ConeGeometry(1.5*k,2*k,16),'#7d5645',x,y0+6.9*k,z,E)}}else{tree(-9.6,y0,1.5,1.15);tree(9.8,y0,.5,1.35)}M(cyl(.07,.09,4.4,8),'#39414a',8,y0+2.2,D+2.6,E);M(sph(.32,12),glow('#ffe9a8',.8),8,y0+4.5,D+2.6,E)}
 // arkadaki şehir
 if(TI<5&&TI!=3){const bc=new THREE.Color(TH.sky[1]).lerp(new THREE.Color(TH.fac),.35),wc=new THREE.Color(TH.sky[1]).lerp(new THREE.Color('#ffffff'),.5),dk=bc.clone().multiplyScalar(.78),lit=TI==4?'#ffd98a':wc.getStyle();
  // arka plan şehri: pencereli bloklar, uzaktakiler daha soluk
  for(let k=0;k<13;k++){const h=R(7,19),w=R(4,5.4),x=-34+k*5.6,z=-15-k%3*3;if(Math.abs(x)<7)continue;const t=rep('bgw'+TY,64,64,c=>{c.fillStyle=bc.getStyle();c.fillRect(0,0,64,64);c.fillStyle=dk.getStyle();c.fillRect(0,0,64,6);for(let y=0;y<2;y++)for(let q=0;q<2;q++){c.fillStyle=(y+q)%3==0?lit:dk.getStyle();c.fillRect(8+q*30,14+y*26,18,16)}},1,1),bg=box(w,h,3).clone(),uv=bg.attributes.uv;for(let v=16;v<20;v++)uv.setXY(v,uv.getX(v)*Math.round(w/1.5),uv.getY(v)*Math.round(h/1.8));for(let v=0;v<8;v++)uv.setXY(v,uv.getX(v)*2,uv.getY(v)*Math.round(h/1.8));
   const m=M(bg,[mat('#fff',{map:t}),mat('#fff',{map:t}),mat(bc.getStyle()),mat(bc.getStyle()),mat('#fff',{map:t}),mat(bc.getStyle())],x,y0+h/2-.3,z,E);m.castShadow=false;M(box(w+.3,.4,3.3),dk.getStyle(),x,y0+h-.1,z,E).castShadow=false;if(k%3==1){M(cyl(.06,.06,1.4,6),'#777',x+1,y0+h+.6,z,E).castShadow=false}}}
 if(TI==3){// deniz evi: arkada uzak kıyı, küçük evler, deniz feneri ve tekneler (denizin içinde apartman yok)
  const zz=-40,lc='#8fb26b';M(box(90,2.2,6),lc,0,y0+.4,zz,E).castShadow=false;M(box(90,.6,6.4),'#e9d8a6',0,y0-.6,zz+.4,E).castShadow=false;
  for(let k=0;k<14;k++){const x=-40+k*6+R(-1.5,1.5);if(Math.abs(x)<9)continue;const hh=R(1,1.8);M(box(1.6,hh,1.4),'#f4efe6',x,y0+1.5+hh/2,zz,E).castShadow=false;M(new THREE.ConeGeometry(1.25,.8,4),'#c8553d',x,y0+1.5+hh+.4,zz,E).rotation.y=.785}
  M(cyl(.5,.7,5,10),'#f4efe6',-24,y0+4,zz+1,E).castShadow=false;for(let r=0;r<3;r++)M(cyl(.62,.62,.5,10),'#d92f24',-24,y0+2.2+r*1.4,zz+1,E).castShadow=false;M(sph(.5,10),'#ffd98a',-24,y0+6.8,zz+1,E);
  for(const[x,zb]of[[-14,-24],[17,-28]]){const bt=G(E,x,y0+.15,zb);M(rb(2.6,.6,1,.2),'#ffffff',0,0,0,bt);M(rb(1,.5,.7,.1),'#2f6fd9',.3,.55,0,bt);M(cyl(.05,.05,2.2,5),'#7a5a3a',-.5,1.2,0,bt);M(new THREE.ConeGeometry(.6,1.6,3),'#fff3d0',-.2,1.3,0,bt).rotation.z=-.2}}
 W.clouds=[];if(TH.space){const e=live(G(E,9,14,-34));M(sph(4.6,30),new THREE.MeshBasicMaterial({color:'#2f7fd0'}),0,0,0,e);for(let k=0;k<9;k++)M(sph(1.5,14),new THREE.MeshBasicMaterial({color:k%3?'#4fae5a':'#fff'}),R(-2.7,2.7),R(-2.9,2.9),3.3,e).scale.set(R(.7,1.3),R(.4,.8),.35);flat(e);W.earth=e;for(let k=0;k<70;k++)M(box(.16,.16,.1),new THREE.MeshBasicMaterial({color:'#fff'}),R(-45,45),R(-4,40),-40,E).castShadow=false}
 else if(TI==6)for(let k=0;k<6;k++){const c=live(G(E,-18+k*7,R(5,16),-11-k%3*4));balloon(c,k);flat(c);W.clouds.push(c)}
 else for(let k=0;k<6;k++){const c=live(G(E,-20+k*8,R(7,16),-12));for(let q=0;q<4;q++)M(sph(R(.8,1.5),12),new THREE.MeshBasicMaterial({color:TI==4?'#ffc4a8':'#fff'}),q*1.3-2,R(-.2,.4),0,c).castShadow=false;flat(c);W.clouds.push(c)}
 if(TI==3||TI==0)for(let k=0;k<3;k++){const b=G(E,-3+k*3.4,t+(TI==3?3.35:.9),TI==3?1.6:2.6);M(sph(.26,12),'#fff',0,0,0,b).scale.set(1.4,.9,.9);M(sph(.17,12),'#fff',.3,.28,0,b);M(new THREE.ConeGeometry(.05,.2,8),'#ffb02e',.5,.27,0,b).rotation.z=-1.57}
 flat(E);E.userData.live=1;E.children.forEach(c=>{if(c.material&&c.material.map&&c.material.map===facMat(4.25,FL*4).map)c.userData.keep=1})}
const balloon=(c,k)=>{const q=['#d92f24','#ffd326','#2f6fd9','#4d9a4a','#e0559a','#e8772e'];for(let i=0;i<8;i++)M(new THREE.SphereGeometry(1.5,4,14,i*.785,.785),q[(k+i%2*2)%6],0,0,0,c).scale.y=1.12;M(new THREE.ConeGeometry(.95,1,14,1,true),mat(q[k%6],{side:2}),0,-1.5,0,c).rotation.x=3.14;M(rb(.7,.5,.7,.06),'#8c5e31',0,-2.5,0,c);for(const x of[-.3,.3])M(cyl(.02,.02,.7,5),'#333',x,-2,0,c)};
function props(){ // evin kendi eşyası; kusur noktalarının dışında durur
 const g=G(world),L=(w,h,t,z,y)=>{const m=decal(w,h,t,g,-2.98,y,z);m.rotation.y=1.57;return m};
 if(TI==0){M(rb(.7,1.1,.12,.05),'#7a4522',2.95,2.7,.4,g).rotation.y=-1.57;M(cyl(.26,.26,.06,20),'#fff',2.86,2.85,.4,g).rotation.z=1.57}
 if(TI==1){const b=G(g,-2.85,2.2,.5);for(const z of[-.65,.65])M(new THREE.TorusGeometry(.42,.05,8,24),'#222',0,0,z,b).rotation.y=1.57;for(const[a,y,r]of[[0,.25,1.57],[-.3,.15,.9],[.3,.15,-.9]]){const m=M(cyl(.04,.04,.9,8),'#e8772e',0,y,a,b);m.rotation.x=r}
  for(let k=0;k<4;k++)M(rb(.75,.09,.75,.03),k%2?'#e9d9b8':'#d92f24',2.55,.06+k*.1,-.4,g).rotation.y=k*.15}
 if(TI==2){const j=G(g,2.6,0,-.5);M(sph(.36),'#c9762e',0,.4,0,j);M(cyl(.14,.2,.5,16),'#c9762e',0,.85,0,j);M(new THREE.TorusGeometry(.2,.04,8,18),'#c9762e',.3,.7,0,j);L(1.3,1.9,T.kilim(),.5,2.4)}
 if(TI==3){const w=G(g,-2.9,2.5,.5);w.rotation.y=1.57;M(new THREE.TorusGeometry(.5,.07,8,28),'#8a5a2c',0,0,0,w);for(let k=0;k<4;k++)M(cyl(.04,.04,1.35,8),'#8a5a2c',0,0,0,w).rotation.z=k*.785;M(cyl(.12,.12,.12,12),'#ffd326',0,0,.05,w).rotation.x=1.57;M(new THREE.TorusGeometry(.36,.12,10,22),'#e9573f',2.85,2.2,.6,g).rotation.y=1.57}
 if(TI==4){M(box(.06,.1,3.4),glow('#ff5fb0',1),-2.95,3.2,.2,g);M(box(.06,.1,3.4),glow('#5fe0ff',1),2.95,3.2,.2,g);const r=G(g,2.55,0,-.4);M(cyl(.34,.34,.14,24),'#222',0,.1,0,r);M(cyl(.08,.08,.04,12),glow('#5fe0ff',1),0,.19,0,r);W.robot=live(r)}
 if(TI==5){for(const[x,z]of[[2.5,-.5],[2.7,.2]]){M(capg(.3,.35),'#e8d8b4',x,.4,z,g);M(cyl(.1,.16,.18,10),'#d4c090',x,.86,z,g)}const w=G(g,-2.9,2.4,.5);w.rotation.y=1.57;M(new THREE.TorusGeometry(.55,.1,8,12),'#6e4722',0,0,0,w);for(let k=0;k<10;k++){const m=M(box(.1,.16,.12),'#6e4722',Math.cos(k*.628)*.68,Math.sin(k*.628)*.68,0,w);m.rotation.z=k*.628}}
 if(TI==6){for(let k=0;k<3;k++){M(sph(.26-k*.03),['#c4624a','#2f6b8c','#d1822f'][k],2.6,.26,-.7+k*.55,g);M(cyl(.08,.14,.25,12),['#c4624a','#2f6b8c','#d1822f'][k],2.6,.55,-.7+k*.55,g)}L(1.2,1.7,T.kilim(),.6,2.4)}
 if(TI==7){const a=G(g,2.6,0,-.5);M(sph(.34),'#f4f6fa',0,.45,0,a);M(sph(.26),mat('#1d2c52',{roughness:.1}),0,.47,.15,a);M(cyl(.3,.34,.14,16),'#e8772e',0,.1,0,a);L(1,1,tex('gez',128,128,c=>{c.fillStyle='#1d1b3a';c.fillRect(0,0,128,128);c.fillStyle='#ffd326';c.beginPath();c.arc(64,64,30,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.ellipse(64,64,54,14,-.4,0,7);c.stroke()}),.5,2.5)}}
function vehicle(){const g=G(W.ext,0,GY()-.25,D+5.2),w=g.w=[];live(g);g.boxes=live(G(g));const bx=(x,y,z,s)=>{M(rb(s,s*.8,s,.04),'#c79a63',x,y,z,g.boxes);M(box(s*.18,s*.81,s*1.01),'#eadcbc',x,y,z,g.boxes)};
 if(TH.sea){const s=new THREE.Shape();s.moveTo(-3,1.1);s.lineTo(3.5,1.3);s.quadraticCurveTo(2.8,0,1.9,-.2);s.lineTo(-2.5,-.2);const h=new THREE.ExtrudeGeometry(s,{depth:1.9,bevelSize:.12,bevelThickness:.15,bevelSegments:2});h.translate(0,0,-.95);M(h,'#fff8ec',0,0,0,g);M(box(5.9,.22,2.3),TH.van,.1,.85,0,g);M(rb(1.3,1.5,1.4,.1),TH.van,-1.7,1.9,0,g);M(box(.8,.6,1.45),'#bfe0f5',-1.6,2.1,0,g);bx(.2,1.6,.2,1);bx(1.3,1.55,-.1,.85);bx(.5,2.3,.1,.7)}
 else{M(rb(3.5,1,2,.12),TH.van,-.6,1.2,0,g);M(rb(1.5,2.1,2,.22),TH.van,1.95,1.6,0,g);M(box(.8,.8,2.04),'#bfe0f5',2.15,2.05,0,g);M(box(.06,.8,1.6),'#bfe0f5',2.71,2.05,0,g);M(sph(.17,10),glow('#fff3b0',1),2.68,1.1,.7,g);for(const x of[-1.5,1.7])for(const z of[-.95,.95]){const q=live(G(g,x,TH.space?.65:.5,z));q.scale.setScalar(TH.space?1.35:1);M(cyl(.5,.5,.3,20),'#1c1a22',0,0,0,q);q.rotation.x=1.57;M(cyl(.2,.2,.32,8),'#cfd3d6',0,0,0,q);flat(q);w.push(q)}
  bx(-1.6,2.2,.2,1);bx(-.5,2.15,-.2,.9);bx(-1,3,.1,.75);M(rb(.5,1.3,.5,.1),TH.sofa[0],.5,2.3,.3,g.boxes)}
 flat(g.boxes);return flat(g)}

// her yeni binaya kendine özgü dış detay: benzer görünmesinler
function signature(E){const y0=GY(),t=TOP(),n=TH.n,Zf=D+.4;
 if(n=='Bahçeli Site'){// kırma kiremit çatı, önde çitli bahçe, çiçek tarhları, salıncak
  const r=M(new THREE.ConeGeometry(9.6,3.2,4),'#b5523b',0,t+1.6,D-3.6,E);r.rotation.y=.785;r.scale.set(1,1,.55);
  for(let x=-8;x<=8;x+=.7)M(box(.12,.9,.08),'#fff8ec',x,y0+.45,D+5.2,E);M(box(16.8,.1,.1),'#fff8ec',0,y0+.75,D+5.2,E);M(box(16.8,.1,.1),'#fff8ec',0,y0+.35,D+5.2,E);
  for(const s of[-1,1]){M(rb(4.6,.8,.9,.3),'#3f8a43',s*5.4,y0+.4,D+3.9,E);for(let i=0;i<5;i++)M(sph(.22,8),['#ff8fb1','#ffd326','#fff','#d92f24','#b58cf0'][i],s*(3.6+i*.9),y0+.95,D+4,E);
   const tr=G(E,s*7.6,y0,D+2.6);M(cyl(.18,.24,2.4,8),'#7a5a3a',0,1.2,0,tr);M(sph(1.3,12),'#4f9a4a',0,3,0,tr);M(sph(.9,10),'#5fb05a',.5,3.7,.3,tr)}
  const sw=G(E,-3.6,y0,D+3.2);for(const s of[-1,1])M(cyl(.07,.07,2.4,6),'#6c7182',s*.9,1.2,0,sw).rotation.z=s*.12;M(cyl(.06,.06,2,6),'#6c7182',0,2.35,0,sw).rotation.z=1.57;M(box(.8,.08,.35),'#d92f24',0,.7,0,sw)}
 if(n=='Kooperatif Blok'){// çatıda su depoları, yanlarda klimalar, balkonlarda çamaşır
  for(const x of[-5,-2.5,2.5,5])M(cyl(.6,.6,1.2,12),'#dfe3e6',x,t+.8,D-2,E);
  for(let f=Math.round(y0/FL)+1;f<Math.round(t/FL);f++)for(const s of[-1,1]){M(box(.8,.5,.4),'#eceeef',s*6.9,f*FL+1.1,D+.3,E);if((f+s)%2==0){M(cyl(.015,.015,3.2,4),'#333',s*5.4,f*FL+2.9,D+.55,E).rotation.z=1.57;for(let i=0;i<4;i++)M(box(.45,.55,.04),['#d92f24','#2f6fd9','#ffd326','#fff'][i],s*5.4+(i-1.5)*.75,f*FL+2.55,D+.55,E)}}}
 if(n=='Lale Rezidans'){// her katta boydan boya beyaz balkon bantları, çatıda havuz ve pergola
  for(let f=Math.round(y0/FL)+1;f<Math.round(t/FL);f++){M(box(15.4,.22,1.1),'#f6e9f2',0,f*FL-.1,D+.45,E);M(box(15.4,.5,.04),'#ffffff',0,f*FL+.2,D+.98,E).material.transparent=true}
  M(box(6,.3,3),'#4fc3e8',0,t+.35,D-3,E);for(const x of[-5,-3])for(const z of[-1,-4])M(cyl(.08,.08,2.2,6),'#f6e9f2',x,t+1.1,D+z,E);M(box(3,.12,3.6),'#f6e9f2',-4,t+2.2,D-2.5,E)}
 if(n=='Gökdelen Plaza'){// dikey cam fin'ler, tepede taç ve helikopter pisti, girişte saçak
  for(let x=-7.2;x<=7.2;x+=1.2)M(box(.12,t-y0-FL,.5),'#cfe3f2',x,(t+y0+FL)/2,D+.3,E);
  M(box(16,1.2,.6),'#e8eef3',0,t+.6,D-.1,E);M(cyl(3,3,.3,24),'#5a6470',0,t+.4,D-4,E);const hp=M(new THREE.PlaneGeometry(2.2,2.2),mat('#fff',{map:signTex('H','#5a6470','#fff'),transparent:true}),0,t+.56,D-4,E);hp.rotation.x=-1.57;
  M(cyl(.08,.08,4,6),'#e8eef3',5,t+2.5,D-3,E);M(box(6,.25,2.2),'#e8eef3',0,y0+3.6,D+1.2,E)}}
