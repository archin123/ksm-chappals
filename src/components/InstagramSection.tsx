'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, Sparkles } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { useStore } from '@/context/StoreContext';

export default function InstagramSection() {
  const { siteSettings } = useStore();

  return (
    <section className="py-14 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-pink-50/60 via-white to-red-50/60 border border-pink-100 p-8 sm:p-12 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left text & CTA */}
            <div className="md:col-span-7 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-100/70 px-3 py-1 rounded-full">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Connect With Us</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Follow Us on Instagram
              </h2>

              <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto md:mx-0">
                Stay updated with the latest chappal arrivals, seasonal collections, shop updates, and announcements from KSM Chappals Pollachi.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <a
                  href="https://www.instagram.com/ksmchappals/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>FOLLOW US ({siteSettings.instagram})</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Right: Official Instagram QR Code */}
            <div className="md:col-span-5 flex flex-col items-center justify-center">
              <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-200 flex flex-col items-center max-w-xs w-full text-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-xl overflow-hidden">
                  <Image
                    src="/images/ksmchappals_qr.png"
                    alt="Official Instagram QR Code @ksmchappals"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="mt-3 pt-2 border-t border-gray-100 w-full">
                  <p className="text-xs font-bold text-gray-800 flex items-center justify-center gap-1.5">
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-600" />
                    <span>{siteSettings.instagram}</span>
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Scan to view our official Instagram profile
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
