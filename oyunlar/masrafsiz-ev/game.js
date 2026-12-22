// --- zaman, animasyon, parçacık
let ff=false,time=0,jobs=[],bits=[],shake=0,slowT=0;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,slow=d=>{if(!RM&&!ff)slowT=d};
const ease={io:t=>t<.5?2*t*t:1-2*(1-t)*(1-t),out:t=>1-(1-t)**3,in:t=>t*t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,lin:t=>t};
const tw=(d,f,e='io')=>new Promise(r=>jobs.push({t:0,d,f,e:ease[e],r}));
let tempo=1;const wait=d=>tw(d*tempo,()=>{}); // tempo: uzun taşınmalarda sahneler hızlanır
const to=(o,p,d,e)=>{const a={};for(const k in p)a[k]=o[k];return tw(d,t=>{for(const k in p)o[k]=a[k]+(p[k]-a[k])*t},e)};
const pop=g=>{g.scale.setScalar(.01);return tw(.35,t=>g.scale.setScalar(Math.max(.01,t)),'back')};
const gSph=sph(1,8),gBox=box(1,1,1);
// atılan parça: yer çekimi, sekme, ömür
function bit(m,v,o={}){m.castShadow=false;world.add(m);bits.push({m,v,w:V(R(-6,6),R(-6,6),R(-6,6)),l:o.l||2,f:o.f??0,g:(o.g??14)*(TH.g&&!(o.g<0)?TH.g:1),r:o.r,wall:o.wall,s:m.scale.clone(),b:o.b??.35});return m}
const chunk=(c,s,p,v,o)=>{const m=new THREE.Mesh(o&&o.ball?gSph:gBox,mat(c));m.scale.set(s,s*R(.5,1),s*R(.6,1));m.position.copy(p);return bit(m,v,o)};
const burst=(p,cs,n,s,pw,o={})=>{for(let i=0;i<n;i++)chunk(cs[i%cs.length],s*R(.6,1.4),p.clone().add(V(R(-.3,.3),R(-.3,.3),0)),V(R(-pw,pw),R(0,pw*1.3),R(0,pw)),o)};
const dust=(p,n=14)=>{for(let i=0;i<n;i++)chunk('#efe3d2',R(.1,.28),p.clone(),V(R(-2.4,2.4),R(.2,2),R(0,2)),{ball:1,g:1,l:.9})};

// --- ses
let ac,mute=false;const S=f=>{if(mute||ff||!ac||ac.state!='running')return;f(ac,ac.currentTime)};
const beep=(f,d=.12,ty='square',v=.07,f2=f,dl=0)=>S((a,t)=>{t+=dl;const o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(a.out);o.start(t);o.stop(t+d)});
const noise=(d=.4,v=.25,fq=900)=>S((a,t)=>{const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=a.createBufferSource(),l=a.createBiquadFilter(),g=a.createGain();s.buffer=b;l.frequency.value=fq;g.gain.value=v;s.connect(l);l.connect(g);g.connect(a.out);s.start()});
const boom=()=>{noise(.7,.6,500);beep(110,.5,'sine',.35,32);shake=.35};
addEventListener('pointerdown',()=>{try{if(!ac){ac=new (window.AudioContext||webkitAudioContext)();ac.out=ac.createGain();const cp=ac.createDynamicsCompressor();ac.out.connect(cp);cp.connect(ac.destination);ac.rec=ac.createMediaStreamDestination();cp.connect(ac.rec);ac.out.gain.value=mute?0:1}ac.resume()}catch(e){}},true);

// müzik: özgün kısa ezgi (yarım ses dizisi, '-' sus)
let musT=0,mus=null;const hush=()=>{if(mus){try{mus.gain.value=0}catch(e){}mus=null}};
const TUNES={acilis:['0 4 5 7 - 7 8 7 5 4 5 - 4 1 0 - 0 4 5 7 - 10 8 7 5 4 1 4 0 - 0 -',.16],ilan:['7 - 5 7 - 4 5 - 4 - 1 4 - 0 1 - 7 - 5 7 - 10 8 - 7 5 4 1 0 - 0 -',.15],kamyon:['0 0 7 - 5 5 4 - 1 1 4 - 0 - - - 0 0 7 - 8 7 5 4 1 4 0 - 0 - - -',.13],halay:['7 7 8 7 5 4 5 7 8 8 7 5 4 5 4 1 0 0 1 4 5 4 1 0 4 5 7 5 4 1 0 -',.16],parti:['0 - 0 7 - 7 10 - 0 - 0 5 - 3 5 7 0 - 0 7 - 7 12 - 10 - 7 5 - 3 0 -',.14],altin:['0 4 7 12 - 12 11 12 7 - 5 4 5 7 - - 0 4 7 12 - 16 14 12 11 - 12 14 12 - - -',.17],sakla:['0 - - 4 - - 5 - 7 - - 5 4 - 1 - 0 - - 4 - - 8 - 7 - 5 - 4 - - -',.17],son:['12 10 8 7 - 5 - 4 5 7 - 4 - 1 0 - 12 10 8 7 - 10 - 8 7 5 4 1 0 - 0 -',.19]};
function tune(id,n=1,vol=1,rate=1){hush();S((a,t)=>{const g=mus=a.createGain();g.gain.value=vol;g.connect(a.out);const q=TUNES[id][0],d=TUNES[id][1]/rate,N=q.split(' ');const note=(f,at,l,v,ty)=>{const o=a.createOscillator(),e=a.createGain();o.type=ty;o.frequency.value=f;e.gain.setValueAtTime(v,at);e.gain.exponentialRampToValueAtTime(.0005,at+l);o.connect(e);e.connect(g);o.start(at);o.stop(at+l)};
 for(let r=0;r<n;r++)N.forEach((x,i)=>{const at=t+.05+(r*N.length+i)*d;if(x!='-')note(330*2**(x/12),at,d*1.7,.05,'square');if(i%4==0)note(82.5*(i%8?1.5:1),at,d*2,.2,'triangle');if(i%4==2)note(165*(i%8==2?1:1.5),at,d*.9,.09,'triangle')})})}

let realC=1;              // 0: 'ya satılsaydı' hayali gösterimi
// --- kamera
let shot=null,spd=6;                // shot: dış çekim {w,h: kadraj, x,y: merkez, up,dx: kamera kayması}
let foc=null;                        // foc: taşınma sahnesinde hafif yakınlaşılan nokta
const OUT=()=>{const a=GY(),b=TOP()+(TH.tall||0)*1.7;return{w:17.5,h:Math.max(24,b-a+6),x:0,y:(a+b)/2+.9,up:3}};const cut=s=>{shot=s;spd=1e3};
let pr=2,VW=1,VH=1,zoom=null;const cm={x:0,y:4.6,z:15,lx:0,ly:2.1,lz:0};
const LAND=()=>innerWidth>innerHeight&&innerHeight<560; // yatay telefon: panel sağda, sahne solda
function fit(){const w=innerWidth,h=innerHeight,ld=LAND(),sd=ld&&!$('tray').hidden?$('tray').offsetWidth:0,tr=ld?10:$('tray').hidden?20:$('tray').offsetHeight,top=ld?56:62,sh=Math.max(ld?150:170,h-top-tr),aw=w-sd;
 if(w!=VW||h!=VH){VW=w;VH=h;ren.setPixelRatio(Math.min(devicePixelRatio,pr));ren.setSize(w,h,false);cam.aspect=w/h}
 const u=shot?Math.min(aw/shot.w,sh/shot.h):Math.min(aw/6.75,sh/4.9)*(zoom?1.75:foc?1.2:1),d=Math.max(8.5,h/(2*Math.tan(cam.fov*Math.PI/360)*u));
 return{d,off:h/2-(top+sh/2),ox:sd/2}}
let offy=0,offx=0;
function camera(dt){const f=fit(),k=1-Math.exp(-dt*spd),z=zoom,q=shot;if(spd>99)spd=q?2:6;
 const g=q?{x:q.x+(q.dx||0),y:q.y+q.up,z:D+f.d,lx:q.x,ly:q.y,lz:D}:z?{x:z.x*.75,y:z.y+1.1,z:z.z+Math.max(5,f.d*.95),lx:z.x,ly:z.y,lz:z.z}:foc?{x:foc[0]*.22,y:4.5+(foc[1]-2.1)*.15,z:D+f.d,lx:foc[0]*.22,ly:2.1+(foc[1]-2.1)*.2,lz:0}:{x:0,y:4.6,z:D+f.d,lx:0,ly:2.1,lz:0};
 for(const a in g)cm[a]+=(g[a]-cm[a])*k;offy+=(f.off-offy)*k;offx+=(f.ox-offx)*k;
 shake*=Math.exp(-dt*4);if(shake<.004)shake=0;const s=RM?0:shake;
 cam.position.set(cm.x+R(-s,s),cm.y+R(-s,s),cm.z);cam.lookAt(cm.lx,cm.ly,cm.lz);
 cam.setViewOffset(VW,VH,offx,offy,VW,VH)}
const scr=p=>{const v=p.clone().project(cam);return[(v.x+1)/2*VW,(1-v.y)/2*VH]};

// --- durum
let st,sel=-1,left=0,ticking=false,run=0,busy=false;
const best=(()=>{let b;try{b=JSON.parse(localStorage.masrafsiz||'{}')}catch(e){b={}}return{seen:{},keys:{},...b}})();
const keep=()=>{try{localStorage.masrafsiz=JSON.stringify(best)}catch(e){}};
const SZ=()=>st&&st.sz||1,cost=i=>Math.round(SPOTS[i].c*TH.m*SZ()/10)*10,base=()=>Math.round(3000*TH.m*SZ()/10)*10; // sz: daire büyüklüğü (stüdyo .5, 1+1 .75, 2+1 1)
const tl=n=>n.toLocaleString('tr-TR'),bin=n=>tl(Math.round(n*1000))+' ₺';
const mb=n=>Math.abs(n)>=1000?(n/1000).toLocaleString('tr-TR',{maximumFractionDigits:2})+' mn ₺':bin(n); // üst çubukta kısa tutar
const cap=t=>{$('cap').textContent=capT=t};let capT='';
let talk=null,talkT='';const say=(g,t)=>{talk=g;talkT=t;$('say').hidden=!t;$('say').textContent=t;if(t)for(let i=0;i<4;i++)beep(R(170,260),.07,'triangle',.09,R(150,280),i*.08)};
const tray=h=>{$('tray').hidden=!h;$('tray').classList.remove('hubt');$('tray').innerHTML=h?`<div>${h}</div>`:'';};
const on=(i,f)=>{const e=$(i);if(e)e.onclick=()=>{beep(520,.07);f()}};
function reset(d){run++;$('ntf').hidden=$('ph').hidden=$('phone').hidden=true;jobs=[];bits=[];busy=ticking=false;sel=-1;zoom=null;cap('');say(null,'');stopRec();hemi.intensity=1;sun.intensity=1.25;hush();shot=null;ff=false;ttl('');rollL=null;$('roll').replaceChildren();$('dim').hidden=true;$('skip').hidden=true;foc=null;slowT=0;tempo=1;musT=0;d.plan??=0;d.salt??=0;d.who??=BUYERS[0];NLV=d.lv||0;buildWorld(d.type,d.plan,d.salt%3);scene.background=skyTex();st=d;
 SPOTS.forEach((s,i)=>{if(d.bad[i])addDefect(i);if(d.cov[i]){addCover(i,d.cov[i]);vis(s.k,false)}});marks();
 $('tm').hidden=$('mn').hidden=true;$('tm').textContent='';dayChip(d);$('snd').hidden=false;$('quit').hidden=d.mode=='home'}
