'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Briefcase,
  Truck,
  Percent,
  Settings,
  LogOut,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdminLoggedIn, logoutAdmin, orders, wholesaleEnquiries } = useStore();

  const isLoginPage = pathname === '/admin/login';

  // Protect admin routes
  useEffect(() => {
    if (!isAdminLoggedIn && !isLoginPage) {
      router.push('/admin/login');
    }
  }, [isAdminLoggedIn, isLoginPage, router]);

  if (isLoginPage) {
    return <div className="min-h-screen bg-gray-100">{children}</div>;
  }

  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <p className="text-sm font-semibold text-gray-700">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  // Count pending payment confirmations
  const pendingPaymentConfirmations = orders.filter(
    (o) => o.payment_status === 'Payment Confirmation Pending'
  ).length;

  // Count new wholesale enquiries
  const newWholesaleCount = wholesaleEnquiries.filter((w) => w.status === 'New').length;

  const adminNavItems = [
    { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Products', href: '/admin/products', icon: <Package className="w-4 h-4" /> },
    { label: 'Categories', href: '/admin/categories', icon: <FolderTree className="w-4 h-4" /> },
    {
      label: 'Orders',
      href: '/admin/orders',
      icon: <ShoppingBag className="w-4 h-4" />,
      badge: pendingPaymentConfirmations > 0 ? pendingPaymentConfirmations : undefined,
    },
    { label: 'Customers', href: '/admin/customers', icon: <Users className="w-4 h-4" /> },
    {
      label: 'Wholesale Enquiries',
      href: '/admin/wholesale',
      icon: <Briefcase className="w-4 h-4" />,
      badge: newWholesaleCount > 0 ? newWholesaleCount : undefined,
    },
    { label: 'Delivery Settings', href: '/admin/delivery', icon: <Truck className="w-4 h-4" /> },
    { label: 'Offers', href: '/admin/offers', icon: <Percent className="w-4 h-4" /> },
    { label: 'Site Settings', href: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-[#111827] text-white border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 shrink-0">
              <Image
                src="/images/ksm-logo.png"
                alt="KSM Logo"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <span className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                KSM <span className="text-[#c8102e]">ADMIN</span> PORTAL
              </span>
              <span className="text-[10px] text-gray-400 block -mt-0.5">
                Pollachi&apos;s Trusted Footwear Shop
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition-colors border border-gray-700"
            >
              <span>View Public Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
            </Link>

            <button
              onClick={() => {
                logoutAdmin();
                router.push('/admin/login');
              }}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-950/70 border border-red-900 px-3 py-1.5 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Horizontal Admin Navigation Bar */}
        <div className="bg-[#1f2937] border-t border-gray-800 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center space-x-1 py-1.5 whitespace-nowrap">
              {adminNavItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors relative ${
                      isActive
                        ? 'bg-[#c8102e] text-white shadow-xs'
                        : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="bg-amber-500 text-black text-[10px] font-black px-1.5 py-0.2 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
