'use client';

import React from 'react';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  MapPin,
  ExternalLink,
  Clock,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { useStore } from '@/context/StoreContext';

export default function ContactPage() {
  const { siteSettings } = useStore();

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c8102e] bg-red-50 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Contact KSM Chappals
          </h1>
          <p className="text-base font-semibold text-[#c8102e]">
            {siteSettings.tagline}
          </p>
          <p className="text-sm text-gray-500">
            Have questions about footwear sizes, bulk wholesale rates, or pan-India parcel shipping? Connect with us directly.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Phone */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Phone Support</h3>
              <p className="text-xs text-gray-500">Call our shop directly for immediate assistance.</p>
              <p className="text-lg font-black text-gray-900 pt-1">{siteSettings.phone}</p>
            </div>
            <a
              href={`tel:${siteSettings.phone}`}
              className="w-full py-2.5 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold rounded-xl transition-colors text-center block shadow-xs"
            >
              CALL NOW
            </a>
          </div>

          {/* 2. WhatsApp */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">WhatsApp Chat</h3>
              <p className="text-xs text-gray-500">Chat with us for sizing, stock, or quick orders.</p>
              <p className="text-lg font-black text-gray-900 pt-1">{siteSettings.whatsapp}</p>
            </div>
            <a
              href={`https://wa.me/91${siteSettings.whatsapp}?text=${encodeURIComponent('Hello KSM Chappals, I want to inquire about footwear.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors text-center block shadow-xs"
            >
              WHATSAPP
            </a>
          </div>

          {/* 3. Instagram */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                <InstagramIcon className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Instagram</h3>
              <p className="text-xs text-gray-500">Explore new chappal collections &amp; updates.</p>
              <p className="text-lg font-black text-gray-900 pt-1">{siteSettings.instagram}</p>
            </div>
            <a
              href="https://www.instagram.com/ksmchappals/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white text-xs font-bold rounded-xl transition-colors text-center block shadow-xs"
            >
              INSTAGRAM
            </a>
          </div>

          {/* 4. Directions */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Store Location</h3>
              <p className="text-xs text-gray-500">Pollachi, Tamil Nadu &bull; Established 25 Years</p>
              <p className="text-xs font-bold text-gray-700 pt-1">{siteSettings.address_display}</p>
            </div>
            <a
              href={siteSettings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-[#111827] hover:bg-black text-white text-xs font-bold rounded-xl transition-colors text-center block shadow-xs"
            >
              GET DIRECTIONS
            </a>
          </div>
        </div>

        {/* Map & Shop Info */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Shop Information */}
            <div className="lg:col-span-5 p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-gray-200 bg-white p-1">
                    <Image
                      src="/images/ksm-logo.png"
                      alt="KSM Chappals Official Logo"
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-gray-900">KSM Chappals</h3>
                    <p className="text-xs text-[#c8102e] font-bold">KEY YES YEM &bull; 25 YEARS</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 text-xs text-gray-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#c8102e] shrink-0 mt-0.5" />
                    <span>{siteSettings.address_display}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#c8102e] shrink-0" />
                    <span>+91 {siteSettings.phone}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>WhatsApp: +91 {siteSettings.whatsapp}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <InstagramIcon className="w-4 h-4 text-pink-600 shrink-0" />
                    <span>Instagram: {siteSettings.instagram}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-gray-500 shrink-0" />
                    <span>Pan-India Shipping with standard parcel tracking</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <a
                  href={siteSettings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs"
                >
                  <MapPin className="w-4 h-4" />
                  <span>OPEN IN GOOGLE MAPS</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Map Embed or Directions Box */}
            <div className="lg:col-span-7 bg-gray-100 min-h-[350px] relative border-t lg:border-t-0 lg:border-l border-gray-200">
              <iframe
                title="KSM Chappals Location Map"
                src={siteSettings.google_maps_embed || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.485601248067!2d77.001!3d10.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8380000000001%3A0x1!2sPollachi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1'}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
