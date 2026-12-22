// Drone Fishing mini oyunu. /oyunlar/drone-fishing/ ve /en/play/ sayfaları bu dosyayı kullanır.
(function(){
'use strict';
var EN=document.documentElement.lang==='en';
var L=EN?{
  hint:'Drag the hook to the fish!',rare:'RARE FISH!',shark:'SHARK! GET AWAY!',stolen:'The shark stole it!',careful:'Watch out!',
  caught:' caught!',rareTag:'RARE',score:' coins',best:'Your best: ',newBest:'New record!',fish:' fish',on:'Sound on',off:'Sound off',
  names:{sardalya:'Sardine',levrek:'Sea bass',akya:'Leerfish',grida:'Grouper',kilic:'Swordfish'}
}:{
  hint:'Kancayı balığa sürükle!',rare:'NADİR BALIK GELDİ!',shark:'KÖPEKBALIĞI! KAÇ!',stolen:'Köpekbalığı kaptı!',careful:'Dikkat!',
  caught:' yakalandı!',rareTag:'NADİR',score:' altın',best:'En iyin: ',newBest:'Yeni rekor!',fish:' balık',on:'Ses açık',off:'Ses kapalı',
  names:{sardalya:'Sardalya',levrek:'Levrek',akya:'Akya',grida:'Grida',kilic:'Kılıç Balığı'}
};
var ROUND=60; // saniye
var TYPES={
  sardalya:{w:190,mouth:[0.99,0.48],pts:50,spd:150},
  levrek:{w:210,mouth:[0.99,0.54],pts:80,spd:125},
  akya:{w:230,mouth:[0.99,0.54],pts:120,spd:110},
  grida:{w:220,mouth:[0.97,0.55],pts:200,spd:85},
  kilic:{w:330,mouth:[0.83,0.62],pts:500,spd:135,rare:true}
};
var POOL=['sardalya','sardalya','sardalya','levrek','levrek','akya','akya','grida'];

var box=document.getElementById('oyun'),cv=document.getElementById('sahne'),cx=cv.getContext('2d');
var startCard=document.getElementById('basla-kart'),endCard=document.getElementById('son-kart');
var startBtn=document.getElementById('basla'),againBtn=document.getElementById('tekrar'),soundBtn=document.getElementById('ses');

// ---------- görseller ve sesler ----------
var IMG={},left=0;
['sky','surface','seabed','rays','bubble','drone','prop','hook','sardalya','levrek','akya','grida','kilic','shark','coin','warn'].forEach(function(k){
  left++;var im=new Image();
  im.onload=im.onerror=function(){if(--left===0)ready();};
  im.src='/assets/oyun/'+k+'.webp';IMG[k]=im;
});
var SND={},sound=true;
function loadSounds(){
  if(SND.coin)return;
  ['coin','fish_catch','fish_catch_rare','shark_bite','fish_bite','fish_escape'].forEach(function(k){var a=new Audio('/assets/ses/'+k+'.mp3');a.volume=0.5;SND[k]=a;});
}
function play(k){if(!sound||!SND[k])return;try{SND[k].currentTime=0;var p=SND[k].play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function getBest(){try{return +localStorage.getItem('df_en_iyi')||0;}catch(e){return 0;}}
function setBest(v){try{localStorage.setItem('df_en_iyi',v);}catch(e){}}

// ---------- ölçüler ----------
var DPR=1,S=1,LW=720,LH=1280,SURF=300;
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);
  var w=box.clientWidth||320,h=box.clientHeight||480;
  cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);
  S=Math.min(w/720,h/1000);LW=w/S;LH=h/S;SURF=Math.max(320,LH*0.24);
}
window.addEventListener('resize',resize);

// ---------- durum ----------
var state='menu',t=0,time=0,coins=0,shown=0,caught=0,fish=[],parts=[],pops=[],bub=[],shark=null,sharkIn=0,rareIn=0,reel=null,banner=null,stun=0,flash=0,shake=0,moved=false;
var hook={x:360,y:600,tx:360,ty:600,fish:null},drone={x:360};
function rnd(a,b){return a+Math.random()*(b-a);}
function range(){return [SURF+170,LH-230];}
function reset(){
  fish=[];parts=[];pops=[];bub=[];shark=null;reel=null;banner=null;stun=flash=shake=0;
  time=0;coins=shown=caught=0;moved=false;sharkIn=9;rareIn=14;
  hook={x:LW/2,y:SURF+240,tx:LW/2,ty:SURF+240,fish:null};drone={x:LW/2};
  for(var i=0;i<5;i++)spawn(true);
  for(var j=0;j<14;j++)bub.push({x:Math.random()*LW,y:rnd(SURF,LH),s:rnd(0.3,0.9),v:rnd(20,60)});
}
function spawn(initial,name){
  var tn=name||POOL[(Math.random()*POOL.length)|0],T=TYPES[tn],dir=Math.random()<0.5?1:-1,r=range();
  // Değerli balıklar daha derinde yüzer.
  var lo=tn==='grida'||tn==='kilic'?(r[0]+r[1])/2:r[0];
  fish.push({k:tn,T:T,dir:dir,x:initial?rnd(120,LW-120):(dir>0?-T.w*0.5:LW+T.w*0.5),y:rnd(lo,r[1]),ph:Math.random()*6,spd:T.spd*rnd(0.85,1.25)});
}
function size(f){var im=IMG[f.k];return [f.T.w,f.T.w*im.height/im.width];}
function say(txt,dur,col){banner={txt:txt,t:0,dur:dur,col:col||'#FFD23F'};}
function pop(x,y,txt,col,s){pops.push({x:x,y:y,txt:txt,col:col,t:0,size:s||54});}
function splash(x,y,n,col){for(var i=0;i<n;i++)parts.push({x:x,y:y,vx:rnd(-260,260),vy:rnd(-520,-160),t:0,life:rnd(0.5,0.9),r:rnd(5,12),col:col||'#A8E2FF'});}

function begin(){loadSounds();reset();state='play';startCard.hidden=true;endCard.hidden=true;say(L.hint,2.6,'#FFF4E0');cv.focus({preventScroll:true});}
function finish(){
  state='end';hook.fish=null;reel=null;down=false;
  var best=getBest(),rec=coins>best;if(rec)setBest(coins);
  document.getElementById('puan').textContent=coins+L.score;
  document.getElementById('ozet').textContent=caught+L.fish+' · '+(rec?L.newBest:L.best+best);
  endCard.hidden=false;againBtn.focus({preventScroll:true});
}
startBtn.addEventListener('click',begin);againBtn.addEventListener('click',begin);
soundBtn.addEventListener('click',function(){sound=!sound;soundBtn.textContent=sound?L.on:L.off;soundBtn.setAttribute('aria-pressed',String(sound));});

// ---------- kontrol ----------
var down=false,keys={};
function aim(x,y){moved=true;hook.tx=Math.max(40,Math.min(LW-40,x));hook.ty=Math.max(SURF+90,Math.min(LH-140,y));}
function point(e){var r=cv.getBoundingClientRect();aim((e.clientX-r.left)/S,(e.clientY-r.top)/S-60);}
cv.addEventListener('pointerdown',function(e){if(state==='menu'||state==='end')return;down=true;point(e);});
cv.addEventListener('pointermove',function(e){if(state==='menu'||state==='end')return;if(down||e.pointerType==='mouse')point(e);});
window.addEventListener('pointerup',function(){down=false;});
window.addEventListener('pointercancel',function(){down=false;});
cv.addEventListener('keydown',function(e){if(/^Arrow/.test(e.key)){keys[e.key]=true;e.preventDefault();}});
cv.addEventListener('keyup',function(e){keys[e.key]=false;});
cv.addEventListener('blur',function(){keys={};});

// ---------- güncelleme ----------
function update(dt){
  t+=dt;
  if(shake>0)shake-=dt;if(flash>0)flash-=dt;if(stun>0)stun-=dt;
  shown+=(coins-shown)*Math.min(1,dt*6);
  var active=state==='play'||state==='reel',i;
  if(active){
    time+=dt;if(time>=ROUND){finish();active=false;}
  }
  if(active){
    var kx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),ky=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(kx||ky)aim(hook.tx+kx*620*dt,hook.ty+ky*620*dt);
  }
  if(state==='play'){
    var k=stun>0?0.02:Math.min(1,dt*9);
    hook.x+=(hook.tx-hook.x)*k;hook.y+=(hook.ty-hook.y)*k;
  }else if(state==='reel'){
    reel.t+=dt;
    var rt=Math.min(1,reel.t/0.9),e=rt*rt*(3-2*rt);
    hook.x=reel.x+(drone.x-reel.x)*e*0.6;hook.y=reel.y+(SURF-30-reel.y)*e;
    if(!reel.wet&&hook.y<SURF+20){reel.wet=true;splash(hook.x,SURF,18);}
    if(reel.t>1)land();
  }
  drone.x+=(hook.x-drone.x)*Math.min(1,dt*3);

  var normal=0;
  for(i=fish.length-1;i>=0;i--){
    var f=fish[i],sz=size(f);
    f.ph+=dt*3;f.x+=f.dir*f.spd*dt;
    if((f.dir>0&&f.x>LW+sz[0])||(f.dir<0&&f.x<-sz[0])){fish.splice(i,1);continue;}
    if(!f.T.rare)normal++;
    if(state==='play'&&stun<=0&&moved){
      var mx=f.x+f.dir*sz[0]*0.18,fy=f.y+Math.sin(f.ph)*10;
      if(Math.abs(hook.x-mx)<sz[0]*0.36&&Math.abs(hook.y+40-fy)<sz[1]*0.42){
        fish.splice(i,1);hook.fish=f;state='reel';reel={t:0,x:hook.x,y:hook.y,wet:false};
        splash(hook.x,hook.y+30,10,'#FFFFFF');play('fish_bite');
      }
    }
  }
  if(normal<5&&Math.random()<dt*1.8)spawn(false);

  if(active){
    rareIn-=dt;if(rareIn<=0){rareIn=rnd(14,18);spawn(false,'kilic');say(L.rare,1.8,'#FFD23F');}
    if(!shark){sharkIn-=dt;if(sharkIn<=0){
      var d=Math.random()<0.5?1:-1,r=range();
      shark={dir:d,y:Math.max(r[0],Math.min(r[1],hook.y+40)),x:d>0?-420:LW+420,warn:1.2,spd:430+time*3};
    }}
  }
  if(shark){
    if(shark.warn>0){shark.warn-=dt;if(shark.warn<=0&&active)say(L.shark,1.4,'#FF8B94');}
    else{
      shark.x+=shark.dir*shark.spd*dt;
      var sw=330,sh=sw*IMG.shark.height/IMG.shark.width;
      if(active&&!shark.hit&&Math.abs(hook.x-shark.x)<sw*0.42&&Math.abs(hook.y+40-shark.y)<sh*0.38){
        shark.hit=true;shake=0.35;flash=0.35;stun=0.9;play('shark_bite');
        if(hook.fish){pop(LW/2,hook.y,L.stolen,'#FF8B94',48);hook.fish=null;state='play';reel=null;}
        else pop(hook.x,hook.y-40,L.careful,'#FF8B94',52);
        hook.tx=hook.x;hook.ty=Math.min(LH-140,hook.y+120);
      }
      if((shark.dir>0&&shark.x>LW+450)||(shark.dir<0&&shark.x<-450)){shark=null;sharkIn=rnd(7,11);}
    }
  }
  for(i=parts.length-1;i>=0;i--){var q=parts[i];q.t+=dt;q.vy+=1100*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t>q.life)parts.splice(i,1);}
  for(i=pops.length-1;i>=0;i--){pops[i].t+=dt;if(pops[i].t>1.3)pops.splice(i,1);}
  for(i=0;i<bub.length;i++){var u=bub[i];u.y-=u.v*dt;if(u.y<SURF+20){u.y=LH-40;u.x=Math.random()*LW;}}
  if(banner){banner.t+=dt;if(banner.t>banner.dur)banner=null;}
}
function land(){
  var f=hook.fish;state='play';reel=null;hook.fish=null;if(!f)return;
  caught++;coins+=f.T.pts;
  pop(Math.max(90,Math.min(LW-90,hook.x+110)),SURF+70,'+'+f.T.pts,'#FFD23F',f.T.rare?84:62);
  splash(hook.x,SURF-60,f.T.rare?30:14,f.T.rare?'#FFD23F':'#FFF4E0');
  say(L.names[f.k]+L.caught,1.2,f.T.rare?'#FFD23F':'#FFF4E0');
  play(f.T.rare?'fish_catch_rare':'fish_catch');play('coin');
  if(!down){hook.tx=hook.x;hook.ty=SURF+240;}
}

