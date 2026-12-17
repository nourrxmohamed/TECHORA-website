// TECHORA normalized JSON database loader (works on Vite and GitHub Pages).
// The static site uses JSON files; SQLite is for local analysis/import workflows.
(async function loadTechoraDatabase(){
  try {
    const [productResponse, offerResponse] = await Promise.all([
      fetch("data/products.json"),
      fetch("data/offers.json")
    ]);
    if (!productResponse.ok || !offerResponse.ok) throw new Error("Could not load TECHORA database JSON.");
    const products = await productResponse.json();
    const offers = await offerResponse.json();
    const offersByName = new Map();
    const nameById = new Map(products.map(p => [p.product_id, p.name]));
    for (const offer of offers) {
      const name = nameById.get(offer.product_id);
      if (!name) continue;
      if (!offersByName.has(name)) offersByName.set(name, []);
      offersByName.get(name).push([
        offer.store_code,
        offer.price_egp,
        offer.availability,
        offer.product_url
      ]);
    }
    // P is the existing product-card model in js/data.js.
    // Only sourced offers from offers.json are assigned; catalogue-only products stay price-free.
    for (const product of P) product.o = offersByName.get(product.n) || [];
    window.TECHORA_DATABASE = { products, offers };
    window.dispatchEvent(new CustomEvent("techora:database-ready"));
  } catch (error) {
    console.warn("TECHORA database JSON not loaded; using bundled catalogue fallback.", error);
  }
})();
