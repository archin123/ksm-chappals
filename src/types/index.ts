export type PaymentStatus = 
  | 'Payment Pending' 
  | 'Payment Confirmation Pending' 
  | 'Payment Confirmed' 
  | 'Payment Failed' 
  | 'Payment Refunded';

export type OrderStatus = 
  | 'Pending' 
  | 'Confirmed' 
  | 'Packed' 
  | 'Shipped' 
  | 'Delivered' 
  | 'Cancelled';

export type WholesaleStatus = 'New' | 'Contacted' | 'Completed' | 'Closed';

export type CategoryGroup = 
  | 'men' 
  | 'women' 
  | 'kids' 
  | 'shoes' 
  | 'bags' 
  | 'accessories' 
  | 'rainwear'
  | 'other';

export interface Category {
  id: string;
  name: string;
  slug: string;
  section: 'footwear' | 'other';
  group: CategoryGroup;
  is_slipper: boolean; // retail slipper offer applies strictly to slippers
  is_active: boolean;
  order_index: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  category_name?: string;
  description: string;
  retail_price: number;
  wholesale_price: number;
  retail_discount: number; // percentage (0-15 for slippers, 0-100 for other)
  stock_quantity: number;
  stock_status: 'in_stock' | 'out_of_stock';
  is_featured: boolean;
  is_hidden: boolean;
  sizes: string[];
  colours: string[];
  images: string[];
  comfort_type?: string;
  rating?: number;
  reviews_count?: number;
  wholesale_carton_size?: number;
  wholesale_carton_price?: number;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  product: Product;
  quantity: number;
  size?: string;
  colour?: string;
  unit_price: number;
  original_unit_price: number;
  discount_amount: number;
  total_price: number;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  is_default?: boolean;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  size?: string;
  colour?: string;
  unit_price: number;
  original_price: number;
  image?: string;
}

export interface ProductReview {
  id: string;
  product_id: string;
  customer_name: string;
  rating: number; // 1 to 5
  comment: string;
  created_at: string;
  is_verified_buyer: boolean;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  retail_discount: number;
  delivery_charge: number | null; // null if unconfirmed
  total: number;
  payment_method: 'UPI';
  upi_id: string;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  created_at: string;
  notes?: string;
  courier_name?: string;
  tracking_number?: string;
  tracking_url?: string;
  utr_number?: string;
  delivery_type?: 'pollachi_local' | 'tamil_nadu' | 'pan_india';
}

export interface DeliveryRule {
  id: string;
  pincode_or_zone: string;
  delivery_charge: number;
  min_order_amount: number | null;
  is_active: boolean;
  notes?: string;
}

export interface WholesaleEnquiry {
  id: string;
  name: string;
  business_name: string;
  phone: string;
  whatsapp: string;
  location: string;
  products_interested: string;
  approximate_quantity: string;
  message: string;
  status: WholesaleStatus;
  created_at: string;
}

export interface SlipperOfferSettings {
  discount_percentage: number; // 0, 5, 10, 15 strictly <= 15
  is_active: boolean;
  title: string;
  subtitle: string;
}

export interface SiteSettings {
  business_name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  upi_id: string;
  google_maps_url: string;
  google_maps_embed?: string;
  description: string;
  address_display: string;
}

export interface CustomerProfile {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'customer' | 'admin';
  addresses: Address[];
}
