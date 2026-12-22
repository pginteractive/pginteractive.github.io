// kariyer unvanları: her hedefte bir üst unvan
const CH=['Çırak','Kalfa','Emlakçı','Usta','Patron','Sokağın efsanesi'],chap=K=>CH[Math.min(CH.length-1,(K&&K.g)||0)];
// Karakterler, aletler, ev avı, günün evi ve sürpriz defteri
const YOU={n:'Sen',o:{top:'#2f9c95',hair:'#4a2c1c'}};
const lo=s=>s.cat=='floor'||s.cat=='low';
// w: bakma isteği (nokta, örtü 1-3, kusurlu mu), k: kaç yere bakar, flee: kaç kusurda kaçar, pr: fiyat çarpanı
const BUYERS=[
 {n:'Sabri Bey',o:{top:'#3d5a98',stache:1,bald:1},k:3,flee:3,pr:1,d:'Ucuz örtüden hemen şüphelenir.',w:(s,t,b)=>b?[0,4,1.6,.8][t]:[0,3,1.5,.9][t],hi:'Selam! İlanda masrafsız yazıyordu.',yes:'Tuttum, alıyorum!',no:'Yok, bu ev üstüme yıkılır!',tip:'Sağlam yerlere de ucuz örtü koy, onu oyala.'},
 {n:'Müfettiş Nurten',o:{top:'#6d3f8c',hair:'#1f1a30',shades:1},k:4,flee:3,pr:1.12,d:'Dört yere bakar, önce yere eğilir. Duvara az bakar.',w:(s,t,b)=>(lo(s)?5:.6)*[0,1.5,1.2,1][t],hi:'Süpürgelikten başlayalım.',yes:'Raporum olumlu. Alıyorum.',no:'Tutanak tutuyorum!',tip:'Yerdeki sağlam noktalara bol örtü koy.'},
 {n:'Sanatsever Selma',o:{top:'#e0559a',hair:'#8a2f1c',scarf:0},k:3,flee:3,pr:1,d:'En pahalı örtüleri sanat sanır, hiç kaldırmaz.',w:(s,t,b)=>[0,3,2.5,0][t],hi:'Işık harika. Ruhu var bu evin.',yes:'Bu tabloyla birlikte alıyorum!',no:'Estetik bir felaket!',tip:'Önemli kusurlara en pahalı örtüyü koy.'},
 {n:'Aceleci Kadir',o:{top:'#e8772e',hair:'#2a1c18'},k:2,flee:2,pr:.9,d:'Yalnız iki yere bakar ama iki kusurda kaçar.',w:(s,t,b)=>[0,2,1.5,1][t],hi:'Beş dakikam var, hızlı gezelim.',yes:'Tamam tamam, aldım!',no:'Vaktimi çaldınız!',tip:'Hiçbir kusuru açıkta bırakma, sağlam yerleri de ört.'},
 {n:'Kedili Hale',o:{top:'#4d9a4a',hair:'#d9a23c'},k:3,flee:3,pr:1.06,d:'Kedisi fare ve ıslak yer kokusu alır.',w:(s,t,b)=>b&&['mouse','pipe','leak','mold'].includes(s.k)?6:1,hi:'Pamuk önce koklayacak, sonra ben.',yes:'Pamuk beğendi, alıyoruz!',no:'Pamuk tısladı, gidiyoruz!',tip:'Kedi örtüye bakmaz, ıslak kusurları o bulur. Az kalan kusuru iyi sakla.'}];
// r: doğruyu belli etme oranı; -1 hep telaşlı, 2 hep sakin
const SELLERS=[
 {n:'Öğretmen Nermin',r:.92,d:'Yalan söyleyemez, kusurlu yerde telaşlanır.'},
 {n:'Emlakçı Turgut',r:.62,d:'Her şeyi över, az güvenilir.'},
 {n:'Telaşlı Cem',r:-1,d:'Her şeye telaşlanır, aldanma.'},
 {n:'Kaptan Rıza',r:2,d:'Hiç renk vermez, örtüleri izle.'},
 {n:'Mirasçı İpek',r:.78,d:'Evi yeni görmüş, çoğu zaman haklı.'}];
const CALM=['Buyur bak, çekinme.','Orası sağlam, kefilim.','İstersen söküp götür.','Rahat rahat incele.','Orayı yeni sildim.'],NERV=['Ona dokunmasak?','Çay içer misin? Hemen, şimdi?','Öbür tarafın manzarası daha güzel.','O annemin hatırası, kalsın.','Orası... alışırsın.'];
const TOOLS=[{n:'Nem ölçer',d:'ıslak kusur',k:['mold','leak','pipe'],y:'ıslak kusur saklı',z:'ıslak kusur yok'},{n:'Su terazisi',d:'çatlak, zemin',k:['crack','rot','plank'],y:'yapı kusuru saklı',z:'yapı sağlam'},{n:'Kedi',d:'fare, priz, cam',k:['mouse','outlet','window'],y:'şeye tısladı: fare, priz ya da cam',z:'kedi uyudu, sorun yok'}];
const GOSSIP={mold:'Orada öksürmeyen kiracı görmedim.',leak:'Üst kat yıkanınca alt kat da yıkanıyor.',pipe:'Su faturasını sorun derim.',crack:'O duvardan sesimizi duyuyorlar, biz de onları.',rot:'Salonda zıplamayın, rica ederim.',plank:'Eski sahibinin ayak parmağı alçıdaydı.',mouse:'Kedim o evden çıkmak istemiyor.',outlet:'Akşamları ışıkları dans ediyor.',window:'Kışın içeride mont giyiyorlardı.'};
const PRAISE=['Ben olsam alırdım, param yetmedi.','On yılda bir usta geldiğini görmedim.','Eski sahibi ağlayarak taşındı.'],MEH=['Ben kimsenin evine karışmam.','Sahibi iyi insandır, börek getirirdi.','Vallahi hiç içeri girmedim.'];

