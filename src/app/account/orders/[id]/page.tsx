'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Package,
  Clock,
  ArrowLeft,
  MessageCircle,
  Truck,
  ShieldCheck,
  CreditCard,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Receipt,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import EmptyState from '@/components/EmptyState';
import EBillModal from '@/components/EBillModal';

export default function OrderDetailsPage() {
  const params = useParams();
  const orderId = params?.id as string;
  const { getOrderById, generateOrderWhatsAppUrl, siteSettings } = useStore();
  const [isEBillOpen, setIsEBillOpen] = useState(false);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4">
        <EmptyState
          type="no-orders"
          title="Order Not Found"
          message="We couldn't locate this order record."
          actionText="Back to My Orders"
          actionHref="/account/orders"
        />
      </div>
    );
  }

  // Payment badge styles
  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'Payment Confirmed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Payment Confirmation Pending':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Payment Failed':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Payment Refunded':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-300';
    }
  };

  // Order status badge styles
  const getOrderBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Shipped':
      case 'Packed':
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      case 'Confirmed':
        return 'bg-cyan-100 text-cyan-800 border-cyan-300';
      case 'Cancelled':
        return 'bg-gray-200 text-gray-700 border-gray-400';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Back Link */}
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#c8102e] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Orders</span>
        </Link>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Order Reference
              </span>
              <h1 className="text-2xl sm:text-3xl font-mono font-black text-gray-900 mt-0.5">
                {order.order_number}
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Placed on {new Date(order.created_at).toLocaleDateString()} at{' '}
                {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {/* E-Bill & WhatsApp Actions */}
            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setIsEBillOpen(true)}
                className="inline-flex items-center gap-2 py-2.5 px-4 bg-gray-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                <Receipt className="w-4 h-4" />
                <span>DOWNLOAD E-BILL</span>
              </button>

              <a
                href={generateOrderWhatsAppUrl(order)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>SEND ORDER DETAILS ON WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Status Indicators Row (Separated Payment & Order Status) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Payment Status Box */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                Payment Status
              </span>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getPaymentBadge(order.payment_status)}`}>
                  {order.payment_status}
                </span>
              </div>
              <p className="text-[11px] text-gray-500">
                Method: UPI ({order.upi_id}) &bull; Admin verification required
              </p>
            </div>

            {/* Order Status Box */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                Order Status
              </span>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getOrderBadge(order.order_status)}`}>
                  {order.order_status}
                </span>
              </div>
              <p className="text-[11px] text-gray-500">
                Progress: Pending &rarr; Confirmed &rarr; Packed &rarr; Shipped &rarr; Delivered
              </p>
            </div>
          </div>

          {/* Ordered Products Table */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-800">
              Purchased Items ({order.items.length})
            </h3>
            <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100">
              {order.items.map((item, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-bold text-sm text-gray-900">{item.product_name}</p>
                    <p className="text-gray-500 mt-0.5">
                      {item.size ? `Size: ${item.size} ` : ''}
                      {item.colour ? `• Colour: ${item.colour} ` : ''}
                      • Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-sm text-gray-900 block">
                      ₹{item.unit_price * item.quantity}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      ₹{item.unit_price} each
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Breakdown & Shipping Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
            {/* Delivery Address */}
            <div className="space-y-2 text-xs">
              <h4 className="font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#c8102e]" />
                <span>Shipping Address</span>
              </h4>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1 text-gray-700">
                <p className="font-bold text-gray-900 text-sm">{order.customer_name}</p>
                <p>{order.address}</p>
                <p>
                  {order.city}, {order.state} - {order.pincode}
                </p>
                <p className="pt-1 text-gray-500">Phone: {order.phone}</p>
                <p className="text-gray-500">Email: {order.email}</p>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="space-y-2 text-xs">
              <h4 className="font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#c8102e]" />
                <span>Payment Summary</span>
              </h4>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold">₹{order.subtotal}</span>
                </div>
                {order.retail_discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Retail Discount</span>
                    <span className="font-bold">-₹{order.retail_discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span className="font-bold">
                    {order.delivery_charge !== null
                      ? order.delivery_charge === 0
                        ? 'FREE'
                        : `₹${order.delivery_charge}`
                      : 'To be confirmed'}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-300 flex justify-between items-baseline text-sm">
                  <span className="font-extrabold text-gray-900">Total</span>
                  <span className="text-lg font-black text-[#c8102e]">
                    ₹{order.total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EBillModal
        order={order}
        isOpen={isEBillOpen}
        onClose={() => setIsEBillOpen(false)}
      />
    </div>
  );
}
