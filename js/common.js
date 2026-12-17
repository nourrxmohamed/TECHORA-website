// Code shared by every page
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis=null;
try{if(window.Lenis&&!calm){lenis=new Lenis({lerp:.1});
 if(window.gsap){gsap.registerPlugin(ScrollTrigger);lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 else{const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}}}catch(e){lenis=null}


// Accessible mobile navigation: same destinations and behaviour as desktop.
const menuToggle=document.querySelector(".menu-toggle");
const mainNav=document.getElementById("nav");
if(menuToggle&&mainNav){
 menuToggle.addEventListener("click",()=>{
  const opened=menuToggle.getAttribute("aria-expanded")==="true";
  menuToggle.setAttribute("aria-expanded",String(!opened));
  menuToggle.setAttribute("aria-label",opened?"Open navigation":"Close navigation");
  mainNav.classList.toggle("is-open",!opened);
 });
 mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.setAttribute("aria-label","Open navigation");
  mainNav.classList.remove("is-open");
 }));
}

const cnt=n=>P.filter(p=>p.g===n||p.c===n).length;
const ST={in:["In stock","in"],low:["Few left","low"],out:["Out of stock","out"],unk:["Check on store","low"]};
const fmt=n=>n.toLocaleString("en-EG")+" EGP";
const live=p=>p.o.filter(x=>x[2]!=="out");
const best=p=>{const l=live(p);return l.length?l.reduce((a,b)=>b[1]<a[1]?b:a):null};
const rel=p=>{const v=live(p).map(x=>x[1]);return v.length>1?(Math.max(...v)-Math.min(...v))/Math.min(...v):0};
const spread=p=>{const l=live(p).map(x=>x[1]);return l.length>1?Math.max(...l)-Math.min(...l):0};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app=document.getElementById("app");
let q="",cat="All",sort="stock",onlyStock=false;

/* Real photos: put files in an "images" folder, then list them here by exact product name.
   Products not listed keep their drawing. */