// örtülü kusur tamamen gizlenir; örtü kalkınca görünür
const vis=(k,v)=>{const d=W.def[k];if(d){d.visible=v;if(k=='outlet')W.plate.visible=!v}};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rndBad=(n=6)=>{const b=Array(9).fill(0);shuffle([...b.keys()]).slice(0,n).forEach(i=>b[i]=1);return b};

// --- ev kodu (9 harf): kusurlar + örtüler + ev tipi | oda planı + tohum + sağlama. 6 ve 7 harfli eski kodlar da açılır.
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const b32=(n,l)=>{let s='';for(let i=0;i<l;i++){s+=AB[n%32];n=Math.floor(n/32)}return s},un32=s=>{let n=0;for(let i=s.length-1;i>=0;i--){const k=AB.indexOf(s[i]);if(k<0)return NaN;n=n*32+k}return n};
const unb=n=>{n^=0x5A3C96B;return{bad:SPOTS.map((_,i)=>n>>i&1),cov:SPOTS.map((_,i)=>n>>(9+i*2)&3)}};
function enc(d){let n=0;d.bad.forEach((v,i)=>n|=v<<i);d.cov.forEach((v,i)=>n|=v<<(9+i*2));const hi=d.plan+d.salt*4,lo=((n^0x5A3C96B)&0x7FFFFFF)+((d.type+hi)%8)*2**27;const cs=(lo%31+hi*7)%31;return d.type<8?b32(lo,6)+b32(hi+cs*1024,3):b32(lo,6)+b32(hi+1024+cs*2048,4)} // 8 ve üstü tipler 10 haneli kod
function dec(s){s=s.toUpperCase().replace(/[^A-Z0-9]/g,'');const L=s.length;
 if(L==10){const lo=un32(s.slice(0,6)),h=un32(s.slice(6)),hi=h%1024;if(!(lo>=0)||!(h>=0)||!(h&1024)||(lo%31+hi*7)%31!=Math.floor(h/2048))return null;const ty=((Math.floor(lo/2**27)-hi)%8+8)%8+8;return ty<HOUSES.length?{...unb(lo%2**27),type:ty,plan:hi%4,salt:hi>>2}:null}
 if(L==9){const lo=un32(s.slice(0,6)),h=un32(s.slice(6)),hi=h%1024;if(!(lo>=0)||!(h>=0)||(lo%31+hi*7)%31!=Math.floor(h/1024))return null;return{...unb(lo%2**27),type:((Math.floor(lo/2**27)-hi)%8+8)%8,plan:hi%4,salt:hi>>2}}
 if(L!=7&&L!=6)return null;let n=un32(s);if(!(n>=0))return null;if(L==7){const c=Math.floor(n/2**30);n%=2**30;if(n%31!=c)return null;const d=unb(n%2**27),ty=(Math.floor(n/2**27)-d.bad.indexOf(1)+8)%8;return ty<5?{...d,type:ty,plan:0,salt:0}:null}
 const c=Math.floor(n/2**27);n%=2**27;return n%7==c?{...unb(n),type:0,plan:0,salt:0}:null}
const dash=c=>c.match(/.{1,3}/g).join('-');

// --- işaretler
$('marks').innerHTML=SPOTS.map((s,i)=>`<button id="m${i}"><i></i></button>`).join('');
SPOTS.forEach((s,i)=>$('m'+i).onclick=()=>tap(i));
function mpos(i){const s=SPOTS[i],t=st.cov[i],p=V(...s.p);if(s.cat=='ceil')p.y=t==1||t==2?.6:t==3?H-.75:H-.15;if(s.cat=='low'&&t>1){p.y=.6;p.z+=.6}if(s.cat=='floor')p.y=.1;return p}
function marks(){const m=st.mode;SPOTS.forEach((s,i)=>{const b=$('m'+i),t=st.cov[i];let c='',x='',l='';
  if(m=='hide'){c=t?'cov':st.bad[i]?'bad':'ok';x=t?'✓':st.bad[i]?'!':'+';l=s.n+(t?': örtülü':st.bad[i]?': açıkta':': burası sağlam')}
  b.hidden=!c;b.className=c+(sel==i?' sel':'');b.firstChild.textContent=x;b.setAttribute('aria-label',l)})}
// gezide işaret yok: dokunulan yere en yakın örtü seçilir
$('c').addEventListener('click',e=>{if(!st||st.mode!='tour'||busy||zoom||st.tut==1)return;let b=-1,d=70;SPOTS.forEach((s,i)=>{if(!st.cov[i]||st.open[i])return;const[x,y]=scr(mpos(i)),q=Math.hypot(x-e.clientX,y-e.clientY);if(q<d){d=q;b=i}});if(b<0){beep(180,.08,'triangle',.06);cap('Burada şüpheli bir şey yok');wait(1.2).then(()=>{if(capT.startsWith('Burada'))cap('')});return}tap(b)});
const tap=i=>{if(busy)return;beep(440,.06);sel=i;if(st.mode=='hide')hideTray();else if(st.mode=='tour')inspect(i);marks()};

// --- ana ekran
let pick=0;
function home(){reset({mode:'home',type:pick,plan:R(4)|0,bad:rndBad(),cov:Array(9).fill(0)});cut(OUT());homeTray()}
function homeTray(){$('mn').hidden=false;rollN++;shownW=wallet();$('mn').classList.remove('neg','up');$('mn').textContent='Kasa '+mb(wallet());const ok=open_(pick);tray(`<div id="home"><h1>Masrafsız Ev</h1><p class="pitch">Kusurlu evi ucuza al, kusurlarını ört, pahalıya sat. Yakalanma.</p></div>
 <div class="row"><button class="a big1" id="hunt">${best.K?'Devam et':'Oyna'}<small>${best.K?`${chap(best.K)} · ${best.K.day}. gün · servet ${mb(worth())}`:`${mb(wallet())} ile emlakçılığa başla`}</small></button></div>
 <button class="lnk" id="more">Günün evi, Kodla gez ve Defter telefonunda</button><a class="lnk" href="/" style="display:block;text-align:center;padding:10px;color:inherit;font-weight:700">‹ PG Interactive</a>
 <form id="codef" hidden><input id="code" maxlength="13" placeholder="Arkadaşının ev kodu" aria-label="Ev kodu" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go"><button>Gez</button></form><span id="err" role="status"></span>`);
 const N=HOUSES.length;on('pv',()=>{pick=(pick+N-1)%N;home()});on('nx',()=>{pick=(pick+1)%N;home()});
 on('go',startHide);on('hunt',hunt);on('more',()=>phone());on('day',daily);on('bk',book);on('kodb',()=>{$('codef').hidden=false;$('code').focus()});
 $('codef').onsubmit=e=>{e.preventDefault();const h=dec($('code').value);if(h)startTour({...h,ask:Math.round(300*HOUSES[h.type].m)*10,seller:SELLERS[h.salt%SELLERS.length],back:'kod'});else $('err').textContent='Bu kod geçersiz. Harf ve rakamları kontrol et.'}}
$('quit').onclick=()=>home();
$('snd').onclick=()=>{mute=!mute;if(ac)ac.out.gain.value=mute?0:1;$('snd').textContent=mute?'Sessiz':'Ses';$('snd').setAttribute('aria-pressed',!mute)};

// --- 1. sakla
const spent=()=>st.cov.reduce((a,t,i)=>a+(st.pc&&st.pc[i]==t?0:PRICE[t]),0); // önceki günden kalan örtü yeniden ödenmez
// satış ekonomisi: piyasa = taban × alıcı × MK, her bekleme günü ilan %3 bayatlar, satışta %4 komisyon ve tapu
const MK=1.21,FEE=.04,STALE=.03,offer=()=>Math.round(base()*st.who.pr*MK*(1-STALE*(st.day-1))/10)*10;
const RICH={n:'Zengin Ziya',o:{top:'#1c1a2e',hat:'#1c1a2e',stache:1,shades:1,hair:'#d9d3cf'},k:2,flee:2,pr:1.38,d:'Nadir gelir, çok cömert ama iki kusurda kaçar.',w:(s,t,b)=>[0,3,1.6,1][t],hi:'Fiyat sorun değil, yeter ki kusursuz olsun.',yes:'Paketleyin, alıyorum!',no:'Ben kusurlu ev almam!',tip:'Zengin alıcı nadir gelir, iyi hazırlan.'};
const NOBODY={n:'Piyasa',o:{},k:3,flee:3,pr:1,d:'',w:(s,t,b)=>1};
async function startHide(oi,who,opt={}){best.own=best.own||[];if(oi==null||oi<0)oi=best.own.length-1;const o=best.own[oi];if(!o){home();$('err').textContent='Satacak evin yok. Önce ev avında bir ev al.';return}const K=best.K,w=opt.reno?NOBODY:who||(R()<.05?RICH:BUYERS[R(BUYERS.length)|0]),day=K?Math.min(6,K.day-(o.ld??K.day)+1):o.day||1,cv=(o.cov||Array(9).fill(0)).slice(),carry=!K&&day>1?Math.round(3000*HOUSES[o.type].m*.006):0;if(carry){best.wallet=wallet()-carry;o.sunk=(o.sunk||0)+carry;keep()}pick=o.type;reset({mode:'ad',oi,back:K?'av':undefined,sz:o.sz||1,type:o.type,lv:o.lv||0,plan:o.plan,salt:o.salt,who:w,bad:o.bad.slice(),cov:cv,pc:cv.slice(),day,carry,bonus:0,paid:o.paid,fx:0,fix:Array(9).fill(0),wal:wallet(),reno:!!opt.reno});await listing();st.mode='hide';marks();
 if(opt.direct){tray('');return visit()} // müşteri evi tadilatından sonraki hâliyle görür
 if(opt.reno){ticking=false;st.tut=0;st.ev=-9;$('tm').hidden=true;$('mn').hidden=false;return hideTray()}
 left=90;st.ev=R()<.6?R(45,70):-9;st.tut=!best.tutS;$('tm').textContent='90 sn';ticking=!st.tut;$('tm').hidden=$('mn').hidden=false;hideTray()}
