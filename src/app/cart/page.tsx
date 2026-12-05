'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Truck,
  ArrowLeft,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import EmptyState from '@/components/EmptyState';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    updateCartItemVariant,
    clearCart,
    cartSubtotal,
    cartDiscount,
    cartTotalCount,
    generateCartWhatsAppUrl,
  } = useStore();

  const finalTotal = cartSubtotal - cartDiscount;

  if (cart.length === 0) {
    return (
      <div className="bg-gray-50 min-h-[70vh] py-16 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 bg-white p-8 rounded-2xl border border-gray-200 shadow-xs">
          <EmptyState
            type="empty-cart"
            title="Your cart is empty."
            message="You haven't added any footwear, bags, or accessories to your shopping cart yet."
            actionText="Start Shopping"
            actionHref="/shop"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#c8102e] mb-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Shopping Cart ({cartTotalCount} {cartTotalCount === 1 ? 'item' : 'items'})
            </h1>
          </div>

          <button
            onClick={clearCart}
            className="text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors self-start sm:self-auto"
          >
            Clear Entire Cart
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const primaryImg =
                item.product.images && item.product.images.length > 0
                  ? item.product.images[0]
                  : null;

              return (
                <div
                  key={item.id}
                  className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  {/* Image & Main Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
                      {primaryImg ? (
                        <Image
                          src={primaryImg}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-2 bg-gray-100">
                          <Image
                            src="/images/ksm-logo.png"
                            alt="KSM"
                            width={40}
                            height={40}
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Link
                        href={`/product/${item.product.id}`}
                        className="font-bold text-sm sm:text-base text-gray-900 hover:text-[#c8102e] transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>

                      <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                        {/* Size Selector */}
                        {item.product.sizes && item.product.sizes.length > 0 && (
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-gray-700">Size:</span>
                            <select
                              value={item.size || ''}
                              onChange={(e) => updateCartItemVariant(item.id, e.target.value, item.colour)}
                              className="text-xs bg-gray-50 border border-gray-300 rounded px-1.5 py-0.5"
                            >
                              {item.product.sizes.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        {/* Colour Selector */}
                        {item.product.colours && item.product.colours.length > 0 && (
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-gray-700">Colour:</span>
                            <select
                              value={item.colour || ''}
                              onChange={(e) => updateCartItemVariant(item.id, item.size, e.target.value)}
                              className="text-xs bg-gray-50 border border-gray-300 rounded px-1.5 py-0.5"
                            >
                              {item.product.colours.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-sm font-extrabold text-[#c8102e]">
                          ₹{item.unit_price}
                        </span>
                        {item.discount_amount > 0 && (
                          <span className="text-xs text-gray-400 line-through">
                            ₹{item.original_unit_price}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-gray-600 hover:bg-gray-100 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-gray-900 min-w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={item.quantity >= item.product.stock_quantity}
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtotal for item */}
                    <div className="text-right min-w-16">
                      <span className="text-sm sm:text-base font-black text-gray-900 block">
                        ₹{item.total_price}
                      </span>
                    </div>

                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Cart WhatsApp Ordering Action */}
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold">
                  Prefer ordering through WhatsApp? Send all cart items instantly!
                </span>
              </div>
              <a
                href={generateCartWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs shrink-0"
              >
                <span>ORDER CART VIA WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-5 sticky top-28">
            <h2 className="text-lg font-black text-gray-900 pb-3 border-b border-gray-100">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">₹{cartSubtotal}</span>
              </div>

              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Retail Discount</span>
                  <span className="font-bold">-₹{cartDiscount}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-600 text-xs pt-1 border-t border-gray-100">
                <span>Delivery Charge</span>
                <span className="italic text-gray-500">
                  Calculated at checkout by pincode
                </span>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                <span className="text-base font-bold text-gray-900">Total (items)</span>
                <span className="text-2xl font-black text-[#c8102e]">
                  ₹{finalTotal}
                </span>
              </div>
            </div>

            {/* Checkout Action */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => router.push('/checkout')}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-98"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-gray-500 text-center space-y-1">
                <p className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                  UPI Payment Only &bull; No Cash on Delivery
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-gray-400" />
                  Pan-India Shipping Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