// --- defter
const NM={mold:['Mantar bahçesi','Salon ormanı'],crack:['Çorbacı komşu','Salon metrosu'],mouse:['Fare nakliyat','Fare tahliyesi'],plank:['Fırlak parke','Parke piyano'],window:['Güvercinli ev','Mahalle maçı'],rot:['Dâhil alt kat','Çürük asansör'],outlet:['Çarpıcı tesisat','Priz disko'],pipe:['Havuzlu daire','Köpük partisi'],leak:['Küvetli komşu','Tavan akvaryumu']};
const ALL=[];for(const k in NM){ALL.push(['A:'+k,NM[k][0],0],['B:'+k,NM[k][1],0])}for(const k in NM)ALL.push(['L:'+k,LUCK[k][0],1]);HOUSES.forEach((h,i)=>{if(h.base==null)ALL.push(['S:'+i,SP[i].t,2,h.n])});SIG.forEach((x,i)=>ALL.push(['C:'+i,x.t,3,HOUSES[i].n]));ALL.push(['T','Gizli altın',1],['G','Gerçekten masrafsız ev',1]);
const seenN=()=>ALL.filter(a=>best.seen[a[0]]).length,keyN=()=>Object.keys(best.keys).length;
const NEED={5:5,6:10},open_=i=>i<5||i>=8||!!best.keys[i]||(i==7?keyN()>=2||seenN()>=18:seenN()>=NEED[i]);
const LOCK={5:()=>`Kilitli: 5 sürpriz gör (${seenN()}/5)`,6:()=>`Kilitli: 10 sürpriz gör (${seenN()}/10)`,7:()=>'Kilitli: 2 altın anahtar bul'};
function book(){const b=$('book'),sec=(t,q)=>`<h3>${t}</h3><ol>${ALL.filter(a=>a[2]==q).map(a=>best.seen[a[0]]?`<li>${a[1]}</li>`:`<li class="no">${a[3]?a[3]+'nde bir şey':'Henüz görmedin'}</li>`).join('')}</ol>`;
 b.innerHTML=`<div><h2>Sürpriz defteri</h2><p>${seenN()}/${ALL.length} sürpriz gördün.</p><div class="tg"><span>Telefon titreşimi</span><button class="b" id="vb">${best.novib?'Kapalı':'Açık'}</button></div><h3>Altın anahtarlar ${keyN()}/${HOUSES.length}</h3><p>Her bina tipinde gerçekten masrafsız daireyi bulup al.</p><ol>${HOUSES.map((h,i)=>`<li class="${best.keys[i]?'':'no'}"><span>${best.keys[i]?'<i class="key"></i> ':''}${h.n}</span></li>`).join('')}</ol>${sec('Kusurlar',0)}${sec('İyi sürprizler',1)}${sec('Binaların imza kusurları',3)}${sec('Binaların özel konukları',2)}<button id="bkx">Kapat</button><button class="b" id="rst">Bütün ilerlemeyi sıfırla</button></div>`;b.hidden=false;b.scrollTop=0;on('bkx',()=>{b.hidden=true});on('vb',()=>{best.novib=!best.novib;keep();const t=b.scrollTop;book();b.scrollTop=t;vib(30)});on('rst',()=>{const e=$('rst');if(!e.dataset.ok){e.dataset.ok=1;e.textContent='Emin misin? Kasa, evler ve defter silinir. Bir daha bas.';return}try{localStorage.removeItem('masrafsiz')}catch(x){}for(const k in best)delete best[k];Object.assign(best,{seen:{},keys:{}});keep();b.hidden=true;home()})}

// --- ilan üretimi
function listing_(type,flaw,S=SELLERS[R(SELLERS.length)|0]){const m=HOUSES[type].m,bad=flaw?Array(9).fill(0):rndBad(2+(R(5)|0)),n=bad.filter(x=>x).length;
 const cov=bad.map(v=>v?(R()<.1?0:1+(R(3)|0)):R()<(flaw?.7:.5)?1+(R(3)|0):0);if(flaw)while(cov.filter(x=>x).length<4)cov[R(9)|0]=1+(R(3)|0);
 const hints=SPOTS.filter((s,i)=>bad[i]&&cov[i]).map(s=>GOSSIP[s.k]),x=R();const gos=flaw?(x<.6?rnd9(PRAISE):rnd9(MEH)):x<.6&&hints.length?rnd9(hints):x<.75?rnd9(PRAISE):rnd9(MEH);
 const ask=Math.round(3000*m*(flaw?R(.99,1.07):R(1.03,1.1)-n*.01)/10)*10,days=Math.round(flaw?R(3,38):R(3,14)+n*R(3,24));return{type,plan:R(4)|0,salt:R(256)|0,lv:R((HOUSES[type].xu||0)+1)|0,bad,cov,ask,seller:S,gos,days}}
