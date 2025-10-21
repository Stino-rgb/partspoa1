/*
  # E-commerce Database Schema for Parts POA

  ## Overview
  This migration creates a complete e-commerce database schema for an automotive parts marketplace.

  ## New Tables

  ### 1. categories
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Category name (e.g., "Body Parts", "Exterior Accessories")
  - `slug` (text, unique) - URL-friendly version of name
  - `description` (text, optional) - Category description
  - `image_url` (text, optional) - Category image
  - `parent_id` (uuid, optional) - For subcategories
  - `display_order` (integer) - Sorting order
  - `created_at` (timestamptz) - Creation timestamp

  ### 2. products
  - `id` (uuid, primary key) - Unique identifier
  - `category_id` (uuid, foreign key) - Links to categories
  - `name` (text) - Product name
  - `slug` (text, unique) - URL-friendly name
  - `description` (text) - Product description
  - `price` (decimal) - Product price
  - `compare_at_price` (decimal, optional) - Original price for discounts
  - `stock_quantity` (integer) - Available inventory
  - `condition` (text) - "new" or "used"
  - `sku` (text, unique, optional) - Stock keeping unit
  - `images` (jsonb) - Array of image URLs
  - `is_featured` (boolean) - Featured product flag
  - `is_hot_deal` (boolean) - Hot deal flag
  - `is_best_seller` (boolean) - Best seller flag
  - `rating` (decimal, optional) - Average rating
  - `review_count` (integer) - Number of reviews
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. users
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text, unique) - User email
  - `full_name` (text) - User's full name
  - `phone` (text, optional) - Phone number
  - `avatar_url` (text, optional) - Profile picture
  - `created_at` (timestamptz) - Registration date
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. cart_items
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - Links to users
  - `product_id` (uuid, foreign key) - Links to products
  - `quantity` (integer) - Item quantity
  - `created_at` (timestamptz) - Added to cart timestamp

  ### 5. wishlist
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - Links to users
  - `product_id` (uuid, foreign key) - Links to products
  - `created_at` (timestamptz) - Added to wishlist timestamp

  ### 6. reviews
  - `id` (uuid, primary key) - Unique identifier
  - `product_id` (uuid, foreign key) - Links to products
  - `user_id` (uuid, foreign key) - Links to users
  - `rating` (integer) - Rating 1-5
  - `comment` (text, optional) - Review text
  - `created_at` (timestamptz) - Review timestamp

  ### 7. orders
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - Links to users
  - `status` (text) - Order status
  - `total_amount` (decimal) - Order total
  - `shipping_address` (jsonb) - Shipping details
  - `created_at` (timestamptz) - Order date

  ## Security
  - RLS enabled on all tables
  - Policies for authenticated users to manage their own data
  - Public read access for products and categories
  - Restricted write access for user-specific tables

  ## Notes
  - All monetary values use decimal(10,2)
  - Timestamps use timestamptz for timezone awareness
  - JSONB used for flexible data structures (images, addresses)
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  image_url text,
  parent_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  price decimal(10,2) NOT NULL,
  compare_at_price decimal(10,2),
  stock_quantity integer DEFAULT 0,
  condition text DEFAULT 'new',
  sku text UNIQUE,
  images jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  is_hot_deal boolean DEFAULT false,
  is_best_seller boolean DEFAULT false,
  rating decimal(3,2),
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  quantity integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Create wishlist table
CREATE TABLE IF NOT EXISTS wishlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  status text DEFAULT 'pending',
  total_amount decimal(10,2) NOT NULL,
  shipping_address jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_products_hot_deal ON products(is_hot_deal) WHERE is_hot_deal = true;
CREATE INDEX IF NOT EXISTS idx_products_best_seller ON products(is_best_seller) WHERE is_best_seller = true;
CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policies for categories (public read)
CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  TO public
  USING (true);

-- Policies for products (public read)
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  TO public
  USING (true);

-- Policies for users
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Policies for cart_items
CREATE POLICY "Users can view own cart"
  ON cart_items FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert to own cart"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete from own cart"
  ON cart_items FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for wishlist
CREATE POLICY "Users can view own wishlist"
  ON wishlist FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add to own wishlist"
  ON wishlist FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove from own wishlist"
  ON wishlist FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for reviews (public read, authenticated write)
CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON reviews FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);