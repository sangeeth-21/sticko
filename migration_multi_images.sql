CREATE TABLE IF NOT EXISTS product_images (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  image_key TEXT NOT NULL,
  is_main BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Migrate existing product image keys into the new table
-- Using a simple concatenation for unique IDs in the migration
INSERT INTO product_images (id, product_id, image_key, is_main)
SELECT 'migrated-' || id || '-' || hex(randomblob(4)), id, image_key, 1
FROM products
WHERE image_key IS NOT NULL AND image_key != '';
