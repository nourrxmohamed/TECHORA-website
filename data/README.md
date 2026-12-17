# TECHORA product database

This is a normalized starter database for the TECHORA static website.

## Files
- `products.json` / `products.csv`: product master catalogue (no made-up prices).
- `offers.json` / `offers.csv`: retailer offers only where a retailer product URL and observed price already exist in the project.
- `techora.sqlite`: SQLite database with `stores`, `products`, and `offers`.
- `schema.sql`: portable SQLite schema.
- `sources.json`: public-source registry and reuse notes.

## Important truth-in-data rules
- A catalogue record is not an offer. A product without an offer has no displayed price.
- Do not infer stock from a product being present on a retailer site.
- Offers include a source URL and a last-checked date; re-check before displaying them as current.
- Publicly viewable does not mean public-domain or freely redistributable. Borda's page states CC BY 4.0; retain attribution and verify the licence applies to the exact data being reused. Other comparison sites are listed as discovery sources only and are not bulk-copied.
- The CSV originally supplied by the user contains retailer names/categories/URLs, not products or prices.

## Website integration
The website now loads `data/products.json` and `data/offers.json` through `js/database.js` on all pages. The loader maps sourced offers onto the existing product-card model; products with no offer remain catalogue-only and do not get invented prices. GitHub Pages can serve these JSON files, but cannot run SQLite or a server-side API. The SQLite file is included for local querying and future backend migration.

## SQLite queries
```sql
-- Products without offers (catalogue-only)
SELECT p.name, p.category
FROM products p
LEFT JOIN offers o ON o.product_id = p.product_id
WHERE o.offer_id IS NULL;

-- Lowest recorded offer (not necessarily current)
SELECT p.name, s.name AS store, o.price_egp, o.last_checked, o.product_url
FROM offers o
JOIN products p ON p.product_id = o.product_id
JOIN stores s ON s.store_code = o.store_code
ORDER BY p.name, o.price_egp;
```

## Public source candidates
- Borda: https://walkthru.earth/borda/
- ElectronicsEgypt: https://electronicsegypt.com/
- CompuParts: https://www.compuparts.cc/
- Qarenly: https://qarenly.com/en/eg-pc

Do not scrape or republish another site's catalogue unless its licence, terms, robots policy, or written permission permits it. Prefer official retailer feeds, downloadable datasets with explicit licences, or direct retailer permission.
