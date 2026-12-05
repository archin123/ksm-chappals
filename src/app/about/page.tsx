'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Award, Truck, ShoppingBag, ArrowRight, MessageCircle } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { siteSettings } = useStore();

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Banner */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-8 sm:p-12 text-center sm:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-red-50 text-[#c8102e] border border-red-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-[#c8102e]" />
              <span>KEY YES YEM &bull; 25 YEARS OF TRUST</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              About KSM Chappals
            </h1>

            <p className="text-base sm:text-lg font-bold text-[#c8102e]">
              &ldquo;{siteSettings.tagline}&rdquo;
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              KSM Chappals (KEY YES YEM Chappals) has been Pollachi&apos;s trusted footwear shop for 25 years. We take pride in delivering genuine quality footwear, slippers, shoes, school and college bags, rainwear, and essential accessories for customers throughout Pollachi and across India.
            </p>
          </div>

          {/* Official Logo Display */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-gray-100 shadow-md bg-white p-2">
              <Image
                src="/images/ksm-logo.png"
                alt="KEY YES YEM Chappals 25 YEARS Official Logo"
                fill
                priority
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>

        {/* Pillars of KSM Chappals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">25 Years Heritage</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Established with a steadfast commitment to providing Pollachi with durable, comfortable, and reliable footwear for the whole family.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">Retail &amp; Wholesale</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Serving individual retail shoppers and business wholesale requirements with dedicated transparent pricing and bulk packaging.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">Pan-India Shipping</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Offering fast, reliable parcel shipping across India with secure UPI payment processing and door-to-door logistics.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#111827] text-white p-8 sm:p-10 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-black">
              Looking for Quality Footwear?
            </h3>
            <p className="text-xs text-gray-400">
              Browse our catalog or connect directly with our Pollachi shop team.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="py-3 px-5 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
            >
              BROWSE SHOP
            </Link>
            <a
              href={`https://wa.me/91${siteSettings.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WHATSAPP US</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
