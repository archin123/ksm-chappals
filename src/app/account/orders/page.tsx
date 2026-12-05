'use client';

import React from 'react';
import Link from 'next/link';
import {
  Package,
  Clock,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  ExternalLink,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import EmptyState from '@/components/EmptyState';

export default function CustomerOrdersPage() {
  const { orders, currentUser } = useStore();

  // If user is logged in, show their orders; if not logged in, show all recently placed session orders
  const displayOrders = currentUser
    ? orders.filter(
        (o) =>
          o.phone === currentUser.phone ||
          (currentUser.email && o.email === currentUser.email)
      )
    : orders;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation & Title */}
        <div className="flex items-center justify-between">
          <div>
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#c8102e] mb-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Account</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              My Orders ({displayOrders.length})
            </h1>
          </div>
        </div>

        {/* Orders List */}
        {displayOrders.length > 0 ? (
          <div className="space-y-4">
            {displayOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 space-y-4 hover:border-gray-300 transition-all"
              >
                {/* Top Bar: Order ID, Date, Total */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center font-bold">
                      <Package className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono font-extrabold text-sm sm:text-base text-gray-900 block">
                        {order.order_number}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        Placed on {new Date(order.created_at).toLocaleDateString()} at{' '}
                        {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs text-gray-500 block">Total Amount</span>
                    <span className="text-lg font-black text-[#c8102e]">
                      ₹{order.total}
                    </span>
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-2 py-1">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-gray-900">{item.product_name}</span>
                        <span className="text-gray-500 ml-2">
                          {item.size ? `Size: ${item.size} ` : ''}
                          {item.colour ? `• ${item.colour} ` : ''}
                          • Qty: {item.quantity}
                        </span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        ₹{item.unit_price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Status Badges (Strictly Separate per Section 24) */}
                <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Payment Status Badge */}
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-[11px]">Payment:</span>
                      <span
                        className={`font-bold px-2.5 py-0.5 rounded-full text-[11px] ${
                          order.payment_status === 'Payment Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.payment_status === 'Payment Confirmation Pending'
                            ? 'bg-blue-100 text-blue-800'
                            : order.payment_status === 'Payment Failed'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.payment_status}
                      </span>
                    </div>

                    {/* Order Status Badge */}
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-[11px]">Order:</span>
                      <span className="font-bold px-2.5 py-0.5 rounded-full text-[11px] bg-gray-200 text-gray-800">
                        {order.order_status}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/account/orders/${order.id}`}
                    className="inline-flex items-center gap-1 font-bold text-xs text-[#c8102e] hover:underline"
                  >
                    <span>View Order Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 border border-gray-200 shadow-xs">
            <EmptyState
              type="no-orders"
              title="You don't have any orders yet."
              message="When you place orders for slippers, shoes, or accessories, track payment confirmations and shipping status here."
              actionText="Shop Footwear Now"
              actionHref="/shop"
            />
          </div>
        )}
      </div>
    </div>
  );
}
