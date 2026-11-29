/* JUUNA — THE PERSONAL ARCHIVE */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MA=window.Motion&&window.Motion.animate;
let snd=true,lenis=null,ctx=null;
const h=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(p)p.append(e);return e};
const pop=e=>{if(MA&&!RM)try{MA(e,{scale:[1,.93,1]},{duration:.25})}catch(_){}};
const B=(x,fn,p)=>{const b=h('button','btn',x,p);b.type='button';b.onclick=()=>{pop(b);fn(b)};return b};
const toast=m=>{const t=h('div','toast',m,document.body);setTimeout(()=>t.remove(),2200)};
const go=id=>{const t=$(id);if(!t)return;lenis?lenis.scrollTo(t):t.scrollIntoView({behavior:RM?'auto':'smooth'})};
const tone=f=>{if(!snd)return toast('Sound sedang mati');try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.15,t);v.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(v);v.connect(ctx.destination);o.start();o.stop(t+.26)}catch(_){}};

/* [judul, teks, game] */
const C=[
['JUUNA','An archive of a mind that never stops creating.','intro'],
['Identity','Panca Arjuna Putra, dipanggil Juuna. Lahir di Cirebon, 6 September 2010, berdomisili di Kecamatan Mundu, Cirebon.','id'],
['The Person','Kreatif, suka bereksperimen, penasaran, dan senang membangun sesuatu dari ide sendiri.','person'],
['School Life','SMK Negeri 2 Kota Cirebon, kelas X Busana 3, jurusan Busana.','school'],
['Creative Mind','Desain, teknologi, editing, coding, musik, dan visual art berjalan berdampingan.','memory'],
['Motion Graphics','Alight Motion: CC, typography, shake effect, motion graphic, dan editing anime. Timing, transisi, komposisi, detail animasi.','shake'],
['Code & Logic','HTML, CSS, JavaScript, GitHub, Supabase, database, dan PWA. Suka membangun proyek dari nol.','quiz'],
['JUUMAO','Identitas proyek kreatif pribadi, termasuk JUUMAO MOTION: konsep aplikasi editor video Android.','unlock'],
['Design Language','Minimalis, modern, klasik, elegan. Hitam, putih, abu-abu, burnt orange, dan muted yellow. Tidak suka yang ramai atau generik.','palette'],
['Sound & Music','BandLab dan FL Studio Mobile. Rock, metal, hip-hop, emo rap, DJ, breakbeat. Referensi: Avenged Sevenfold, XXXTentacion, Lil Peep, Slipknot, Korn, 2Pac, Oliver Tree.','pads'],
['Anime Universe','Protagonis laki-laki; fantasy, reincarnation, magic, overpowered, romance. Naruto Shippuden sudah tamat.','charge'],
['Digital Life','Redmi Note 12 (Snapdragon 685, RAM 6 GB), MIUI 14. Optimasi tanpa root, kustomisasi tampilan, dan animasi sistem.','toggles'],
['Achievements','Juara 2 lomba menggambar, juara 3 battle JJ, dan bagian dari Mega Collab.','medals'],
['Ideas & Experiments','Mini-game, website interaktif di GitHub Pages, eksperimen UI/UX, dan eksperimen Alight Motion.','ideas'],
['The Future','Aplikasi Android, proyek yang lebih besar, dan kemampuan yang terus berkembang.','order'],
['Final Archive','Arsip ini belum selesai. Masih ditulis.','secret']
];

