'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Clock,
  CheckCircle,
  Package,
  AlertTriangle,
  IndianRupee,
  PlusCircle,
  ArrowRight,
  ShieldAlert,
  Calendar,
  Phone,
  User,
  ExternalLink,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminDashboardPage() {
  const { orders, products, categories, wholesaleEnquiries } = useStore();

  // Statistics calculation
  const totalOrders = orders.length;

  const todayStr = new Date().toISOString().slice(0, 10);
  const todaysOrders = orders.filter((o) => o.created_at.startsWith(todayStr)).length;

  const pendingOrders = orders.filter((o) => o.order_status === 'Pending').length;

  const paymentConfirmationPending = orders.filter(
    (o) => o.payment_status === 'Payment Confirmation Pending'
  ).length;

  const confirmedPayments = orders.filter(
    (o) => o.payment_status === 'Payment Confirmed'
  ).length;

  const totalProducts = products.length;

  const outOfStockProducts = products.filter(
    (p) => p.stock_status === 'out_of_stock' || p.stock_quantity <= 0
  ).length;

  const totalRevenue = orders
    .filter((o) => o.payment_status === 'Payment Confirmed')
    .reduce((acc, o) => acc + o.total, 0);

  const newWholesaleCount = wholesaleEnquiries.filter((w) => w.status === 'New').length;

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#c8102e] bg-red-50 px-3 py-1 rounded-full">
            Admin Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-2">
            Store Performance Dashboard
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage your footwear inventory, manual UPI payment verifications, and customer orders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/products?action=new"
            className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>ADD PRODUCT</span>
          </Link>
          <Link
            href="/admin/orders?filter=confirmation_pending"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>VERIFY PAYMENTS ({paymentConfirmationPending})</span>
          </Link>
        </div>
      </div>

      {/* High-priority Action Banner if Payment Confirmation Pending */}
      {paymentConfirmationPending > 0 && (
        <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-blue-900">
                Action Required: {paymentConfirmationPending} Payment(s) Awaiting Verification
              </h3>
              <p className="text-xs text-blue-700">
                Customers clicked &quot;YES, PAYMENT COMPLETED&quot;. Please verify UPI receipts in your bank/GPay/PhonePe account and confirm the orders.
              </p>
            </div>
          </div>
          <Link
            href="/admin/orders?filter=confirmation_pending"
            className="py-2 px-4 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
          >
            Review &amp; Verify Now
          </Link>
        </div>
      )}

      {/* 8 Metric KPI Cards Grid (Strictly per Section 25) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* 1. Total Orders */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-black text-gray-900">{totalOrders}</p>
          <span className="text-[11px] text-gray-400">All-time placed</span>
        </div>

        {/* 2. Today's Orders */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">Today&apos;s Orders</span>
            <Calendar className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-black text-gray-900">{todaysOrders}</p>
          <span className="text-[11px] text-gray-400">Placed today</span>
        </div>

        {/* 3. Pending Orders */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-amber-600">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Orders</span>
            <Clock className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-amber-700">{pendingOrders}</p>
          <span className="text-[11px] text-gray-400">Order status Pending</span>
        </div>

        {/* 4. Payment Confirmation Pending */}
        <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-xs space-y-1 bg-blue-50/20">
          <div className="flex items-center justify-between text-blue-700">
            <span className="text-xs font-bold uppercase tracking-wider">Verify Payments</span>
            <ShieldAlert className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-blue-700">{paymentConfirmationPending}</p>
          <span className="text-[11px] text-blue-600 font-medium">Customer claimed paid</span>
        </div>

        {/* 5. Confirmed Payments */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-xs font-bold uppercase tracking-wider">Confirmed Payments</span>
            <CheckCircle className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-emerald-700">{confirmedPayments}</p>
          <span className="text-[11px] text-gray-400">Verified by admin</span>
        </div>

        {/* 6. Total Products */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Products</span>
            <Package className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-black text-gray-900">{totalProducts}</p>
          <span className="text-[11px] text-gray-400">{categories.length} categories</span>
        </div>

        {/* 7. Out of Stock Products */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-red-600">
            <span className="text-xs font-bold uppercase tracking-wider">Out of Stock</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-red-700">{outOfStockProducts}</p>
          <span className="text-[11px] text-gray-400">Needs restock</span>
        </div>

        {/* 8. Total Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#c8102e]">
            <span className="text-xs font-bold uppercase tracking-wider">Revenue</span>
            <IndianRupee className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-[#c8102e]">₹{totalRevenue}</p>
          <span className="text-[11px] text-gray-400">Confirmed orders</span>
        </div>
      </div>

      {/* Orders Table Section */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-gray-900">
              Recent Orders
            </h2>
            <p className="text-xs text-gray-500">
              All customer orders placed via website checkout
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-[#c8102e] hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-200">
                <tr>
                  <th className="py-3.5 px-4">Order ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Payment Status</th>
                  <th className="py-3.5 px-4">Order Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {orders.slice(0, 10).map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-gray-900">
                      {order.order_number}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {order.customer_name}
                    </td>
                    <td className="py-3.5 px-4 text-gray-600">{order.phone}</td>
                    <td className="py-3.5 px-4 text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 font-black text-gray-900">
                      ₹{order.total}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block font-bold px-2 py-0.5 rounded-full text-[11px] ${
                          order.payment_status === 'Payment Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.payment_status === 'Payment Confirmation Pending'
                            ? 'bg-blue-100 text-blue-800 font-black'
                            : order.payment_status === 'Payment Failed'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.payment_status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block font-semibold px-2 py-0.5 rounded-full text-[11px] bg-gray-100 text-gray-800 border border-gray-200">
                        {order.order_status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/admin/orders?view=${order.id}`}
                        className="inline-flex items-center gap-1 font-bold text-xs text-[#c8102e] hover:underline"
                      >
                        <span>Manage</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-gray-500">
            No orders received yet. Placed orders will appear here for verification.
          </div>
        )}
      </div>
    </div>
  );
}
