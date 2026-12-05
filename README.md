# KSM Chappals — Official E-Commerce Platform

> **"Pollachi's Trusted Footwear Shop" • 25 Years of Quality Footwear & Accessories**

A complete, production-ready full-stack e-commerce web platform built specifically for **KSM Chappals** (KEY YES YEM Chappals, Pollachi, Tamil Nadu).

---

## 1. Verified Business Details Configured

- **Business Name:** KSM Chappals
- **Tagline:** *"Pollachi's Trusted Footwear Shop"*
- **Heritage:** 25 YEARS (KEY YES YEM Chappals)
- **Phone:** `9791349295`
- **WhatsApp:** `+91 9791349295`
- **Instagram:** `@ksmchappals`
- **Official Instagram QR Code:** Configured with exact provided asset (`/images/ksmchappals_qr.png`)
- **Official Shop Logo:** Exact official logo displayed without alteration (`/images/ksm-logo.png`)
- **Payment Method:** UPI ONLY (`9791349295@upi`)
- **Cash on Delivery:** **NOT available**
- **Shipping:** Pan-India delivery with configurable delivery rules

---

## 2. Branding & Color System

Directly extracted from the official **KEY YES YEM Chappals** logo:
- **Primary Red:** `#C8102E` (CTAs, offer badges, highlights, discount tags)
- **Primary Black:** `#111827` (Top bar, navigation, typography, footer)
- **Clean White:** `#FFFFFF` (Backgrounds, product cards, crisp spacing)

---

## 3. Product Categories & Dynamic System

### Footwear:
- Men's Slippers *(Eligible for 15% Slipper Offer)*
- Women's Slippers *(Eligible for 15% Slipper Offer)*
- Kids' Slippers *(Eligible for 15% Slipper Offer)*
- Men's Shoes
- Women's Shoes
- Kids' Shoes

### Other Products:
- Caps
- Water Bottles
- Purses
- Pencil Boxes
- Pouches
- Raincoats
- Umbrellas
- College Bags
- School Bags

### Dynamic Category Management:
Admin can **Add**, **Edit**, **Hide**, or **Delete** categories (safely guarded against deleting categories with active products).

---

## 4. Retail Slipper Offer (Strict Enforcement)

- **Banner:** `"UP TO 15% OFF ON SLIPPERS"`
- **Customer Scope:** Retail customers only
- **Product Scope:** Applies strictly to Men's Slippers, Women's Slippers, and Kids' Slippers
- **Admin Ceiling Limit:** The admin interface and database constraints strictly enforce a maximum 15% discount for slippers (0%, 5%, 10%, 15%)
- **Wholesale Isolation:** Wholesale pricing is strictly separate and does not receive the retail slipper discount

---

## 5. UPI Payment & Verification Architecture

### Payment Policy:
- **UPI ID:** `9791349295@upi`
- **Cash on Delivery:** NOT available
- **Screenshot upload:** NOT required

### Payment Confirmation Workflow:
1. Customer clicks **"PAY VIA UPI APP"** or copies the UPI ID `9791349295@upi`.
2. System asks: *"Have you completed the payment?"*
3. **If customer selects `[ YES, PAYMENT COMPLETED ]`:**
   - Order is created with **Payment Status: `Payment Confirmation Pending`**
   - Order Status: `Pending`
   - Notice shown: *"Your order has been received. Your payment is being verified by KSM Chappals."*
   - **Crucial Rule:** The customer's click **NEVER** marks the payment as confirmed.
4. **If customer selects `[ PAY LATER / PAYMENT PENDING ]`:**
   - Order is created with **Payment Status: `Payment Pending`**
   - Order Status: `Pending`
   - Notice shown: *"Your order has been saved. Please complete the UPI payment to confirm your order."*

### Admin Payment Verification:
- In the Admin Orders dashboard, orders with `Payment Confirmation Pending` display a prominent **`[ VERIFY PAYMENT ]`** button.
- Admin verifies incoming credit in bank/UPI app, then chooses **`[ CONFIRM PAYMENT ]`** or **`[ MARK PAYMENT FAILED ]`**.
- Only after payment is confirmed by admin can order fulfillment proceed through:
  `Confirmed` &rarr; `Packed` &rarr; `Shipped` &rarr; `Delivered`.

---

## 6. WhatsApp Direct Integrations

