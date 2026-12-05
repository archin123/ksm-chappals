'use client';

import React, { useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import EmptyState from '@/components/EmptyState';
import { ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';

const CATEGORY_META: Record<string, { title: string; subtitle: string; description: string }> = {
  men: {
    title: "Men's Footwear",
    subtitle: "Daily Slippers & Shoes",
    description: "Explore comfortable, durable men's slippers, formal shoes, and daily casual pairs designed for lasting comfort.",
  },
  women: {
    title: "Women's Footwear",
    subtitle: "Comfort & Style",
    description: "Browse lightweight, supportive slippers and shoes for women, crafted for everyday wear and long-lasting durability.",
  },
  kids: {
    title: "Kids' Footwear",
    subtitle: "Durable & Colourful",
    description: "Reliable, sturdy slippers and shoes for children with secure fit and colourful everyday designs.",
  },
  shoes: {
    title: "Shoes Collection",
    subtitle: "Men's, Women's & Kids' Shoes",
    description: "Quality school shoes, daily work footwear, and casual sneakers from KSM Chappals Pollachi.",
  },
  bags: {
    title: "Bags & Backpacks",
    subtitle: "College & School Bags",
    description: "Durable, high-capacity school bags and college backpacks with strong stitching and multiple compartments.",
  },
  accessories: {
    title: "Accessories",
    subtitle: "Everyday Essentials",
    description: "Caps, water bottles, purses, pencil boxes, and multi-purpose pouches for daily utility.",
  },
  rainwear: {
    title: "Rainwear Essentials",
    subtitle: "Raincoats & Umbrellas",
    description: "Monsoon-ready waterproof raincoats and strong windproof umbrellas for all age groups.",
  },
};

export default function CategoryPage() {
  const params = useParams();
  const groupSlug = (params?.group as string)?.toLowerCase() || 'men';
  const { products, categories } = useStore();

  const meta = CATEGORY_META[groupSlug] || {
    title: `${groupSlug.toUpperCase()} Collection`,
    subtitle: 'KSM Chappals Pollachi',
    description: 'Explore quality footwear and accessories from Pollachi\'s trusted shop.',
  };

  // Find matching categories
  const matchingCategoryIds = useMemo(() => {
    return categories
      .filter((c) => c.group === groupSlug || c.slug.includes(groupSlug))
      .map((c) => c.id);
  }, [categories, groupSlug]);

  // Find products belonging to these categories
  const categoryProducts = useMemo(() => {
    return products.filter(
      (p) => !p.is_hidden && matchingCategoryIds.includes(p.category_id)
    );
  }, [products, matchingCategoryIds]);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#c8102e] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Products</span>
          </Link>
        </div>

        {/* Category Hero Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c8102e] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{meta.subtitle}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              {meta.title}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
              {meta.description}
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c8102e]" />
                100% Authentic Quality
              </span>
              <span>&bull;</span>
              <span>{categoryProducts.length} items in this category</span>
            </div>
          </div>
        </div>

        {/* Product Grid (Mobile: 2 cols, Tablet: 3 cols, Desktop: 4 cols) */}
        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 border border-gray-200 shadow-xs">
            <EmptyState
              type="no-products"
              title={`No ${meta.title} added yet.`}
              message={`We will be uploading our ${meta.title.toLowerCase()} catalog with actual product photos and pricing soon.`}
              actionText="Browse All Available Products"
              actionHref="/shop"
            />
          </div>
        )}
      </div>
    </div>
  );
}
