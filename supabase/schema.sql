-- ==============================================================================
-- KSM CHAPPALS - SUPABASE DATABASE SCHEMA
-- "Pollachi's Trusted Footwear Shop" (25 Years of Trust & Quality)
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROFILES TABLE (Linked with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  phone TEXT,
  email TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY DEFAULT ('cat-' || uuid_generate_v4()::text),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  section TEXT NOT NULL CHECK (section IN ('footwear', 'other')),
  "group" TEXT NOT NULL CHECK ("group" IN ('men', 'women', 'kids', 'shoes', 'bags', 'accessories', 'rainwear', 'other')),
  is_slipper BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY DEFAULT ('prod-' || uuid_generate_v4()::text),
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  category_id TEXT REFERENCES public.categories(id) ON DELETE RESTRICT,
  description TEXT,
  retail_price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  wholesale_price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  retail_discount NUMERIC(5, 2) NOT NULL DEFAULT 0, -- max 15 for slippers enforced by trigger/constraint
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  stock_status TEXT NOT NULL DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock', 'out_of_stock')),
  is_featured BOOLEAN DEFAULT FALSE,
  is_hidden BOOLEAN DEFAULT FALSE,
  sizes TEXT[] DEFAULT '{}',
  colours TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Constraint: Slipper discount cannot exceed 15%
CREATE OR REPLACE FUNCTION public.check_slipper_discount()
RETURNS TRIGGER AS $$
DECLARE
  v_is_slipper BOOLEAN;
BEGIN
  SELECT is_slipper INTO v_is_slipper FROM public.categories WHERE id = NEW.category_id;
  IF v_is_slipper IS TRUE AND NEW.retail_discount > 15 THEN
    RAISE EXCEPTION 'Slipper discount cannot exceed 15 percent';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_check_slipper_discount ON public.products;
CREATE TRIGGER trg_check_slipper_discount
BEFORE INSERT OR UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.check_slipper_discount();

-- 5. PRODUCT IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PRODUCT VARIANTS TABLE
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
  size TEXT,
  colour TEXT,
  stock_quantity INTEGER DEFAULT 0,
  sku TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. CUSTOMER ADDRESSES TABLE
CREATE TABLE IF NOT EXISTS public.addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address_line TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. CART ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  size TEXT,
  colour TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0,
  retail_discount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  delivery_charge NUMERIC(10, 2), -- null if delivery charge is to be confirmed
  total NUMERIC(10, 2) NOT NULL DEFAULT 0,
  payment_method TEXT NOT NULL DEFAULT 'UPI',
  upi_id TEXT NOT NULL DEFAULT '9791349295@upi',
  payment_status TEXT NOT NULL DEFAULT 'Payment Pending' CHECK (
    payment_status IN (
      'Payment Pending',
      'Payment Confirmation Pending',
      'Payment Confirmed',
      'Payment Failed',
      'Payment Refunded'
    )
  ),
  order_status TEXT NOT NULL DEFAULT 'Pending' CHECK (
    order_status IN (
      'Pending',
      'Confirmed',
      'Packed',
      'Shipped',
      'Delivered',
      'Cancelled'
    )
  ),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id TEXT REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  size TEXT,
  colour TEXT,
  unit_price NUMERIC(10, 2) NOT NULL,
  original_price NUMERIC(10, 2) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. WHOLESALE ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.wholesale_enquiries (
  id TEXT PRIMARY KEY DEFAULT ('whl-' || uuid_generate_v4()::text),
  name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  location TEXT NOT NULL,
  products_interested TEXT NOT NULL,
  approximate_quantity TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Completed', 'Closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. DELIVERY RULES TABLE
CREATE TABLE IF NOT EXISTS public.delivery_rules (
  id TEXT PRIMARY KEY DEFAULT ('rule-' || uuid_generate_v4()::text),
  pincode_or_zone TEXT NOT NULL,
  delivery_charge NUMERIC(10, 2) NOT NULL DEFAULT 0,
  min_order_amount NUMERIC(10, 2),
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. SITE SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'primary',
  business_name TEXT NOT NULL DEFAULT 'KSM Chappals',
  tagline TEXT NOT NULL DEFAULT 'Pollachi''s Trusted Footwear Shop',
  phone TEXT NOT NULL DEFAULT '9791349295',
  whatsapp TEXT NOT NULL DEFAULT '9791349295',
  instagram TEXT NOT NULL DEFAULT '@ksmchappals',
  upi_id TEXT NOT NULL DEFAULT '9791349295@upi',
  google_maps_url TEXT NOT NULL DEFAULT 'https://maps.google.com/?q=KSM+Chappals+Pollachi',
  google_maps_embed TEXT,
  description TEXT NOT NULL DEFAULT 'Pollachi''s trusted footwear shop with 25 years of quality footwear and everyday essentials for the whole family.',
  address_display TEXT NOT NULL DEFAULT 'KSM Chappals, Pollachi, Tamil Nadu, India',
  slipper_discount_percentage NUMERIC(5, 2) NOT NULL DEFAULT 15 CHECK (slipper_discount_percentage <= 15),
  slipper_discount_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wholesale_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Categories & Products & Delivery Rules: Public read access
CREATE POLICY "Public can view active categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public can view visible products" ON public.products FOR SELECT USING (is_hidden = false OR auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Public can view product images" ON public.product_images FOR SELECT USING (true);
CREATE POLICY "Public can view delivery rules" ON public.delivery_rules FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view site settings" ON public.site_settings FOR SELECT USING (true);

-- Customer access policies
CREATE POLICY "Users can manage own profile" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own addresses" ON public.addresses FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own cart" ON public.cart_items FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id OR auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Customers can create orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Customers can view their order items" ON public.order_items FOR SELECT USING (
  order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid()) OR auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
);
CREATE POLICY "Anyone can submit wholesale enquiries" ON public.wholesale_enquiries FOR INSERT WITH CHECK (true);

-- Admin full access
CREATE POLICY "Admins have full access to categories" ON public.categories FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to products" ON public.products FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to images" ON public.product_images FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to orders" ON public.orders FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to wholesale enquiries" ON public.wholesale_enquiries FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to delivery rules" ON public.delivery_rules FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
CREATE POLICY "Admins have full access to site settings" ON public.site_settings FOR ALL USING (auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin'));
