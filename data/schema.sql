PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS stores (
 store_code TEXT PRIMARY KEY, name TEXT NOT NULL, website TEXT NOT NULL, source_type TEXT NOT NULL DEFAULT 'retailer'
);
CREATE TABLE IF NOT EXISTS products (
 product_id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, product_group TEXT NOT NULL,
 brand TEXT, model TEXT, currency TEXT NOT NULL DEFAULT 'EGP',
 catalog_source TEXT NOT NULL, catalog_status TEXT NOT NULL DEFAULT 'catalogue_only',
 image_url TEXT, specifications_json TEXT NOT NULL DEFAULT '{}'
);
CREATE TABLE IF NOT EXISTS offers (
 offer_id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(product_id),
 store_code TEXT NOT NULL REFERENCES stores(store_code), price_egp REAL,
 availability TEXT NOT NULL DEFAULT 'unknown', product_url TEXT NOT NULL,
 source_type TEXT NOT NULL, source_url TEXT NOT NULL, last_checked TEXT,
 CHECK(price_egp IS NULL OR price_egp >= 0)
);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_offers_product ON offers(product_id);
CREATE INDEX IF NOT EXISTS idx_offers_store ON offers(store_code);