// --- ev avı: yedi günlük hikâye. Her gün tek gezi, her günün kendi kuralı var.
const wallet=()=>best.wallet??5000;   // birikim: kariyer boyunca taşınır
const SH=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],GOALS=[10000,20000,50000,100000,250000];
// haftanın her gününün kendi kuralı var; günler sırayla döner
const DW=[
 {d:'Pazartesi',w:'Güneşli',k:'normal',t:'Sakin gün',s:'Sakin bir gün, acele etme.',r:'Süre normal, sürpriz yok.',m:'Piyasa durgun, satıcılar pazarlığa açık.'},
 {d:'Salı',w:'Yağmurlu',k:'rain',t:'Yağmur testi',s:'Yağmurda ıslak kusurlar kendini ele verir.',r:'Yağmur yağıyor: rutubet, sızıntı ve boru kusurları daha sık damlar.',m:'Yağmurdan sonra çatısı akan evlerin fiyatı düşüyor.'},
 {d:'Çarşamba',w:'Bulutlu',k:'rival',t:'Kerim Bey sahada',s:'Rakibin Kerim Bey de evi geziyor. Süre biterse evi o kapar.',r:'Kerim Bey de ilanları geziyor: 50 saniyen var, süre biterse evi o kapar.',m:'Kerim Bey bugün yine ev peşinde.'},
 {d:'Perşembe',w:'Gece',k:'night',t:'Gece gezisi',s:'Karanlıkta kıpırtı daha belli. 3 kaldırma hakkın var.',r:'Gezi akşam: karanlıkta kıpırtı ve parıltı daha belli ama yalnız 3 kaldırma hakkın var.',m:'Gece gezisine gelen alıcı az, satıcılar telaşlı.'},
 {d:'Cuma',w:'Güneşli',k:'auction',t:'Açık artırma',s:'Fiyat her 8 saniyede artıyor. Erken karar ucuz.',r:'İlanlar açık artırmada: fiyat düşük başlar, gezerken her 8 saniyede artar.',m:'Açık artırmada erken davranan kazanır.'},
 {d:'Cumartesi',w:'Rüzgârlı',k:'haggle',t:'Pazarlık günü',s:'Her kusur fiyatı bir buçuk kat düşürür. İki kusurda satıcı küser.',r:'Pazarlık günü: bulduğun her kusur fiyatı bir buçuk kat düşürür ama iki kusurda satıcı küser.',m:'Hafta sonu alıcılar daha cömert.'},
 {d:'Pazar',w:'Güneşli',k:'fair',t:'Emlak fuarı',s:'Fuarda ilanlar %8 ucuz.',r:'Emlak fuarı: bütün ilanlar %8 ucuz.',m:'Fuarda kapış kapış ev satılıyor.'}];
const WX={rain:{bg:'#7a8794',h:.75,s:.45},rival:{bg:'#9aaab8',h:.9,s:.8},night:{bg:'#0e1530',h:.14,s:.04},haggle:{wind:1}};
function weather(k){const x=WX[k];if(!x||(st&&st.type==7&&k!='night'))return; // Ay'da hava olayı yok
 if(st&&st.type==7){hemi.intensity=.3;sun.intensity=.2;return}if(x.bg)scene.background=new THREE.Color(x.bg);if(x.h!=null){hemi.intensity=x.h;sun.intensity=x.s}if(x.wind)W.windy=1;
 if(k=='rain'){W.rain=[];const m=mat('#e4f2fb',{transparent:true,opacity:.75});for(let i=0;i<90;i++){const r=new THREE.Mesh(gBox,m);r.scale.set(.045,.7,.045);r.position.set(R(-10,10),R(-10,14),R(D+.4,D+5));r.castShadow=false;world.add(r);W.rain.push(r)}}
 if(k=='night'){const l=new THREE.PointLight('#ffd9a0',1.5,7);l.position.set(0,3.2,1);world.add(l);if(W.pane){W.pane.material.map=null;W.pane.material.color.set('#16204a');W.pane.material.needsUpdate=true}}}
const dw=K=>DW[(K.day-1)%7],worth=()=>Math.round(wallet()+(best.own||[]).reduce((a,o)=>a+o.paid*.95,0)-((best.K&&best.K.bank)||0)-((best.K&&best.K.loan)||0)),goal=()=>GOALS.find(g=>g>worth())||GOALS[GOALS.length-1];
function dayChip(d){const K=best.K,e=$('dy');e.hidden=!(K&&(d.back=='av'||['list','morn','eve'].includes(d.mode)));if(!e.hidden)e.textContent=`${SH[(K.day-1)%7]} ${K.day}`}
function hl(r){const K=best.K;if(!K)return;(K.log=K.log||[]).push({d:K.day,n:TH.n,r});K.log=K.log.slice(-30);keep()}
function calFlip(d){const c=$('cal'),leaf=(i,cl)=>`<div class="leaf ${cl}"><b>${DW[(i-1)%7].d}</b><strong>${i}</strong><span>. gün</span></div>`;c.innerHTML=leaf(d,'nw')+(d>1?leaf(d-1,'od'):'');c.hidden=false;if(d>1)wait(1).then(()=>noise(.35,.3,3500))}
const szN=s=>s<.6?'stüdyo':s<.9?'1+1':'2+1',hn=o=>HOUSES[o.type].n+((o.sz||1)<1?' · '+szN(o.sz):'');
// ilanlar: her bina stüdyo, 1+1 ya da 2+1 olabilir; kasaya sığan en büyük daire seçilir, böylece her gün alınabilir ev çıkar
function newDay(K){const ok=shuffle(HOUSES.map((_,i)=>i).filter(open_)),Q=shuffle([...SELLERS]),cash=wallet(),L=[];
 for(let i=0;i<3;i++){const l=listing_(ok[i%ok.length],0,Q[i]);l.sz=1;L.push(l)}
 if(R()<.14){const i=R(3)|0,l=listing_(L[i].type,1,Q[i]);l.sz=1;L[i]=l}
 // nakit yetiyorsa en az iki ilan alınabilir olsun (pahalı binalar açık gün bile)
 const aff=HOUSES.map((_,i)=>i).filter(t=>open_(t)&&3000*HOUSES[t].m*1.06<=cash).sort((a,b)=>HOUSES[b].m-HOUSES[a].m);
 for(let j=0;j<L.length&&L.filter(l=>l.ask<=cash).length<Math.min(2,aff.length);j++)if(L[j].ask>cash){const l=listing_(aff[j%aff.length],0,Q[j]);l.sz=1;if(l.ask>cash)l.ask=Math.round(cash*.97/10)*10;L[j]=l}
 // kelepir: nadiren (10 günde bir kadar) gerçek fiyatın %12-20 altında
 if(R()<.1){const l=L[R(3)|0];l.ask=Math.round(l.ask*R(.8,.88)/10)*10;l.deal=1;l.days=Math.round(R(1,3))}
 // parana yetmeyen 1-2 ev hep listede olsun
 const dream=HOUSES.map((_,i)=>i).filter(t=>open_(t)&&3000*HOUSES[t].m>cash&&!L.some(l=>l.type==t)).sort((a,b)=>HOUSES[a].m-HOUSES[b].m),gone=L.filter(l=>l.ask>cash).length;
 for(let i=0;i<Math.min(dream.length,(R()<.5?2:1)-gone);i++){const l=listing_(dream[i],0,SELLERS[R(SELLERS.length)|0]);l.sz=1;L.push(l)}
 L.sort((a,b)=>(a.ask>cash)-(b.ask>cash));
 if(dw(K).k!='rival'&&K.day>2&&R()<.25){const l=L.find(l=>l.ask<=cash);if(l){l.kr=1;l.ask=Math.round(l.ask*.95/10)*10}}
 const k=dw(K).k;L.forEach(l=>{if(k=='auction')l.ask=Math.round(l.ask*.88/10)*10;if(k=='fair')l.ask=Math.round(l.ask*.92/10)*10});K.list=L;K.i=0}
