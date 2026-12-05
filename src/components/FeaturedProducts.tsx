'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';

export default function FeaturedProducts() {
  const { products } = useStore();

  const featured = products.filter((p) => p.is_featured && !p.is_hidden);
  const displayProducts = featured.length > 0 ? featured : products.filter((p) => !p.is_hidden).slice(0, 8);

  return (
    <section className="py-14 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c8102e] mb-1">
              <Star className="w-3.5 h-3.5 fill-[#c8102e]" />
              <span>Curated Selection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Featured Products
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Hand-picked footwear and daily essentials from our Pollachi shop.
            </p>
          </div>

          {displayProducts.length > 0 && (
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c8102e] hover:text-[#9e0c22] transition-colors"
            >
              <span>Explore All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
            <EmptyState
              type="no-products"
              title="No products added yet."
              message="The shop catalog is ready. Products uploaded via the Admin Dashboard will appear here."
              actionText="Manage Products in Admin"
              actionHref="/admin/products"
            />
          </div>
        )}
      </div>
    </section>
  );
}