function renoDone(){const o=best.own[st.oi],spend=spent()+st.fx;o.bad=st.bad.slice();o.cov=st.cov.slice();o.sunk=(o.sunk||0)+spend;o.tdone=1;best.wallet=wallet()-spend;if(spend-(st.spx||0))led(`Tadilat: ${TH.n}`,spend-(st.spx||0));keep();st.mode='end';sel=-1;marks();
 tray(`<p class="big">Tadilat bitti</p><dl><dt>Tamir</dt><dd>${bin(st.fx-(st.spx||0))}</dd>${st.spx?`<dt>Sürpriz masraf</dt><dd>${bin(st.spx)}</dd>`:''}<dt>Örtüler</dt><dd>${bin(spent())}</dd><dt>Kasada kalan</dt><dd>${bin(wallet())}</dd></dl><p>${st.bad.some((b,i)=>b&&!st.cov[i])?'Açıkta kusur kaldı, müşteri görür.':st.bad.some(x=>x)?'Kusurların hepsi ya tamirli ya örtülü.':'Evde kusur kalmadı.'} İlana verince müşteri gelmeye başlar.</p><div class="row"><button class="a" id="il">İlana ver</button><button class="b" id="gd">Sonra</button></div>`);
 on('il',()=>{o.listed=1;o.ld=best.K.day;keep();hub()});on('gd',hub)}
// evi hazırlarken kapı çalabilir
function doorbell(){const open=SPOTS.map((_,i)=>i).filter(i=>st.cov[i]),q=R(open.length?4:3)|0;beep(660,.2,'sine',.15);beep(520,.3,'sine',.15,520,.2);let t;
 if(q==0){st.bonus+=20;t=`Komşu artan malzemeyi getirdi: tadilata ${bin(20)}`}
 if(q==1){left+=15;t='Alıcı trafikte kaldı: 15 saniye kazandın'}
 if(q==2){const i=SPOTS.map((_,i)=>i).filter(i=>!st.bad[i]&&!st.cov[i])[0];if(i===undefined)return;st.bad[i]=1;addDefect(i);burst(mpos(i),['#e9dfd0','#b04a32'],10,.15,2);t=`Bir kusur daha çıktı: ${SPOTS[i].n}`}
 if(q==3){const i=open[R(open.length)|0];t=`Kedi girdi, örtüyü kaptı: ${cname(SPOTS[i].cat,st.cov[i])}`;put(i,0)}
 cap(t);hideTray();marks();wait(2.6).then(()=>{if(st.mode=='hide')cap('')})}
const tk=v=>v;                        // tutarlar bin ₺ cinsinden
// bütçe = birikimin (+ komşunun getirdiği). Örtü ucuz ama riskli, tamir pahalı ama kalıcı
const bud=()=>st.wal+st.bonus-spent()-st.fx;
function fixIt(i){const s=SPOTS[i],k=s.k,c=cost(i);if(bud()<c)return;if(st.tut){st.tut=0;best.tutS=1;keep();ticking=true}st.fx+=c;st.bad[i]=0;st.fix[i]=1;if(W.cov[k]){world.remove(W.cov[k]);delete W.cov[k]}st.cov[i]=0;if(W.def[k]){world.remove(W.def[k]);delete W.def[k]}if(k=='outlet')W.plate.visible=true;if(k=='window'){W.pane.material.map=T.sky();W.pane.material.needsUpdate=true}
 const p=mpos(i);p.z+=.4;burst(p,['#fff','#ffd326','#9fd0df'],14,.1,2.5);for(let q=0;q<4;q++)beep(300+q*120,.08,'square',.07,undefined,q*.09);cap(`${s.n} tamir edildi: ${bin(c)}`);wait(1.8).then(()=>{if(capT.includes('tamir'))cap('')});sel=-1;hideTray();marks()}
function hideTray(){const m=bud(),n=st.bad.filter((b,i)=>b&&!st.cov[i]).length,all=st.wal+st.bonus;$('mn').textContent='Bütçe '+mb(m);
 const bar=`<div class="bud"><p><b>Tadilat bütçesi</b><span>${bin(m)} kaldı</span></p><i style="width:${Math.max(0,Math.round(100*m/all))}%"></i><small>Tamire ${bin(st.fx)}, örtülere ${bin(spent())} harcadın</small></div><details class="inf"><summary>Satış tahmini: ${bin(offer())}</summary><p class="q">Aldığın fiyat ${bin(st.paid)}. ${st.reno?`Piyasa değeri kusursuz hâlde yaklaşık ${bin(offer())}; müşterinin bulduğu her kusur teklifi düşürür.`:`${st.who.n} kusur görmezse ${bin(offer())} verir${st.who===RICH?', nadir fırsat':''}; bulduğu her kusur teklifi düşürür.`} Satışta %4 komisyon ve tapu ödersin.${st.day>1?(st.carry?` Satışın ${st.day}. günü: aidat ${bin(st.carry)} düştü, ilan %${Math.round(STALE*100*(st.day-1))} bayatladı.`:` İlan ${st.day} gündür bekliyor, teklif %${Math.round(STALE*100*(st.day-1))} düştü.`):''}</p></details>`;
 let h;if(sel<0)h=bar+`<p>${st.reno?'Tadilat günü. Acele yok, istediğin kadar düşün.':`Alıcı: ${st.who.n}. ${st.who.d}`}</p><small>Kırmızı ünleme dokun: tamir et (kalıcı) ya da ört (ucuz, riskli). ${n?`Açıkta ${n} kusur var.`:'Açıkta kusur kalmadı.'}${st.tut?' Süre ilk işlemle başlar.':''}</small>${n?`<div class="row"><button class="b" id="auto">Hepsini ört</button><button class="b" id="fxa" ${bud()<fxAll()?'disabled':''}>Hepsini tamir et<small>${bin(fxAll())}</small></button></div>`:''}`;
 else{const s=SPOTS[sel],t=st.cov[sel],r=rcm(sel),bad=st.bad[sel],c=cost(sel);h=bar+`<p><b>${bad?s.n:'Burası sağlam'}</b>${bad?`. Alıcı bulursa fiyat ${bin(c*1.3)} düşer.`:', alıcıyı oyalamak için ucuz bir şey koyabilirsin.'}</p>${bad?`<button class="a" id="fx" ${m<c?'disabled':''}>Tamir et: ${bin(c)}<small>Kalıcı. Alıcı ne bulsa bulamaz.</small></button>`:''}<p class="q">Ya da ört. Öneri: ${cname(s.cat,r)}, ${REC_WHY(sel)}.</p><div class="row">${[1,2,3].map(k=>cname(s.cat,k)).map((cn,k)=>`<button class="cv ${t==k+1?'on':''}" id="v${k+1}" ${m+PRICE[t]<PRICE[k+1]?'disabled':''}>${cn}<small>${bin(PRICE[k+1])}${r==k+1?' · önerilen':''}</small></button>`).join('')}</div>`}
 const ow=st.reno&&best.own&&best.own[st.oi],sl=ow&&ow.sur||[],surH=sl.length?`<div class="sur"><b>Sürpriz masraflar</b>${sl.map((x,k)=>`<p><span>${x.t}<small>Sebep: ${x.w}</small></span>${x.p?'<em>Ödendi</em>':`<button class="a" id="sp${k}" ${bud()<x.c?'disabled':''}>Öde ${mb(x.c)}</button>`}</p>`).join('')}<small>Ödemezsen satışta alıcı bu tutarı tekliften düşer.</small></div>`:'';
 tray(h+surH+`<div class="row">${sel>=0&&st.cov[sel]?'<button class="b" id="rm">Örtüyü kaldır</button>':''}<button class="a" id="rdy">${st.reno?'Tadilatı bitir':n?`Alıcıyı çağır (${n} açıkta)`:'Alıcıyı çağır'}</button></div>`);
 [1,2,3].forEach(k=>on('v'+k,()=>put(sel,st.cov[sel]==k?0:k)));sl.forEach((x,k)=>on('sp'+k,()=>{if(bud()<x.c)return;x.p=1;st.fx+=x.c;st.spx=(st.spx||0)+x.c;led(`Sürpriz masraf: ${x.t}`,x.c);keep();beep(660,.08,'sine',.08);hideTray()}));on('rm',()=>put(sel,0));on('rdy',st.reno?renoDone:visit);on('auto',autoCover);on('fxa',()=>{SPOTS.forEach((_,i)=>{if(st.bad[i]&&!st.cov[i]&&bud()>=cost(i))fixIt(i)});sel=-1;hideTray()});on('fx',()=>fixIt(sel))}
// öneriler: alıcının huyuna göre. Kusura inandırıcı örtü, sağlam yere ucuz tuzak
const WET_=['mold','leak','pipe'],rcm=i=>{const A=st.who.n,s=SPOTS[i];if(!st.bad[i])return 1;if(A.includes('Selma'))return 3;if(A.includes('Hale')&&WET_.includes(s.k))return 3;if(A.includes('Nurten')&&lo(s))return 3;return 2};
const REC_WHY=i=>{const A=st.who.n,s=SPOTS[i];if(!st.bad[i])return 'alıcı boşuna buraya baksın';if(A.includes('Selma'))return 'Selma pahalı eşyayı kaldırmaz';if(A.includes('Hale')&&WET_.includes(s.k))return 'kedi ıslak kokuyu alır, sağlam örtü şart';if(A.includes('Nurten')&&lo(s))return 'Nurten önce yere bakar';return 'fiyatına göre en iyisi'};
const fxAll=()=>SPOTS.reduce((a,_,i)=>a+(st.bad[i]&&!st.cov[i]?cost(i):0),0);
function autoCover(){const L=SPOTS.map((_,i)=>i).filter(i=>st.bad[i]&&!st.cov[i]).sort((a,b)=>SPOTS[b].c-SPOTS[a].c);for(const i of L){let t=rcm(i);while(t>1&&bud()<PRICE[t])t--;if(bud()>=PRICE[t])put(i,t)}for(const i of SPOTS.map((_,i)=>i))if(!st.bad[i]&&!st.cov[i]&&!st.fix[i]&&bud()>=PRICE[1])put(i,1);sel=-1;hideTray();marks()}
function put(i,t){const k=SPOTS[i].k;if(W.cov[k]){world.remove(W.cov[k]);delete W.cov[k]}st.cov[i]=t;vis(k,!t);if(t){if(st.tut){st.tut=0;best.tutS=1;keep();ticking=true}const g=addCover(i,t);pop(g);const p=mpos(i);p.z+=.4;dust(p,8);noise(.12,.25,700);beep(220,.1,'triangle',.15,330)}hideTray();marks()}