// her sabah: aidatlar düşer, evlerine müşteri mesajı gelebilir
function morning(K){if(K.krN&&K.krN!==1)(K.sms=K.sms||[]).push({w:'kerim',t:`Dün ${K.krN} ilanını ben kaptım. Ucuzdu, çoktan sattım bile.`,d:K.day,u:1});K.krN=0;K.led=[];K.msgs=[];if(K.day>1&&R()<.7){const w=['tufan','nese','kerim'][R(3)|0],p=SMS[w],t=p[R(p.length)|0];if(t.includes('Zengin Ziya'))K.zz=K.day+2;(K.sms=K.sms||[]).push({w,t,d:K.day,u:1});if(K.sms.length>12)K.sms.shift()}
 if(dw(K).k=='rival')(K.sms=K.sms||[]).push({w:'kerim',t:'Bugün ben de sahadayım. Gördüğün evi ben de görüyorum, acele et çırak.',d:K.day,u:1});
 if(K.day>1&&(K.day-1)%7==0){const ws=(K.sold||[]).filter(s=>s.d>K.day-8),nt=ws.reduce((a,s)=>a+s.net,0);(K.sms=K.sms||[]).push({w:'tufan',t:`Haftanın karnesi: ${ws.length} satış, toplam ${nt>=0?'kâr':'zarar'} ${bin(Math.abs(nt))}. ${!ws.length?'Bu hafta hiç satış yok, evlerini ilana ver!':nt>0?'Aferin, böyle devam.':'Moralini bozma, toparlarsın.'}`,d:K.day,u:1})}
 (best.own||[]).forEach(o=>{if(!o.listed||o.ld>=K.day||K.msgs.length>=2)return;if(R()<Math.min(.92,(dw(K).k=='haggle'?.75:.55)+.15*Math.max(0,K.day-o.ld-1))*(K.rum==K.day?.5:1)){const b=R()<(K.zz>=K.day?.2:.05)?-1:R(BUYERS.length)|0;K.msgs.push({id:o.id,b,f:b<0?1:Math.round(R(.88,1.12)*100)/100})}});K.toured=0}
function hunt(){const K=best.K;if(!K){if(wallet()<1500&&!(best.own||[]).length)best.wallet=5000;best.K={day:1,nid:1,log:[]};delete best.H;keep();return prologue()}if(K.ld!=K.day)return dayStart();hub()}
async function prologue(){reset({mode:'pro',type:0,plan:0,salt:1,bad:Array(9).fill(0),cov:Array(9).fill(0)});cut(OUT());await cine(async()=>{scene.background=new THREE.Color('#141a3c');hemi.intensity=.45;sun.intensity=.3;tune('son');const y=GY(),l=person({top:'#5c3a22',stache:1,bald:1,hair:'#d9d3cf'});l.position.set(0,y,D+1.5);world.add(l);pop(l);go({w:11,h:8,x:0,y:y+2.6,up:.8},1.4);await wait(1.2);say(l,'Emlakçılık mı? Bu devirde mi?');await wait(2.2);say(l,'Peki, ilk ilanlar benden. Bol şans!');hands(l,1.4);await wait(2.2);say(l,'');ttl(`Birikim: ${bin(wallet())}`,'Paranı katla');await wait(2.4)});
 tray(`<p class="big">Emlakçılığa başlıyorsun</p><p>Ucuz ev al, tadilat yap ya da üstünü ört, müşteri gelince sat. Kazandığınla daha iyi evlere geç. İlk hedef: ${bin(GOALS[0])} servet.</p><ul><li>Her sabah ilanlar değişir. Günde bir ev gezebilirsin, her günün kuralı farklı.</li><li>Evlerine müşteri gelince mesaj alırsın. Kabul edersen satıcı olarak gidersin.</li><li>Elindeki her ev için her sabah aidat ödersin. Bekleyen ilan da bayatlar.</li></ul><button class="a" id="bs">İlk güne başla</button>`);on('bs',dayStart)}
async function dayStart(){const K=best.K;newDay(K);morning(K);K.ld=K.day;K.w0=worth();keep();const w=dw(K);reset({mode:'morn',...K.list[0]});cut(OUT());
 await cine(async()=>{const c0=new THREE.Color('#141a3c'),c1=new THREE.Color((st.type!=7&&WX[w.k]&&WX[w.k].bg)||TH.sky[0]);scene.background=c0.clone();hemi.intensity=.35;sun.intensity=.25;calFlip(K.day);tune('ilan');ttl(w.w,w.d);await tw(1.2,t=>{scene.background.copy(c0).lerp(c1,t);hemi.intensity=.35+.65*t;sun.intensity=.25+t})
  ;weather(w.k);await wait(.6);ttl(K.msgs.length?`${K.msgs.length} yeni mesaj: dairene müşteri var`:'Bugünün kuralı',w.t);if(K.msgs.length){for(let i=0;i<3;i++)beep(880+i*220,.12,'sine',.12,undefined,i*.13);vib([20,60,20])}await wait(1.5)});beat()}
