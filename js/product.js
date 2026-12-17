// Product page — compare every recorded store offer and identify the lowest price.
function product(id){
 const p=P.find(x=>x.id===id);
 if(!p)return `<section class="empty">Product not found. <a href="browse.html">Back to Browse</a></section>`;
 const offers=(p.o||[]).filter(r=>Number.isFinite(Number(r[1])) && Number(r[1])>=0)
   .map(r=>({code:r[0],price:Number(r[1]),status:r[2]||"unk",url:r[3]||SEARCH[r[0]]+encodeURIComponent(p.n)}))
   .sort((a,b)=>a.price-b.price);
 const cheapest=offers.length?offers[0].price:null;
 const storeRows=offers.map((o,i)=>`<tr class="${o.price===cheapest?"best-offer":""}">
   <td class="st">${esc(STORES[o.code]?.n||o.code)}${o.price===cheapest?` <span class="best-tag">LOWEST PRICE</span>`:""}</td>
   <td class="${ST[o.status]?.[1]||""}">${ST[o.status]?.[0]||"Not confirmed"}</td>
   <td><strong>${fmt(o.price)}</strong></td>
   <td><a class="pill sm" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">View offer ↗</a></td>
 </tr>`).join("");
 const comparedCodes=new Set(offers.map(o=>o.code));
 const otherStores=Object.entries(STORES).filter(([code])=>SEARCH[code]&&!comparedCodes.has(code));
 return `<section><p><a href="browse.html">‹ All products</a></p><span class="cat">${esc(p.c)}</span><h2>${esc(p.n)}</h2>
 <div class="hero-img">${art(p)}</div>
 <h3>Compare prices across stores</h3>
 ${offers.length?`
 <p class="small">${offers.length} recorded ${offers.length===1?"offer":"offers"} · sorted from lowest to highest price.</p>
 ${offers.length>1?`<p class="price-winner"><strong>Lowest recorded price: ${fmt(cheapest)} at ${esc(STORES[offers[0].code]?.n||offers[0].code)}</strong></p>`:`<p class="small">Only one verified price is currently recorded. A lowest-price comparison needs offers from at least two stores.</p>`}
 <div class="tablewrap"><table><thead><tr><th>Store</th><th>Availability</th><th>Price</th><th>Product</th></tr></thead><tbody>${storeRows}</tbody></table></div>
 <p class="small">Prices and availability are only as current as their recorded source and check date. Confirm on the retailer's product page before purchasing.</p>`:
 `<p>No verified retailer prices are currently recorded for this product. Use the store search links below to check current listings.</p>`}
 <h3>Check this product at other stores</h3>
 <p class="small">These links search each retailer for this product. They are not confirmed offers and do not imply stock availability.</p>
 <div class="chips">${otherStores.map(([k,x])=>`<a class="chip" href="${esc(SEARCH[k]+encodeURIComponent(p.n))}" target="_blank" rel="noopener noreferrer">${esc(x.n)} · Search ↗</a>`).join("")}</div>
 </section>`;
}
app.innerHTML=product(new URLSearchParams(location.search).get("id"));
window.addEventListener("techora:database-ready",()=>{app.innerHTML=product(new URLSearchParams(location.search).get("id"));});