// --- yürüme
async function walk(p,x,z,sp=3.4){const a=p.position,dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz);if(d<.05)return;const x0=a.x,z0=a.z;p.rotation.y=Math.atan2(dx,dz);let n=0;
 await tw(d/sp,t=>{a.x=x0+dx*t;a.z=z0+dz*t;const w=t*d*4.2;p.legs[0].rotation.x=Math.sin(w)*.8;p.legs[1].rotation.x=-Math.sin(w)*.8;p.arms[0].rotation.x=-Math.sin(w)*.6;p.arms[1].rotation.x=Math.sin(w)*.6;p.b.position.y=Math.abs(Math.sin(w))*.08;if((w/Math.PI|0)>n){n++;beep(120,.04,'triangle',.1,80)}},'lin');
 p.legs.forEach(l=>l.rotation.x=0);p.arms.forEach(l=>l.rotation.x=0);p.b.position.y=0;tw(.2,()=>{}).then(()=>{})}
const face=(p,y=0)=>to(p.rotation,{y},.2);
const mover=()=>{const p=person(st.who.o);p.position.set(2.5,0,2.2);world.add(p);return p};
const stand=i=>{const p=SPOTS[i].p;return[Math.max(-2.4,Math.min(2.3,p[0]+(p[0]>0?-.75:.75))),p[2]<-1?-.6:p[2]+.3]};
async function lift(i){const g=W.cov[SPOTS[i].k];if(!g)return;vis(SPOTS[i].k,true);const y=g.position.y;await Promise.all([to(g.position,{y:y+.7,z:g.position.z+.9},.35,'out'),to(g.rotation,{z:.35},.35)])}
async function drop(i){const g=W.cov[SPOTS[i].k];if(!g)return;const p=SPOTS[i],c=p.cat,t=st.cov[i];await Promise.all([to(g.position,{y:c=='ceil'?(t<3?0:H):c=='low'&&t>1?0:p.p[1],z:p.p[2]+(c=='low'&&t>1?.55:0)},.25),to(g.rotation,{z:0},.25)]);vis(p.k,false)}
const NO=['Temizmiş. Ayıp ettim.','Bir şey yok burada.','Boşuna şüphelenmişim.','Vallahi düzgünmüş.'],YES=['Aha! Bu ne böyle?','Bunu ilanda yazmamışsın!','Fiyat düşer, söyleyeyim.','Üstünü mü örttün sen bunun?'];

// --- 2. alıcı geziyor (yapay alıcı); her alıcının huyu farklı: w(nokta, örtü, kusurlu mu) bakma isteği
async function visit(){if(st.mode!='hide')return;const A=st.who;ticking=false;sel=-1;st.mode='visit';st.found=Array(9).fill(0);marks();$('tm').hidden=true;tray('');let price=offer();const mon=()=>$('mn').textContent=mb(price);mon();
 const p=mover();cap(`${A.n} geldi`);beep(660,.2,'sine',.15);beep(520,.3,'sine',.15,520,.2);await walk(p,1.2,1.9);face(p);say(p,A.hi);await wait(1.9);cap('');
 const find=async i=>{st.found[i]=1;price-=cost(i)*1.3;mon();const q=mpos(i);burst(q.add(V(0,.2,.4)),['#ffd326','#d92f24'],8,.1,3);beep(300,.25,'sawtooth',.08,120)},nf=()=>st.found.reduce((a,b)=>a+b);
 const open=SPOTS.map((_,i)=>i).filter(i=>st.bad[i]&&!st.cov[i]);
 if(open.length){say(p,open.length>1?`${open.length} kusur kapıdan görünüyor!`:'Şu ne? Kapıdan gördüm.');for(const i of open){await find(i);await wait(.35)}await wait(.8)}
 const W8=i=>A.w(SPOTS[i],st.cov[i],st.bad[i]);let pool=SPOTS.map((_,i)=>i).filter(i=>st.cov[i]&&W8(i)>0);
 for(let n=0;n<A.k&&pool.length&&nf()<A.flee;n++){let s=pool.reduce((a,i)=>a+W8(i),0)*R(),i=pool[0];for(const j of pool){s-=W8(j);if(s<=0){i=j;break}}
  pool=pool.filter(j=>j!=i);const c=cname(SPOTS[i].cat,st.cov[i]);say(p,'');await walk(p,...stand(i));await face(p,SPOTS[i].p[2]<-1?2.6:.4);say(p,`${c}... Altında ne var?`);await wait(1);await lift(i);await wait(.25);
  if(st.bad[i]&&R()<[0,1,.85,.65][st.cov[i]]){shock(p);await find(i);say(p,rnd9(YES))}else if(st.bad[i])say(p,'Işıktan öyle görünüyor herhâlde.');else{say(p,rnd9(NO));beep(520,.1,'triangle',.1,700)}
  await wait(1.3);shock(p,0);await drop(i)}
 say(p,'');await walk(p,.4,1.9);await face(p);const f=nf();
 const o=best.own[st.oi],spend=spent()+st.fx;if(o){o.bad=st.bad.slice();o.cov=st.cov.slice();o.sunk=(o.sunk||0)+spend}best.wallet=wallet()-spend;keep();
 if(f>=A.flee){if(o)o.day=(o.day||1)+1;keep();say(p,A.no);await wait(1.6);say(p,'');await walk(p,2.7,2.3,7);p.visible=false;beep(300,.6,'sawtooth',.08,90);
  tray(`<p class="big">Satılamadı</p><p>${A.n} ${f} kusur gördü ve kaçtı. ${A.tip}</p><p>Ev hâlâ senin, tamirler ve örtüler yerinde. ${st.back=='av'?'Ev ilanda kalıyor, başka müşteri gelince mesaj alırsın. O zamana kadar gün sonunda aidat ödenir, ilan da her gün %3 bayatlar.':`Yarın yeniden tadilat yapıp başka alıcı çağırabilirsin ama aidat ${bin(Math.round(3000*TH.m*.006))} düşer, ilan da %3 bayatlar.`}</p><div class="row"><button class="a" id="ag">${st.back=='av'?'Güne dön':'Ertesi gün tekrar dene'}</button><button id="if">Ya satılsaydı?</button></div>`);on('ag',()=>st.back=='av'?hub():startHide());on('if',()=>collapse(0));return}
 // teklif: satıp satmamak oyuncuya kalır
 const su=o?surU(o):0;if(su)price=Math.max(0,price-su);
 const fee0=Math.round(price*FEE),net0=Math.round(price-fee0-st.paid-(o?o.sunk:spend));say(p,f?`${f} kusur buldum. ${bin(price)} veririm, son sözüm.`:`Beğendim. ${bin(price)} veriyorum.`);beep(700,.1,'sine',.1);
 const ok=await new Promise(r=>{tray(`<p class="big">Teklif: ${bin(price)}</p><p>${f?`${A.n} ${f} kusur buldu ve pazarlık etti. Kusursuz hâline teklifi ${bin(offer())} olacaktı.`:`${A.n} kusur bulamadı, tam teklif veriyor.`}</p><dl>${su?`<dt>Ödenmemiş sürpriz (alıcı düşüyor)</dt><dd>−${bin(su)}</dd>`:''}<dt>Tapu ve komisyon (%4)</dt><dd>−${bin(fee0)}</dd><dt>Sen kaça almıştın</dt><dd>${bin(st.paid)}</dd><dt>Tadilat</dt><dd>${bin(o?o.sunk:spend)}</dd><dt><b>Satarsan ${net0>=0?'kârın':'zararın'}</b></dt><dd><b class="${net0>=0?'gn':'ls'}">${bin(Math.abs(net0))}</b></dd></dl><div class="row"><button class="a" id="ys">Sat</button><button class="b" id="ns">Satma</button></div>`);on('ys',()=>r(1));on('ns',()=>r(0))});
 if(!ok){if(o)o.day=(o.day||1)+1;keep();say(p,'Peki, siz bilirsiniz. Kolay gelsin.');await wait(1.4);say(p,'');await walk(p,2.7,2.3,7);p.visible=false;if(best.K)hl(`${A.n} teklifini geri çevirdin`);
  tray(`<p class="big">Satmadın</p><p>${A.n} gitti. Ev hâlâ senin, ilanda kalıyor. Başka müşteri gelince mesaj alırsın; o zamana kadar her gün aidat ödenir, ilan da %3 bayatlar.</p><div class="row"><button class="a" id="ag">${st.back=='av'?'Güne dön':'Ertesi gün tekrar dene'}</button></div>`);on('ag',()=>st.back=='av'?hub():startHide());return}
 say(p,A.yes);hands(p,2.2);vib([30,50,90]);beep(520,.12,'square',.08);beep(660,.12,'square',.08,660,.12);beep(880,.3,'square',.08,880,.24);await wait(1.5);say(p,'');p.visible=false;st.price=price;
 const fee=Math.round(price*FEE),sunk=o?o.sunk:spend,net=Math.round(price-fee-st.paid-sunk);best.sell=Math.max(best.sell||0,net);best.own.splice(st.oi,1);led(`Satış: ${TH.n} (komisyon düşüldü)`,-(price-fee));if(best.K){const K=best.K;(K.sold=K.sold||[]).push({n:TH.n,net,hid:st.bad.reduce((a,b,i)=>a+(b&&!st.found[i]),0),ks:SPOTS.filter((s,i)=>st.bad[i]&&!st.found[i]).map(s=>s.k),p:price,d:K.day,b:A.n,o:A.o});
  if(net>800||net<0)(K.sms=K.sms||[]).push({w:'kerim',t:net>800?`${TH.n} satışını duydum. ${bin(net)} kâr mı? Şans işte, şans.`:`${TH.n}’den zarar etmişsin diyorlar. Bu işler çırağa göre değil.`,d:K.day,u:1});
  if(K.loan>0){const rp=Math.min(K.loan,price-fee);K.loan-=rp;best.wallet=wallet()-rp;led('Tufan Usta’ya borç ödemesi',rp);keep()}}best.wallet=wallet()+price-fee;keep();
 tray(`<p class="big">Satıldı: ${bin(price)}</p>${A===RICH?'<p>Nadir alıcı! Zengin Ziya piyasanın çok üstünde ödedi.</p>':''}<dl><dt>Sen kaça almıştın</dt><dd>${bin(st.paid)}</dd><dt>Komisyon ve tapu</dt><dd>${bin(fee)}</dd><dt>Tadilat${!best.K&&st.day>1?' ve aidat ('+st.day+' gün)':''}</dt><dd>${bin(sunk)}</dd><dt>${net>=0?'Kârın':'Zararın'}</dt><dd>${bin(Math.abs(net))}</dd><dt>Birikimin şimdi</dt><dd>${bin(best.wallet)}</dd></dl><p>${st.bad.reduce((a,b,i)=>a+(b&&!st.found[i]),0)} kusur hâlâ evde. ${A.n} taşınıyor.</p><button class="a" id="mv">Taşınmayı izle</button>`);on('mv',()=>collapse(1))}