async function evening(){const K=best.K;if(!K)return home();const w=dw(K);reset({mode:'eve',type:st.type||0,plan:st.plan||0,salt:st.salt||0,bad:st.bad||Array(9).fill(0),cov:st.cov||Array(9).fill(0)});cut(OUT());
 await cine(async()=>{weather(w.k);const b0=(scene.background.isColor?scene.background:new THREE.Color(TH.sky[0])).clone(),c1=new THREE.Color('#141a3c'),h0=hemi.intensity,s0=sun.intensity;scene.background=b0.clone();tune('son');ttl(`Servet: ${bin(worth())}`,`${w.d} akşamı`);const SS=st&&st.type==7?c1.clone():new THREE.Color('#f08a4b'); /* Ay'da gün batımı yok */await tw(1.8,t=>{if(t<.45)scene.background.copy(b0).lerp(SS,t/.45);else scene.background.copy(SS).lerp(c1,(t-.45)/.55);hemi.intensity=h0+(.35-h0)*t;sun.intensity=s0+(.15-s0)*t});await wait(.6)});
 K.day++;keep();dayStart()}
const LIFE=1.5,aidat=o=>Math.round(HOUSES[o.type].m*(o.sz||1)*3000/30)/1000; // günlük harcama 1.500 ₺; aidat ayda bina değerine göre 3.000-12.000 ₺
function led(t,v){const K=best.K;if(!K)return;(K.hist=K.hist||[]).push({d:K.day,t,v});if(K.hist.length>40)K.hist.shift();(K.led=K.led||[]).push({t,v});keep()}
function dayEnd(){const K=best.K,w=dw(K);if(K.closed!=K.day){const kl=(K.list||[]).find(l=>l.kr);K.krN=kl&&!(best.own||[]).some(o=>o.bd==K.day&&o.type==kl.type)?hn(kl):0;const a=(best.own||[]).reduce((s,o)=>s+aidat(o),0),fz=faiz(K);best.wallet=wallet()-LIFE-a-fz;K.closed=K.day;K.aid=a;K.fz=fz;if(fz){(K.hist=K.hist||[]).push({d:K.day,t:'Kredi faizi',v:fz})}keep()}
 const rows=(K.led||[]).map(x=>`<dt>${x.t}</dt><dd>${x.v<0?'+':'−'}${bin(Math.abs(x.v))}</dd>`).join('')+`<dt>Günlük harcama</dt><dd>−${bin(LIFE)}</dd>`+(best.own||[]).map(o=>`<dt>Aidat (günlük): ${hn(o)}</dt><dd>−${bin(aidat(o))}</dd>`).join('')+(K.fz?`<dt>Kredi faizi (günlük %${String(BANK_R*100).replace('.',',')})</dt><dd>−${bin(K.fz)}</dd>`:'');
 reset({mode:'eve',...(K.list[0])});weather(w.k);cut(OUT());tray(`<p class="big">${w.d} akşamı, gün sonu</p><dl>${rows}<dt><b>Kasada kalan</b></dt><dd><b>${bin(wallet())}</b></dd><dt>Servetin (evler dahil)</dt><dd>${bin(worth())}${K.w0!=null?` <small class="${worth()>=K.w0?'gn':'ls'}">${worth()>=K.w0?'▲':'▼'} ${bin(Math.abs(worth()-K.w0))}</small>`:''}</dd></dl><button class="a" id="ev">Günü kapat</button>`);$('mn').hidden=false;roll(wallet());on('ev',evening)}
