/* ================= PENGATURAN (edit di sini saja) ================= */
const PHOTOS = [ // file di folder photos/. Ganti nama file / caption sesuka Acop
 {src:"photos/foto1.jpg",cap:"Ica & Stitch 💙"},
 {src:"photos/foto2.jpg",cap:"Di bawah tulisan itu 🌿"},
 {src:"photos/foto3.jpg",cap:"Pose andalan Ica 🥰"},
 {src:"photos/foto4.jpg",cap:"Piknik es teh 🧋"},
 {src:"photos/foto5.jpg",cap:"Nonton berdua 🎟️"},
 {src:"photos/foto6.jpg",cap:"Selfie di bioskop"},
 {src:"photos/foto7.jpg",cap:"Manisnya Acop ✌️"},
 {src:"photos/foto8.jpg",cap:"Foto cermin pink 🎀"},
 {src:"photos/foto9.jpg",cap:"Acop kaget 😆"},
 {src:"photos/foto10.jpg",cap:"Kita berdua 💗"},
 {src:"photos/foto11.jpg",cap:"Pilih-pilih foto 📷"}
];
const MEMORY_VIDEOS = [ // file di folder videos/ (maks 3)
 {src:"videos/video1.mp4",cap:"Kenangan kita 💞"},
 {src:"videos/video2.mp4",cap:"Ica lagi nyanyi 🎶"}
];
const VOUCHERS = [ // voucher yang bisa diklaim Syasya, edit sesuka Acop
 {i:"🧋",t:"Traktir Es Teh",d:"Berlaku 1x, kapan pun Syasya lagi haus."},
 {i:"🎬",t:"Nonton Bareng",d:"Pilih filmnya, Acop yang beli tiketnya."},
 {i:"🤗",t:"Peluk Kapan Saja",d:"Tanpa batas waktu dan tanpa syarat."},
 {i:"👂",t:"Pendengar Setia",d:"Cerita apa pun, Acop dengerin sampai habis."},
 {i:"📸",t:"Sesi Foto Berdua",d:"Pose bebas, Acop siap jadi fotografer."},
 {i:"🌷",t:"Hari Bebas Ngambek",d:"Boleh manja seharian. Acop sabar kok. Hehehe."}
];
const MUSIC_FILE = "music/lagu.mp3";              // letakkan musik dengan nama ini
const SURPRISES = [
 {t:"Klik kalau lagi kangen Acop ❤️",m:"Kangen yaa? Acop juga. Sini kirim senyum dulu, nanti kangennya Acop simpan buat ketemu. 🥹"},
 {t:"Klik untuk peluk virtual 🤗",m:"Ini peluk virtual paling erat khusus buat Ica. 🤗"},
 {t:"Klik untuk pesan rahasia 💌",m:"Rahasia kecil: Syasya adalah salah satu alasan Acop sering tersenyum sendiri. Hehehe."},
 {t:"Klik kalau lagi capek 🌷",m:"Kalau lagi capek, istirahat yaa. Jangan lupa ada Acop yang selalu berharap Syasya bahagia."}
];
/* ================================================================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pages=$$('.page'); let cur=0, shown=new Set();

/* navigasi */
const dots=$('#dots');
pages.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>go(i);dots.append(d)});
function go(n){
 if(n<0||n>=pages.length)return;
 pages[cur].classList.remove('active'); cur=n; pages[cur].classList.add('active'); pages[cur].scrollTop=0;
 $$('#dots i').forEach((d,i)=>d.classList.toggle('on',i===cur));
 $('#nav').hidden=(cur===0);
 $$('video').forEach(v=>v.pause());
 if(cur===3)revealPhotos(); if(cur===2)resetLetter();
 if(cur===9)burst(60,'heart');
}
$('#prev').onclick=()=>go(cur-1); $('#next').onclick=()=>go(cur+1); $('#restart').onclick=()=>go(0);
$$('.reveal-text').forEach(c=>[...c.children].forEach((e,i)=>e.style.setProperty('--i',i)));
$('#openBtn').onclick=()=>{$('#env').classList.add('open');burst(40,'heart');setTimeout(()=>go(1),1700)};

/* surat */
let typing;
$('#env2').onclick=()=>{$('#env2').hidden=true;const l=$('#letter');l.hidden=false;const el=$('#typed'),tx=el.dataset.text;let i=0;el.textContent='';
 clearInterval(typing);typing=setInterval(()=>{el.textContent=tx.slice(0,++i);if(i>=tx.length){clearInterval(typing);$('#closing').style.transition='opacity 2s';$('#closing').style.opacity=1}},35)};
function resetLetter(){clearInterval(typing);$('#env2').hidden=false;$('#letter').hidden=true;$('#closing').style.opacity=0}

/* galeri */
const rot=[-3,2,-1.5,3,-2,1.5];
PHOTOS.forEach((p,i)=>{const d=document.createElement('div');d.className='pol';d.style.setProperty('--r',rot[i%6]+'deg');
 d.innerHTML=`<img loading="lazy" src="${p.src}" alt="${p.cap}"><p>${p.cap}</p>`;
 d.onclick=()=>{const lb=$('#lightbox');lb.querySelector('img').src=p.src;lb.querySelector('p').textContent=p.cap;lb.hidden=false};$('#gallery').append(d)});