// ---------- çizim ----------
function img(n,x,y,w,h,flip,rot){
  var im=IMG[n];if(!im.width)return;if(h==null)h=w*im.height/im.width;
  cx.save();cx.translate(x,y);if(rot)cx.rotate(rot);if(flip)cx.scale(-1,1);cx.drawImage(im,-w/2,-h/2,w,h);cx.restore();
}
function text(s,x,y,z,col,lw){
  cx.font='800 '+z+'px "Baloo 2", Arial, sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';
  if(lw==null)lw=z*0.22;if(lw>0){cx.strokeStyle='#1B1F3B';cx.lineWidth=lw;cx.strokeText(s,x,y);}
  cx.fillStyle=col;cx.fillText(s,x,y);
}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();}
function draw(){
  var i,x;
  cx.setTransform(DPR*S,0,0,DPR*S,0,0);
  if(shake>0)cx.translate(rnd(-8,8),rnd(-8,8));
  var sk=IMG.sky,sw=LW,sh=sw*sk.height/sk.width;if(sh<SURF+40){sh=SURF+40;sw=sh*sk.width/sk.height;}
  cx.drawImage(sk,(LW-sw)/2,SURF+30-sh,sw,sh);
  var g=cx.createLinearGradient(0,SURF,0,LH);g.addColorStop(0,'#2EC4D6');g.addColorStop(0.25,'#1A8FC0');g.addColorStop(0.6,'#145C99');g.addColorStop(1,'#0B2A55');
  cx.fillStyle=g;cx.fillRect(-10,SURF,LW+20,LH-SURF+10);
  cx.globalAlpha=0.18+0.05*Math.sin(t*0.8);cx.drawImage(IMG.rays,LW*0.05,SURF,LW*0.9,LW*1.35);cx.globalAlpha=1;
  var sb=IMG.seabed,bw=sb.width*0.75,bh=sb.height*0.75;for(x=0;x<LW;x+=bw-1)cx.drawImage(sb,x,LH-bh,bw,bh);
  cx.globalAlpha=0.55;for(i=0;i<bub.length;i++)cx.drawImage(IMG.bubble,bub[i].x,bub[i].y,30*bub[i].s,30*bub[i].s);cx.globalAlpha=1;
  for(i=0;i<fish.length;i++){
    var f=fish[i],z=size(f),y=f.y+Math.sin(f.ph)*10;
    if(f.T.rare){var gr=cx.createRadialGradient(f.x,y,10,f.x,y,z[0]*0.7);gr.addColorStop(0,'rgba(255,210,63,0.55)');gr.addColorStop(1,'rgba(255,210,63,0)');cx.fillStyle=gr;cx.fillRect(f.x-z[0],y-z[0],z[0]*2,z[0]*2);}
    img(f.k,f.x,y,z[0],z[1],f.dir<0,Math.sin(f.ph*1.3)*0.04);
    if(f.T.rare)text(L.rareTag,f.x,y-z[1]*0.75,36,'#FFD23F');
  }
  if(shark){
    if(shark.warn>0){if(Math.floor(shark.warn*6)%2===0)img('warn',shark.dir>0?70:LW-70,shark.y,100);}
    else img('shark',shark.x,shark.y+Math.sin(t*5)*8,330,null,shark.dir<0);
  }
  if(hook.fish){
    var hf=hook.fish,hz=size(hf);cx.save();cx.translate(hook.x,hook.y+40);cx.rotate(-Math.PI/2+Math.sin(t*9)*0.12);
    cx.drawImage(IMG[hf.k],-hz[0]*hf.T.mouth[0],-hz[1]*hf.T.mouth[1],hz[0],hz[1]);cx.restore();
  }
  img('hook',hook.x,hook.y,48);
  var su=IMG.surface,uw=su.width*0.7,uh=su.height*0.7;for(x=-((t*25)%uw);x<LW;x+=uw)cx.drawImage(su,x,SURF-uh*0.42,uw,uh);
  drawDrone();
  for(i=0;i<parts.length;i++){var q=parts[i];cx.globalAlpha=Math.max(0,1-q.t/q.life);cx.fillStyle=q.col;cx.beginPath();cx.arc(q.x,q.y,q.r,0,7);cx.fill();}
  for(i=0;i<pops.length;i++){var p=pops[i];cx.globalAlpha=Math.max(0,Math.min(1,(1.3-p.t)*2.5));text(p.txt,p.x,p.y-p.t*90,p.size*(p.t<0.15?0.6+p.t*2.7:1),p.col);}
  cx.globalAlpha=1;
  if(banner){
    var b=banner,by=SURF+110;cx.globalAlpha=Math.max(0,Math.min(1,b.t*5,(b.dur-b.t)*4));
    cx.font='800 46px "Baloo 2", Arial, sans-serif';var w=Math.min(LW-40,cx.measureText(b.txt).width+70);
    cx.fillStyle='rgba(11,42,85,0.78)';rr((LW-w)/2,by-42,w,84,42);cx.fill();text(b.txt,LW/2,by+3,46,b.col);cx.globalAlpha=1;
  }
  if(flash>0){cx.fillStyle='rgba(230,57,70,'+flash*0.9+')';cx.fillRect(-10,-10,LW+20,LH+20);}
  if(state==='play'||state==='reel')drawHUD();
}
function drawDrone(){
  var dy=SURF-150+Math.sin(t*3)*6,dw=230,s=dw/1024,dx=drone.x;
  cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(dx-6,dy+50);cx.lineTo(hook.x,hook.y-32);cx.stroke();
  cx.save();cx.translate(dx,dy);cx.rotate(Math.max(-0.18,Math.min(0.18,(hook.x-dx)*0.0015)));
  [[230,40],[750,28],[90,182],[935,178]].forEach(function(c,i){var pw=Math.max(8,125*Math.abs(Math.cos(t*38+i)));cx.drawImage(IMG.prop,(c[0]-512)*s-pw/2,(c[1]-250)*s-14,pw,20);});
  var dh=dw*IMG.drone.height/IMG.drone.width;cx.drawImage(IMG.drone,-dw/2,-dh/2,dw,dh);cx.restore();
}
function drawHUD(){
  cx.fillStyle='rgba(27,31,59,0.7)';rr(16,18,210,70,35);cx.fill();img('coin',52,53,58);text(String(Math.round(shown)),146,56,40,'#FFFFFF',7);
  var left=Math.max(0,Math.ceil(ROUND-time)),low=left<=10;
  cx.fillStyle=low?'#E63946':'#FFF4E0';rr(LW-146,18,130,70,35);cx.fill();cx.lineWidth=5;cx.strokeStyle='#1B1F3B';cx.stroke();
  text(String(left),LW-81,56,42,low?'#FFFFFF':'#1B1F3B',0);
}

var last=0;
function frame(ts){var dt=Math.min(0.05,(ts-last)/1000||0);last=ts;update(dt);draw();requestAnimationFrame(frame);}
function ready(){resize();reset();startBtn.disabled=false;requestAnimationFrame(frame);}
})();
