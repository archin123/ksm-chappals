'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle,
  Clock,
  MessageCircle,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Truck,
  MapPin,
  ExternalLink,
  Package,
  Check,
  Send,
  Receipt,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import EmptyState from '@/components/EmptyState';
import DynamicUpiQr from '@/components/DynamicUpiQr';
import EBillModal from '@/components/EBillModal';

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params?.id as string;
  const { getOrderById, generateOrderWhatsAppUrl, updateOrderUtr } = useStore();
  const [utrInput, setUtrInput] = useState('');
  const [utrSaved, setUtrSaved] = useState(false);
  const [isEBillOpen, setIsEBillOpen] = useState(false);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4">
        <EmptyState
          type="no-orders"
          title="Order not found"
          message="We could not locate this order. It may have expired or the link is incorrect."
          actionText="Return to Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  const isConfirmationPending = order.payment_status === 'Payment Confirmation Pending';
  const isPaymentPending = order.payment_status === 'Payment Pending';

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 sm:p-10 space-y-8">
          {/* Header Status */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full inline-block">
                Order Received
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Thank You for Your Order!
              </h1>
              <p className="text-sm text-gray-500">
                Order Reference: <span className="font-mono font-bold text-gray-900">{order.order_number}</span>
              </p>
            </div>
          </div>

          {/* Payment Status Alert Box */}
          <div
            className={`p-4 sm:p-5 rounded-xl border text-sm space-y-2 ${
              isConfirmationPending
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-base">
              <Clock className="w-5 h-5 shrink-0" />
              <span>
                {isConfirmationPending
                  ? 'Your payment is awaiting confirmation from KSM Chappals.'
                  : 'Please complete your UPI payment to proceed with your order.'}
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {isConfirmationPending
                ? 'Your order has been received. Your payment is being verified by KSM Chappals. Once verified by our shop team, your order status will be updated to Confirmed.'
                : `Your order has been saved. Please complete the UPI payment of ₹${order.total} to 9791349295@upi to confirm your order.`}
            </p>
          </div>

          {/* Courier Tracking Status (if shipped) */}
          {order.tracking_number && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-emerald-900 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  Shipment Dispatched!
                </span>
                <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  {order.courier_name || 'Courier'}
                </span>
              </div>
              <p className="text-gray-700">
                AWB / Tracking Number: <span className="font-mono font-bold text-gray-900">{order.tracking_number}</span>
              </p>
              {order.tracking_url && (
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 underline"
                >
                  <span>Track Package Live on Courier Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Dynamic UPI QR Code & UTR Input (if payment is still pending/unconfirmed) */}
          {order.payment_status !== 'Payment Confirmed' && (
            <div className="space-y-4">
              <DynamicUpiQr
                amount={order.total}
                upiId={order.upi_id || '9791349295@upi'}
                orderNumber={order.order_number}
              />

              {/* UTR Input / Display */}
              {order.utr_number ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs flex items-center justify-between text-emerald-800">
                  <span className="font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Submitted UPI UTR / Ref:
                  </span>
                  <span className="font-mono font-black">{order.utr_number}</span>
                </div>
              ) : (
                <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl space-y-2 text-xs">
                  <p className="font-bold text-gray-800">Already paid? Enter your 12-digit UPI Reference / UTR Number:</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={16}
                      value={utrInput}
                      onChange={(e) => setUtrInput(e.target.value)}
                      placeholder="e.g. 423871928371 (from GPay / PhonePe / Paytm)"
                      className="flex-1 p-2.5 bg-white border border-gray-300 rounded-lg font-mono text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (utrInput.trim()) {
                          updateOrderUtr(order.id, utrInput.trim());
                          setUtrSaved(true);
                        }
                      }}
                      className="py-2.5 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold rounded-lg shrink-0 flex items-center gap-1 text-xs"
                    >
                      <Send className="w-3 h-3" />
                      <span>Save UTR</span>
                    </button>
                  </div>
                  {utrSaved && <p className="text-emerald-700 font-bold text-[11px]">✓ UTR recorded successfully!</p>}
                </div>
              )}
            </div>
          )}

          {/* Order Details Summary Grid */}
          <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-700 pb-2 border-b border-gray-200">
              Order Summary
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-gray-500 block">Customer Name</span>
                <span className="font-bold text-gray-900 text-sm mt-0.5 block">
                  {order.customer_name}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block">Phone</span>
                <span className="font-bold text-gray-900 text-sm mt-0.5 block">
                  {order.phone}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block">Payment Status</span>
                <span
                  className={`inline-block font-bold px-2 py-0.5 rounded-full text-[11px] mt-1 ${
                    order.payment_status === 'Payment Confirmed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : order.payment_status === 'Payment Confirmation Pending'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {order.payment_status}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block">Order Status</span>
                <span className="inline-block font-bold px-2 py-0.5 rounded-full text-[11px] mt-1 bg-gray-200 text-gray-800">
                  {order.order_status}
                </span>
              </div>
            </div>

            {/* Purchased Items List */}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <span className="text-xs font-semibold text-gray-500 block">
                Ordered Items:
              </span>
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs py-1">
                  <div>
                    <span className="font-bold text-gray-900">{item.product_name}</span>
                    <span className="text-gray-500 ml-2">
                      {item.size ? `Size: ${item.size} ` : ''}
                      {item.colour ? `• ${item.colour} ` : ''}
                      • Qty: {item.quantity}
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ₹{item.unit_price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals Breakdown */}
            <div className="pt-3 border-t border-gray-200 space-y-1 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              {order.retail_discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Retail Discount</span>
                  <span>-₹{order.retail_discount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span>
                  {order.delivery_charge !== null
                    ? order.delivery_charge === 0
                      ? 'FREE'
                      : `₹${order.delivery_charge}`
                    : 'To be confirmed'}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-300 flex justify-between text-sm font-extrabold text-gray-900">
                <span>Total Amount</span>
                <span className="text-base text-[#c8102e]">₹{order.total}</span>
              </div>
            </div>

            {/* Delivery address */}
            <div className="pt-2 text-xs text-gray-600 border-t border-gray-200">
              <span className="font-bold text-gray-700 block mb-0.5">Shipping Address:</span>
              <p>
                {order.address}, {order.city}, {order.state} - {order.pincode}
              </p>
            </div>
          </div>

          {/* Action Buttons (Strictly matching Section 50) */}
          <div className="space-y-3 pt-2">
            {/* 1. SEND ORDER DETAILS ON WHATSAPP */}
            <a
              href={generateOrderWhatsAppUrl(order)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>SEND ORDER DETAILS ON WHATSAPP</span>
            </a>

            {/* 1b. VIEW / DOWNLOAD E-BILL */}
            <button
              type="button"
              onClick={() => setIsEBillOpen(true)}
              className="w-full py-3 px-4 bg-gray-900 hover:bg-black text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Receipt className="w-4 h-4" />
              <span>VIEW &amp; DOWNLOAD E-BILL</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 2. VIEW MY ORDER */}
              <Link
                href={`/account/orders/${order.id}`}
                className="py-3 px-4 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>VIEW MY ORDER</span>
              </Link>

              {/* 3. CONTINUE SHOPPING */}
              <Link
                href="/shop"
                className="py-3 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>CONTINUE SHOPPING</span>
              </Link>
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
