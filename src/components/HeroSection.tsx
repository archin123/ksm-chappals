'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Award, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function HeroSection() {
  const { siteSettings } = useStore();

  return (
    <section className="relative bg-gradient-to-b from-gray-50 via-white to-white border-b border-gray-100 overflow-hidden py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-[#c8102e] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-xs">
              <Award className="w-4 h-4 text-[#c8102e]" />
              <span>KEY YES YEM &bull; 25 Years of Quality Footwear</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
              Pollachi&apos;s Trusted <br className="hidden sm:inline" />
              <span className="text-[#c8102e]">Footwear Shop</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Quality footwear and everyday essentials for the whole family. Discover authentic comfort, durable chappals, stylish shoes, and daily accessories with trusted retail and wholesale service.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-98"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`https://wa.me/91${siteSettings.whatsapp}?text=${encodeURIComponent('Hello KSM Chappals, I want to inquire about footwear.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-900 font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl transition-all duration-200 shadow-xs active:scale-98"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span>SHOP ON WHATSAPP</span>
              </a>
            </div>

            {/* Business Features Grid */}
            <div className="pt-6 border-t border-gray-200 grid grid-cols-3 gap-3 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900">25 Years</h4>
                  <p className="text-[11px] text-gray-500">Trusted in Pollachi</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900">Pan-India</h4>
                  <p className="text-[11px] text-gray-500">Doorstep shipping</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900">Retail & Bulk</h4>
                  <p className="text-[11px] text-gray-500">Wholesale welcome</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Official Logo Brand Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 lg:w-96 aspect-square rounded-3xl bg-white p-6 shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center group">
              <div className="relative w-48 sm:w-56 h-48 sm:h-56 rounded-full overflow-hidden border-2 border-gray-100 shadow-inner group-hover:scale-102 transition-transform duration-300">
                <Image
                  src="/images/ksm-logo.png"
                  alt="Official KSM Chappals Logo - KEY YES YEM Chappals 25 YEARS"
                  width={224}
                  height={224}
                  priority
                  className="object-contain w-full h-full"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-black text-gray-900 tracking-tight">
                  KSM CHAPPALS
                </h3>
                <p className="text-xs text-gray-500 font-semibold tracking-wider uppercase mt-0.5">
                  KEY YES YEM &bull; ESTABLISHED 25 YEARS
                </p>
              </div>

              {/* Decorative subtle badge */}
              <div className="absolute -bottom-3 bg-[#111827] text-white text-[11px] font-bold px-4 py-1 rounded-full shadow-md">
                100% Genuine Quality
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