$('#lightbox').onclick=e=>e.currentTarget.hidden=true;
function revealPhotos(){$$('.pol').forEach((d,i)=>{d.classList.remove('show');setTimeout(()=>d.classList.add('show'),150+i*140)})}

/* video */
function vid(src,ctn){ // tanpa autoplay; ada fallback jika file belum ada
 const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=src;
 v.onerror=()=>{ctn.innerHTML=`<div class="missing">Video belum ada 💗<br>Taruh file di <b>${src}</b></div>`};ctn.append(v)}
MEMORY_VIDEOS.slice(0,3).forEach(m=>{const w=document.createElement('div');w.className='vwrap';w.innerHTML='<div class="vframe"></div><p></p>';
 w.querySelector('p').textContent=m.cap;vid(m.src,w.querySelector('.vframe'));$('#videos').append(w)});
/* voucher */
VOUCHERS.forEach(v=>{const d=document.createElement('div');d.className='voucher';
 d.innerHTML=`<div class="vi">${v.i}</div><div class="vt"><b></b><small></small></div><div class="stamp">DIKLAIM ♡</div>`;
 d.querySelector('b').textContent=v.t;d.querySelector('small').textContent=v.d;
 d.onclick=()=>{if(!d.classList.contains('claimed')){d.classList.add('claimed');burst(25,'heart')}};$('#vouchers').append(d)});

/* musik */
const bgm=$('#bgm');bgm.src=MUSIC_FILE;
$('#musicBtn').onclick=()=>{if(bgm.paused){bgm.play().then(()=>$('#musicBtn').textContent='🎶 Musik: ON').catch(()=>$('#musicBtn').textContent='🎶 File musik belum ada')}else{bgm.pause();$('#musicBtn').textContent='🎶 Musik: OFF'}};
bgm.onerror=()=>$('#musicBtn').textContent='🎶 File musik belum ada';

/* kue 20 lilin */
for(let i=0;i<20;i++){const c=document.createElement('div');c.className='candle';c.style.animationDelay=i*.05+'s';$('#candles').append(c)}
$('#blowBtn').onclick=()=>{const cs=$$('.candle');cs.forEach((c,i)=>setTimeout(()=>c.classList.add('off'),i*90));
 setTimeout(()=>{burst(130,'confetti');burst(30,'heart');const w=$('#wish');w.textContent='Semoga semua doa baik Syasya satu per satu menjadi nyata. Aamiin. ♡';w.classList.add('on')},1900)};

/* kejutan */
SURPRISES.forEach(s=>{const b=document.createElement('button');b.className='btn';b.textContent=s.t;
 b.onclick=()=>{const m=$('#msg');m.textContent=s.m;m.classList.remove('pulse');void m.offsetWidth;m.classList.add('pulse');burst(18,'heart')};$('#surprises').append(b)});

/* efek: kelopak, hati, bintang (ringan, canvas) */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,P=[],B=[];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
const mk=(t)=>({t,x:Math.random()*W,y:t==='heart'?H+20:-20,s:6+Math.random()*10,v:.5+Math.random()*1,w:Math.random()*6,r:Math.random()*6,c:['#f8bbd0','#f48fb1','#ffcdd2','#fff'][Math.random()*4|0]});
for(let i=0;i<22;i++){const p=mk('petal');p.y=Math.random()*H;P.push(p)}
for(let i=0;i<8;i++){const p=mk('heart');p.y=Math.random()*H;P.push(p)}
for(let i=0;i<14;i++)P.push({t:'star',x:Math.random()*W,y:Math.random()*H,s:2+Math.random()*3,w:Math.random()*6});
function burst(n,t){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=3+Math.random()*7;B.push({t,x:W/2,y:H*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,s:5+Math.random()*7,l:120,c:['#f48fb1','#d81b60','#ffd54f','#fff','#ffc2d4','#b76e79'][i%6],r:Math.random()*6})}}
function heart(x,y,s,c){cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y+s*.3);cx.bezierCurveTo(x-s,y-s*.5,x-s*.6,y-s*1.1,x,y-s*.5);cx.bezierCurveTo(x+s*.6,y-s*1.1,x+s,y-s*.5,x,y+s*.3);cx.fill()}
function loop(t){cx.clearRect(0,0,W,H);
 for(const p of P){if(p.t==='star'){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t/900+p.w));cx.fillStyle='#fff';cx.fillRect(p.x,p.y,p.s,p.s);cx.globalAlpha=1;continue}
  if(p.t==='petal'){p.y+=p.v;p.x+=Math.sin(t/1000+p.w)*.7;p.r+=.02;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}
   cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=.75;cx.beginPath();cx.ellipse(0,0,p.s*.5,p.s*.9,0,0,6.28);cx.fill();cx.restore();cx.globalAlpha=1}
  else{p.y-=p.v*.6;p.x+=Math.sin(t/1200+p.w)*.5;if(p.y<-20){p.y=H+20;p.x=Math.random()*W}cx.globalAlpha=.5;heart(p.x,p.y,p.s,p.c);cx.globalAlpha=1}}
 B=B.filter(b=>b.l>0);for(const b of B){b.l--;b.x+=b.vx;b.y+=b.vy;b.vy+=b.t==='heart'?-.05:.18;b.vx*=.99;b.r+=.15;cx.globalAlpha=Math.min(1,b.l/40);
  if(b.t==='heart')heart(b.x,b.y,b.s,b.c);else{cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore()}}cx.globalAlpha=1;
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
go(0);