// --- 2b. oyuncu geziyor. d: {type,plan,salt,bad,cov,ask,seller,back}
async function startTour(d){const b=d.bad,c=d.cov;reset({...d,mode:'ad',who:YOU,bad:b,cov:c.slice(),open:Array(9).fill(0),found:b.map((v,i)=>v&&!c[i]?1:0),seen:[],chk:4,tool:null,line:{}});weather(d.dk);await listing();st.mode='tour';left=st.dk=='rival'?50:st.dk=='last'?90:80;dayRules();st.tut=best.tut?0:1;$('tm').textContent='80 sn';ticking=!st.tut;$('tm').hidden=$('mn').hidden=false;tourTray()}
const payT=()=>tPrice()+(st.back=='av'?0:fixC(st)); // cebinden çıkacak: pazarlıklı fiyat + bulunan kusurların onarımı
const tPrice=()=>st.ask-st.found.reduce((a,f,i)=>a+f*cost(i)*(st.dk=='haggle'?1.5:1),0);
function payBox(){const av=st.back=='av',fc=av?0:fixC(st),dc=st.ask-tPrice();return `<details class="inf"><summary>Cebinden çıkacak: ${bin(tPrice()+fc)}</summary><dl class="pay"><dt>İlan fiyatı</dt><dd>${bin(st.ask)}</dd>${dc?`<dt>Kusur pazarlığı</dt><dd>−${bin(dc)}</dd>`:''}${fc?`<dt>Bu kusurların onarımı</dt><dd>+${bin(fc)}</dd>`:''}<dt>Tapu ve komisyon</dt><dd>Alışta yok</dd></dl><small>${av?'Bulduğun kusurlar evde kalır: tadilatta tamir edersin ya da örtersin. ':''}Tapu ve komisyon (%4) satarken ödenir. Gizli kalan kusurlar sonra sürpriz masraf çıkarabilir.</small></details>`}
function tourTray(msg){$('mn').textContent='Ödenecek '+mb(payT());
 if(st.tut==1||st.tut==2){const one=st.tut==1;tray(`<p>${one?'İlk gezin, süre bekliyor. Önce bir alet seç.':st.toolMsg}</p>${one?`<div class="row">${TOOLS.map((t,i)=>`<button class="cv" id="tl${i}">${t.n}<small>${t.d}</small></button>`).join('')}</div><small>Alet, kaç kusur saklandığını söyler ama yerini göstermez. Gezide yalnız birini kullanabilirsin.</small>`:'<small>Şimdi odada şüphelendiğin bir eşyaya dokun: tablo, halı, saksı... Yakından izle; kıpırdıyor, damlıyor ya da hışırdıyorsa altında kusur var.</small>'}`);TOOLS.forEach((t,i)=>on('tl'+i,()=>{st.tut=2;useTool(i)}));marks();return}
 if(st.tut==3){st.tut=0;best.tut=1;keep();ticking=true;msg=(msg?msg+' ':'')+'Hazırsın, süre başladı. Hiç kusur yoksa aradığın ev budur.'}
tray(`<p>${msg||(st.rule?st.rule+' ':'')+`${st.seller.n}: ${st.seller.d}`}</p>${st.tool==null?`<div class="row">${TOOLS.map((t,i)=>`<button class="cv" id="tl${i}">${t.n}<small>${t.d}</small></button>`).join('')}</div><small>Aletlerden yalnız birini kullanabilirsin. Şüphelendiğin eşyaya dokun, yakından bak. ${st.chk} kaldırma hakkın var.</small>`:`<small>${st.toolMsg} ${st.chk} kaldırma hakkın kaldı. ${st.back=='av'&&st.dk!='last'?'Süre biterse satıcı kapıyı kapatır.':'Süre biterse evi almış sayılırsın.'}</small>`}${payBox()}<div class="row"><button class="a" id="buy" ${st.back=='av'&&payT()>wallet()?'disabled':''}>${st.back=='av'?(payT()>wallet()?'Paran yetmiyor':`Satın al: ${mb(payT()).replace(/ /g,'\u00a0')}`):'Satın al'}</button><button class="b" id="run">Vazgeç</button></div>`);
 TOOLS.forEach((t,i)=>on('tl'+i,()=>useTool(i)));on('buy',()=>decide(1));on('run',()=>decide(0));marks()}
function useTool(i){const t=TOOLS[i],n=t.k.filter(k=>st.bad[SI[k]]&&!st.found[SI[k]]).length;st.tool=i;st.toolMsg=n?`${t.n}: ${n} ${t.y}.`:`${t.n}: ${t.z}.`;for(let k=0;k<3;k++)beep(n?300+k*60:700+k*120,.1,'square',.07,undefined,k*.12);cap(n?`${t.n}: ${n}`:`${t.n}: temiz`);wait(1.5).then(()=>cap(''));tourTray()}
function inspect(i){if(st.tut)st.tut=3;zoom=mpos(i);const c=cname(SPOTS[i].cat,st.cov[i]),Q=st.seller;marks();st.tt=.8;
 if(!st.line[i]){const nerv=Q.r<0?1:Q.r>1?0:(st.bad[i]?R()<Q.r:R()>Q.r);st.line[i]=rnd9(nerv?NERV:CALM)}
 tray(`<p>${c}. Biraz bekle ve izle.</p><p class="q">${Q.n}: “${st.line[i]}”</p><div class="row">${st.chk||st.adl?`<button class="a" id="lf" ${st.chk?'':'disabled'}>Kaldır (${st.chk} hak)</button>`:'<button class="b ad" id="adl">+2 hak al (bir kez)</button>'}<button class="b" id="bk">Geri</button></div>`);
 on('bk',()=>{zoom=null;sel=-1;tourTray()});
 on('adl',()=>{ticking=false;AD.show('+2 kaldırma hakkı',()=>{st.chk+=2;st.adl=1;ticking=true;inspect&&inspect(sel)});const t=setInterval(()=>{if(!AD.busy){clearInterval(t);if(st.mode=='tour')ticking=true}},300)});on('lf',async()=>{if(busy)return;busy=true;st.chk--;st.open[i]=1;$('lf').disabled=$('bk').disabled=true;await lift(i);const g=W.cov[SPOTS[i].k];let m;if(st.bad[i]){st.found[i]=1;st.hf=(st.hf||0)+1;m=`${SPOTS[i].n} çıktı! Fiyat ${bin(cost(i)*(st.dk=='haggle'?1.5:1))} düştü.`;burst(mpos(i).add(V(0,0,.5)),['#ffd326','#d92f24'],12,.1,3);beep(520,.1);beep(780,.2,'square',.07,780,.1)}else if(fate(st).tr==i){m='Altında altın var! Satıcıya belli etme, evi alırsan senin.';st.gold=1;coins(mpos(i),8)}else{m='Altı tertemiz.';beep(200,.3,'sawtooth',.07,110)}
  $('mn').textContent='Ödenecek '+mb(payT());cap(st.bad[i]?'Yakaladın!':st.gold?'Şşşt, altın!':'Temiz');await wait(1.2);await to(g.position,{y:g.position.y+9},.5,'in');g.visible=false;cap('');zoom=null;sel=-1;busy=false;if(st.dk=='haggle'&&st.hf>=2&&st.mode=='tour')return sulk();if(st.mode=='tour')tourTray(m)})}
function decide(b){if(busy)return;ticking=false;zoom=null;sel=-1;st.mode='end';marks();st.price=tPrice();$('tm').hidden=true;cap('');const av=st.back=='av',F=fate(st),pure=!st.bad.some(x=>x),fx=av?0:fixC(st),hb=fateBill(st,F);
 if(b){st.bought=1;if(av)careerBuy(F,pure,fx);return collapse(1)} // para hemen işlenir
 if(pure)beep(300,.8,'sawtooth',.08,80);const net=Math.round(3200*TH.m-st.price-fx-hb);
 if(av)hl(pure?'Masrafsız evi kaçırdın':`Vazgeçtin${hb>0?', '+bin(hb)+' gizli masraftan kurtuldun':hb<0?', sürprizleri kârlıydı':', aslında iyi evdi'}`);
 const head=pure?'O masrafsız evdi!':av?(hb>0?'İyi ki almadın':'Kaçırdın'):net<0?'İyi kaçtın':'Fırsatı kaçırdın',body=pure?'Aradığın daire buydu ve sen vazgeçtin.':av?(hb>0?`Bu evde ${bin(hb)} gizli masraf vardı.`:hb<0?`Kusurları vardı ama sürprizlerinden ${bin(-hb)} kazanç çıkacaktı.`:'Bu evin gizli bir masrafı yoktu.'):`Alsaydın ${net<0?'zararın':'kârın'} ${bin(Math.abs(net))} olacaktı.`;
 if(av){if(st.toMsg)cap(st.toMsg);endTray(head,body);return}
 tray(`<p class="big">${head}</p><p>${body}</p><div class="row"><button class="a" id="nxt">Ana ekran</button><button id="if">Ne olurdu, göster</button></div>`);
 if(st.back=='gun')dailyDone(0);on('if',()=>collapse(0));on('nxt',after)}
const fixC=d=>d.found&&d.open?d.found.reduce((a,f,i)=>a+(f?cost(i):0),0):0; // bulunan kusur pazarlıkla düşer ama onarımı yine senden
const after=()=>st.back=='av'?hub():home(),again=()=>false;

