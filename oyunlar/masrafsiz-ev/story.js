// Hikâye: Tufan Usta emekliye ayrılıyor, dükkânını sokağın en iyi emlakçısına bırakacak.
// Rakip Kerim Bey sokağı kapatmak istiyor, kapıcı Neşe her şeyi duyuyor. Sahneler sabah takvimden sonra oynar.
const KAST={
 tufan:{n:'Tufan Usta',r:'Emekli emlakçı, hocan',o:{top:'#5c3a22',stache:1,bald:1,hair:'#d9d3cf'}},
 kerim:{n:'Kerim Bey',r:'Rakip emlakçı',o:{top:'#24242c',hair:'#121014',shades:1,leg:'#121014'}},
 nese:{n:'Kapıcı Neşe',r:'Sokağın haber merkezi',o:{top:'#c2477a',hair:'#7a3b1c',apron:1}}};
const BEATS=[
 {id:'d2',who:'tufan',ok:K=>K.day>=2,l:()=>['Günaydın evlat. Kusurlu evi pazarlıkla ucuza al.','Tamir edersen az kazanırsın, örtersen çok. Ama yakalanırsan pazarlıkta kaybedersin.']},
 {id:'kerim',who:'kerim',ok:K=>K.day>=3,l:()=>['Tufan’ın çırağı sen misin? Ben Kerim.','Bu sokaktaki her daire bir gün benim olacak.']},
 {id:'s1',who:'tufan',ok:K=>(K.sold||[]).length,l:K=>{const s=K.sold[0];return[`${s.n} satıldı ha? Aferin!`,s.hid>=3?'Ama içeride çok şey sakladın. Bu sokakta herkes konuşur.':'Temiz iş. Müşteri memnun, sen memnun.']}},
 {id:'loss',who:'tufan',ok:K=>(K.sold||[]).some(s=>s.net<0),l:()=>['Zarar mı ettin? Ben ilk evimde arabamı satmıştım.','Ucuz al, akıllı tamir et. Her şeyi örtmek zorunda değilsin.']},
 {id:'nese',who:'nese',ok:K=>K.day>=5,l:()=>['Ben bu sokağın kapıcısıyım, her şeyi duyarım.','Kerim Bey dün iki daire kapmış. Acele et derim.']},
 {id:'g1',who:'kerim',ok:K=>K.g>=1,l:()=>['On milyon mu yaptın? Şans eseri.','Sıradaki büyük daireyi ben alacağım, görürsün.']},
 {id:'g2',who:'tufan',ok:K=>K.g>=2,l:()=>['Yirmi milyon! Artık emlakçı sayılırsın.','Dükkânın anahtarını hazırlamaya başladım.']},
 {id:'g3',who:'kerim',ok:K=>K.g>=3,l:()=>['Tamam, kabul ediyorum: iyisin.','Ama bu sokağın efsanesi tek kişi olur.']},
 {id:'g4',who:'tufan',ok:K=>K.g>=4,end:1,l:()=>['Yüz milyon... Ben otuz yılda yapamamıştım.','Tufan Emlak artık senin. Anahtar da senin.']},
 {id:'g5',who:'nese',ok:K=>K.g>=5,l:()=>['Bütün sokak senin adını konuşuyor.','Kerim Bey bile senden ev soruyormuş!']}];
// sırası gelen sahne: önce şikâyetçi alıcı, sonra dedikodu, sonra hikâye
function nextBeat(K){K.sb=K.sb||{};
 const s=(K.sold||[]).find(s=>s.hid>=4&&!s.cm&&K.day>s.d);
 if(s){const pay=Math.max(5,Math.round(s.p*.03)),k=(s.ks||[])[0];return{cast:{n:s.b,r:'Eski müşterin',o:s.o||{}},lines:[`${s.n}’den aldığım ev! ${GRIPE[k]||'İçinde her şey çöktü!'}`,`Ya ${bin(pay)} zararımı ödersin ya da bütün sokağa anlatırım.`],angry:s,pay}}
 if(K.rum==K.day&&!K.sb['rum'+K.day])return{id:'rum'+K.day,cast:KAST.nese,lines:['Şikâyetçi müşterin bütün mahalleye anlatmış.','Bugün telefonun az çalar, haberin olsun.']};
 const b=BEATS.find(b=>!K.sb[b.id]&&b.ok(K));return b&&{id:b.id,cast:KAST[b.who],lines:b.l(K),end:b.end}}
async function beat(){const K=best.K,b=K&&nextBeat(K);if(!b)return hub();if(b.id)K.sb[b.id]=1;keep();
 reset({mode:'beat',...K.list[0]});weather(dw(K).k);cut(OUT());
 await cine(async()=>{const y=GY(),p=person(b.cast.o);p.position.set(.2,y,D+1.5);world.add(p);pop(p);go({w:11,h:8,x:0,y:y+2.6,up:.8},1.4);
  if(b.angry){p.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.4);beep(160,.4,'sawtooth',.1,90)}else tune('son');
  await wait(.8);$('ttl').classList.add('np');ttl(b.cast.r,b.cast.n);vib(b.angry?[60,40,60]:15);for(const l of b.lines){say(p,l);await wait(2.5)}say(p,'');
  if(b.end){ttl('Tufan Emlak artık senin','Hikâyenin sonu. Oyun sürüyor.');coins(V(0,GY()+2,D+1),60);tune('altin');await wait(3.4)}ttl('');$('ttl').classList.remove('np')});
 if(!b.angry)return hub();
 const s=b.angry;tray(`<p class="big">${s.b} kapıda</p><p>${s.n} evinde ${s.hid} gizli kusur bırakmıştın. Şimdi zararını istiyor.</p><div class="row"><button class="a" id="py">Öde: ${bin(b.pay)}</button><button class="b" id="nn">Kapıyı kapat</button></div><p class="q">Kapatırsan dedikodu yayılır, yarın müşteri mesajı daha az gelir.</p>`);
 on('py',()=>{s.cm=1;best.wallet=wallet()-b.pay;led(`Şikâyet: ${s.b}`,b.pay);keep();cap('Özür dilendi, konu kapandı.');hub()});
 on('nn',()=>{s.cm=2;K.rum=K.day+1;keep();cap('Kapı kapandı. Dedikodu başladı.');hub()})}
const GRIPE={crack:'Duvardaki çatlak her gün büyüyor!',mold:'Rutubet bütün eşyamı küflendirdi!',window:'Kırık camdan içeri kar yağıyor!',rot:'Salonun zemini çöktü, ayağım içinde kaldı!',plank:'Fırlak parkeye takılıp düştüm!',leak:'Tavandan su akıyor, halım mahvoldu!',outlet:'Priz çarptı, saçım hâlâ dik!',mouse:'Fareler mutfağı bastı!',pipe:'Boru patladı, ev havuza döndü!'};