const G={
intro(g){B('Enter the archive',()=>go('#c1'),g)},
id(g){
 [['Nama','Panca Arjuna Putra'],['Panggilan','Juuna'],['Lahir','Cirebon, 6 September 2010'],['Domisili','Kec. Mundu, Cirebon'],['Sekolah','SMK Negeri 2 Kota Cirebon'],['Kelas','X Busana 3']].forEach(([k,v])=>{
  const b=h('button','fld',null,g);b.type='button';h('small','',k,b);const s=h('b','','Tap untuk membuka',b);
  b.onclick=()=>{s.textContent=v;b.classList.add('on');pop(b)}})},
person(g){
 const T={Kreatif:'Suka membuat sesuatu dari ide sendiri.',Eksperimen:'Suka bereksperimen dan mencoba hal baru.',Penasaran:'Penasaran pada teknologi dan kustomisasi Android.',Pembelajar:'Suka mempelajari hal baru.'};
 const r=h('div','row',null,g),o=h('p','out','Pilih satu sifat.',g);
 Object.keys(T).forEach(k=>{const c=h('button','chip',k,r);c.type='button';c.onclick=()=>{$$('.chip',r).forEach(x=>x.classList.remove('on'));c.classList.add('on');o.textContent=T[k];pop(c)}})},
school(g){
 let f=0;const c=h('button','card',null,g);c.type='button';
 const set=()=>{c.innerHTML=f?'<b>X Busana 3</b><span>SMK Negeri 2 Kota Cirebon · Jurusan Busana</span>':'<b>Kartu Pelajar</b><span>Tap untuk membalik</span>'};
 set();c.onclick=()=>{f^=1;set();pop(c)}},
memory(g){
 const L=['Editing','Coding','Musik','Visual'];let o=[],lock=0,n=0;
 const d=[...L,...L].sort(()=>Math.random()-.5),m=h('p','out','Langkah: 0'),gr=h('div','grid4',null,g);
 d.forEach(v=>{const b=h('button','mc','?',gr);b.type='button';b.onclick=()=>{
  if(lock||b.classList.contains('on'))return;b.textContent=v;b.classList.add('on');o.push(b);
  if(o.length==2){m.textContent='Langkah: '+(++n);
   if(o[0].textContent==o[1].textContent){o=[];if(!$$('.mc:not(.on)',gr).length)m.textContent+=' · Semua minat terhubung.'}
   else{lock=1;setTimeout(()=>{o.forEach(x=>{x.textContent='?';x.classList.remove('on')});o=[];lock=0},700)}}}});
 g.append(m)},
shake(g){
 const t=h('div','shk','SHAKE',g);h('p','out','Geser intensitas efek:',g);
 const r=h('input',null,null,g);r.type='range';r.min=0;r.max=24;r.value=0;
 setInterval(()=>{const v=+r.value;t.style.transform=`translate(${(Math.random()-.5)*v}px,${(Math.random()-.5)*v}px)`;t.style.textShadow=`${v/3}px 0 var(--acc)`},50)},
quiz(g){
 const Q=[['Bahasa untuk struktur halaman web?',['HTML','CSS','Git'],0],['Bahasa untuk mengatur tampilan?',['JavaScript','CSS','HTML'],1],['Tempat menyimpan kode proyek?',['GitHub','Alight','BandLab'],0]];
 let i=0,s=0;const q=h('p','out',null,g),w=h('div','row',null,g);
 const nx=()=>{w.innerHTML='';if(i>=Q.length){q.textContent=`Skor ${s}/${Q.length}`;B('Ulangi',()=>{i=s=0;nx()},w);return}
  q.textContent=Q[i][0];Q[i][1].forEach((x,k)=>B(x,()=>{if(k==Q[i][2])s++;i++;nx()},w))};nx()},
unlock(g){
 let n=0;const l=h('ul','list');l.hidden=true;
 const b=B('JUUMAO 0/5',()=>{n=Math.min(n+1,5);b.textContent=`JUUMAO ${n}/5`;if(n==5&&l.hidden){l.hidden=false;toast('Archive unlocked')}},g);
 ['JUUMAO MOTION: konsep aplikasi editor video Android','JUUMAO: identitas proyek kreatif pribadi','Eksperimen website di GitHub Pages'].forEach(x=>h('li','',x,l));g.append(l)},
palette(g){
 const o=h('p','out','Pilih warna aksen arsip.'),r=h('div','row',null,g);
 [['Charcoal','#1c1c1c'],['Off-white','#f2efe8'],['Burnt orange','#d9622b'],['Muted yellow','#d8b43a'],['Soft gray','#9a9893']].forEach(([n,c])=>{
  const b=h('button','sw',null,r);b.type='button';b.style.background=c;b.setAttribute('aria-label',n);
  b.onclick=()=>{document.documentElement.style.setProperty('--glob',c);o.textContent=n+' '+c;pop(b)}});g.append(o)},
pads(g){
 const w=h('div','pads',null,g);
 [['KICK',90],['SNARE',220],['HAT',880],['BASS',55]].forEach(([n,f])=>{const b=h('button','btn',n,w);b.type='button';b.onpointerdown=()=>{pop(b);tone(f)}})},
charge(g){
 let p=0,iv;const m=h('div','meter',null,g),f=h('i','',null,m),o=h('p','out','Tahan tombol sampai penuh.',g),b=h('button','btn','Tahan untuk charge',g);b.type='button';
 const st=()=>{clearInterval(iv);if(p>=100){p=0;o.textContent=''}iv=setInterval(()=>{p=Math.min(100,p+2);f.style.width=p+'%';if(p>=100){o.textContent='OVERPOWERED.';clearInterval(iv)}},30)};
 const en=()=>{clearInterval(iv);if(p<100){p=0;f.style.width='0'}};
 b.onpointerdown=st;['pointerup','pointerleave','pointercancel'].forEach(e=>b.addEventListener(e,en))},
toggles(g){
 const o=h('p','out','Skor kelancaran (simulasi): 60'),m=h('div','meter',null,g),f=h('i','',null,m);f.style.width='60%';
 const S=[['Skala animasi 0.5x',15],['Kurangi blur',10],['Batasi proses latar',10]],on=[0,0,0];
 S.forEach(([n,v],i)=>{const l=h('label','tg',null,g),c=h('input',null,null,l);c.type='checkbox';h('span','',n,l);
  c.onchange=()=>{on[i]=c.checked?v:0;const s=60+on.reduce((a,b)=>a+b,0);f.style.width=s+'%';o.textContent='Skor kelancaran (simulasi): '+s}});g.append(o)},
medals(g){
 [['Juara 2','Lomba menggambar'],['Juara 3','Battle JJ'],['Mega Collab','Ikut serta sebagai bagian dari kegiatan']].forEach(([a,b])=>{
  const c=h('button','card',null,g);c.type='button';c.innerHTML=`<b>${a}</b><span>Tap untuk membuka</span>`;
  c.onclick=()=>{c.querySelector('span').textContent=b;pop(c)}})},
ideas(g){
 const X=['Editing','Coding','Musik','Anime','Android','Desain'],Y=['mini-game','website interaktif','aplikasi','UI baru','motion'];
 const o=h('p','out','Acak dua dunia menjadi satu ide.',g),r=a=>a[Math.floor(Math.random()*a.length)];
 B('Acak ide',()=>{o.textContent=`${r(X)} × ${r(Y)}`},g)},
order(g){
 const S=['Belajar','Bangun','Rilis'];let k=0;const o=h('p','out','Tap urutan yang benar.'),w=h('div','row',null,g);
 [...S].sort(()=>Math.random()-.5).forEach(x=>{const b=h('button','chip',x,w);b.type='button';b.onclick=()=>{
  if(x==S[k]){b.classList.add('on');k++;o.textContent=k==3?'Selesai. Lalu ulangi dari awal.':'Benar, lanjut.'}else{k=0;$$('.chip',w).forEach(c=>c.classList.remove('on'));o.textContent='Urutan salah, mulai lagi.'}pop(b)}});g.append(o)},
secret(g){
 h('p','out','Ketik nama panggilannya untuk membuka penutup.',g);
 const i=h('input',null,null,g);i.type='text';i.placeholder='...';i.autocomplete='off';
 const r=h('div',null,null,g);
 i.oninput=()=>{if(i.value.trim().toLowerCase()=='juuna'&&!r.children.length){h('div','sig','JUUNA',r);h('p','out','Arsip ini tidak pernah selesai, karena pemiliknya tidak berhenti berkarya.',r)}}}
};