// --- 3. taşın
let bill=0,news=0,pic=null;
const bl=()=>bill<0?'Kazanç: '+bin(-bill):'Masraf: '+bin(bill);
function see(id){if(!best.seen[id]){best.seen[id]=1;news++;keep()}}
// evin kaderi kodundan çıkar: hangi sahne, hangisi iyi biter, hazine nerede, özel sürpriz var mı
const mul=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function fate(d){const q=mul(d.salt*7919+d.type*131+d.plan*17+d.bad.reduce((a,v,i)=>a|v<<i,0)*65537+5),F={v:{},l:{},tr:-1};for(let i=0;i<4;i++)q();SPOTS.forEach((s,i)=>{F.v[s.k]=q()<.5?0:1;F.l[s.k]=q()<.07&&d.bad[i]});const H=SPOTS.map((_,i)=>i).filter(i=>!d.bad[i]),a=q(),b=q();if(a<.14&&H.length)F.tr=H[b*H.length|0];const any=H.length<9;F.sp=q()<.6&&any;F.sg=q()<.35;const X=SIG[HOUSES[d.type].base??d.type];if(q()<.6)F.v[X.k]=2;return F}
const m10=v=>Math.round(v*TH.m/10)*10,TRE=()=>m10(500),SPG=()=>m10(260),SPB=()=>m10(130);
const fateBill=(d,F)=>d.bad.reduce((a,v,i)=>a+(v&&!(d.found&&d.found[i])?(F.l[SPOTS[i].k]?-cost(i)*1.5:cost(i)):0),0)-(F.tr>=0?TRE():0)+(F.sp?(F.sg?-SPG():SPB()):0);
const ORD=['mold','window','plank','crack','mouse','rot','outlet'],WET=['pipe','leak'];
async function collapse(real){realC=real;const was=st,F=fate(was),pure=!was.bad.some(x=>x),left_=k=>was.bad[SI[k]]&&!(was.found&&was.found[SI[k]]&&real),dry=ORD.filter(left_),wet=WET.filter(left_);news=0;pic=null;
 reset({...was,mode:'move',cov:was.cov.slice(),sg:F.sg});
 if(was.open)SPOTS.forEach((s,i)=>{if(was.open[i]&&W.cov[s.k]){W.cov[s.k].visible=false;vis(s.k,true)}});
 if(real)SPOTS.forEach((s,i)=>{if(was.found[i]&&W.def[s.k]){world.remove(W.def[s.k]);delete W.def[s.k];W.plate.visible=W.plate.visible||s.k=='outlet'}}); // bulunanlar pazarlıkla onarılmış sayılır
 tray('');bill=0;$('mn').hidden=false;$('mn').textContent=bl();best.ep=(best.ep||0)+1;keep();startRec();
 await moving();$('skip').hidden=$('quit').hidden=false;$('skip').hidden=false;const p=mover();const bx=live(G(p,0,1.1,.62));M(rb(.9,.6,.6,.04),'#c79a63',0,0,0,bx);M(box(.16,.61,.61),'#eadcbc',0,0,0,bx);cap('');await walk(p,1.6,1.4,2.8);await face(p);say(p,'Oh be, masrafsız ev!');await wait(1.4);say(p,'');p.remove(bx);W.box=bx;world.add(bx);bx.position.set(-2.6,.3,2.3);await wait(.3);
 const pay=n=>{bill+=n;$('mn').textContent=bl();n>0?(beep(880,.08,'square',.06),beep(440,.2,'square',.06,330,.09)):(beep(880,.08,'square',.06),beep(1320,.25,'square',.06,1320,.09))},cast=[];
 const run1=async k=>{const i=SI[k],c=W.cov[k],v=F.v[k];foc=at(k);foc=[foc[0],k=='leak'?3.2:k=='rot'?1:foc[1]];if(c&&c.visible&&!['rot','leak'].includes(k)){vis(k,true);const y=c.position.y;to(c.position,{y:y+R(1,2),z:D+3,x:c.position.x+R(-1,1)},.45,'out').then(()=>c.visible=false);to(c.rotation,{x:3,z:2},.45)}
  await(v==2?SIG[TI].f:FX[k][v])(p);say(null,'');see(v==2?'C:'+TI:(v?'B:':'A:')+k);pay(cost(i));cast.push(v==2?SIG[TI].c:CAST[k][v]);if(cast.length>=2)tempo=.8;if(F.l[k]){await lucky(k,v,p);see('L:'+k);pay(-cost(i)*2.5);cast.push('Mutlu son: '+(v==2?SIG[TI].l:LUCK[k][v]))}foc=null;await wait(.2)};
 if(pure&&real){if(F.tr>=0){foc=SPOTS[F.tr].p;await treasure(F.tr,p);see('T');pay(-TRE());foc=null}await golden(p);see('G');best.keys[st.type]=1;keep();cast.push('Kusurlar: bulunamadı')}
 else{for(const k of dry)await run1(k);
  if(F.tr>=0){foc=SPOTS[F.tr].p;await treasure(F.tr,p);see('T');pay(-TRE());cast.push('Altınlar: eski sahibinin dedesi');foc=null}
  if(F.sp&&!pure){const X=SP[TI];cap(X.t);await face(p);await X.f(p);say(null,'');await face(p);cap(F.sg?X.g:X.b);if(F.sg){coins(V(p.position.x,1.2,p.position.z),26);hands(p,2.5)}else beep(220,.5,'sawtooth',.1,110);see('S:'+TI);pay(F.sg?-SPG():SPB());cast.push('Özel konuk: '+X.t);await wait(1.5);hands(p,.18)}
  for(const k of wet)await run1(k)}
 tempo=1;const n=cast.length;cap(pure?'Masraf: sıfır':bill>0?`Toplam masraf: ${bin(bill)}`:bill<0?`Kazanç: ${bin(-bill)}`:'Gerçekten masrafsızmış!');if(p.position.z<1.2&&!W.water)await walk(p,.1,1.9);await face(p);say(p,pure?'Buldum. Sonunda buldum.':bill<0?'Ben bu evi çok sevdim!':n>3?'Ben bu evi satayım en iyisi.':n?'Boya badana hallederiz.':'Helal olsun satana!');await wait(.6);shock(p);hands(p,bill>0?1.9:2.6);await wait(.1);snap();await wait(1.8);say(null,'');cap('');$('skip').hidden=true;await credits(cast,pure);stopRec();finish(real,pure)}

function finish(real,pure){const tour=!!st.open,av=st.back=='av',fx=av?0:fixC(st);if(av&&best.K&&real){rollN++;shownW=wallet();$('mn').classList.remove('neg','up');$('mn').textContent='Kasa '+mb(wallet())}let h;const net=Math.round(3200*TH.m-st.price-fx-bill);
 const rows=`<dt>Ödediğin fiyat</dt><dd>${bin(st.price)}</dd>${fx?`<dt>Bildiğin kusurların onarımı</dt><dd>${bin(fx)}</dd>`:''}<dt>${bill<0?'Sürpriz kazanç':'Gizli masraf'}</dt><dd>${bin(Math.abs(bill))}</dd>`;
 if(tour&&real&&av)h=`<p class="big">${pure?'Masrafsız daireyi buldun!':'Ev artık senin'}</p><dl><dt>Ödediğin fiyat</dt><dd>${bin(st.price)}</dd>${fx?`<dt>Bulduğun kusurların onarımı</dt><dd>${bin(fx)}</dd>`:''}${st.cg?`<dt>Sürprizlerden kazanç</dt><dd>+${bin(st.cg)}</dd>`:''}${av&&st.sur?`<dt>Sürpriz masraf: ${SP[TI].b}</dt><dd>${bin(st.sur)} (tadilatta)</dd>`:''}<dt>Birikimin</dt><dd>${bin(wallet())}</dd></dl><p>${st.hid?`Evde kusurlar var, hepsini tamir etmek ≈ ${bin(st.hid)} tutar. Bugün tadilatta tamir et ya da ört, sonra ilana ver.`:'Evde gizli kusur kalmadı, iyi fiyata satılır.'}</p>`;
 else if(tour&&real){h=`<p class="big">${pure?'Masrafsız daireyi buldun!':net>=0?'Kârdasın: '+bin(net):'Zarardasın: '+bin(-net)}</p><dl><dt>Evin sağlam değeri</dt><dd>${bin(3200*TH.m)}</dd>${rows}</dl>`;if(pure)h+=`<p>${TH.n} altın anahtarı senin. Toplam ${keyN()}/${HOUSES.length}.</p>`}
 else if(real)h=bill<0?`<p class="big">Alıcı ${bin(-bill)} kazandı</p><p>Evi ${bin(st.price)} fiyata sattın. Keşke satmasaydın.</p>`:`<p class="big">Alıcıya ${bin(bill)} masraf çıktı</p><p>Evi ${bin(st.price)} fiyata sattın.</p>`;
 else h=`<p class="big">${bill<0?bin(-bill)+' kazanç çıkacaktı':bin(bill)+' masraf çıkacaktı'}</p>`;
 if(news)h+=`<p>Deftere ${news} yeni sürpriz eklendi (${seenN()}/${ALL.length}).</p>`;
 if(!tour)h+=`<p>Arkadaşın bu evi gezsin diye kodu gönder:</p><div class="row"><span id="kod">${dash(enc(st))}</span><button class="b" id="cp">${navigator.share?'Paylaş':'Kodu kopyala'}</button></div>`;
 tray(h+`<div class="row" id="clips" hidden><button class="b" id="clip" hidden>Klibi kaydet</button><button class="b" id="pict" hidden>Kapak resmi</button></div><div class="row"><button class="a" id="ag">${av&&tour&&real?'Tadilata başla':av?'Güne dön':tour?'Ana ekran':(best.own||[]).length?'Diğer evini sat':'Ana ekran'}</button>${tour?'':'<button id="hm">Ana ekran</button>'}</div>`);
 if(st.back=='gun'&&real)dailyDone(net,pure);
 on('cp',async()=>{const k=dash(enc(st));if(navigator.share){try{await navigator.share({title:'Masrafsız Ev',text:`Bu evi gez, bakalım kusurları bulabilecek misin? Ev kodu: ${k}`});return}catch(e){if(e&&e.name=='AbortError')return}}try{await navigator.clipboard.writeText(dash(enc(st)));$('cp').textContent='Kopyalandı'}catch(e){$('cp').textContent='Koda basılı tut'}});
 on('ag',()=>av&&tour&&real?startHide(best.own.length-1,null,{reno:1}):av?hub():tour?after():(best.own||[]).length?startHide():home());on('hm',()=>home());clipBtn()}