function hub(){const K=best.K;if(!K)return hunt();const w=dw(K),n=K.list.length,L=K.list[K.i];L.seller=SELLERS.find(s=>s.n==L.seller.n)||SELLERS[0];
 K.msgs=(K.msgs||[]).filter(m=>(best.own||[]).some(o=>o.id==m.id));const M=K.msgs[0],oi=M?best.own.findIndex(o=>o.id==M.id):-1,B=M?(M.b<0?RICH:BUYERS[M.b]):null;
 reset({mode:'list',...L});weather(w.k);cut(OUT());
 const W_=worth(),G_=goal();if(K.g==null)K.g=GOALS.filter(g=>g<=W_).length;const reached=GOALS.filter(g=>g<=W_).length>K.g;if(reached){K.g=GOALS.filter(g=>g<=W_).length;keep();cap(`Hedef aşıldı: ${bin(GOALS[K.g-1])} servet!`);coins(V(0,2,1),40);tune('altin')}
 const broke=!(best.own||[]).length&&K.list.every(l=>l.ask>wallet());
 const msg='';
 const P0=GOALS[K.g-1]||0,pct=Math.max(2,Math.min(100,Math.round((W_-P0)/(G_-P0)*100))),dots=K.list.map((_,j)=>`<i class="${j==K.i?'on':''}"></i>`).join('');
 // gün ekranı: üstte kısa durum, altında "Bugün" yapılacaklar listesi; sıradaki iş öne çıkar
 const stat=`<div class="dayh${wallet()<0?' debt':''}"><span>${chap(K)} · ${K.day}. gün</span><b>${wallet()<0?'Borç '+mb(-wallet()):'Kasa '+mb(wallet())}</b><i><u style="width:${pct}%"></u></i><small>Hedef ${mb(G_)} servet · şu an ${mb(W_)}</small></div>`;
 const own=best.own||[],reno=own.map((o,i)=>[o,i]).filter(([o])=>o.bd==K.day&&!o.tdone),unl=own.map((o,i)=>[o,i]).filter(([o])=>!o.listed),lst=own.filter(o=>o.listed);
 const T=[];const row=(cls,t,sub,btn)=>T.push(`<li class="${cls}"><span class="nm"></span><div><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${btn||''}</li>`);
 if(K.msgs.length)row('go','Müşteri evini görmek istiyor',`${K.msgs.length} teklif telefonunda. Kabul edersen satışa gidersin.`,'<button class="a" id="tm">Bak</button>');
 reno.forEach(([o,i])=>row('go',`${hn(o)}: tadilat`,'Sadece aldığın gün yapılır. Tamir et ya da ört.',`<button class="a" id="td${i}">Tadilat</button>`));
 unl.forEach(([o,i])=>row(reno.length?'':'go',`${hn(o)} ilanda değil`,'İlana verince müşteriler yazmaya başlar.',`<button class="a" id="il${i}">İlana ver</button>`));
 if(!K.msgs.length&&AD.callOk(K))row('','Müşteri bekliyorsun','İlandaki evine hemen bir müşteri çağırabilirsin. Günde bir kez.','<button class="b ad" id="adc">Müşteri çağır</button>');
 if(K.toured)row('ok','Bugünkü ev gezisi yapıldı','Yarın yeni ilanlar gelir.');
 else row(T.length?'':'go','Ev gez ve al','Günde bir ev gezebilirsin. Okla ilanları değiştir.');
 const list=K.toured?'':`<div class="card${L.ask>wallet()?' no':''}" id="crd" style="border-left:6px solid ${HOUSES[L.type].fac}"><button class="b" id="pv" aria-label="Önceki ilan">‹</button><div><small>İlan ${K.i+1}/${n} · <span class="chip">${w.t}</span></small><b>${hn(L)}</b><small>${2+(L.lv||0)}. kat · ${4+(HOUSES[L.type].xu||0)} katlı bina</small>${L.kr?'<span class="deal kr">Kerim Bey de peşinde · %5 ucuz</span>':''}<p class="pr">${L.deal?'<span class="deal">Kelepir</span> ':''}${bin(L.ask)}${w.k=='auction'?' <small>başlangıç</small>':''}</p>${L.ask>wallet()?`<span class="miss">${bin(L.ask-wallet())} eksik</span>`:'<small class="lb">kusur onarımı hariç</small>'}<div class="dots">${dots}</div></div><button class="b" id="nx" aria-label="Sonraki ilan">›</button></div><div class="row"><button class="a" id="gz" ${L.ask<=wallet()?'':'disabled'}>${L.ask<=wallet()?'Bu evi gez':'Paran yetmiyor'}</button></div>`;
 const info=lst.length?`<p class="lsum">${lst.length==1?`${hn(lst[0])} ilanda`:`${lst.length} evin ilanda`} · satarsan cebine ≈ <b class="${lst.reduce((a,o)=>a+netE(o),0)>=0?'gn':'ls'}">${(x=>(x>=0?'+':'−')+mb(Math.abs(x)))(lst.reduce((a,o)=>a+netE(o),0))}</b> · ayrıntı Cüzdan'da</p>`:'';
 tray(`${stat}<h4>Bugün</h4><ul class="todo">${T.join('')}</ul>${list}${info}${broke?`<p>Paran hiçbir ilana yetmiyor ve satacak evin yok.</p>${K.loan==null?'<div class="row"><button class="a" id="ln">Tufan Usta’dan 2 milyon borç iste<small>İlk satışından %10 fazlasıyla geri ödenir</small></button></div>':''}<button class="b" id="rs">Baştan başla (5 milyon)</button>`:''}
 <button class="b endb" id="end">Günü bitir<small>${T.some(t=>t.includes('class="go"'))?'Yapılacak işin var':'Yarın yeni ilanlar ve müşteriler'}</small></button>`);
 $('tray').classList.add('hubt');$('mn').hidden=false;roll(wallet());
 const cd=$('crd');if(cd){let x0=null;cd.onpointerdown=e=>{x0=e.clientX};cd.onpointerup=e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>45){K.i=(K.i+(d<0?1:n-1))%n;hub();flip()}}}
 on('pv',()=>{K.i=(K.i+n-1)%n;hub();flip()});on('nx',()=>{K.i=(K.i+1)%n;hub();flip()});on('end',()=>{const e=$('end');if(!K.toured&&K.list.some(l=>l.ask<=wallet())&&!e.dataset.ok){e.dataset.ok=1;e.innerHTML='Ev gezmedin. Yine de bitir?<small>Bir daha bas</small>';e.className='a endb';vib(20);return}dayEnd()});(best.own||[]).forEach((o,i)=>{on('il'+i,()=>{o.listed=1;o.ld=K.day;keep();cap(`${hn(o)} ilana girdi. Müşteri gelince mesaj alırsın.`);hub()});on('td'+i,()=>startHide(i,null,{reno:1}))});on('gz',()=>{K.toured=1;keep();startTour({...L,back:'av',dk:w.k,rule:w.s})});on('tm',()=>phone('msg'));on('adc',()=>AD.show('Müşteri çağır',()=>{const o=best.own.find(o=>o.listed);K.adc=K.day;K.msgs.push({id:o.id,b:R(BUYERS.length)|0,f:1});keep();hub();phone('msg')}));
 ring(K);on('ln',()=>{K.loan=2200;best.wallet=wallet()+2000;led('Tufan Usta’dan borç',-2000);(K.sms=K.sms||[]).push({w:'tufan',t:'Al evlat, 2 milyon. İlk satışında 2,2 milyon olarak geri alırım. Akıllı harca.',d:K.day,u:1});keep();if(!K.list.some(l=>l.ask<=wallet())){const t=HOUSES.map((_,i)=>i).filter(open_).sort((a,b)=>HOUSES[a].m-HOUSES[b].m)[0],l=listing_(t,0,SELLERS[0]);l.sz=1;if(l.ask>wallet())l.ask=Math.round(wallet()*.95/10)*10;l.gos='Tufan Usta önerdi, sağlam satıcı.';K.list.unshift(l);K.i=0}keep();cap('Tufan Usta 2 milyon gönderdi');hub()});on('rs',()=>{best.wallet=5000;delete best.K;keep();hunt()})}
