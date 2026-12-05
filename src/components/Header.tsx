'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Phone,
  MessageCircle,
  ShieldCheck,
  Truck,
  Percent,
  Ruler,
  Languages,
  Smartphone,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useLanguage } from '@/context/LanguageContext';
import SizeGuideModal from '@/components/SizeGuideModal';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartTotalCount, siteSettings, currentUser, slipperOffer } = useStore();
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const navLinks = [
    { label: t('nav.home', 'Home'), href: '/' },
    { label: t('nav.shop', 'Shop'), href: '/shop' },
    { label: t('nav.men', 'Men'), href: '/category/men' },
    { label: t('nav.women', 'Women'), href: '/category/women' },
    { label: t('nav.kids', 'Kids'), href: '/category/kids' },
    { label: t('nav.shoes', 'Shoes'), href: '/category/shoes' },
    { label: t('nav.bags', 'Bags'), href: '/category/bags' },
    { label: t('nav.accessories', 'Accessories'), href: '/category/accessories' },
    { label: t('nav.rainwear', 'Rainwear'), href: '/category/rainwear' },
    { label: t('nav.wholesale', 'Wholesale'), href: '/wholesale' },
    { label: t('nav.about', 'About'), href: '/about' },
    { label: t('nav.contact', 'Contact'), href: '/contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#111827] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              {t('top.tagline', "Pollachi's Trusted Footwear Shop • 25 Years of Trust")}
            </span>
            <span className="hidden md:inline text-gray-400">|</span>
            <span className="hidden md:flex items-center gap-1 text-gray-300">
              <Truck className="w-3.5 h-3.5 text-red-400" />
              {t('top.shipping', 'Pan-India Shipping • UPI Payments Only')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-white/20 transition-colors cursor-pointer"
              title="Switch language between English & Tamil"
            >
              <Languages className="w-3 h-3 text-red-400" />
              <span>{language === 'en' ? 'தமிழ் (Tamil)' : 'English'}</span>
            </button>

            {/* Mobile Simulator Mode */}
            <Link
              href="/preview"
              className="hidden sm:flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-white/20 transition-colors"
              title="Switch to Interactive Mobile Device Simulator"
            >
              <Smartphone className="w-3 h-3 text-emerald-400" />
              <span>Mobile View</span>
            </Link>

            {slipperOffer.is_active && (
              <Link
                href="/shop?offer=slippers"
                className="flex items-center gap-1 bg-[#c8102e] text-white px-2 py-0.5 rounded-full text-[11px] font-semibold hover:bg-[#9e0c22] transition-colors"
              >
                <Percent className="w-3 h-3" />
                UP TO {slipperOffer.discount_percentage}% OFF ON SLIPPERS
              </Link>
            )}
            <a
              href={`tel:${siteSettings.phone}`}
              className="hidden lg:flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-red-400" />
              {siteSettings.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Mobile Hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-gray-800 hover:text-[#c8102e] focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden border border-gray-100 shadow-xs group-hover:scale-105 transition-transform duration-200">
                <Image
                  src="/images/ksm-logo.png"
                  alt="KSM Chappals - KEY YES YEM Chappals 25 YEARS Official Logo"
                  width={64}
                  height={64}
                  priority
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl sm:text-2xl text-gray-900 tracking-tight leading-none group-hover:text-[#c8102e] transition-colors">
                  KSM <span className="text-[#c8102e]">CHAPPALS</span>
                </span>
                <span className="text-[11px] sm:text-xs text-gray-500 font-medium tracking-wide mt-1">
                  Pollachi&apos;s Trusted Footwear Shop
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search slippers, shoes, bags, accessories..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-300 rounded-full focus:outline-hidden focus:border-[#c8102e] focus:ring-1 focus:ring-[#c8102e] transition-all"
              />
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
              <button
                type="submit"
                className="absolute right-1 top-1 bg-[#c8102e] text-white text-xs px-3 py-1.5 rounded-full font-medium hover:bg-[#9e0c22] transition-colors"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#c8102e] focus:outline-hidden"
              aria-label="Search Products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* WhatsApp Quick Link */}
            <a
              href={`https://wa.me/91${siteSettings.whatsapp}?text=${encodeURIComponent('Hello KSM Chappals, I would like to inquire about footwear.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-full transition-colors"
              title="Chat with KSM Chappals on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            {/* Size Guide Button */}
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="hidden md:flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-[#c8102e] bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              title="Open Footwear Size Guide"
            >
              <Ruler className="w-3.5 h-3.5 text-[#c8102e]" />
              <span>{t('nav.sizeGuide', 'Size Guide')}</span>
            </button>

            {/* Customer Account */}
            <Link
              href={currentUser ? '/account' : '/login'}
              className="flex items-center gap-1.5 p-2 text-gray-700 hover:text-[#c8102e] transition-colors"
              title={currentUser ? `Account (${currentUser.name})` : 'Customer Login'}
            >
              <User className="w-5 h-5" />
              <span className="hidden md:inline text-xs font-medium">
                {currentUser ? currentUser.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              className="relative flex items-center p-2 text-gray-700 hover:text-[#c8102e] transition-colors"
              aria-label={`Cart with ${cartTotalCount} items`}
            >
              <ShoppingCart className="w-6 h-6" />
              {cartTotalCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[#c8102e] rounded-full min-w-5 h-5">
                  {cartTotalCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search Dropdown */}
        {searchOpen && (
          <div className="lg:hidden py-3 border-t border-gray-100">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="w-full pl-10 pr-16 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#c8102e]"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-[#c8102e] text-white text-xs px-3 py-1 rounded-md font-medium"
              >
                Go
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:block bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-between text-sm font-medium py-2.5 overflow-x-auto whitespace-nowrap gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      isActive
                        ? 'bg-[#c8102e] text-white font-semibold shadow-xs'
                        : 'text-gray-700 hover:text-[#c8102e] hover:bg-gray-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="p-4 space-y-1">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 pb-2">
              Menu
            </p>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#c8102e] text-white font-semibold'
                      : 'text-gray-800 hover:bg-gray-100 hover:text-[#c8102e]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-4 border-t border-gray-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsSizeGuideOpen(true);
                }}
                className="w-full text-left px-3 py-2 text-sm font-bold text-gray-800 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center gap-2"
              >
                <Ruler className="w-4 h-4 text-[#c8102e]" />
                <span>{t('nav.sizeGuide', 'Size Guide & Foot Calculator')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm font-bold text-[#c8102e] bg-red-50 rounded-lg hover:bg-red-100 flex items-center gap-2"
              >
                <Languages className="w-4 h-4 text-[#c8102e]" />
                <span>{language === 'en' ? 'தமிழில் படிக்க (Switch to Tamil)' : 'Switch to English'}</span>
              </button>

              <Link
                href="/wholesale"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-amber-700 bg-amber-50 rounded-lg hover:bg-amber-100"
              >
                Wholesale Enquiry (Bulk Orders)
              </Link>
              <Link
                href={currentUser ? '/account' : '/login'}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                {currentUser ? `My Account (${currentUser.name})` : 'Customer Login / Sign In'}
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-xs font-medium text-gray-500 hover:text-gray-700"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Footwear Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </header>
  );
}
