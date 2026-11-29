// ===== EDIT HERE: all site content lives in CONFIG + ITEMS =====
const CONFIG={name:"Youssef Osama",whatsapp:"201155755422",instagram:"https://www.instagram.com/sha3rawyshots/",email:"sha3rawyfilm.com@gmail.com",orbit:"https://www.instagram.com/orbit_visuals1/"};
const WA=`https://wa.me/${CONFIG.whatsapp}`;
const ig=(k,id)=>`<iframe class="ig" src="https://www.instagram.com/${k}/${id}/embed" loading="lazy" allowfullscreen></iframe>`;
const imgs=(p,n,alt)=>`<div class="grid">${Array.from({length:n},(_,i)=>`<img src="img/${p}-${String(i+1).padStart(2,"0")}.webp" alt="${alt} ${i+1}" loading="lazy">`).join("")}</div>`;
const soon=t=>`<div class="ph">${t}<br>(coming soon)</div>`;

const CV="content/video/",CP="content/photo/";
const vids=l=>l.length?`<div class="vg">${l.map(v=>`<button class="vt${v[2]>1?" ls":""}" data-v="${v[0]}" style="aspect-ratio:${v[2]}" aria-label="Play video"><img src="${CV}${v[0]}.jpg" alt="${v[1]}" loading="lazy"><span class="pl"></span></button>`).join("")}</div>`:"";
const phs=l=>l.length?`<div class="grid pg">${l.map(p=>`<img src="${CP}${p[0]}-t.webp" data-full="${CP}${p[0]}.webp" alt="${p[1]}" loading="lazy">`).join("")}</div>`:"";
const reelPlayer=l=>l.length?`<div class="reel"><video controls playsinline preload="metadata" poster="${CV}${l[0][0]}.jpg" src="${CV}${l[0][0]}.mp4"></video></div>`:soon("Showreel");
const C=CONTENT;
// c = icon gradient, e = symbol, x/y = desktop position in %
const ITEMS=[
 {id:"reel",n:"Showreel",e:"play",c:"#8b5cf6,#4c1d95",x:36,y:14,t:"Showreel",w:1,b:reelPlayer(C.reel)},
 {id:"real",n:"Real Estate",e:"home",c:"#2dd4bf,#0f766e",x:70,y:12,t:"Real Estate",w:1,b:vids(C.real)},
 {id:"events",n:"Events",e:"star",c:"#fb923c,#c2410c",x:8,y:20,t:"Events: parties, concerts, birthdays, singers",w:1,b:vids(C.events)},
 {id:"ads",n:"Ads",e:"mega",c:"#fbbf24,#d97706",x:68,y:26,t:"Ads & Commercial",w:1,b:vids(C.ads)+(C.adsPhotos.length?"<h4>Automotive photos</h4>":"")+phs(C.adsPhotos)},
 {id:"sports",w:1,n:"Sports Photos",e:"golf",c:"#4ade80,#15803d",x:12,y:44,t:"Sports Photos: Golf",b:`<div class="pano"><div class="pt">${Array.from({length:7},(_,i)=>`<img src="img/golf-0${i+1}.webp" alt="Golf ${i+1}" draggable="false">`).join("")}</div></div><div class="pbar"><i></i></div><button class="pnav" data-d="-1">‹</button><button class="pnav" data-d="1">›</button><p>Golf carousel: drag, swipe or scroll sideways. Tap a photo to view it.</p>`+phs(C.sportsPhotos)+(C.sportsVideos.length?"<h4>Videos</h4>":"")+vids(C.sportsVideos)+(C.designs.length?"<h4>Designs</h4>":"")+phs(C.designs)},
 {id:"concert",n:"Concert Photos",e:"mic",c:"#f472b6,#9d174d",x:78,y:42,t:"Concerts & Singers",w:1,b:phs(C.concert)},
 {id:"orbit",n:"Orbit Visuals",e:"orbit",c:"#38a9f8,#000816",x:24,y:78,t:"Orbit Visuals",b:`<div class="orb"><img class="orb-logo" src="img/orbit-logo.png" alt="Orbit Visuals logo"><h3>VISUALIZING BEYOND LIMITS</h3><p>Capturing motion, emotion, and precision in every frame.</p><p class="orb-q">Every vision has its own orbit.</p><p class="orb-s">A creative media production company, owned by Youssef Osama.</p><div class="orb-t"><span>Events</span><span>Content Creation</span><span>Corporate</span><span>Real Estate</span><span>Sports</span><span>Products</span></div><div class="orb-c"><i style="background:#000816"></i><i style="background:#112240"></i><i style="background:#38A9F8"></i><i style="background:#38BDF8"></i><i style="background:#EAF6FF"></i></div><a class="btn orb-btn" href="${CONFIG.orbit}" target="_blank" rel="noopener">@orbit_visuals1 on Instagram</a></div>`+vids(C.orbit)},
 {id:"about",n:"About Me",e:"user",c:"#fdba74,#ea580c",x:6,y:68,t:"About Me",b:`<div class="ab" data-ab></div>`},
 {id:"services",n:"Services",e:"grid",c:"#60a5fa,#1d4ed8",x:86,y:66,t:"Services",b:`<div class="chips"><span>Photographer</span><span>Videographer</span><span>Video Editor</span><span>Motion Designer</span><span>Motion Graphics</span><span>VFX</span><span>3D Designer</span><span>CGI</span></div>`},
 {id:"contact",n:"Contact",e:"mail",c:"#34d399,#047857",x:62,y:74,t:"Contact",b:`<p>Based in Cairo. Available across Egypt.</p><a class="btn wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a><a class="btn" href="mailto:${CONFIG.email}">Email</a>`}
];
const DOCK=["about","reel","sports","ads","contact"];
const P={
play:'<polygon points="9 7 18 12 9 17 9 7" fill="#fff"/><rect x="3.5" y="4.5" width="17" height="15" rx="3.5"/>',
home:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10.5V19h12v-8.5"/><path d="M10 19v-5h4v5"/>',
star:'<path d="M12 4l2.2 4.8 5.3.6-3.9 3.6 1.1 5.2L12 15.6 7.3 18.2l1.1-5.2L4.5 9.4l5.3-.6z"/>',
mega:'<path d="M4 10v4h3l7 4V6l-7 4z"/><path d="M17.5 9.5a4 4 0 0 1 0 5"/><path d="M7 14l1 5h2.5l-1-4.5"/>',
cam:'<path d="M4 8.5h3l1.5-2h7l1.5 2h3V18H4z"/><circle cx="12" cy="13" r="3.4"/>',
mic:'<rect x="9" y="4" width="6" height="10" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0"/><path d="M12 17.5V20"/>',
orbit:'<image href="img/orbit-mark.png" x="1.5" y="1.2" width="21" height="21.7"/>',
user:'<circle cx="12" cy="9" r="3.6"/><path d="M5 19.5c1-3.6 4-5 7-5s6 1.4 7 5"/>',
grid:'<rect x="4.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.6"/>',
mail:'<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M4 8l8 5.5L20 8"/>',
golf:'<path d="M9 19V4l8 3.5L9 11"/><ellipse cx="9" cy="19.5" rx="5" ry="1.6"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="url(#gl)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" class="gly"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9fffa"/></linearGradient></defs>${P[k]}</svg>`;
// animated light-beam wallpaper (own code)
(()=>{const bg=document.createElement("div");bg.id="beams";const cols=["45,212,191","34,211,238","16,185,129","167,243,208","255,255,255","56,189,248"];
for(let i=0;i<16;i++){const b=document.createElement("i"),c=cols[i%cols.length],w=3+Math.random()*10;
 b.style.cssText=`left:${Math.random()*100}%;width:${w}vw;background:linear-gradient(180deg,transparent,rgba(${c},.${5+i%4}) 35%,rgba(${c},.${3+i%5}) 65%,transparent);animation-duration:${14+Math.random()*18}s,${6+Math.random()*8}s;animation-delay:-${Math.random()*20}s,-${Math.random()*8}s`;bg.appendChild(b)}
 document.getElementById("desk").prepend(bg)})();
// ===== engine =====
const $=s=>document.querySelector(s),icons=$("#icons"),wins=$("#windows"),dock=$("#dock");let z=20;
$("#mIG").href=CONFIG.instagram;$("#mWA").href=WA;
const grad=c=>`linear-gradient(145deg,${c})`;
function place(){const mob=innerWidth<=700;ITEMS.forEach(it=>{const el=document.getElementById("f-"+it.id);if(mob){el.style.left=el.style.top="";return}
 const W=innerWidth-110,H=innerHeight-170;el.style.left=Math.max(6,it.x/100*W)+"px";el.style.top=Math.max(10,it.y/100*H)+"px"})}
ITEMS.forEach(it=>{const f=document.createElement("div");f.className="file";f.id="f-"+it.id;
 f.innerHTML=`<div class="thumb" style="background:${grad(it.c)}">${svg(it.e)}</div><span>${it.n}</span>`;icons.appendChild(f);drag(f,f,()=>openWin(it.id))});
function drag(el,h,tap){let sx,sy,ox,oy,mv=false;h.addEventListener("pointerdown",e=>{if(e.target.closest("i,a,iframe")||innerWidth<=700&&el.classList.contains("file")){if(innerWidth<=700&&el.classList.contains("file"))tapOnly(e);return}
 h.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=el.offsetLeft;oy=el.offsetTop;mv=false;el.style.zIndex=++z;
 const m=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>5)mv=true;el.style.left=ox+dx+"px";el.style.top=Math.max(30,oy+dy)+"px"};
 const u=()=>{h.removeEventListener("pointermove",m);h.removeEventListener("pointerup",u);if(!mv&&tap)tap()};h.addEventListener("pointermove",m);h.addEventListener("pointerup",u)});
 function tapOnly(){const u=()=>{h.removeEventListener("pointerup",u);if(tap)tap()};h.addEventListener("pointerup",u)}}
