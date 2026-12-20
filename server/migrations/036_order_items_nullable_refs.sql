-- Allow NULL product_id and sku_id on order_items for packages, memberships, and veggie boxes
ALTER TABLE order_items ALTER COLUMN product_id DROP NOT NULL;
ALTER TABLE order_items ALTER COLUMN sku_id DROP NOT NULL;
