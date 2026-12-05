'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Product,
  Category,
  CartItem,
  Order,
  DeliveryRule,
  WholesaleEnquiry,
  SlipperOfferSettings,
  SiteSettings,
  CustomerProfile,
  PaymentStatus,
  OrderStatus,
  WholesaleStatus,
} from '@/types';
import {
  INITIAL_CATEGORIES,
  INITIAL_DELIVERY_RULES,
  INITIAL_SITE_SETTINGS,
  INITIAL_SLIPPER_OFFER,
} from '@/data/initialData';

interface StoreContextType {
  // Categories
  categories: Category[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => { success: boolean; message?: string };
  toggleCategoryStatus: (id: string) => void;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => { success: boolean; error?: string };
  updateProduct: (id: string, updates: Partial<Product>) => { success: boolean; error?: string };
  deleteProduct: (id: string) => void;
  toggleProductStock: (id: string) => void;
  toggleProductHidden: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;

  // Slipper Offer
  slipperOffer: SlipperOfferSettings;
  updateSlipperOffer: (discount: number, isActive: boolean) => { success: boolean; error?: string };

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, size?: string, colour?: string) => { success: boolean; message: string };
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  updateCartItemVariant: (cartItemId: string, size?: string, colour?: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartTotalCount: number;

  // Delivery
  deliveryRules: DeliveryRule[];
  addDeliveryRule: (rule: Omit<DeliveryRule, 'id'>) => void;
  updateDeliveryRule: (id: string, updates: Partial<DeliveryRule>) => void;
  deleteDeliveryRule: (id: string) => void;
  calculateDeliveryCharge: (pincode: string, state: string, subtotal: number) => { charge: number | null; ruleApplied?: string };

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'order_number' | 'created_at'>) => Order;
  getOrderById: (id: string) => Order | undefined;
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderTracking: (orderId: string, courierName: string, trackingNumber: string, trackingUrl?: string) => void;
  updateOrderUtr: (orderId: string, utr: string) => void;

  // Wholesale Enquiries
  wholesaleEnquiries: WholesaleEnquiry[];
  submitWholesaleEnquiry: (enquiry: Omit<WholesaleEnquiry, 'id' | 'created_at' | 'status'>) => void;
  updateWholesaleStatus: (id: string, status: WholesaleStatus) => void;

  // Site Settings
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;

  // Auth / Customer Profile
  currentUser: CustomerProfile | null;
  isAdminLoggedIn: boolean;
  loginAsCustomer: (name: string, email: string, phone: string) => void;
  logoutCustomer: () => void;
  loginAsAdmin: (password: string) => boolean;
  logoutAdmin: () => void;