function openWin(id){const o=document.getElementById("w-"+id);if(o){o.style.zIndex=++z;return}
 const it=ITEMS.find(x=>x.id==id),w=document.createElement("div");w.className="win"+(it.w?" wide":"");w.id="w-"+id;
 const mob=innerWidth<=700;w.style.left=mob?"":(120+Math.random()*200)+"px";w.style.top=mob?"":(50+Math.random()*60)+"px";w.style.zIndex=++z;
 w.innerHTML=`<div class="bar"><i title="Close"></i><i></i><i></i><b>${it.t}</b></div><div class="body">${it.b}</div>`;
 wins.appendChild(w);if(!mob){const ww=w.offsetWidth;w.style.left=Math.max(8,Math.min(parseFloat(w.style.left),innerWidth-ww-12))+"px"}drag(w,w.querySelector(".bar"));
 const src=document.getElementById("f-"+id)?.querySelector(".thumb")||[...dock.children].find(b=>b.title==it.n);w._src=src;
 w.querySelector("i").onclick=()=>closeWin(w);
 const r=w.getBoundingClientRect(),sr=src?src.getBoundingClientRect():{left:innerWidth/2,top:innerHeight,width:40,height:40},
 dx=sr.left+sr.width/2-(r.left+r.width/2),dy=sr.top+sr.height/2-(r.top+r.height/2),sc=Math.max(.08,sr.width/r.width);
 w.style.animation="none";
 w.animate([{transform:`translate(${dx}px,${dy}px) scale(${sc}) rotateX(40deg)`,opacity:0,filter:"blur(14px) brightness(1.8)",borderRadius:"60px"},
  {transform:"translate(0,0) scale(1.035) rotateX(-3deg)",opacity:1,filter:"blur(0) brightness(1.15)",borderRadius:"20px",offset:.72},
  {transform:"translate(0,0) scale(1)",opacity:1,filter:"blur(0) brightness(1)"}],{duration:720,easing:"cubic-bezier(.22,.9,.28,1)"});
 fillAbout(w);initPano(w);initPhotos(w);initVideos(w)}
