'use client';

import React from 'react';
import Link from 'next/link';
import { PackageOpen, Search, ShoppingBag, ClipboardList, PlusCircle, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-products' | 'no-search-results' | 'empty-cart' | 'no-orders' | 'no-enquiries';
  title?: string;
  message?: string;
  actionText?: string;
  actionHref?: string;
}

export default function EmptyState({
  type,
  title,
  message,
  actionText,
  actionHref,
}: EmptyStateProps) {
  let defaultIcon = <PackageOpen className="w-12 h-12 text-gray-400" />;
  let defaultTitle = 'No products added yet.';
  let defaultMessage = 'The shop catalog is currently being updated. Real products will appear here soon.';
  let defaultActionText = 'Browse Shop';
  let defaultActionHref = '/shop';

  if (type === 'no-products') {
    defaultTitle = 'No products added yet.';
    defaultMessage = 'Our official products and photos will be added here shortly. Shop owners can add new products via the Admin Dashboard.';
    defaultActionText = 'Visit Admin Dashboard';
    defaultActionHref = '/admin/products';
    defaultIcon = <PackageOpen className="w-14 h-14 text-gray-300" />;
  } else if (type === 'no-search-results') {
    defaultTitle = 'No products found.';
    defaultMessage = 'We could not find any products matching your search criteria. Try checking spelling or using different keywords.';
    defaultActionText = 'View All Products';
    defaultActionHref = '/shop';
    defaultIcon = <Search className="w-12 h-12 text-gray-400" />;
  } else if (type === 'empty-cart') {
    defaultTitle = 'Your cart is empty.';
    defaultMessage = 'Looks like you haven\'t added any footwear or accessories to your cart yet.';
    defaultActionText = 'Start Shopping';
    defaultActionHref = '/shop';
    defaultIcon = <ShoppingBag className="w-14 h-14 text-gray-300" />;
  } else if (type === 'no-orders') {
    defaultTitle = 'You don\'t have any orders yet.';
    defaultMessage = 'Once you place an order for footwear or accessories, track its payment and delivery status here.';
    defaultActionText = 'Explore Products';
    defaultActionHref = '/shop';
    defaultIcon = <ClipboardList className="w-14 h-14 text-gray-300" />;
  } else if (type === 'no-enquiries') {
    defaultTitle = 'No wholesale enquiries yet.';
    defaultMessage = 'Customer wholesale requests and bulk inquiries will appear here in the admin portal.';
    defaultActionText = 'View Wholesale Page';
    defaultActionHref = '/wholesale';
  }

  const finalTitle = title || defaultTitle;
  const finalMessage = message || defaultMessage;
  const finalActionText = actionText || defaultActionText;
  const finalActionHref = actionHref || defaultActionHref;

  return (
    <div className="py-16 px-4 text-center max-w-md mx-auto flex flex-col items-center justify-center">
      <div className="w-20 h-20 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center mb-4">
        {defaultIcon}
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight mb-2">
        {finalTitle}
      </h3>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
        {finalMessage}
      </p>
      {finalActionHref && (
        <Link
          href={finalActionHref}
          className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-xs"
        >
          <span>{finalActionText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
