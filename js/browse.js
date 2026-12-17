// Browse page
function browse(){
 let list=P.filter(p=>(cat==="All"||p.c===cat||p.g===cat)&&p.n.toLowerCase().includes(q.toLowerCase()));
 if(onlyStock)list=list.filter(p=>live(p).length);
 const key=p=>best(p)?best(p)[1]:1e9;
 list.sort(sort==="stock"?(a,b)=>live(b).length-live(a).length||a.n.localeCompare(b.n):sort==="price"?(a,b)=>key(a)-key(b):sort==="high"?(a,b)=>(best(b)?best(b)[1]:0)-(best(a)?best(a)[1]:0):(a,b)=>a.n.localeCompare(b.n));
 const side=`<aside class="side" data-lenis-prevent><button class="cbtn" data-cat="All" aria-pressed="${cat==="All"}">All products <span>${P.length}</span></button>${G.map(g=>`<details style="--g:${g[2]}"${cat===g[0]||g[4].some(c=>c[0]===cat)?" open":""}><summary>${g[0]} <span>${cnt(g[0])}</span></summary><button class="cbtn" data-cat="${g[0]}" aria-pressed="${cat===g[0]}">All in ${g[0]}</button>${g[4].map(c=>`<button class="cbtn" data-cat="${c[0]}" aria-pressed="${cat===c[0]}">${c[0]} <span>${cnt(c[0])}</span></button>`).join("")}</details>`).join("")}</aside>`;
 return `<section><h2>${cat==="All"?"Browse components":esc(cat)}</h2><div class="browse">${side}<div>
 <div class="bar"><input id="bq" type="search" value="${esc(q)}" placeholder="Search products" aria-label="Search products">
 <select id="bs" aria-label="Sort"><option value="stock"${sort==="stock"?" selected":""}>Most available</option><option value="price"${sort==="price"?" selected":""}>Lowest price</option><option value="high"${sort==="high"?" selected":""}>Highest price</option><option value="name"${sort==="name"?" selected":""}>Name A–Z</option></select>
 <label><input type="checkbox" id="bi"${onlyStock?" checked":""}> Only in stock</label></div>
 <p class="small">${list.length} products</p>
 ${list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="empty">No products match. Clear the search or pick another category.</div>`}</div></div></section>`}

// read the search word and category from the address
const params = new URLSearchParams(location.search);
q = params.get("q") || "";
cat = params.get("cat") || "All";

// draw the page again when the visitor searches, sorts or filters
function show() {
  const active = document.activeElement.id;
  app.innerHTML = browse();
  document.getElementById("bq").oninput = e => { q = e.target.value; show(); };
  document.getElementById("bs").onchange = e => { sort = e.target.value; show(); };
  document.getElementById("bi").onchange = e => { onlyStock = e.target.checked; show(); };
  document.querySelectorAll(".cbtn").forEach(b => b.onclick = () => { cat = b.dataset.cat; show(); window.scrollTo(0, 0); });
  const box = document.getElementById(active);
  if (box) { box.focus(); if (box.type === "search") box.setSelectionRange(box.value.length, box.value.length); }
}
show();
window.addEventListener("techora:database-ready", show);
fx();