function closeWin(w){if(w._closing)return;w._closing=1;const src=w._src,r=w.getBoundingClientRect(),sr=src?src.getBoundingClientRect():{left:innerWidth/2,top:innerHeight,width:40,height:40};
 const dx=sr.left+sr.width/2-(r.left+r.width/2),dy=sr.top+sr.height/2-(r.top+r.height/2),sc=Math.max(.08,sr.width/r.width);
 w.animate([{transform:"none",opacity:1,filter:"blur(0)"},{transform:`translate(${dx}px,${dy}px) scale(${sc})`,opacity:0,filter:"blur(10px)"}],{duration:380,easing:"cubic-bezier(.5,0,.8,.4)",fill:"forwards"}).onfinish=()=>w.remove()}
// ===== panorama (golf carousel as one continuous strip) =====
function initPano(w){const p=w.querySelector(".pano");if(!p)return;const t=p.firstElementChild,bar=w.querySelector(".pbar i");let x=0,v=0,drag=false,lx=0,lt=0,raf=0,moved=0;
 const max=()=>Math.min(0,p.clientWidth-t.scrollWidth),clamp=n=>n<max()?max()+(n-max())*.35:n>0?n*.35:n;
 const draw=()=>{t.style.transform=`translate3d(${x}px,0,0) skewX(${Math.max(-6,Math.min(6,v*.12))}deg)`;t.style.filter=`blur(${Math.min(3,Math.abs(v)*.05)}px)`;const m=max();bar.style.width=Math.max(8,p.clientWidth/t.scrollWidth*100)+"%";bar.style.left=(m?(x/m):0)*(100-parseFloat(bar.style.width))+"%"};
 const loop=()=>{if(drag)return;x+=v;v*=.94;const m=max();if(x>0){v-=x*.12;v*=.8}else if(x<m){v-=(x-m)*.12;v*=.8}draw();if(Math.abs(v)>.05||x>0||x<m)raf=requestAnimationFrame(loop);else{v=0;x=Math.max(m,Math.min(0,x));draw()}};
 p.addEventListener("pointerdown",e=>{drag=true;moved=0;lx=e.clientX;lt=e.timeStamp;cancelAnimationFrame(raf);p.setPointerCapture(e.pointerId);p.classList.add("grab")});
 p.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-lx;moved+=Math.abs(dx);const dt=Math.max(1,e.timeStamp-lt);v=v*.6+(dx/dt*16)*.4;x=clamp(x+dx*(x>0||x<max()?.5:1));lx=e.clientX;lt=e.timeStamp;draw()});
 const up=()=>{if(!drag)return;drag=false;p.classList.remove("grab");raf=requestAnimationFrame(loop)};p.addEventListener("pointerup",up);p.addEventListener("pointercancel",up);
 p.addEventListener("wheel",e=>{e.preventDefault();v+=(e.deltaX||e.deltaY)*-.15;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)},{passive:false});
 p.addEventListener("click",e=>{if(moved>6){e.stopPropagation();e.preventDefault()}},true);
 w.querySelectorAll(".pnav").forEach(b=>b.onclick=()=>{v+=(+b.dataset.d)*-22;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)});
 t.querySelectorAll("img").forEach(i=>i.addEventListener("load",draw));draw()}
