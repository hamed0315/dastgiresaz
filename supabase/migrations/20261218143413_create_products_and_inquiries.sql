/*
# Create products and wholesale_inquiries tables for Dastgiresaz store

1. New Tables
- `products` — retail products (fabric pot holders / oven mitts).
  - `id` (uuid, primary key)
  - `name` (text, Persian product name)
  - `description` (text, short Persian description)
  - `price` (integer, Toman price)
  - `image_url` (text, product photo URL)
  - `badge` (text, nullable — small highlight like "new" / "popular")
  - `sort_order` (integer, display order)
  - `created_at` (timestamptz)
- `wholesale_inquiries` — wholesale order requests submitted from the contact form.
  - `id` (uuid, primary key)
  - `name` (text, customer name)
  - `phone` (text, contact phone)
  - `order_type` (text, 'retail' or 'wholesale')
  - `message` (text, message details)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on both tables.
- No sign-in exists in this app, so all policies target `anon, authenticated`.
- `products`: public read (intentionally shared catalog data), no public writes.
- `wholesale_inquiries`: public INSERT only (anyone can submit an order request); no public read/update/delete so submissions stay private.

3. Grants
- `products`: SELECT to anon + authenticated (Data API read access).
- `wholesale_inquiries`: INSERT to anon + authenticated (form submissions only).
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price integer NOT NULL,
  image_url text NOT NULL,
  badge text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wholesale_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  order_type text NOT NULL DEFAULT 'wholesale',
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE wholesale_inquiries ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT ON wholesale_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view products" ON products;
CREATE POLICY "Public can view products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can submit inquiries" ON wholesale_inquiries;
CREATE POLICY "Public can submit inquiries"
ON wholesale_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);