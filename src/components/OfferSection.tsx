'use client';

import React from 'react';
import Link from 'next/link';
import { Percent, ArrowRight, Sparkles, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function OfferSection() {
  const { slipperOffer } = useStore();

  if (!slipperOffer.is_active) {
    return null;
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl bg-gradient-to-r from-[#111827] via-[#1f2937] to-[#111827] text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-gray-800">
          {/* Subtle background red glow */}
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#c8102e]/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#c8102e]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Headline & Offer details */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 bg-[#c8102e] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                <Percent className="w-3.5 h-3.5" />
                <span>Special Retail Offer</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                UP TO <span className="text-red-500">{slipperOffer.discount_percentage}% OFF</span> ON SLIPPERS
              </h2>

              <p className="text-base sm:text-lg text-gray-300 font-medium">
                {slipperOffer.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-gray-400 pt-1">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Men&apos;s Slippers
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Women&apos;s Slippers
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Kids&apos; Slippers
                </span>
              </div>
            </div>

            {/* Right: CTA button */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <Link
                href="/shop?offer=slippers"
                className="inline-flex items-center justify-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-98"
              >
                <span>SHOP SLIPPERS</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <span className="text-[11px] text-gray-400 mt-2">
                *Applies strictly to slippers for retail orders
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