// ===== photo viewer with fly-out animation =====
function initPhotos(w){const imgs=[...w.querySelectorAll("img:not(.vt img)")].filter(i=>!i.closest(".vt")&&!i.closest(".ab-ph"));imgs.forEach((im,i)=>{im.style.cursor="zoom-in";im.addEventListener("click",()=>openViewer(imgs,i))})}
function openViewer(imgs,i){const ov=document.createElement("div");ov.className="viewer";ov.innerHTML='<button class="vx">×</button><button class="vp">‹</button><button class="vn">›</button><div class="vc"></div><img>';document.body.appendChild(ov);
 const big=ov.querySelector("img"),cnt=ov.querySelector(".vc");let cur=i;
 const fit=im=>{const r=Math.min((innerWidth*.92)/im.naturalWidth,(innerHeight*.84)/im.naturalHeight);return{w:im.naturalWidth*r,h:im.naturalHeight*r}};
 const flip=(from,to)=>({transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`});
 const show=(n,first)=>{cur=(n+imgs.length)%imgs.length;const im=imgs[cur],f=fit(im);big.src=im.dataset.full||im.currentSrc||im.src;big.style.cssText=`width:${f.w}px;height:${f.h}px;left:${(innerWidth-f.w)/2}px;top:${(innerHeight-f.h)/2}px`;cnt.textContent=`${cur+1} / ${imgs.length}`;
  if(first){const a=big.getBoundingClientRect(),s=im.getBoundingClientRect();big.animate([{...flip(s,a),transformOrigin:"0 0",borderRadius:"10px"},{transform:"none",transformOrigin:"0 0",borderRadius:"14px"}],{duration:560,easing:"cubic-bezier(.2,.9,.2,1)"});ov.animate([{opacity:0},{opacity:1}],{duration:400})}
  else big.animate([{opacity:0,transform:`translateX(${dir*60}px) scale(.94)`},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.9,.2,1)"})};
 let dir=1;const go=d=>{dir=d;show(cur+d)};
 const close=()=>{const a=big.getBoundingClientRect(),s=imgs[cur].getBoundingClientRect();document.removeEventListener("keydown",key);ov.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"});big.animate([{transform:"none",transformOrigin:"0 0"},{...flip(s,a),transformOrigin:"0 0"}],{duration:420,easing:"cubic-bezier(.6,0,.8,.4)",fill:"forwards"}).onfinish=()=>ov.remove()};
 const key=e=>{if(e.key=="Escape")close();if(e.key=="ArrowRight")go(1);if(e.key=="ArrowLeft")go(-1)};document.addEventListener("keydown",key);
 ov.querySelector(".vx").onclick=close;ov.querySelector(".vp").onclick=()=>go(-1);ov.querySelector(".vn").onclick=()=>go(1);ov.addEventListener("click",e=>{if(e.target==ov)close()});
 let sx=null;ov.addEventListener("pointerdown",e=>sx=e.clientX);ov.addEventListener("pointerup",e=>{if(sx!=null&&Math.abs(e.clientX-sx)>50&&e.target.tagName=="IMG")go(e.clientX<sx?1:-1);sx=null});
 show(i,true)}
// 3D tilt on desktop icons
document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest(".file .thumb");if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.setProperty("--ry",x*34+"deg");t.style.setProperty("--rx",-y*34+"deg");t.style.setProperty("--mx",(x+.5)*100+"%");t.style.setProperty("--my",(y+.5)*100+"%")});
document.addEventListener("pointerout",e=>{const t=e.target.closest&&e.target.closest(".file .thumb");if(t){t.style.setProperty("--rx","0deg");t.style.setProperty("--ry","0deg")}});
DOCK.forEach(id=>{const it=ITEMS.find(x=>x.id==id),b=document.createElement("button");b.className="dk";b.style.background=grad(it.c);b.innerHTML=svg(it.e);b.title=it.n;b.onclick=()=>openWin(id);dock.appendChild(b)});
dock.addEventListener("pointermove",e=>dock.querySelectorAll(".dk").forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));b.style.transform=`scale(${1+Math.max(0,1-d/110)*.7})`}));
dock.addEventListener("pointerleave",()=>dock.querySelectorAll(".dk").forEach(b=>b.style.transform=""));
const tick=()=>{const d=new Date();$("#clock").textContent=d.toLocaleDateString([],{weekday:"short",day:"numeric",month:"short",year:"numeric"})+"  "+d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});$("#lockTime").textContent=d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};tick();setInterval(tick,1000);
$("#enter").onclick=()=>$("#lock").classList.add("off");
const spot=$("#spot"),sIn=$("#spotIn"),sList=$("#spotList");
function showSpot(){spot.hidden=false;sIn.value="";render("");sIn.focus()}
function render(q){sList.innerHTML="";ITEMS.filter(i=>i.t.toLowerCase().includes(q.toLowerCase())).forEach(i=>{const li=document.createElement("li");li.textContent=i.t;li.onclick=()=>{openWin(i.id);spot.hidden=true};sList.appendChild(li)})}
sIn.oninput=()=>render(sIn.value);
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=="k"){e.preventDefault();showSpot()}if(e.key=="Escape"){spot.hidden=true;$("#ctx").hidden=true}});
const ctx=$("#ctx");addEventListener("contextmenu",e=>{e.preventDefault();ctx.style.left=e.clientX+"px";ctx.style.top=e.clientY+"px";ctx.hidden=false});
addEventListener("click",()=>ctx.hidden=true);ctx.onclick=e=>{const a=e.target.dataset.a;if(a=="spot")showSpot();else place()};
place();addEventListener("resize",place);

// ===== About window =====
Object.assign(P,{cut:'<circle cx="6.5" cy="7" r="2.4"/><circle cx="6.5" cy="17" r="2.4"/><path d="M8.5 8.2L20 17M8.5 15.8L20 7"/>',wave:'<path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',layers:'<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',mograph:'<circle cx="7" cy="16" r="3"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.5"/><path d="M5 8l3-3 3 3M12 17h8"/>'});
const SK=[["Photographer","cam","#38bdf8,#1d4ed8"],["Videographer","play","#a78bfa,#6d28d9"],["Video Editor","cut","#fb7185,#be123c"],["Motion Designer","wave","#34d399,#047857"],["Motion Graphics","mograph","#fbbf24,#b45309"],["VFX","spark","#f472b6,#a21caf"],["3D Designer","cube","#2dd4bf,#0f766e"],["CGI","layers","#94a3b8,#334155"]];
function fillAbout(w){const el=w.querySelector("[data-ab]");if(!el)return;
 el.innerHTML=`<div class="ab-top"><div class="ab-ph"><img src="img/profile.jpg" alt="Youssef Osama" onerror="this.remove()"><svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.4"><circle cx="12" cy="9" r="3.6"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5"/></svg></div>
 <div><h3>Youssef Osama</h3><small>Cairo, Egypt</small><p>I'm Youssef Osama, a one-man crew based in Cairo. For 8 years I have shot, edited and designed everything from first frame to final delivery: photography, videography, video editing, motion design, motion graphics, VFX, 3D and CGI.</p><p>I have worked with more than 50 well-known companies across Egypt, Saudi Arabia and Dubai, and delivered over 1000 projects. I am available for shoots in any governorate across Egypt.</p></div></div>
 <h4>What I do</h4><div class="sk">${SK.map(k=>`<div><b class="dk2" style="background:${grad(k[2])}">${svg(k[1])}</b><span>${k[0]}</span></div>`).join("")}</div>
 <h4>Selected work</h4><div class="grid ab-g">${["golf-02","golf-05","cars-02","cars-03"].map(n=>`<img src="img/${n}.webp" alt="${n}">`).join("")}</div>`}
// ===== hello intro =====
(()=>{const l=document.getElementById("lock");l.insertAdjacentHTML("afterbegin",`<svg id="hello" viewBox="0 0 400 190" fill="none"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#2dd4bf"/><stop offset=".5" stop-color="#e0fffb"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><path pathLength="1" d="M20 150C40 110 62 40 66 26C68 14 54 16 50 40C44 80 36 125 38 145C40 112 70 92 88 104C98 112 86 140 90 148C100 142 112 128 120 118C140 96 148 118 120 122C116 124 112 124 116 134C124 150 150 146 164 126C176 100 200 40 204 26C206 14 192 16 190 40C186 80 176 130 182 146C186 152 200 146 214 128C226 100 250 40 254 26C256 14 242 16 240 40C236 80 226 130 232 146C236 152 250 146 264 128C272 112 290 104 300 114C310 126 292 150 280 140C270 130 290 104 310 112C330 112 350 100 372 98"/></svg>`)})();
if(location.hash=="#demo"){$("#lock").classList.add("off");openWin("sports")}
if(location.hash=="#demo2"){$("#lock").style.display="none"}
if(location.hash=="#demo4"){$("#lock").style.display="none";openWin("orbit")}
if(location.hash=="#demo3"){$("#lock").style.display="none";openWin("about")}

// intro: only "hello", then the desktop opens by itself
setTimeout(()=>$("#lock").classList.add("off"),location.hash?0:4300);

// ===== video player =====
function initVideos(w){const btns=[...w.querySelectorAll(".vt")];btns.forEach((b,i)=>b.addEventListener("click",()=>playVideo(btns,i)))}
function playVideo(btns,i){const ov=document.createElement("div");ov.className="vplay";ov.innerHTML='<button class="vx">×</button><button class="vp">‹</button><button class="vn">›</button><video controls autoplay playsinline></video>';document.body.appendChild(ov);
 const v=ov.querySelector("video");let cur=i;const load=n=>{cur=(n+btns.length)%btns.length;v.src=CV+btns[cur].dataset.v+".mp4";v.poster=CV+btns[cur].dataset.v+".jpg";v.play().catch(()=>{})};
 const close=()=>{document.removeEventListener("keydown",key);v.pause();v.removeAttribute("src");v.load();ov.animate([{opacity:1},{opacity:0}],{duration:250,fill:"forwards"}).onfinish=()=>ov.remove()};
 const key=e=>{if(e.key=="Escape")close();if(e.key=="ArrowRight")load(cur+1);if(e.key=="ArrowLeft")load(cur-1)};document.addEventListener("keydown",key);
 ov.querySelector(".vx").onclick=close;ov.querySelector(".vp").onclick=()=>load(cur-1);ov.querySelector(".vn").onclick=()=>load(cur+1);ov.addEventListener("click",e=>{if(e.target==ov)close()});
 if(btns.length<2)ov.querySelectorAll(".vp,.vn").forEach(b=>b.remove());
 ov.animate([{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.2,.9,.2,1)"});load(i)}
if(location.hash=="#demo5"){$("#lock").style.display="none";openWin("reel")}
if(location.hash=="#demo6"){$("#lock").style.display="none";openWin("real")}
if(location.hash=="#demo7"){$("#lock").style.display="none";openWin("concert")}
if(location.hash=="#demo8"){$("#lock").style.display="none";openWin("ads")}