// satın alma: bulunan kusurlar onarılır, şanslı sürprizler para getirir, kalan gizli kusurlar evle birlikte gelir
function careerBuy(F,pure,fx){const K=best.K,neg=F.sp&&!F.sg?SPB():0,gain=(F.tr>=0?TRE():0)+(F.sp&&F.sg?SPG():0)+SPOTS.reduce((a,s,i)=>a+(st.bad[i]&&!st.found[i]&&F.l[s.k]?cost(i)*1.5:0),0),bad=st.bad.map((b,i)=>b&&!(F.l[SPOTS[i].k]&&!st.found[i])?1:0); // bulunan kusurlar da evde kalır, tadilat oyuncunun
 st.cg=gain;st.sur=neg; // sürpriz masraf hemen düşmez: sebebiyle eve yazılır, tadilatta ödenir
 st.hid=bad.reduce((a,b,i)=>a+(b?cost(i):0),0);best.wallet=wallet()-st.price-fx+gain;led(`Alış: ${TH.n}`,st.price+fx);if(gain)led(`Sürpriz kazanç: ${F.tr>=0?'evden çıkan hazine':F.sp&&F.sg?SP[HOUSES[st.type].base??st.type].g:'şanslı kusur'}`,-gain);if(!K.fb){K.fb=1;(K.sms=K.sms||[]).push({w:'tufan',t:'İlk evin hayırlı olsun! Hesabı unutma: satarken fiyatın %4’ü tapu ve komisyona gider, her gün de aidat ve geçim masrafı düşer. Kârını ona göre hesapla.',d:K.day,u:1})}(best.own=best.own||[]).push({id:K.nid++,type:st.type,plan:st.plan,salt:st.salt,bad,lv:st.lv||0,paid:st.price+fx,bd:K.day,sunk:0,sz:1,listed:0,sur:neg?[{t:SP[HOUSES[st.type].base??st.type].b,w:SP[HOUSES[st.type].base??st.type].t,c:neg}]:[]});if(pure)best.keys[st.type]=1;hl(pure?'Masrafsız evi aldın':'Ev aldın');keep()}
// günün kuralları gezi başlarken
function dayRules(){if(st.dk=='night')st.chk=3;if(st.dk=='rival')rival(run)}
async function rival(r){const p=st.rv=person(KAST.kerim.o),ok=()=>run==r&&st.mode=='tour';p.position.set(2.6,0,2.2);world.add(p);await walk(p,1.7,1.9,4);await face(p);say(p,'Yine mi sen? Bu ev benim, çırak!');await wait(2.2);say(p,'');let n=0;
 while(ok()){await wait(1);if(!ok())return;if(!ticking||busy||++n<8)continue;n=0;const a=SPOTS.map((_,i)=>i).filter(i=>st.cov[i]&&!st.open[i]&&i!=sel);if(!a.length)break;const i=a[R(a.length)|0];
  await walk(p,...stand(i));if(!ok())return;await face(p,SPOTS[i].p[2]<-1?2.6:.4);st.open[i]=1;marks();await lift(i);if(!ok())return;const g=W.cov[SPOTS[i].k];
  if(st.bad[i]){st.found[i]=1;st.rf=(st.rf||0)+1;say(p,rnd9(YES));burst(mpos(i).add(V(0,0,.5)),['#ffd326','#d92f24'],8,.1,3)}else say(p,rnd9(NO));$('mn').textContent=mb(tPrice());await wait(1.3);if(g)g.visible=false;say(p,'');if(!ok())return;
  if(st.rf>=2){say(p,'Bu çürük ev sana kalsın!');await wait(1.6);say(p,'');st.rvGone=1;cap('Kerim Bey vazgeçti');wait(2).then(()=>{if(capT.startsWith('Kerim'))cap('')});await walk(p,3,2.2,5);p.visible=false;return}
  await walk(p,1.7,1.9,4);await face(p)}}
function endTray(head,body){tray(`<p class="big">${head}</p><p>${body}</p><div class="row"><button class="a" id="nxt">Güne dön</button><button id="if">Ne olurdu, göster</button></div>`);on('if',()=>collapse(0));on('nxt',after)}
function stop_(){ticking=false;zoom=null;sel=-1;st.mode='end';marks();cap('');$('tm').hidden=true;return{pure:!st.bad.some(x=>x),hb:fateBill(st,fate(st))}}
function rivalWins(){const{pure,hb}=stop_(),p=st.rv;if(p){say(p,'Süre doldu, ben alıyorum!');hands(p,2.2)}beep(300,.6,'sawtooth',.08,90);hl(pure?'Kerim Bey masrafsız evi kaptı':`Kerim Bey kaptı${hb>0?', '+bin(hb)+' masraf onun oldu':''}`);endTray('Kerim Bey evi kaptı',pure?'Üstelik masrafsız evdi!':hb>0?`İçinde ${bin(hb)} gizli masraf vardı, dert onun oldu.`:'Ev aslında iyiydi.')}
function sulk(){const{hb}=stop_();beep(220,.5,'sawtooth',.1,110);hl(`Satıcı küstü${hb>0?', evde '+bin(hb)+' gizli masraf vardı':''}`);endTray('Satıcı küstü',`${st.seller.n}: “Bu kadar kusur arayana ev satmam!” Ev satıştan çekildi.${hb>0?` Evde ${bin(hb)} gizli masraf daha vardı.`:''}`)}
function timeUp(){if(st.dk=='rival'&&!st.rvGone)return rivalWins();if(st.back=='av'&&st.dk!='last'){st.toMsg='Süre doldu, satıcı kapıyı kapattı.';return decide(0)}decide(1)}
// --- günün evi: herkese aynı ev
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
function daily(){const t=today();rng=mul(t*31+7);for(let i=0;i<5;i++)rng();let L;try{L=listing_(R(5)|0,R()<.22)}finally{rng=Math.random}
 if(best.day&&best.day.t==t){const b=best.day;home();tray(`<p class="big">Bugünkü evi gezdin</p><p>${b.pure?'Masrafsız evi yakaladın.':b.net?`Sonucun: ${bin(b.net)}.`:'Vazgeçmiştin.'} Yarın yeni bir ev gelecek. Bugün herkes aynı evi geziyor, sonucunu arkadaşınla karşılaştır.</p><div class="row"><button class="a" id="hm">Ana ekran</button></div>`);on('hm',()=>home());return}
 startTour({...L,back:'gun'})}