/* Render */
const main=$('#archive'),nav=$('#nav');
C.forEach(([t,x,gm],i)=>{
 const s=h('section',`ch th${i%6} l${i%3}`,null,main);s.id='c'+i;
 const hd=h('div','hd',null,s);h('small','','Chapter '+String(i).padStart(2,'0'),hd);
 const hh=h('h2','',null,hd);t.split(' ').forEach(w=>{const o=h('span','w',null,hh);h('span','',w,o)});
 h('p','',x,hd);G[gm](h('div','gm',null,s));
 const a=h('a','',`${String(i).padStart(2,'0')}  ${t}`,nav);a.href='#c'+i;
 a.onclick=e=>{e.preventDefault();nav.classList.remove('open');go('#c'+i)}});

/* Motion & scroll */
if(!RM&&window.gsap&&window.ScrollTrigger&&window.Lenis){
 gsap.registerPlugin(ScrollTrigger);
 lenis=new Lenis({lerp:.1});
 lenis.on('scroll',ScrollTrigger.update);
 gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 const V=[{yPercent:110},{xPercent:-70,rotate:8},{scale:1.7,opacity:0},{yPercent:-110}];
 $$('.ch').forEach((s,i)=>{
  const st={trigger:s,start:'top 70%'};
  gsap.from($$('.w>span',s),{...V[i%4],stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:st});
  gsap.from($('.hd p',s),{clipPath:'inset(0 100% 0 0)',duration:1.1,ease:'power2.inOut',scrollTrigger:{trigger:s,start:'top 60%'}});
  gsap.from($('.gm',s),{[i%2?'x':'y']:i%2?80:60,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:s,start:'top 55%'}});
  if(innerWidth>700)gsap.to($('h2',s),{yPercent:-12,ease:'none',scrollTrigger:{trigger:s,scrub:true}});
 });
}
if(MA&&!RM&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){[...e.target.children].forEach((c,k)=>{try{MA(c,{opacity:[0,1],scale:[.96,1]},{duration:.5,delay:k*.06})}catch(_){}});io.unobserve(e.target)}}),{threshold:.3});
 $$('.gm').forEach(g=>io.observe(g));
}

/* UI */
const bar=$('#bar'),top=$('#top');
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?scrollY/m:0})`;top.classList.toggle('show',scrollY>600)},{passive:true});
top.onclick=()=>lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:RM?'auto':'smooth'});
$('#menu').onclick=e=>{const o=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$('#snd').onclick=e=>{snd=!snd;e.currentTarget.textContent=snd?'Sound on':'Sound off'};
if(matchMedia('(pointer:fine)').matches&&!RM){
 const c=$('#cur');c.style.display='block';
 addEventListener('mousemove',e=>{c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('big',!!e.target.closest('button,a,input'))});
}
let buf='';
addEventListener('keydown',e=>{buf=(buf+e.key.toLowerCase()).slice(-5);if(buf=='juuna'){document.body.classList.toggle('inv');toast('Easter egg: arsip rahasia terbuka')}});