// --- jenerikler: hepsi "Geç" ile atlanır (ff açıkken bekleyen her adım hemen biter)
const skyTex=()=>tex('sky'+TY,8,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,TH.sky[0]);g.addColorStop(.75,TH.sky[1]);c.fillStyle=g;c.fillRect(0,0,8,256)});
let ttlA='',ttlB='',rollL=null,rollP=0;
function ttl(a,b=''){ttlA=a;ttlB=b;$('ttl').hidden=!a&&!b;$('ttl').firstChild.textContent=a;$('ttl').lastChild.textContent=b}
async function cine(f){ff=false;$('skip').hidden=false;const hv=['mn','dy','tm'].map(i=>$(i).hidden);$('snd').hidden=$('quit').hidden=$('mn').hidden=$('dy').hidden=$('tm').hidden=true;tray('');await f();['mn','dy','tm'].forEach((i,k)=>$(i).hidden=hv[k]);if(ff)spd=1e3;ff=false;hush();ttl('');$('cal').hidden=true;$('skip').hidden=true;$('snd').hidden=false;$('quit').hidden=st.mode=='home'}
$('skip').onclick=()=>{ff=true;hush()};
const openFront=()=>{for(let i=0;i<3;i++)wait(i*.16).then(()=>{noise(.25,.25,500);beep(95,.3,'triangle',.2,150);return to(W.front[2-i].rotation,{y:-2.75},.95,'io')});return wait(1.35).then(()=>{if(VW<VH)detail(false)})};
// telefonda içerideyken görünmeyen dış cephe parçalarını çizme
const detail=v=>{W.ext.children.forEach(c=>{if(!c.userData.keep)c.visible=v});if(!v)return;W.front.forEach(f=>f.visible=true)};
const dive=async()=>{ttl('');shot=null;spd=2.6;await openFront();spd=6};
const go=(s,v=1.6)=>{shot=s;spd=v};

async function opening(){await cine(async()=>{W.van=vehicle();W.van.position.x=-30;cut({w:15,h:12,x:0,y:15,up:1});tune('acilis');ttl('PG Interactive sunar');await wait(2);ttl('');go({...OUT(),h:22},1.5);drive(34,3.4);await wait(2.1);
  ttl('','Masrafsız');thud();await wait(.55);ttl('','Masrafsız Ev');thud();for(let i=0;i<3;i++){await wait(.16);burst(V(R(-5,5),R(-2,7),D+.6),['#f4ede0',TH.fac,TH.trim],7,.4,3,{f:GY(),l:2.5})}await wait(1.5)});if(st.mode=='home')homeTray()}
const thud=()=>{noise(.3,.5,600);beep(90,.3,'sine',.35,38);shake=.4};
const seen={};
async function listing(){const kisa=seen[TY];seen[TY]=1;await cine(async()=>{const V3=[[{w:13,h:9,x:0,y:TOP(),up:.5},{w:11,h:8,x:0,y:TOP()+1,up:1}],[{w:9,h:7,x:5.2,y:2.4,up:0,dx:-3},{w:7.5,h:6,x:5,y:2.4,up:0,dx:2}],[{w:12,h:8,x:0,y:GY()+2.6,up:.8,dx:3},{w:9,h:7,x:0,y:GY()+2.4,up:.6,dx:-2}]];
  tune('ilan',2);cut({...OUT(),h:26,dx:-5});go({...OUT(),dx:3},.9);ttl('Sahibinden satılık',TH.n);beep(880,.3,'sine',.12,1320);await wait(1.9);if(kisa)return dive(); // ilan jeneriği her ev için oturumda bir kez tam oynar
  for(let i=0;i<3;i++){cut(V3[i][0]);await wait(.03);go(V3[i][1],.8);ttl('',TH.ad[i][0]);await wait(1.15);ttl(TH.ad[i][1],TH.ad[i][0]);beep(260,.18,'triangle',.16,170);await wait(1.35)}
  cut({w:10,h:9,x:0,y:2.4,up:1});await dive()})}
const drive=(x,d,e='lin')=>{const v=W.van,x0=v.position.x,y0=v.position.y;return tw(d,t=>{v.position.x=x0+(x-x0)*t;v.position.y=y0+(TH.sea?Math.sin(time*4)*.12:Math.abs(Math.sin(time*15))*.06);v.rotation.z=TH.sea?Math.sin(time*3)*.04:Math.sin(time*17)*.012;v.w.forEach(w=>w.rotation.y=-t*(x-x0)*2);if(R()<.12)beep(R(55,75),.1,'sawtooth',.05)},e)};
async function moving(){await cine(async()=>{const y=GY();W.van=vehicle();W.van.position.x=-16;cut({w:15,h:10,x:-3,y:y+3.4,up:1.6});tune('kamyon');ttl(`Bölüm ${best.ep||1}`,!realC?(st.seller?'Ya alsaydın?':'Ya satılsaydı?'):st.back=='av'?(st.seller?'Tapu günü':'Teslim günü'):'Taşınma günü');go({w:12,h:9,x:0,y:y+3,up:1.4},1.3);await drive(-4.2,2.1,'out');beep(400,.12,'square',.1);beep(400,.25,'square',.1,400,.17);
  const p=person(st.who.o);p.position.set(1.9,y+(TH.sea?.1:0),D+(TH.sea?1.6:2.6));world.add(p);pop(p);await wait(.3);const b=W.van.boxes;await to(b.position,{y:.6},.2,'out');await to(b.position,{y:0},.18,'in');thud();shake=.15;ttl('');p.rotation.y=.2;p.arms[1].rotation.z=2.5;say(p,TI==3?'Yol da yokmuş, ne güzel!':TI==7?'Komşu yok, gürültü yok!':rnd9(['Binaya bak be! Masrafsız!','Anahtar cepte, dert bitti.','Bu fiyata bu ev! İnanamıyorum.']));await wait(1.7);say(p,'');if(!ff)await walk(p,0,D+1.2,4);p.visible=false;beep(300,.1,'triangle',.15,420);await dive()})}
const CAST={mold:['Mantarlar: kendiliğinden yetişti','Kurbağa: bahçeyle geldi'],window:['Güvercinler: davetsiz','Top: mahalle takımı'],plank:['Dublör: bir adet parke','Piyano: parke altı'],crack:['Çorba: yan komşu','Metro: duvar arkası hattı'],mouse:['Nakliyat: Fareler ve Oğulları','Tahliye: Fareler Hukuk Bürosu'],rot:['İkram: alt kat','Asansör: çürük zemin'],outlet:['Işık ve efekt: priz','Müzik: priz'],pipe:['Su altı çekimi: patlak boru','Köpük: menşei belirsiz'],leak:['Havadan çekim: üst komşu ve küveti','Şapka: ahtapot']};
async function credits(cast,pure){rollL=['Masrafsız Ev',`Bölüm ${best.ep||1}: ${TH.n}`,`Başrolde: ${st.who.n}`,...cast,bill<0?`Toplam kazanç: ${bin(-bill)}`:pure?'Toplam masraf: sıfır':`Toplam masraf: ${bin(bill)}`,pure?'Bu ev gerçekten masrafsızdı':'Çekimlerde hiçbir kusur onarılmadı','PG Interactive'];
 await cine(async()=>{const e=$('roll');$('mn').hidden=true;$('dim').hidden=false;e.replaceChildren(...rollL.map(t=>{const d=document.createElement('p');d.textContent=t;return d}));tune('son',2);detail(true);go({...OUT(),w:15.5,h:20},.55);
  const b=M(box(6.2,1.36,.1),[0,1,2,3,4,5].map(q=>q==4?mat('#fff',{map:signTex(pure?'SATILIK DEĞİL':'YİNE SATILIK',pure?'#2f7a44':'#d92f24','#fff')}):mat(pure?'#2f7a44':'#d92f24')),0,TOP()+4.6,D+.5,world);wait(3).then(()=>to(b.position,{y:FL*2-.5},.8,'back')).then(thud);
  await tw(4+rollL.length*.62,t=>{rollP=t;e.style.transform=`translateY(${VH-t*(VH+e.offsetHeight)}px)`},'lin')});rollL=null;$('roll').replaceChildren();$('dim').hidden=true}

