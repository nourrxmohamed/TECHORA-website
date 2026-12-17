# TECHORA — reference-matched build

This project preserves the visual design and page structure of the supplied `techoranour.zip` reference. It remains a lightweight multi-page HTML/CSS/JavaScript website.

## Included libraries
- **GSAP + ScrollTrigger** are loaded on the reference pages and power the robot's articulated animation and scroll effects.
- **Lenis** is loaded for smooth scrolling and synchronized with the GSAP ticker in `js/common.js`.
- **React Bits** is a React component collection, not a standalone browser script. This site is currently vanilla JavaScript, so React Bits components cannot be dropped in directly without migrating the relevant UI to React. The current visual and motion language is kept consistent with the supplied reference; a React migration can be done as a separate step if you want actual React Bits components.

## Pages
- `index.html` — animated landing page
- `browse.html` — category browsing, search, filtering and sorting
- `product.html` — product detail and store offers
- `stores.html` — retailer directory
- `about.html` — about and suggestions

## Retailers
Amazon Egypt, noon Egypt, Jumia Egypt, Makers Electronics, RAM Electronics, Most Electronics and Micro Ohm Electronics. Product prices and availability are prototype data; verify on the retailer's product page before purchasing.

## Run locally
Open `index.html` in a browser, or run a local static server from this folder, e.g. `python -m http.server 8000`, then visit `http://localhost:8000`.


## Egypt hardware retailer dataset
`js/data.js` now includes the 33 retailer records supplied in `egypt_hardware_shops.csv` (with existing TECHORA retailer entries matched rather than duplicated). The Stores page includes a searchable directory and category filter for `arduino` and `gpu` listings.

**Important data limitation:** the CSV contains only retailer name, category, and website URL. It does not contain product listings, live inventory, prices, or stock status. TECHORA therefore links visitors to each retailer's website; it does not claim these are live product offers. Product-level comparison requires a separate product/price feed or retailer integrations.


## Normalized product database
See `data/` for the SQLite database, JSON/CSV exports, schema, and source registry. Product catalogue entries are separate from retailer offers; products without verified offers are not assigned prices. See `data/README.md` for import rules and limitations.


## Multi-store price comparison
Product pages now sort all recorded product-level offers by EGP price and highlight the lowest recorded offer. Stores without a verified offer for that exact product appear as retailer search links, clearly distinguished from confirmed prices and stock. The current starter offers were manually observed at Makers Electronics only; the website does not invent prices or stock for other stores. Add further records to `data/offers.json` (and keep product/store IDs and source URLs) to populate multi-store comparisons. The lowest-price label is calculated automatically from all valid offers for that product.
