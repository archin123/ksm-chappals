'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Footprints, Sparkles, User, Users, Baby, Backpack, Umbrella, Glasses } from 'lucide-react';

interface CategoryCardItem {
  id: string;
  name: string;
  href: string;
  tagline: string;
  icon: React.ReactNode;
}

export default function CategorySection() {
  const categoryCards: CategoryCardItem[] = [
    {
      id: 'men',
      name: "Men's Footwear",
      href: '/category/men',
      tagline: 'Slippers & Daily Comfort',
      icon: <User className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'women',
      name: "Women's Footwear",
      href: '/category/women',
      tagline: 'Lightweight & Comfortable',
      icon: <Users className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'kids',
      name: "Kids' Footwear",
      href: '/category/kids',
      tagline: 'Durable & Colourful Pairs',
      icon: <Baby className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'shoes',
      name: 'Shoes',
      href: '/category/shoes',
      tagline: 'School, Work & Casual',
      icon: <Footprints className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'bags',
      name: 'Bags & Backpacks',
      href: '/category/bags',
      tagline: 'School & College Bags',
      icon: <Backpack className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'accessories',
      name: 'Accessories',
      href: '/category/accessories',
      tagline: 'Caps, Bottles & Pouches',
      icon: <Glasses className="w-6 h-6 text-[#c8102e]" />,
    },
    {
      id: 'rainwear',
      name: 'Rainwear',
      href: '/category/rainwear',
      tagline: 'Raincoats & Umbrellas',
      icon: <Umbrella className="w-6 h-6 text-[#c8102e]" />,
    },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c8102e] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Collections</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Footwear for all ages, plus essential rainwear, bags, and daily accessories.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c8102e] hover:text-[#9e0c22] transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group p-5 bg-gray-50 hover:bg-white border border-gray-200 hover:border-[#c8102e] rounded-xl transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 group-hover:border-red-200 group-hover:bg-red-50 flex items-center justify-center transition-colors">
                  {card.icon}
                </div>
                <span className="text-gray-400 group-hover:text-[#c8102e] group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div>
                <h3 className="font-bold text-base sm:text-lg text-gray-900 group-hover:text-[#c8102e] transition-colors">
                  {card.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {card.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