// --- klip kaydı (dikey video), yalnızca indirme izni olan görünümde
let dl=null,rec=null,clip=null,rc=null,rx;
dl={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};clipBtn();
function startRec(){clip=null;if(!dl||!window.MediaRecorder)return;try{if(!rc){rc=document.createElement('canvas');rc.width=540;rc.height=960;rx=rc.getContext('2d')}
 const s=rc.captureStream(30);if(ac&&ac.rec)ac.rec.stream.getAudioTracks().forEach(t=>s.addTrack(t));const ty=['video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),ch=[];
 const r=new MediaRecorder(s,{...(ty&&{mimeType:ty}),videoBitsPerSecond:3500000});r.ondataavailable=e=>e.data.size&&ch.push(e.data);r.onstop=()=>{if(r.ok){clip=new Blob(ch,{type:(r.mimeType||'video/webm').split(';')[0]});clipBtn()}};r.start(1000);rec=r}catch(e){rec=null}}
function stopRec(){if(rec){rec.ok=st&&st.mode=='move';try{rec.stop()}catch(e){}rec=null}}
function clipBtn(){const b=$('clip'),c=$('pict');if(!b||!dl)return;if(clip||pic)$('clips').hidden=false;
 const save=(e,f)=>e.onclick=async()=>{const t=e.textContent;try{await f();e.textContent='Kaydedildi'}catch(x){e.textContent='Tekrar dene'}setTimeout(()=>{e.textContent=t},2500)};
 if(clip){b.hidden=false;save(b,()=>dl.save({filename:'masrafsiz-ev.'+(clip.type.includes('mp4')?'mp4':'webm'),data:clip}))}
 if(pic){c.hidden=false;save(c,async()=>dl.save({filename:'masrafsiz-ev-kapak.png',data:await new Promise(r=>pic.toBlob(r,'image/png'))}))}}
function wrap(t,x,y,w,lh){const L=[];let l='';for(const k of t.split(' ')){if(rx.measureText(l+k).width>w&&l){L.push(l);l=''}l+=k+' '}L.push(l);L.forEach((s,i)=>{rx.strokeText(s.trim(),x,y+i*lh);rx.fillText(s.trim(),x,y+i*lh)})}
function film(){if(!rec)return;const c=ren.domElement,w=Math.min(c.width,c.height*9/16),h=w*16/9,k=540/w;rx.drawImage(c,(c.width-w)/2,(c.height-h)/2,w,h,0,0,540,960);rx.textAlign='center';rx.lineJoin='round';rx.strokeStyle='#1c1a2e';rx.fillStyle='#fff';rx.lineWidth=10;rx.font='900 46px Rubik,sans-serif';if(capT)wrap(capT,270,110,480,50);
 if(ttlB){rx.font='900 64px Rubik,sans-serif';wrap(ttlB,270,190,500,66)}if(ttlA){rx.font='700 34px Rubik,sans-serif';rx.fillStyle='#ffd326';wrap(ttlA,270,110,480,40);rx.fillStyle='#fff'}
 if(rollL){rx.fillStyle='#1c1a2e8c';rx.fillRect(0,0,540,960);rx.fillStyle='#fff';rx.font='700 30px Rubik,sans-serif';const H=rollL.length*74;rollL.forEach((l,i)=>wrap(l,270,960-rollP*(960+H)+i*74+40,500,34))}
 if(talk&&talkT){const[a,b]=scr(headPos(talk)),q=c.width/VW;rx.lineWidth=8;rx.font='700 28px Rubik,sans-serif';wrap(talkT,Math.max(150,Math.min(390,(a*q-(c.width-w)/2)*k)),(b*q-(c.height-h)/2)*k-30,280,32)}
 if(!ttlB&&!rollL){rx.lineWidth=8;rx.fillStyle='#ffd326';rx.font='900 34px Rubik,sans-serif';wrap(bl(),270,910,520,40)}}
// YouTube kapak resmi: kargaşanın son karesi + tutar
function snap(){if(ff)return;draw();const c=ren.domElement,q=c.width/VW,h=Math.min(c.width*9/16,c.height*.9),w=h*16/9,y=Math.max(0,Math.min(c.height-h,scr(V(0,2.1,D))[1]*q-h/2)),k=document.createElement('canvas');k.width=1280;k.height=720;const g=k.getContext('2d');g.drawImage(c,(c.width-w)/2,y,w,h,0,0,1280,720);const gr=g.createLinearGradient(0,400,0,720);gr.addColorStop(0,'#1c1a2e00');gr.addColorStop(1,'#1c1a2ee0');g.fillStyle=gr;g.fillRect(0,400,1280,320);g.textAlign='center';g.lineJoin='round';const T=(t,x,y,f,c1,lw)=>{g.font=`900 ${f}px Rubik,sans-serif`;g.strokeStyle='#1c1a2e';g.lineWidth=lw;g.strokeText(t,x,y,1200);g.fillStyle=c1;g.fillText(t,x,y,1200)};T(bill<0?'+'+bin(-bill):bin(bill),640,640,150,bill<0?'#8ee04e':'#ffd326',30);T(bill<=0?'MASRAFSIZ EV!':'MASRAFSIZ EV?',640,110,92,'#fff',24);pic=k}
const hv=V(0,0,0),headPos=g=>{g.head.getWorldPosition(hv);hv.y+=.7;return hv};

// --- örtülerin ele vermesi: pahalı örtü daha seyrek kıpırdar
function tells(dt){if(st.mode!='tour')return;st.tt-=dt;if(st.tt>0)return;const z=zoom?sel:-1;const tr=fate(st).tr,c=SPOTS.map((_,i)=>i).filter(i=>(st.bad[i]||i==tr)&&st.cov[i]&&!st.open[i]&&(z<0||z==i));st.tt=(z<0?R(.5,1.2):1.3+(st.cov[z]||0)*.9)*(st.dk=='night'||st.dk=='rain'?.6:1);if(!c.length||busy)return;
 const wc=st.dk=='rain'?c.filter(i=>['mold','leak','pipe'].includes(SPOTS[i].k)):[],i=wc.length&&R()<.75?wc[R(wc.length)|0]:c[R(c.length)|0],t=st.cov[i],g=W.cov[SPOTS[i].k],k=SPOTS[i].k,a=[0,.1,.06,.035][t];if(z<0&&R()<t*.25)return;if(i==tr){const p=mpos(i);for(let q=0;q<3;q++)chunk('#ffe27a',.05,p.clone().add(V(R(-.5,.5),R(-.3,.4),.5)),V(0,.4,0),{g:0,l:.5});beep(1900,.1,'sine',.03,2400);return}
 tw(.5,u=>{g.rotation.z=Math.sin(u*25)*a*(1-u)},'lin').then(()=>{g.rotation.z=0});const p=mpos(i).add(V(R(-.3,.3),-.2,.35));
 if(k=='leak'||k=='pipe'){chunk('#8fd8f2',.09,k=='leak'?V(PL.leak,H-.3,.9):p,V(0,0,.3),{ball:1,l:1});beep(900,.07,'sine',.1,1400)}
 else if(k=='outlet'){chunk('#fff6a0',.06,p,V(R(-2,2),2,1),{l:.5});beep(90,.06,'sawtooth',.06)}
 else if(k=='mouse')beep(1500,.06,'sine',.05,2000);else{chunk('#e9dfd0',.06,p,V(R(-.5,.5),.3,.5),{l:.8});noise(.06,.06,2000)}}

// --- döngü
function step(dt){if(slowT>0){slowT-=dt;dt*=.3}time+=dt;
 for(const j of jobs.slice()){if(!jobs.includes(j))continue;j.t+=ff?1e3:dt;const u=Math.min(1,j.t/j.d);j.f(u>=1?1:j.e(u));if(u>=1){jobs.splice(jobs.indexOf(j),1);j.r()}}
 bits=bits.filter(b=>{b.l-=dt;if(b.l<=0){world.remove(b.m);return false}b.v.y-=b.g*dt;b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=b.w.x*dt;b.m.rotation.y+=b.w.y*dt;const r=b.r||b.m.scale.y*.5;if(b.wall){const q=b.m.position;if(Math.abs(q.x)>2.7){q.x=2.7*Math.sign(q.x);b.v.x*=-.8}if(q.z>2.35&&b.v.z>0){q.z=2.35;b.v.z*=-.7}if(q.z<-2.4&&b.v.z<0)b.v.z*=-.7}if(b.m.position.y<b.f+r&&b.v.y<0&&b.m.position.z<D+.1){b.m.position.y=b.f+r;b.v.y*=-b.b;b.v.x*=b.wall?.97:.7;b.v.z*=b.wall?.97:.7;b.w.multiplyScalar(.5)}if(b.l<.3)b.m.scale.copy(b.s).multiplyScalar(b.l/.3);return true});
 if(ticking&&!busy){const a=Math.ceil(left);left-=dt;if(st.mode=='hide'&&left<st.ev){st.ev=-9;doorbell()}const n=Math.max(0,Math.ceil(left));$('tm').textContent=n+' sn';$('tm').classList.toggle('low',n<=10);if(n<a&&n<=10){beep(700,.05);vib(12)}if(left<=0){ticking=false;if(st.mode=='hide')visit();else{zoom=null;timeUp()}}}
 if(st.mode=='tour'&&ticking&&!busy&&st.dk=='auction'){st.ab=(st.ab||0)+dt;if(st.ab>8){st.ab=0;st.ask+=Math.round(base()*.03/10)*10;$('mn').textContent='Ödenecek '+mb(payT());cap('Fiyat arttı: '+bin(tPrice()));beep(660,.1,'square',.08);beep(880,.15,'square',.08,880,.1);wait(1.4).then(()=>{if(capT.startsWith('Fiyat'))cap('')})}}
 if(W.rain)for(const r of W.rain){r.position.y-=dt*17;if(r.position.y<-10)r.position.y+=24}
 // ortam canlılığı
 if(W.bather&&!W.tubDown)W.bather.rotation.z=Math.sin(time*2)*.07;if(W.aunt)W.aunt.head.rotation.y=-.5+Math.sin(time*.8)*.15;W.tv&&W.tv.material.color.setHSL((time*.3|0)*.17%1,.6,.7+Math.sin(time*9)*.06);
 if(!shot&&st.mode!='move'&&R()<dt*.1)AMB[TI]();if(st.mode=='hide'&&ticking&&ac&&time>musT){const q=left<15?1.5:left<35?1.2:1;tune('sakla',1,.45,q);musT=time+32*.17/q}
 if(W.blades)W.blades.rotation.z-=dt*(W.spin||.5);if(W.earth)W.earth.rotation.y=Math.sin(time*.1)*.4;W.folks.forEach((f,i)=>{const b=(time+i*1.37)%3.4<.12?.12:1;f.eyes.forEach(e=>e.scale.y=b*e.scale.x)});
 W.clouds.forEach((c,i)=>{c.position.x+=dt*(.25+i*.05)*(W.windy?7:1);if(c.position.x>30)c.position.x=-30});if(W.lamp)W.lamp.visible=time%1.4<.8;if(W.robot&&!W.water)W.robot.position.x=2.5+Math.sin(time*.9)*.2;
 const bad=k=>W.def[k]&&W.def[k].visible&&!(W.cov[k]&&W.cov[k].visible);
 if(!shot&&st.mode!='move'){if(bad('leak')&&R()<dt*3)chunk('#8fd8f2',.11,V(PL.leak+R(-.2,.2),H-.35,.7),V(0,0,0),{ball:1,l:1});if(bad('pipe')&&R()<dt*22)chunk('#8fd8f2',.08,V(PL.pipe,1.1,-D+.4),V(-sgn(PL.pipe)*R(.6,1.6),R(.5,1.5),R(1,2)),{ball:1,l:.6});if(bad('outlet')&&R()<dt*3)for(let i=0;i<4;i++)chunk('#fff6a0',.06,V(PL.outlet,.7,-D+.25),V(R(-2,2),R(1,3),R(.5,2)),{l:.4})}
 if(W.floaters)W.floaters.forEach((o,i)=>{if(W.water.scale.y>1.3)o.position.y=1.35-(i>2?.5:.05)+Math.sin(time*3+i)*.06});
 tells(dt);camera(dt);scene.updateMatrixWorld();cam.updateMatrixWorld();
 SPOTS.forEach((s,i)=>{const b=$('m'+i);if(!b.hidden){const[x,y]=scr(mpos(i));b.style.transform=`translate(${x}px,${y}px)`}});
 if(talk&&talkT){const[x,y]=scr(headPos(talk)),e=$('say'),w=e.offsetWidth,h=e.offsetHeight;e.style.transform=`translate(${Math.max(8,Math.min(VW-w-8,x-w/2))}px,${Math.max(64,y-h)}px)`}}
function draw(){ren.render(scene,cam);film()}
let last=0,paused=false;// yavaş telefonda çözünürlüğü kademeli düşür
let lag=0;function pace(ms){if(ms>400)return;lag=ms>34?lag+1:Math.max(0,lag-.5);if(lag>45&&pr>1){pr=Math.max(1,pr-.5);lag=0;VW=0}}
function loop(t){if(!paused){pace(t-last);step(Math.min(.05,(t-last)/1000||.016));draw()}last=t;requestAnimationFrame(loop)}
window.__ev={step,draw,pause:v=>paused=v};
const boot=()=>{home();tray('');camera(9);requestAnimationFrame(loop);opening()};
Promise.race([Promise.all(['900 40px Rubik','700 40px Rubik'].map(f=>document.fonts.load(f,'ŞĞİışğ'))),new Promise(r=>setTimeout(r,1800))]).then(boot,boot);