const PHOTOS={
 // "Arduino Uno R3":"images/arduino-uno.jpg",
};
const R=(x,y,w,h,f="#1b2431",r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#cfd8e3" stroke-width="1.5"/>`;
const C=(x,y,r,f="#1b2431")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#cfd8e3" stroke-width="1.5"/>`;
const L=(d,c="#cfd8e3",w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const n_=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const O="#ff6a1a",T="#14505a",M="#8a94a3";
const pins=(x,y,n,g,len=10)=>n_(n,i=>L(`M${x+i*g} ${y}v${len}`,M,2.5));
const SHAPES=[
 [/LM358|NE555|74HC|ULN2003|SMD IC/i,()=>R(35,40,90,42,"#222a35")+pins(45,27,7,12,13)+pins(45,82,7,12,13)+C(48,61,4,O)],
 [/resistor/i,()=>L("M15 60H50M110 60H145")+R(50,45,60,30,"#c9a77c",12)+n_(3,i=>R(64+i*12,45,5,30,[O,"#222","#b33"][i],0))],
 [/capacitor/i,()=>R(55,20,50,62,"#223a63",10)+R(62,22,9,58,"#cfd8e3",0)+L("M68 82v26M92 82v18")],
 [/\bLED Kit|LED Ring/i,n=>/Ring/.test(n)?C(80,55,42,"#eef1f5")+C(80,55,26,"#0b0f14")+L("M80 97v15M62 112h36"):L("M68 72v36M92 72v26")+`<path d="M55 72V50a25 25 0 0150 0v22z" fill="${O}" stroke="#cfd8e3"/>`+R(50,70,60,7,"#b84a10",2)],
 [/transistor|regulator|TO-220/i,()=>R(58,15,44,28,M)+C(80,28,6,"#0b0f14")+R(52,42,56,36,"#222a35")+pins(66,78,3,14,32)],
 [/diode/i,()=>L("M15 60H48M112 60H145")+R(48,45,64,30,"#222a35",8)+R(94,45,9,30,"#cfd8e3",0)],
 [/USB.*Cable|Wires|Silicone/i,()=>L("M20 40C70 0 60 110 140 75",O,6)+L("M20 65C80 30 60 130 140 92","#6fa8ff",6)+R(8,32,20,16,M)+R(132,68,22,16,M)],
 [/Heat Shrink|Tape|Solder Wire|Filament/i,()=>C(80,60,44,"#2a3344")+C(80,60,30,"#3a475e")+C(80,60,13,"#0b0f14")+L("M118 82q14 16 28 12",O,6)],
 [/Fan/i,()=>R(36,16,88,88)+C(80,60,38,"#0b0f14")+n_(5,i=>`<path transform="rotate(${i*72} 80 60)" d="M80 55q6-32 26-24q-4 20-22 30z" fill="#8a94a3"/>`)+C(80,60,10,O)],
 [/Heat ?Sink|Thermal/i,n=>/Paste/.test(n)?R(45,45,70,30,"#cfd8e3")+R(115,52,16,16,O)+L("M45 45v30M131 60h14"):R(35,80,90,18,M)+n_(7,i=>R(38+i*13,28,7,52,"#aeb6c2",1))],
 [/Battery Charger|Charger Module|Converter|Boost|Buck|Charge Controller|TP4056/i,()=>R(30,30,100,60,T)+C(58,60,16,"#222a35")+R(78,46,22,28,"#222a35")+R(108,42,14,36,"#2b5ea8")+pins(36,90,2,88,10)],
 [/18650 Li|AA NiMH/i,()=>n_(2,i=>R(48+i*36,30,28,76,i?"#1f6b45":"#223a63",8)+R(56+i*36,20,12,10,M,2))+L("M55 50h14M62 43v14",O)],
 [/LiPo|Holder/i,()=>R(32,35,96,55,"#2a3344",8)+L("M128 50h20","#f55")+L("M128 72h20","#222",4)+L("M50 62h24M62 50v24",O)],
 [/Solar Panel/i,()=>R(25,20,110,75,"#173260")+n_(3,i=>L(`M${53+i*27} 20v75`,M,1.5))+L("M25 45h110M25 70h110",M,1.5)+L("M80 95v15M60 112h40")],
 [/EV |EVSE/i,n=>/Board/.test(n)?R(28,25,104,70,T)+R(45,42,34,30,"#222a35")+R(92,40,26,36,"#2b5ea8"):C(80,55,40,"#2a3344")+n_(5,i=>C([66,94,62,80,98][i],[42,42,64,74,64][i],7,"#0b0f14"))+L("M80 95v20",O,10)],
 [/Power Adapter|Bench Power|Type-C Fast Charger/i,n=>/Bench/.test(n)?R(20,22,120,80,"#2a3344")+R(32,34,52,24,"#0f3d2a")+C(108,46,11)+C(58,80,6,"#d33")+C(90,80,6,"#222"):R(45,35,60,65,"#2a3344",10)+L("M62 35V18M88 35V18",M,6)+L("M75 100q0 16 70 8",O,4)],
 [/Multimeter|Thermometer|Voltmeter|Thermostat|Oscilloscope/i,()=>R(44,10,72,102,"#d9a514",12)+R(54,20,52,30,"#10251c")+L("M60 40l8-10 8 14 8-12 16 6","#5fd08e",2)+C(80,75,17,"#222a35")+L("M80 75l8-10",O)],
 [/Soldering|Hot Air|Desoldering/i,()=>R(20,62,72,42,"#2a3344",8)+C(40,83,9,O)+R(55,74,28,14,"#10251c")+L("M92 95q50 5 40-55",M,4)+L("M132 40l-28-26",O,11)+L("M104 14l-14-10",M,5)],
 [/Stripper|Screwdriver/i,()=>L("M30 100L75 62",O,16)+L("M75 62L130 18",M,7)+L("M55 25L112 95",M,5)+L("M112 95l14 16","#6fa8ff",13)],
 [/Breadboard|PCB|Copper/i,n=>R(20,24,120,72,/Copper/.test(n)?"#b87333":/Bread/.test(n)?"#e8ecf2":"#1f6b45")+n_(40,i=>`<circle cx="${33+(i%10)*10.5}" cy="${40+Math.floor(i/10)*13}" r="2" fill="#0b0f14"/>`)],
 [/Magnet|Neodymium/i,()=>n_(3,i=>`<ellipse cx="80" cy="${82-i*22}" rx="42" ry="14" fill="${i==2?"#dfe5ee":"#8a94a3"}" stroke="#fff"/>`)],
 [/Potentiometer|Trimmer|Encoder/i,()=>C(80,52,34,"#2b5ea8")+C(80,52,17,"#cfd8e3")+L("M80 52V36",O,5)+pins(64,86,3,16,24)],
 [/Push Button|Switch(?!.*Shield)/i,()=>R(42,55,76,40,"#222a35")+L("M80 60L104 22",M,10)+C(104,22,9,O)+pins(56,95,3,24,18)],
 [/Relay Socket|Relay/i,n=>{const k=/(\d)-Channel/.exec(n),m=k?+k[1]:1;return R(18,30,124,62,T)+n_(m,i=>R(m>1?26+i*28:50,40,m>1?24:60,38,"#2b5ea8",3))+pins(30,92,6,20,14)}],
 [/Terminal|Header|Connector|Jack|JST|USB Type-C Breakout|Gland|Fitting/i,()=>R(25,48,110,40,"#1f6b45")+n_(5,i=>C(40+i*20,62,6,"#cfd8e3"))+pins(40,88,5,20,18)],
 [/Ultrasonic/i,()=>R(18,32,124,60,"#1d4f8c")+C(52,62,24,"#aeb6c2")+C(108,62,24,"#aeb6c2")+C(52,62,12,"#222")+C(108,62,12,"#222")+pins(65,92,4,10)],
 [/Camera|CAM\b/i,()=>R(30,30,100,70,"#2a3344",12)+C(80,65,26,"#0b0f14")+C(80,65,13,"#2b5ea8")+C(114,44,5,O)],
 [/Tripod|Gimbal/i,()=>R(56,12,48,30,"#2a3344")+L("M80 42v30M80 72L45 112M80 72l35 40M80 72v42",M,6)+C(80,50,8,O)],
 [/Display|OLED|LCD|TFT|Matrix/i,n=>R(20,25,120,70,T)+R(32,36,96,44,/OLED/.test(n)?"#050a18":"#0f3d2a")+L("M42 52h50M42 66h30","#5fd08e",5)+pins(45,95,8,10)],
 [/Wi-?Fi|Bluetooth|Wireless|LoRa|GSM|GPS|RF |NodeMCU|ESP|OBD/i,()=>R(38,42,84,62,T)+R(54,58,46,32,"#aeb6c2")+L("M108 42V14",M,4)+L("M118 16q10 10 0 22M128 8q18 18 0 38",O)+pins(48,104,7,11)],
 [/Arduino|Raspberry|STM32|Blue Pill/i,n=>R(18,24,124,72,/Rasp/.test(n)?"#1f6b45":/Blue|STM/.test(n)?"#1d4f8c":"#0f6d78",8)+R(12,36,26,22,"#aeb6c2")+R(62,44,36,32,"#1a1f28")+pins(46,14,9,10)+pins(46,96,9,10)+C(124,40,5,O)],
 [/Stepper(?!.*Driver)|NEMA|DC Gear|Motor with/i,()=>R(30,30,80,70,"#2a3344")+R(38,30,10,70,M,0)+R(110,56,30,14,"#cfd8e3",2)+L("M30 55H12",O)+L("M30 72H12","#6fa8ff")],
 [/Servo(?!.*Driver)/i,()=>R(38,42,80,60,"#223a63")+R(26,56,104,9,"#223a63",2)+C(98,42,13,"#eef1f5")+L("M98 42L60 20","#eef1f5",10)],
 [/Robot|Car|Chassis|Line Follower/i,n=>/Arm/.test(n)?R(45,95,70,16,O)+L("M80 95L55 55L105 30",M,13)+C(55,55,9,O)+L("M105 30l22-8M105 30l18 14"):R(32,45,96,35,T,10)+R(55,30,44,15,"#222a35")+C(48,86,18,"#222")+C(112,86,18,"#222")+C(48,86,6,O)+C(112,86,6,O)],
 [/Sensor|DHT|MPU|PIR|BMP|TCS|MQ-/i,n=>R(40,30,80,65,/MPU|BMP/.test(n)?"#5b3a8a":"#1d4f8c")+(/DHT/.test(n)?R(55,40,50,45,"#e8ecf2"):C(80,60,21,/PIR/.test(n)?"#e8ecf2":"#aeb6c2")+C(80,60,8,O))+pins(62,95,4,12,18)],
 [/Printer|Ender/i,()=>L("M35 105V15h90v90M35 40h90",M,8)+R(70,35,24,22,O)+R(45,90,70,10,"#cfd8e3")+L("M25 108h110")],
 [/Belt|Nozzle|Screw|Shaft|Profile|SHF8/i,n=>/Belt/.test(n)?R(25,32,110,56,"#222a35",28)+C(53,60,18,M)+C(107,60,18,M):/Profile/.test(n)?R(45,25,70,70,"#aeb6c2")+C(80,60,11,"#0b0f14")+L("M80 25v18M80 95V77M45 60h18M115 60H97","#0b0f14",10):L("M25 95L135 25",M,16)+n_(8,i=>L(`M${37+i*12} ${80-i*7.6}l8 12`,"#0b0f14",2))],
 [/Pump|Valve|Thruster/i,n=>/Thruster/.test(n)?C(95,60,36,"#2a3344")+R(20,45,42,30,M)+n_(3,i=>`<ellipse transform="rotate(${i*120} 95 60)" cx="95" cy="43" rx="9" ry="17" fill="${O}"/>`):R(45,45,60,55,"#2a3344",10)+R(60,20,30,25,O)+L("M45 65H15M105 65h40",M,12)],
 [/Speaker|Buzzer/i,()=>C(80,60,44,"#222a35")+C(80,60,30,"#3a475e")+C(80,60,11,O)],
 [/Hub|Adapter|Reader/i,()=>R(30,45,100,36,"#2a3344",8)+n_(4,i=>R(40+i*22,56,16,9,"#0b0f14",1))+L("M30 63H8",O,5)],
 [/Sterilizer/i,()=>R(25,35,110,65,"#e8ecf2",14)+R(40,50,80,35,"#4b2c8f")+L("M55 68h50","#b69cff",7)],
 [/Kit/i,()=>R(25,42,110,66,"#2a3344")+R(20,28,120,18,O)+R(65,28,30,80,"#cfd8e3",0)],
 [/./,()=>R(32,30,96,60,T)+R(60,46,40,28,"#1a1f28")+pins(45,90,7,12,16)+C(45,43,4,O)]
];
function art(p){const src=PHOTOS[p.n];return src?`<img class="pimg" src="${src}" alt="${esc(p.n)}" loading="lazy">`:`<svg class="pimg" viewBox="0 0 160 120" role="img" aria-label="Illustration of ${esc(p.n)}">${SHAPES.find(x=>x[0].test(p.n))[1](p.n)}</svg>`}
function card(p){const l=[...live(p)].sort((x,y)=>x[1]-y[1]);return `<article class="card">${art(p)}<span class="cat">${p.c}</span><a class="title" href="product.html?id=${p.id}">${p.n}</a>
${l.length?`<span class="avail">● In stock at ${l.length} ${l.length>1?"stores":"store"}</span><span class="small">${l.slice(0,3).map(x=>STORES[x[0]].n).join(", ")}${l.length>3?" +"+(l.length-3)+" more":""}</span><span class="from">from ${fmt(l[0][1])}</span>`:`<span class="small">Check price in stores</span>`}</article>`}
function fx(){
 if(!window.gsap||calm)return;
 if(window.ScrollTrigger)ScrollTrigger.getAll().forEach(t=>t.kill());
 const h1=app.querySelector(".hero h1");
 if(h1){gsap.from(h1.querySelectorAll(".l>span"),{yPercent:110,duration:.9,stagger:.12,ease:"power3.out"});
  gsap.from(".hero .eyebrow,.hero .lead,.hero .search,.hero .stat",{opacity:0,y:14,duration:.6,delay:.5,stagger:.1});
  gsap.from(".hero .bot",{opacity:0,y:30,duration:1.1,ease:"power2.out"});bot()}
 if(window.ScrollTrigger)app.querySelectorAll(".stack .pl").forEach((p,i)=>gsap.from(p,{y:(1-i)*130,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:".stack",start:"top 85%",once:true}}));
 app.querySelectorAll("[data-n]").forEach(e=>{const o={v:0};gsap.to(o,{v:+e.dataset.n,duration:1.8,delay:.5,ease:"power2.out",onUpdate:()=>{e.textContent=Math.round(o.v)}})});
 const mt=app.querySelector(".mt");if(mt)gsap.to(mt,{xPercent:-50,duration:40,ease:"none",repeat:-1});
 if(window.ScrollTrigger){gsap.set(".tile,.card,.lcard",{opacity:0});
  ScrollTrigger.batch(".tile,.card,.lcard",{start:"top 94%",once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.5,stagger:.05,overwrite:true,startAt:{y:22}})});
  app.querySelectorAll(".ghead").forEach(g=>gsap.from(g,{scrollTrigger:{trigger:g,start:"top 92%",once:true},clipPath:"inset(0 100% 0 0)",duration:.7,ease:"power2.out"}))}
 app.querySelectorAll(".btn").forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})};b.onmouseleave=()=>gsap.to(b,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"})});
}
app.addEventListener("pointermove",e=>{const t=e.target.closest(".tile,.card,.lcard");if(t){const r=t.getBoundingClientRect();t.style.setProperty("--mx",e.clientX-r.left+"px");t.style.setProperty("--my",e.clientY-r.top+"px")}});