const dailyDone=(net,pure)=>{best.day={t:today(),net,pure:pure?1:0};keep()};

// telefon: müşteri mesajları burada; bildirim ekranın üstünde, sen bakana kadar durur
const buyerOf=m=>m.b<0?RICH:BUYERS[m.b];
let lastN='';
function ring(K){const ms=K.msgs||[],us=(K.sms||[]).filter(s=>s.u),n=ms.length+us.length,ph=$('ph'),em=ph.querySelector('em'),nt=$('ntf');em.hidden=!n;em.textContent=n;
 if(!n){nt.hidden=true;return}const ky=ms.length?ms[0].id+'-'+ms[0].b+'-'+K.day:'s'+us.length+'-'+K.day;const nw=ky!=lastN;nt.classList.toggle('still',!nw);lastN=ky;if(nw){beep(1320,.08,'sine',.08);beep(1760,.12,'sine',.08,undefined,.12);vib(20)}
 if(!ms.length){const s=us[us.length-1];nt.innerHTML=`<span class="ap"><i></i></span><small>Mesajlar<em>şimdi</em></small><p style="margin:0"><b>${KAST[s.w].n}</b>: ${s.t}</p>${us.length>1?`<span>+${us.length-1} mesaj daha</span>`:''}`;nt.hidden=false;nt.onclick=()=>phone('msg');return}
 const m=ms[0],B=buyerOf(m),o=best.own.find(o=>o.id==m.id);
 nt.innerHTML=`<span class="ap"><i></i></span><small>Mesajlar<em>şimdi</em></small><p style="margin:0"><b>${B.n}</b>: ${B===RICH?'Fiyat sorun değil, ':''}${hn(o)} için bugün gelmek istiyor.</p>${n>1?`<span>+${n-1} mesaj daha</span>`:best.phT?'':'<span>Dokun, telefonu aç</span>'}`;nt.hidden=false;nt.onclick=()=>phone('msg')}
function phone(app){PH.go(app||null)}

// hikâye karakterlerinden günlük kısa mesajlar
const SMS={tufan:['Kova tavanı kurtarmaz, sadece geciktirir.','Müfettiş Nurten yere bakar, halıyı iyi seç.','Pazarlık gününde tamire değil fiyata oyna.','Kelepir gördün mü çok düşünme.','Bekleyen ilan bayatlar. Fiyatı düşmeden sat.','Pahalı örtü kalıcıdır, ucuzu ilk bakışta düşer.','Tamir edersen az kazanırsın ama gönlün rahat olur.','Düşük teklife hemen evet deme, yarın başkası gelir.'],
 nese:['Kerim Bey yine gece yarısı ilan astı.','Üst kattaki teyze kovaları sayıyor, haberin olsun.','Zengin Ziya bu hafta sokakta görülmüş!','Bodrum kattaki fare ailesi büyüyor.','Senin evin önünden geçen herkes balkona bakıyor.'],
 kerim:['Bugünkü ilanların hepsine teklif verdim.','Senin sattığın ev dün çatırdadı diyorlar.','Çırak müşteri bekler, usta müşteri bulur.','Yarın bir kelepir kapacağım, takipte kal.']};
function flip(){const c=$('c');c.classList.remove('fl');void c.offsetWidth;c.classList.add('fl');beep(420,.06,'sine',.05,640)}

// kasa göstergesi: para değişince sayarak yükselir ya da düşer; eksideyse kırmızı
let shownW=null,rollN=0;
function roll(to){const id=++rollN,e=$('mn'),f=shownW==null?to:shownW;shownW=to;e.classList.toggle('neg',to<0);const lab=v=>(v<0?'Borç ':'Kasa ')+mb(Math.abs(v));if(f==to){e.textContent=lab(to);return}
 e.classList.add('up');const t0=performance.now(),d=Math.min(1200,300+Math.abs(to-f)/5);let n=0;const go=t=>{if(id!=rollN)return;const u=Math.min(1,(t-t0)/d),v=f+(to-f)*(1-Math.pow(1-u,3));e.textContent=lab(Math.round(v));if(++n%4==0&&u<1)beep(to>f?1200:500,.03,'square',.03);if(u<1)requestAnimationFrame(go);else e.classList.remove('up')};requestAnimationFrame(go)}
const est=o=>Math.round(3000*HOUSES[o.type].m*(o.sz||1)*MK*(1-STALE*Math.max(0,(best.K?best.K.day-(o.ld??best.K.day):0))));
const opn=o=>SPOTS.reduce((a,s,i)=>a+((o.bad||[])[i]&&!((o.cov||[])[i])?s.c*HOUSES[o.type].m*(o.sz||1)*1.3:0),0); // açıkta kalan kusur: alıcı kesin görür
const netE=(o,pr=1)=>Math.round((est(o)*pr-opn(o)-surU(o))*(1-FEE)-o.paid-(o.sunk||0)); // satarsa cebine kalacak tahmini
// banka kredisi: günlük faiz gün sonunda kasadan düşer
const BANK_R=.002,faiz=K=>Math.round(Math.max(0,(K.bank||0)-(K.fzd>=K.day?K.fzs||0:0))*BANK_R*10)/10,kLim=K=>Math.max(0,Math.min(20000,Math.round(worth()*.5/100)*100));
const surU=o=>(o&&o.sur||[]).filter(s=>!s.p).reduce((a,s)=>a+s.c,0); // ödenmemiş sürpriz masraf
