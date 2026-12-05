'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingCart,
  Zap,
  MessageCircle,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  AlertCircle,
  ArrowLeft,
  Share2,
  Ruler,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import EmptyState from '@/components/EmptyState';
import SizeGuideModal from '@/components/SizeGuideModal';
import ProductReviews from '@/components/ProductReviews';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;
  const { products, categories, slipperOffer, addToCart, generateProductWhatsAppUrl } = useStore();

  const product = products.find((p) => p.id === productId || p.slug === productId);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(
    product && product.sizes.length > 0 ? product.sizes[0] : ''
  );
  const [selectedColour, setSelectedColour] = useState<string>(
    product && product.colours.length > 0 ? product.colours[0] : ''
  );
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4">
        <EmptyState
          type="no-products"
          title="Product not found"
          message="The requested product does not exist or may have been removed."
          actionText="Back to Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category_id);
  const isSlipper = category?.is_slipper || false;

  // Calculate discount
  let effectiveDiscount = product.retail_discount || 0;
  if (isSlipper && slipperOffer.is_active) {
    effectiveDiscount = Math.min(15, Math.max(effectiveDiscount, slipperOffer.discount_percentage));
  }

  const hasDiscount = effectiveDiscount > 0;
  const finalPrice = hasDiscount
    ? Math.round(product.retail_price * (1 - effectiveDiscount / 100))
    : product.retail_price;

  const isOutOfStock = product.stock_status === 'out_of_stock' || product.stock_quantity <= 0;
  const images = product.images && product.images.length > 0 ? product.images : [];

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setValidationError('Please select a size to continue.');
      return;
    }
    setValidationError(null);

    const res = addToCart(product, quantity, selectedSize, selectedColour);
    if (res.success) {
      setAddedToast(true);
      setTimeout(() => setAddedToast(false), 2500);
    } else {
      setValidationError(res.message);
    }
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setValidationError('Please select a size to continue.');
      return;
    }
    setValidationError(null);

    addToCart(product, quantity, selectedSize, selectedColour);
    router.push('/checkout');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center justify-between text-xs text-gray-500">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-bold text-gray-600 hover:text-[#c8102e] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shop</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:underline">Shop</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{product.name}</span>
          </div>
        </div>

        {/* Product Details Grid */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Product Images Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Image View */}
              <div className="relative aspect-square w-full rounded-2xl bg-gray-50 border border-gray-200 overflow-hidden shadow-inner">
                {images.length > 0 ? (
                  <Image
                    src={images[activeImageIndex] || images[0]}
                    alt={product.name}
                    fill
                    priority
                    className="object-contain p-4"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gray-100">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-white p-2 border border-gray-200 mb-3 shadow-xs">
                      <Image
                        src="/images/ksm-logo.png"
                        alt="KSM Chappals"
                        width={96}
                        height={96}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <span className="font-bold text-gray-700">KSM Chappals</span>
                    <span className="text-xs text-gray-500">Authentic Footwear</span>
                  </div>
                )}

                {/* Offer Badge */}
                {hasDiscount && (
                  <div className="absolute top-4 left-4 bg-[#c8102e] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {isSlipper ? `UP TO ${effectiveDiscount}% OFF` : `${effectiveDiscount}% OFF`}
                  </div>
                )}

                {/* Stock Badge */}
                <div className="absolute top-4 right-4">
                  {isOutOfStock ? (
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      Currently Out of Stock
                    </span>
                  ) : (
                    <span className="bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                      In Stock ({product.stock_quantity} available)
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails row (if multiple images) */}
              {images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 bg-gray-50 shrink-0 transition-all ${
                        activeImageIndex === idx
                          ? 'border-[#c8102e] shadow-sm scale-102'
                          : 'border-gray-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details & Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                {/* Category & Shop Badge */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#c8102e] uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-md">
                    {category?.name || 'Footwear'}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                    Pollachi Verified
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  {product.name}
                </h1>

                {/* Pricing Block */}
                <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl font-black text-[#c8102e]">
                    ₹{finalPrice}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="text-base text-gray-400 line-through font-medium">
                        ₹{product.retail_price}
                      </span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {isSlipper
                          ? `Retail Slipper Offer (${effectiveDiscount}% OFF)`
                          : `Save ₹${product.retail_price - finalPrice} (${effectiveDiscount}% OFF)`}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <div className="mt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Description
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.description ||
                      'Genuine quality product from KSM Chappals, Pollachi. Built for maximum comfort, durability, and daily use.'}
                  </p>
                </div>

                {/* Sizes Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                        Available Sizes (UK / India)
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-xs font-bold text-[#c8102e] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Ruler className="w-3.5 h-3.5" />
                        <span>Size Guide &amp; Foot Calculator</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setValidationError(null);
                          }}
                          className={`min-w-11 px-3.5 py-2 text-sm font-semibold rounded-lg border transition-all ${
                            selectedSize === size
                              ? 'border-[#c8102e] bg-[#c8102e] text-white shadow-xs'
                              : 'border-gray-200 bg-white text-gray-800 hover:border-gray-400'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Colours Selection */}
                {product.colours && product.colours.length > 0 && (
                  <div className="mt-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-700 block mb-2">
                      Available Colours: <span className="text-gray-900 font-extrabold">{selectedColour}</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.colours.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setSelectedColour(col)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                            selectedColour === col
                              ? 'border-gray-900 bg-gray-900 text-white shadow-xs'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Selector */}
                {!isOutOfStock && (
                  <div className="mt-5 flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-4 py-1.5 text-sm font-bold text-gray-900 min-w-10 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(product.stock_quantity, q + 1))}
                        className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-gray-400">
                      (Max {product.stock_quantity})
                    </span>
                  </div>
                )}

                {/* Validation Error Banner */}
                {validationError && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs font-semibold text-red-700">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}
              </div>

              {/* Actions Area */}
              <div className="space-y-3 pt-6 border-t border-gray-200">
                {isOutOfStock ? (
                  <div className="space-y-2.5">
                    <div className="p-4 bg-gray-100 border border-gray-200 rounded-xl text-center">
                      <p className="text-base font-extrabold text-red-600 uppercase tracking-wide">
                        Currently Out of Stock
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        We restock fresh batches regularly at our Pollachi shop.
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/919791349295?text=${encodeURIComponent(
                        `Hello KSM Chappals, I want to inquire about "${product.name}"${selectedSize ? ` (Size: ${selectedSize})` : ''}. Please notify me when it is back in stock!`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>NOTIFY ME ON WHATSAPP WHEN IN STOCK</span>
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-white border-2 border-[#c8102e] text-[#c8102e] hover:bg-red-50 font-bold text-sm rounded-xl transition-all active:scale-98 shadow-xs"
                    >
                      {addedToast ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>ADD TO CART</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold text-sm rounded-xl transition-all active:scale-98 shadow-md"
                    >
                      <Zap className="w-4 h-4" />
                      <span>BUY NOW</span>
                    </button>
                  </div>
                )}

                {/* Wholesale Carton Pack Option */}
                {product.wholesale_price > 0 && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs mt-2">
                    <div>
                      <span className="font-extrabold text-amber-900 text-sm block">
                        Wholesale Carton Pack Available (12 Pairs)
                      </span>
                      <span className="text-gray-600">
                        Assorted size run (Sizes 6-10) @ ₹{product.wholesale_price} / pair for retail footwear shops
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/919791349295?text=${encodeURIComponent(
                        `Hello KSM Chappals, I am a retailer interested in ordering a wholesale carton (12 pairs) of "${product.name}".`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-amber-800 hover:bg-amber-900 text-white font-extrabold rounded-xl shrink-0 text-center transition-colors shadow-2xs"
                    >
                      Wholesale Order via WhatsApp
                    </a>
                  </div>
                )}

                {/* Order via WhatsApp */}
                <a
                  href={generateProductWhatsAppUrl(product, selectedSize, selectedColour, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ORDER VIA WHATSAPP (+91 9791349295)</span>
                </a>

                {/* Trust Highlights */}
                <div className="pt-4 grid grid-cols-2 gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gray-400" />
                    <span>Pan-India Shipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gray-400" />
                    <span>UPI Only (No COD)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-8">
          <ProductReviews productId={product.id} productName={product.name} />
        </div>

        {/* Footwear Size Guide Modal */}
        <SizeGuideModal
          isOpen={isSizeGuideOpen}
          onClose={() => setIsSizeGuideOpen(false)}
        />
      </div>
    </div>
  );
}
