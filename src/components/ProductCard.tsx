'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Zap, MessageCircle, AlertCircle, Check } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { categories, slipperOffer, addToCart, generateProductWhatsAppUrl } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length > 0 ? product.sizes[0] : ''
  );
  const [selectedColour, setSelectedColour] = useState<string>(
    product.colours.length > 0 ? product.colours[0] : ''
  );
  const [addedToast, setAddedToast] = useState(false);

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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOutOfStock) return;
    const res = addToCart(product, 1, selectedSize, selectedColour);
    if (res.success) {
      setAddedToast(true);
      setTimeout(() => setAddedToast(false), 2000);
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addToCart(product, 1, selectedSize, selectedColour);
    router.push('/checkout');
  };

  const primaryImage = product.images && product.images.length > 0 ? product.images[0] : null;

  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
      {/* Product Image Area */}
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gray-100">
              <div className="w-16 h-16 rounded-full overflow-hidden opacity-60 mb-2 border border-gray-200 bg-white p-1">
                <Image
                  src="/images/ksm-logo.png"
                  alt="KSM Chappals"
                  width={64}
                  height={64}
                  className="object-contain w-full h-full"
                />
              </div>
              <span className="text-xs font-semibold text-gray-500">KSM Chappals</span>
              <span className="text-[10px] text-gray-400">Authentic Footwear</span>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          {hasDiscount && (
            <span className="bg-[#c8102e] text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs">
              {isSlipper ? `UP TO ${effectiveDiscount}% OFF` : `${effectiveDiscount}% OFF`}
            </span>
          )}
          {product.is_featured && (
            <span className="bg-[#111827] text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
              Featured
            </span>
          )}
        </div>

        {/* Stock Status Pill */}
        <div className="absolute top-2.5 right-2.5 z-10">
          {isOutOfStock ? (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider shadow-xs">
              OUT OF STOCK
            </span>
          ) : (
            <span className="bg-emerald-600/90 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-full shadow-xs">
              In Stock
            </span>
          )}
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category */}
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
            {category?.name || 'Footwear'}
          </p>

          {/* Title */}
          <Link
            href={`/product/${product.id}`}
            className="block text-sm sm:text-base font-bold text-gray-900 line-clamp-1 hover:text-[#c8102e] transition-colors"
          >
            {product.name}
          </Link>

          {/* Pricing */}
          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span className="text-lg font-extrabold text-[#c8102e]">
              ₹{finalPrice}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xs text-gray-400 line-through">
                  ₹{product.retail_price}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-sm">
                  Save ₹{product.retail_price - finalPrice}
                </span>
              </>
            )}
          </div>

          {/* Sizes preview */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-3">
              <span className="text-[11px] text-gray-500 block mb-1">Size:</span>
              <div className="flex flex-wrap gap-1">
                {product.sizes.slice(0, 5).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`text-[11px] px-2 py-0.5 rounded border transition-colors ${
                      selectedSize === size
                        ? 'border-[#c8102e] bg-red-50 text-[#c8102e] font-bold'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
                {product.sizes.length > 5 && (
                  <span className="text-[10px] text-gray-400 self-center">
                    +{product.sizes.length - 5}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Colours preview */}
          {product.colours && product.colours.length > 0 && (
            <div className="mt-2.5">
              <span className="text-[11px] text-gray-500 block mb-1">Colour:</span>
              <div className="flex flex-wrap gap-1">
                {product.colours.slice(0, 4).map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColour(col)}
                    className={`text-[10px] px-2 py-0.5 rounded-full border transition-colors ${
                      selectedColour === col
                        ? 'border-gray-900 bg-gray-900 text-white font-medium'
                        : 'border-gray-200 text-gray-700 bg-gray-50'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-semibold rounded-lg transition-colors ${
                isOutOfStock
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                  : 'bg-white border border-[#c8102e] text-[#c8102e] hover:bg-red-50 active:scale-98'
              }`}
            >
              {addedToast ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Added!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleBuyNow}
              className={`flex items-center justify-center gap-1 py-2 px-2 text-xs font-semibold rounded-lg text-white transition-colors ${
                isOutOfStock
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                  : 'bg-[#c8102e] hover:bg-[#9e0c22] active:scale-98 shadow-xs'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* WhatsApp Order Button */}
          <a
            href={generateProductWhatsAppUrl(product, selectedSize, selectedColour)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-medium rounded-lg transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