- **Product Page:** `"ORDER VIA WHATSAPP"` preformatted with product name, selected size, colour, quantity, and price.
- **Cart Page:** `"ORDER CART VIA WHATSAPP"` containing all cart items with quantities and totals.
- **Order Confirmation:** `"SEND ORDER DETAILS ON WHATSAPP"` with Order Reference ID, customer address, and breakdown.
- **Wholesale Page:** `"WHATSAPP FOR WHOLESALE"` to connect bulk buyers directly with shop management.

---

## 7. Complete Page Directory (All 29 Routes Built)

| # | Route | Purpose |
|---|---|---|
| 1 | `/` | Homepage with Hero, Categories, Slipper Offer, Featured Products, Instagram QR |
| 2 | `/shop` | Shop All with Search, Category/Size/Colour/Price filters, and 2/3/4 column grid |
| 3 | `/category/men` | Men's Footwear collection |
| 4 | `/category/women` | Women's Footwear collection |
| 5 | `/category/kids` | Kids' Footwear collection |
| 6 | `/category/shoes` | Shoes collection |
| 7 | `/category/bags` | School and College bags |
| 8 | `/category/accessories` | Caps, Bottles, Purses, Pouches |
| 9 | `/category/rainwear` | Raincoats and Umbrellas |
| 10 | `/wholesale` | Dedicated Wholesale page with Wholesale Enquiry form |
| 11 | `/about` | About KSM Chappals highlighting 25 Years of trust & official logo |
| 12 | `/contact` | Contact page with Call, WhatsApp, Instagram, and Google Maps |
| 13 | `/product/[id]` | Dedicated Product Details page with gallery, size/colour picker, stock validation |
| 14 | `/cart` | Shopping cart with quantity, size, colour updates and WhatsApp cart order |
| 15 | `/checkout` | Delivery address form, delivery rule calculation, UPI instructions |
| 16 | `/order-confirmation/[id]` | Order Received confirmation page with status updates and WhatsApp sharing |
| 17 | `/account` | Customer Profile, saved addresses, and recent orders |
| 18 | `/account/orders` | Customer My Orders listing with separate payment & order status badges |
| 19 | `/account/orders/[id]` | Order details with shipping breakdown and customer actions |
| 20 | `/login` | Customer Login with Google OAuth and guest mode |
| 21 | `/admin/login` | Secure shop owner admin login |
| 22 | `/admin` | Admin Dashboard with 8 KPI metrics and payment verification alert |
| 23 | `/admin/products` | Simple product manager (Add, Edit, Photos, Sizes, Stock, Prices) |
| 24 | `/admin/categories` | Category manager (Add, Edit, Hide, Delete empty) |
| 25 | `/admin/orders` | Order management with `[ VERIFY PAYMENT ]` & fulfillment workflow |
| 26 | `/admin/customers` | Customer directory aggregating order history |
| 27 | `/admin/wholesale` | Wholesale enquiries manager with status tracking |
| 28 | `/admin/delivery` | Delivery settings (Pincode / Zone rates, free delivery thresholds) |
| 29 | `/admin/offers` | Retail slipper offer manager (strict max 15% limit) |
| 30 | `/admin/settings` | Site identity, UPI ID, phone numbers, and map links |

---

## 8. Admin Credentials

- **Admin Login URL:** `http://localhost:3000/admin/login`
- **Default Password:** `admin123`
*(Can be customized via `ADMIN_PASSWORD` in `.env.local`)*

---

## 9. Supabase Database & Production Setup

The complete PostgreSQL database schema is provided in `supabase/schema.sql`. It includes:
- Tables: `profiles`, `products`, `product_images`, `product_variants`, `categories`, `addresses`, `cart_items`, `orders`, `order_items`, `wholesale_enquiries`, `delivery_rules`, `site_settings`.
- Triggers: Enforcing max 15% discount for slippers.
- Row Level Security (RLS) policies for user data isolation and admin authorization.

To connect your Supabase account:
1. Open your [Supabase Dashboard](https://supabase.com).
2. Go to the **SQL Editor** and run the contents of `supabase/schema.sql`.
3. In `Project Settings` &rarr; `API`, copy your URL and Anon Key.
4. Add them to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
5. In Supabase Authentication &rarr; Providers, enable **Google OAuth** for 1-click customer login.

---

## 10. Running the Application

```bash
# Navigate to the project directory
cd "C:\Users\archa\.gemini\antigravity\scratch\ksm-chappals"

# Development server
npm run dev

# Production build
npm run build
npm run start
```
The website will be live at `http://localhost:3000`.
