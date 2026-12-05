'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  MapPin,
  Truck,
  CreditCard,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { useStore } from '@/context/StoreContext';

export default function Footer() {
  const { siteSettings } = useStore();

  return (
    <footer className="bg-[#111827] text-gray-300 pt-14 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-white p-0.5 shrink-0 shadow-md">
                <Image
                  src="/images/ksm-logo.png"
                  alt="KSM Chappals Logo"
                  width={56}
                  height={56}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  KSM <span className="text-[#c8102e]">CHAPPALS</span>
                </span>
                <p className="text-xs text-gray-400 font-medium">
                  {siteSettings.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              {siteSettings.description}
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-gray-400">
              <span className="inline-flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded-md text-gray-300 border border-gray-700">
                <ShieldCheck className="w-3.5 h-3.5 text-red-500" /> 25 Years of Trust
              </span>
              <span className="inline-flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded-md text-gray-300 border border-gray-700">
                <Truck className="w-3.5 h-3.5 text-red-500" /> Pan-India Shipping
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="hover:text-white transition-colors">
                  Wholesale Enquiry
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About KSM Chappals
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Area */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Customer
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-white transition-colors">
                  My Orders
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Customer Login
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-xs text-gray-500 hover:text-gray-400 flex items-center gap-1 pt-1">
                  <Lock className="w-3 h-3" /> Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Policy */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact &amp; Payment
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${siteSettings.phone}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#c8102e]" />
                  <span>{siteSettings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/91${siteSettings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-500" />
                  <span>WhatsApp: {siteSettings.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/ksmchappals/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-500" />
                  <span>{siteSettings.instagram}</span>
                </a>
              </li>
              <li className="pt-2 text-xs border-t border-gray-800 space-y-1">
                <div className="flex items-start gap-1.5 text-gray-400">
                  <Truck className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5" />
                  <span>Pan-India shipping (delivery charges applicable)</span>
                </div>
                <div className="flex items-start gap-1.5 text-gray-400">
                  <CreditCard className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5" />
                  <span>UPI Payments ({siteSettings.upi_id}) &bull; No Cash on Delivery</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} KSM Chappals. All rights reserved. Pollachi, Tamil Nadu.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-400">Payment: UPI Only ({siteSettings.upi_id})</span>
            <span>&bull;</span>
            <span className="text-gray-400">COD Not Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