  // WhatsApp Formatters
  generateProductWhatsAppUrl: (product: Product, size?: string, colour?: string, quantity?: number) => string;
  generateCartWhatsAppUrl: () => string;
  generateOrderWhatsAppUrl: (order: Order) => string;
  generateWholesaleWhatsAppUrl: (data?: Partial<WholesaleEnquiry>) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State Initialization
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<Product[]>([]);
  const [slipperOffer, setSlipperOffer] = useState<SlipperOfferSettings>(INITIAL_SLIPPER_OFFER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryRules, setDeliveryRules] = useState<DeliveryRule[]>(INITIAL_DELIVERY_RULES);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wholesaleEnquiries, setWholesaleEnquiries] = useState<WholesaleEnquiry[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);

  // Auth States
  const [currentUser, setCurrentUser] = useState<CustomerProfile | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const storedCategories = localStorage.getItem('ksm_categories');
      if (storedCategories) setCategories(JSON.parse(storedCategories));

      const storedProducts = localStorage.getItem('ksm_products');
      if (storedProducts) setProducts(JSON.parse(storedProducts));

      const storedOffer = localStorage.getItem('ksm_slipper_offer');
      if (storedOffer) setSlipperOffer(JSON.parse(storedOffer));

      const storedCart = localStorage.getItem('ksm_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedDelivery = localStorage.getItem('ksm_delivery_rules');
      if (storedDelivery) setDeliveryRules(JSON.parse(storedDelivery));

      const storedOrders = localStorage.getItem('ksm_orders');
      if (storedOrders) setOrders(JSON.parse(storedOrders));

      const storedEnquiries = localStorage.getItem('ksm_wholesale');
      if (storedEnquiries) setWholesaleEnquiries(JSON.parse(storedEnquiries));

      const storedSettings = localStorage.getItem('ksm_settings');
      if (storedSettings) setSiteSettings(JSON.parse(storedSettings));

      const storedUser = localStorage.getItem('ksm_user');
      if (storedUser) setCurrentUser(JSON.parse(storedUser));

      const storedAdmin = localStorage.getItem('ksm_admin_session');
      if (storedAdmin === 'true') setIsAdminLoggedIn(true);
    } catch (err) {
      console.error('Error loading store from localStorage:', err);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_categories', JSON.stringify(categories));
    } catch (e) {
      console.warn('Failed saving categories:', e);
    }
  }, [categories, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_products', JSON.stringify(products));
    } catch (e) {
      console.warn('Failed saving products:', e);
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_slipper_offer', JSON.stringify(slipperOffer));
    } catch (e) {
      console.warn('Failed saving offer:', e);
    }
  }, [slipperOffer, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('Failed saving cart:', e);
    }
  }, [cart, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_delivery_rules', JSON.stringify(deliveryRules));
    } catch (e) {
      console.warn('Failed saving delivery rules:', e);
    }
  }, [deliveryRules, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_orders', JSON.stringify(orders));
    } catch (e) {
      console.warn('Failed saving orders:', e);
    }
  }, [orders, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_wholesale', JSON.stringify(wholesaleEnquiries));
    } catch (e) {
      console.warn('Failed saving wholesale enquiries:', e);
    }
  }, [wholesaleEnquiries, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('ksm_settings', JSON.stringify(siteSettings));
    } catch (e) {
      console.warn('Failed saving site settings:', e);
    }
  }, [siteSettings, isLoaded]);

  // CATEGORY OPERATIONS
  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteCategory = (id: string) => {
    // Check if category has active products
    const hasProducts = products.some((p) => p.category_id === id);
    if (hasProducts) {
      return {
        success: false,
        message: 'Cannot delete category with existing products. Please reassign or delete the products first.',
      };
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    return { success: true };
  };

  const toggleCategoryStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
  };

  // PRODUCT OPERATIONS
  const addProduct = (productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
    // Slipper discount constraint: max 15%
    const cat = categories.find((c) => c.id === productData.category_id);
    if (cat?.is_slipper && productData.retail_discount > 15) {
      return {
        success: false,
        error: 'Slipper discount cannot exceed 15% as per store policy.',
      };
    }

    const now = new Date().toISOString();
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      created_at: now,
      updated_at: now,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return { success: true };
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const existing = products.find((p) => p.id === id);
    if (!existing) return { success: false, error: 'Product not found' };

    const catId = updates.category_id || existing.category_id;
    const cat = categories.find((c) => c.id === catId);
    const discount = updates.retail_discount !== undefined ? updates.retail_discount : existing.retail_discount;

    if (cat?.is_slipper && discount > 15) {
      return {
        success: false,
        error: 'Slipper discount cannot exceed 15% as per store policy.',
      };
    }

    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              updated_at: new Date().toISOString(),
            }
          : p
      )
    );
    return { success: true };
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Also remove from cart if present
    setCart((prev) => prev.filter((item) => item.product_id !== id));
  };

  const toggleProductStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              stock_status: p.stock_status === 'in_stock' ? 'out_of_stock' : 'in_stock',
              updated_at: new Date().toISOString(),
            }
          : p
      )
    );
  };

  const toggleProductHidden = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              is_hidden: !p.is_hidden,
              updated_at: new Date().toISOString(),
            }
          : p
      )
    );
  };

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id);
  };

  const getProductBySlug = (slug: string) => {
    return products.find((p) => p.slug === slug || p.id === slug);
  };

  // SLIPPER OFFER
  const updateSlipperOffer = (discount: number, isActive: boolean) => {
    if (discount > 15) {
      return {
        success: false,
        error: 'Store policy strictly limits slipper discount to a maximum of 15%.',
      };
    }
    setSlipperOffer({
      discount_percentage: discount,
      is_active: isActive,
      title: 'UP TO 15% OFF ON SLIPPERS',
      subtitle: 'Retail customers only.',
    });
    return { success: true };
  };

  // CART OPERATIONS
  const addToCart = (product: Product, quantity = 1, size?: string, colour?: string) => {
    if (product.stock_status === 'out_of_stock') {
      return { success: false, message: 'This item is currently out of stock.' };
    }

    if (quantity > product.stock_quantity) {
      return {
        success: false,
        message: `Only ${product.stock_quantity} item(s) available in stock.`,
      };
    }

    // Determine discount: if slipper and slipperOffer is active, apply offer percentage or product discount (max 15%)
    const cat = categories.find((c) => c.id === product.category_id);
    let effectiveDiscountPct = product.retail_discount || 0;
    if (cat?.is_slipper && slipperOffer.is_active) {
      effectiveDiscountPct = Math.min(15, Math.max(effectiveDiscountPct, slipperOffer.discount_percentage));
    }

    const unitPrice = Math.round(product.retail_price * (1 - effectiveDiscountPct / 100));
    const discountAmount = product.retail_price - unitPrice;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product_id === product.id &&
          item.size === size &&
          item.colour === colour
      );

      if (existingIndex > -1) {
        const existingItem = prev[existingIndex];
        const newQty = existingItem.quantity + quantity;
        if (newQty > product.stock_quantity) {
          return prev;
        }
        const updated = [...prev];
        updated[existingIndex] = {
          ...existingItem,
          quantity: newQty,
          total_price: newQty * unitPrice,
        };
        return updated;
      }

      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        product_id: product.id,
        product,
        quantity,
        size,
        colour,
        unit_price: unitPrice,
        original_unit_price: product.retail_price,
        discount_amount: discountAmount,
        total_price: unitPrice * quantity,
      };
      return [...prev, newItem];
    });

    return { success: true, message: `Added ${product.name} to cart.` };
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === cartItemId) {
          if (quantity > item.product.stock_quantity) return item;
          return {
            ...item,
            quantity,
            total_price: item.unit_price * quantity,
          };
        }
        return item;
      })
    );
  };

  const updateCartItemVariant = (cartItemId: string, size?: string, colour?: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === cartItemId
          ? {
              ...item,
              size: size !== undefined ? size : item.size,
              colour: colour !== undefined ? colour : item.colour,
            }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartSubtotal = cart.reduce((acc, item) => acc + item.original_unit_price * item.quantity, 0);
  const cartCurrentTotal = cart.reduce((acc, item) => acc + item.total_price, 0);
  const cartDiscount = cartSubtotal - cartCurrentTotal;
  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // DELIVERY CHARGES
  const addDeliveryRule = (rule: Omit<DeliveryRule, 'id'>) => {
    const newRule: DeliveryRule = {
      ...rule,
      id: `rule-${Date.now()}`,
    };
    setDeliveryRules((prev) => [...prev, newRule]);
  };

  const updateDeliveryRule = (id: string, updates: Partial<DeliveryRule>) => {
    setDeliveryRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  const deleteDeliveryRule = (id: string) => {
    setDeliveryRules((prev) => prev.filter((r) => r.id !== id));
  };

  const calculateDeliveryCharge = (pincode: string, state: string, subtotal: number) => {
    const cleanPin = (pincode || '').trim();
    const cleanState = (state || '').trim().toLowerCase();

    // Check matching active rules
    for (const rule of deliveryRules.filter((r) => r.is_active)) {
      const zone = rule.pincode_or_zone.toLowerCase();
      // Match Pollachi pincodes (642001 - 642007)
      if (zone.includes('pollachi') && (cleanPin.startsWith('64200') || cleanPin.startsWith('64201') || cleanPin.startsWith('6421'))) {
        if (rule.min_order_amount && subtotal >= rule.min_order_amount) {
          return { charge: 0, ruleApplied: `${rule.pincode_or_zone} (Free Delivery over ₹${rule.min_order_amount})` };
        }
        return { charge: rule.delivery_charge, ruleApplied: rule.pincode_or_zone };
      }
      // Match exact pincode
      if (zone.includes(cleanPin) && cleanPin.length >= 6) {
        if (rule.min_order_amount && subtotal >= rule.min_order_amount) {
          return { charge: 0, ruleApplied: `${rule.pincode_or_zone} (Free Delivery over ₹${rule.min_order_amount})` };
        }
        return { charge: rule.delivery_charge, ruleApplied: rule.pincode_or_zone };
      }
      // Match Tamil Nadu
      if (zone.includes('tamil nadu') && (cleanState.includes('tamil') || cleanPin.startsWith('6'))) {
        if (rule.min_order_amount && subtotal >= rule.min_order_amount) {
          return { charge: 0, ruleApplied: `${rule.pincode_or_zone} (Free Delivery over ₹${rule.min_order_amount})` };
        }
        return { charge: rule.delivery_charge, ruleApplied: rule.pincode_or_zone };
      }
      // Match Rest of India / Pan India
      if (zone.includes('rest of india') || zone.includes('pan-india') || zone.includes('india')) {
        if (rule.min_order_amount && subtotal >= rule.min_order_amount) {
          return { charge: 0, ruleApplied: `${rule.pincode_or_zone} (Free Delivery over ₹${rule.min_order_amount})` };
        }
        return { charge: rule.delivery_charge, ruleApplied: rule.pincode_or_zone };
      }
    }

    // Default fallback if no rules match
    return { charge: null, ruleApplied: undefined };
  };

  // ORDER OPERATIONS
  const createOrder = (orderData: Omit<Order, 'id' | 'order_number' | 'created_at'>) => {
    const timestamp = Date.now();
    const orderNumber = `KSM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${timestamp.toString().slice(-4)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${timestamp}`,
      order_number: orderNumber,
      created_at: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrderById = (id: string) => {
    return orders.find((o) => o.id === id || o.order_number === id);
  };

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, payment_status: status } : o))
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, order_status: status } : o))
    );
  };

  const updateOrderTracking = (orderId: string, courierName: string, trackingNumber: string, trackingUrl?: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              courier_name: courierName,
              tracking_number: trackingNumber,
              tracking_url: trackingUrl,
              order_status: 'Shipped',
            }
          : o
      )
    );
  };

  const updateOrderUtr = (orderId: string, utr: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              utr_number: utr,
              payment_status: 'Payment Confirmation Pending',
            }
          : o
      )
    );
  };

  // WHOLESALE ENQUIRIES
  const submitWholesaleEnquiry = (enquiry: Omit<WholesaleEnquiry, 'id' | 'created_at' | 'status'>) => {
    const newEnquiry: WholesaleEnquiry = {
      ...enquiry,
      id: `whl-${Date.now()}`,
      status: 'New',
      created_at: new Date().toISOString(),
    };
    setWholesaleEnquiries((prev) => [newEnquiry, ...prev]);
  };

  const updateWholesaleStatus = (id: string, status: WholesaleStatus) => {
    setWholesaleEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status } : e))
    );
  };

  // SITE SETTINGS
  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...settings }));
  };

  // AUTH
  const loginAsCustomer = (name: string, email: string, phone: string) => {
    const profile: CustomerProfile = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      role: 'customer',
      addresses: [],
    };
    setCurrentUser(profile);
    localStorage.setItem('ksm_user', JSON.stringify(profile));
  };

  const logoutCustomer = () => {
    setCurrentUser(null);
    localStorage.removeItem('ksm_user');
  };

  const loginAsAdmin = (password: string) => {
    if (password === 'admin123' || password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('ksm_admin_session', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('ksm_admin_session');
  };

  // WHATSAPP URL GENERATORS
  const generateProductWhatsAppUrl = (product: Product, size?: string, colour?: string, quantity = 1) => {
    const phone = siteSettings.whatsapp.replace(/\D/g, '');
    const fullPhone = phone.startsWith('91') ? phone : `91${phone}`;

    const cat = categories.find((c) => c.id === product.category_id);
    let effectiveDiscountPct = product.retail_discount || 0;
    if (cat?.is_slipper && slipperOffer.is_active) {
      effectiveDiscountPct = Math.min(15, Math.max(effectiveDiscountPct, slipperOffer.discount_percentage));
    }
    const unitPrice = Math.round(product.retail_price * (1 - effectiveDiscountPct / 100));

    const message = `Hello KSM Chappals,

I am interested in:

Product: ${product.name}
Size: ${size || (product.sizes.length ? product.sizes[0] : 'Standard')}
Colour: ${colour || (product.colours.length ? product.colours[0] : 'Standard')}
Quantity: ${quantity}
Price: ₹${unitPrice * quantity}

Please confirm availability.`;

    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  };

  const generateCartWhatsAppUrl = () => {
    const phone = siteSettings.whatsapp.replace(/\D/g, '');
    const fullPhone = phone.startsWith('91') ? phone : `91${phone}`;

    const itemsText = cart
      .map(
        (item) =>
          `- ${item.product.name} (Size: ${item.size || 'N/A'}, Colour: ${item.colour || 'N/A'}) x ${item.quantity} = ₹${item.total_price}`
      )
      .join('\n');

    const message = `Hello KSM Chappals,

I would like to order the following items from my cart:

${itemsText}

Subtotal: ₹${cartSubtotal}
Retail Discount: ₹${cartDiscount}
Total: ₹${cartSubtotal - cartDiscount}

Please confirm availability and delivery charges.`;

    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  };

  const generateOrderWhatsAppUrl = (order: Order) => {
    const phone = siteSettings.whatsapp.replace(/\D/g, '');
    const fullPhone = phone.startsWith('91') ? phone : `91${phone}`;

    const itemsText = order.items
      .map(
        (item) =>
          `- ${item.product_name} (Size: ${item.size || 'N/A'}, Colour: ${item.colour || 'N/A'}) x ${item.quantity} - ₹${item.unit_price * item.quantity}`
      )
      .join('\n');

    const deliveryText = order.delivery_charge !== null ? `₹${order.delivery_charge}` : 'To be confirmed by KSM Chappals';

    const message = `Hello KSM Chappals,

Here are my order details:

Order ID: ${order.order_number}
Customer Name: ${order.customer_name}
Phone: ${order.phone}

Items:
${itemsText}

Subtotal: ₹${order.subtotal}
Retail Discount: ₹${order.retail_discount}
Delivery Charge: ${deliveryText}
Total: ₹${order.total}

Delivery Address:
${order.address}, ${order.city}, ${order.state} - ${order.pincode}

Payment Status: ${order.payment_status}
Order Status: ${order.order_status}`;

    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  };

  const generateWholesaleWhatsAppUrl = (data?: Partial<WholesaleEnquiry>) => {
    const phone = siteSettings.whatsapp.replace(/\D/g, '');
    const fullPhone = phone.startsWith('91') ? phone : `91${phone}`;

    const message = `Hello KSM Chappals,

I am interested in Wholesale Footwear & Accessories.
${data?.name ? `\nName: ${data.name}` : ''}
${data?.business_name ? `\nBusiness: ${data.business_name}` : ''}
${data?.location ? `\nLocation: ${data.location}` : ''}
${data?.products_interested ? `\nProducts: ${data.products_interested}` : ''}
${data?.approximate_quantity ? `\nQuantity: ${data.approximate_quantity}` : ''}

Please share your wholesale catalog, pricing, and availability.`;

    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        toggleCategoryStatus,

        products,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductStock,
        toggleProductHidden,
        getProductById,
        getProductBySlug,

        slipperOffer,
        updateSlipperOffer,

        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartItemVariant,
        clearCart,
        cartSubtotal,
        cartDiscount,
        cartTotalCount,

        deliveryRules,
        addDeliveryRule,
        updateDeliveryRule,
        deleteDeliveryRule,
        calculateDeliveryCharge,

        orders,
        createOrder,
        getOrderById,
        updatePaymentStatus,
        updateOrderStatus,
        updateOrderTracking,
        updateOrderUtr,

        wholesaleEnquiries,
        submitWholesaleEnquiry,
        updateWholesaleStatus,

        siteSettings,
        updateSiteSettings,

        currentUser,
        isAdminLoggedIn,
        loginAsCustomer,
        logoutCustomer,
        loginAsAdmin,
        logoutAdmin,

        generateProductWhatsAppUrl,
        generateCartWhatsAppUrl,
        generateOrderWhatsAppUrl,
        generateWholesaleWhatsAppUrl,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
