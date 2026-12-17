// Home page
const robot=()=>`<svg viewBox="0 0 420 460" class="bot" role="img" aria-label="Animated robot mascot waving"><defs>
<pattern id="dp" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.5" fill="#e8f0fb"/></pattern>
<pattern id="df" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1" fill="#3c5268"/></pattern>
<linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f9"/><stop offset="1" stop-color="#aeb6c2"/></linearGradient>
<linearGradient id="rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#bcc4cf"/></linearGradient>
<radialGradient id="rg"><stop offset="0" stop-color="#6fa8ff" stop-opacity=".26"/><stop offset="1" stop-color="#6fa8ff" stop-opacity="0"/></radialGradient></defs>
<circle cx="210" cy="230" r="215" fill="url(#rg)"/>
<ellipse id="bot-sh" cx="210" cy="440" rx="110" ry="12" fill="rgba(0,0,0,.6)"/>
<g id="bot-all">
<rect x="128" y="222" width="164" height="190" rx="62" fill="url(#rb)"/>
<g id="bot-armR"><rect x="286" y="262" width="32" height="72" rx="16" fill="url(#rb)"/><rect x="286" y="296" width="32" height="9" fill="#262b32"/><rect x="288" y="330" width="28" height="34" rx="12" fill="#1c2026"/></g>
<g id="bot-armL"><rect x="102" y="262" width="32" height="72" rx="16" fill="url(#rb)"/><rect x="102" y="296" width="32" height="9" fill="#262b32"/><rect x="104" y="330" width="28" height="34" rx="12" fill="#1c2026"/></g>
<g id="bot-head"><ellipse cx="210" cy="226" rx="72" ry="9" fill="rgba(0,0,0,.28)"/>
<ellipse cx="210" cy="130" rx="118" ry="96" fill="url(#rh)"/>
<rect id="bot-earL" x="96" y="105" width="14" height="52" rx="7" fill="#8fb7cc"/><rect id="bot-earR" x="310" y="105" width="14" height="52" rx="7" fill="#8fb7cc"/>
<g id="bot-disc" opacity="0"><circle cx="312" cy="135" r="38" fill="#8fb7cc"/><circle cx="312" cy="135" r="31" fill="url(#rb)"/></g>
<g id="bot-vis"><rect x="116" y="80" width="188" height="116" rx="46" fill="#8fb7cc"/><rect x="128" y="92" width="164" height="92" rx="36" fill="#0e1a28"/><rect x="128" y="92" width="164" height="92" rx="36" fill="url(#df)" opacity=".8"/>
<g fill="none" stroke="url(#dp)" stroke-linecap="round" stroke-linejoin="round"><g id="bot-eyes" stroke-width="10"><path d="M160 112L178 140L196 112"/><path d="M224 112L242 140L260 112"/></g><path d="M178 160Q210 176 242 160" stroke-width="8"/></g></g></g></g></svg>`;
function bot(){
 gsap.set("#bot-armL",{svgOrigin:"118 262"});gsap.set("#bot-armR",{svgOrigin:"302 262"});gsap.set("#bot-vis",{svgOrigin:"210 138"});gsap.set("#bot-eyes",{svgOrigin:"210 126"});gsap.set("#bot-disc",{svgOrigin:"312 135",scale:.6});
 gsap.to("#bot-all",{y:-12,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
 gsap.to("#bot-sh",{scaleX:.84,opacity:.55,svgOrigin:"210 440",duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
 gsap.to("#bot-armR",{rotation:-5,duration:2.6,yoyo:true,repeat:-1,ease:"sine.inOut"});
 gsap.timeline({repeat:-1,repeatDelay:2,delay:1.2}).to("#bot-armL",{rotation:90,duration:.8,ease:"back.out(1.4)"}).to("#bot-armL",{rotation:70,duration:.32,yoyo:true,repeat:7,ease:"sine.inOut"}).to("#bot-armL",{rotation:0,duration:.9,ease:"power2.inOut"});
 gsap.timeline({repeat:-1,repeatDelay:4,delay:3}).to("#bot-vis",{x:-50,scaleX:.8,duration:.9,ease:"power2.inOut"}).to(["#bot-earL","#bot-earR"],{opacity:0,duration:.3},"<.1").to("#bot-disc",{opacity:1,scale:1,duration:.5},"<.2").to("#bot-vis",{x:0,scaleX:1,duration:1,ease:"power2.inOut"},"+=1.4").to("#bot-disc",{opacity:0,scale:.6,duration:.4},"<").to(["#bot-earL","#bot-earR"],{opacity:1,duration:.4},"<.3");
 gsap.timeline({repeat:-1,repeatDelay:3.2,delay:2}).to("#bot-eyes",{scaleY:.1,duration:.08,yoyo:true,repeat:1});
}
const plate=(y,fill,extra="")=>`<g class="pl"><polygon points="70,${y+65} 200,${y+130} 200,${y+144} 70,${y+79}" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.35)"/><polygon points="200,${y+130} 330,${y+65} 330,${y+79} 200,${y+144}" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.35)"/><polygon points="200,${y} 330,${y+65} 200,${y+130} 70,${y+65}" fill="${fill}" stroke="rgba(255,255,255,.55)"/>${extra}</g>`;
const stack=()=>`<svg viewBox="0 0 400 430" aria-hidden="true"><g stroke="rgba(255,255,255,.25)" stroke-dasharray="3 5"><line x1="70" y1="75" x2="70" y2="350"/><line x1="330" y1="75" x2="330" y2="350"/></g>
${plate(10,"url(#gl)")}${plate(140,"url(#gd)",'<polygon points="200,180 245,205 200,230 155,205" fill="#1d2533" stroke="#ff6a1a"/><circle cx="200" cy="205" r="26" fill="url(#ga)"/>')}${plate(270,"url(#gl)",'<polygon points="70,335 70,350 82,357 82,342" fill="#ff6a1a"/><polygon points="330,335 330,350 318,357 318,342" fill="#ff6a1a"/>')}</svg>`;

function home(){
 const hot=[...P].sort((a,b)=>live(b).length-live(a).length||a.n.localeCompare(b.n)).slice(0,8);
 const feat=["Arduino Uno R3","ESP32 DevKit V1","HC-SR04 Ultrasonic Sensor","SG90 Micro Servo"].map(n=>P.find(p=>p.n===n)).filter(Boolean);
 const nc=G.reduce((n,g)=>n+g[4].length,0),ns=Object.keys(STORES).length;
 const dots=Array.from({length:36},(_,i)=>`<i class="dot" style="left:${(10+hs("x"+i)*80).toFixed(1)}%;top:${(72+hs("y"+i)*24).toFixed(1)}%"></i>`).join("");
 return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#9fb4d6" stop-opacity=".26"/></linearGradient><linearGradient id="gl2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#9fb4d6" stop-opacity=".18"/></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a0d12"/><stop offset="1" stop-color="#232c3c"/></linearGradient><radialGradient id="ga"><stop offset="0" stop-color="#ff6a1a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient></defs></svg>
 <section class="hero"><div class="wrap hgrid"><div class="hl">
  <h1 aria-label="Find the part. See who has it. Across Egypt."><span class="l"><span>Find the part.</span></span><span class="l"><span>See who has it.</span></span><span class="l dim"><span>Across Egypt.</span></span></h1>
 <p class="lead">Search any Arduino or Raspberry Pi board, sensor, IC, motor or tool and jump to it in Egyptian online stores.</p>
 <div class="search" role="search"><input id="hq" type="search" placeholder="Try “ESP32”, “NEMA 17” or “multimeter”" aria-label="Search products"><button class="btn" id="hgo">Search</button></div>
 <p class="stat"><b data-n="${P.length}">${P.length}</b> products · <b data-n="${nc}">${nc}</b> categories · <b data-n="${ns}">${ns}</b> stores</p></div>
 <div class="hr"><div class="glow"></div>${robot()}</div>
 <ul class="sidelist eyebrow"><li>Arduino</li><li>Raspberry Pi</li><li>Sensors</li><li>Motors</li></ul>
 </div></section>
 <div class="marq" aria-hidden="true"><div class="mt">${Object.values(STORES).map(x=>`<span>${x.n}</span>`).join("").repeat(8)}</div></div>
 <section class="sec"><div class="wrap tgrid"><div><p class="eyebrow">Why TECHORA</p><h2 class="big">Stop calling shops. Check stock here.</h2><p class="lead sm">Search a part once and see which Egyptian stores have it, so you don’t have to open ten tabs or make ten calls.</p><a class="pill" href="browse.html">Browse parts <span aria-hidden="true">↗</span></a></div>
 <div class="stack">${stack()}</div>
 <ul class="calls"><li><i></i><div><b class="eyebrow">Stock status</b><span>In stock, few left or out of stock.</span></div></li><li><i></i><div><b class="eyebrow">Every store</b><span>One part, every Egyptian shop.</span></div></li><li><i></i><div><b class="eyebrow">${nc} categories</b><span>From resistors to 3D printers.</span></div></li></ul></div></section>
 <section class="sec"><div class="wrap"><p class="eyebrow">Popular parts</p><div class="lgrid">${feat.map(p=>{const b=best(p);return `<a class="lcard" href="product.html?id=${p.id}"><b>${p.n}</b><span class="small">${p.c}</span>${art(p)}${live(p).length?`<span class="avail">● ${fmt(best(p)[1])} at Makers</span>`:`<span class="small">Check price in stores</span>`}</a>`}).join("")}<div class="panel">Small modules. Bigger possibilities.</div></div></div></section>
 <section class="sec"><div class="wrap"><p class="eyebrow">All categories</p><h2 class="big">${nc} categories. Every part.</h2><br>
 ${G.map(g=>`<section style="--g:${g[2]}"><div class="ghead"><div><h2>${g[0]}</h2><p class="small">${g[3]}</p></div><button class="link" data-cat="${g[0]}">See all ${cnt(g[0])} products</button></div>
 <div class="tiles">${g[4].map(c=>`<button class="tile" data-cat="${c[0]}"><b>${c[0]}</b><span class="small">${c[2]}</span><span class="n">${cnt(c[0])} products</span></button>`).join("")}</div></section>`).join("")}</div></section>
 <section class="sec"><div class="wrap"><p class="eyebrow">Easy to find</p><h2 class="big">Parts with listed prices.</h2><br><div class="grid">${hot.map(card).join("")}</div></div></section>
 <section class="sec"><div class="wrap"><p class="eyebrow">How it works</p><h2 class="big">From search to shopping.</h2><br><div class="steps"><div class="step"><i>01</i><b>Search</b><span>Type the part you need.</span></div><div class="step"><i>02</i><b>See who has it</b><span>Every store’s stock at a glance.</span></div><div class="step"><i>03</i><b>Pick a store</b><span>Choose by stock and price.</span></div><div class="step"><i>04</i><b>Open the store</b><span>Go to its page and order.</span></div></div></div></section>
 <section class="cta"><div class="horizon"></div>${dots}<p class="eyebrow">A more capable workbench</p><a class="pill" href="browse.html">Start browsing <span aria-hidden="true">↗</span></a></section>`}

// show the page
app.innerHTML = home();
const search = () => { location.href = "browse.html?q=" + encodeURIComponent(document.getElementById("hq").value); };
document.getElementById("hgo").onclick = search;
document.getElementById("hq").onkeydown = e => { if (e.key === "Enter") search(); };
document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { location.href = "browse.html?cat=" + encodeURIComponent(b.dataset.cat); });
fx();
