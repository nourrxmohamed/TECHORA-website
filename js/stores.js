// Stores page — retailer directory from egypt_hardware_shops.csv
function stores(){
 const entries=Object.entries(STORES);
 const directory=entries.filter(([k,s])=>s.dc);
 const card=([k,s])=>`<article class="card"><h3>${esc(s.n)}</h3><span class="cat">${s.dc==="arduino"?"Arduino / electronics":s.dc==="gpu"?"GPU / PC hardware":"Retailer"}</span><p class="small">${esc(s.d)}</p><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">Visit ${esc(s.n)} ↗</a></article>`;
 return `<section>
 <h2>Egypt hardware stores</h2>
 <div class="bar">
   <input id="storeq" type="search" placeholder="Search stores..." aria-label="Search stores">
   <select id="storecat" aria-label="Filter stores by category">
     <option value="all">All categories</option>
     <option value="arduino">Arduino / electronics</option>
     <option value="gpu">GPU / PC hardware</option>
   </select>
 </div>
 <p class="small" id="storecount">${directory.length} stores listed</p>
 <div class="grid" id="storegrid">${directory.map(card).join("")}</div>
 <h2>Other marketplaces</h2>
 <div class="grid">${entries.filter(([k,s])=>!s.dc).map(card).join("")}</div>
 </section>`;
}
app.innerHTML=stores();
const storeInput=document.getElementById("storeq");
const storeCategory=document.getElementById("storecat");
function renderStoreDirectory(){
 const q=storeInput.value.trim().toLowerCase();
 const category=storeCategory.value;
 const filtered=Object.entries(STORES).filter(([k,s])=>s.dc && (category==="all"||s.dc===category) && s.n.toLowerCase().includes(q));
 document.getElementById("storegrid").innerHTML=filtered.length?filtered.map(([k,s])=>`<article class="card"><h3>${esc(s.n)}</h3><span class="cat">${s.dc==="arduino"?"Arduino / electronics":"GPU / PC hardware"}</span><p class="small">${esc(s.d)}</p><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">Visit ${esc(s.n)} ↗</a></article>`).join(""):`<div class="empty">No stores match your search.</div>`;
 document.getElementById("storecount").textContent=`${filtered.length} of ${Object.values(STORES).filter(s=>s.dc).length} stores`;
}
storeInput.addEventListener("input",renderStoreDirectory);
storeCategory.addEventListener("change",renderStoreDirectory);
