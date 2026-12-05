'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  Package,
  MapPin,
  LogOut,
  Plus,
  Trash2,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Address } from '@/types';

export default function AccountPage() {
  const router = useRouter();
  const { currentUser, logoutCustomer, orders } = useStore();

  const [addresses, setAddresses] = useState<Address[]>(currentUser?.addresses || []);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddrLine, setNewAddrLine] = useState('');
  const [newCity, setNewCity] = useState('Pollachi');
  const [newState, setNewState] = useState('Tamil Nadu');
  const [newPincode, setNewPincode] = useState('642001');

  if (!currentUser) {
    return (
      <div className="bg-gray-50 min-h-screen py-16 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 bg-white p-8 rounded-3xl border border-gray-200 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-red-50 text-[#c8102e] flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-gray-900">Sign In Required</h2>
          <p className="text-xs text-gray-500">
            Please sign in with Google or your mobile number to view your profile, addresses, and orders.
          </p>
          <Link
            href="/login"
            className="inline-block w-full py-3 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold text-sm rounded-xl transition-colors"
          >
            Go to Customer Login
          </Link>
        </div>
      </div>
    );
  }

  // Filter orders belonging to this customer
  const customerOrders = orders.filter(
    (o) =>
      o.phone === currentUser.phone ||
      (currentUser.email && o.email === currentUser.email)
  );

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrLine.trim() || !newPincode.trim()) return;

    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      name: currentUser.name,
      phone: currentUser.phone,
      address_line: newAddrLine.trim(),
      city: newCity.trim(),
      state: newState.trim(),
      pincode: newPincode.trim(),
    };

    setAddresses([...addresses, newAddr]);
    setNewAddrLine('');
    setShowAddressForm(false);
  };

  const handleRemoveAddress = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  const handleLogout = () => {
    logoutCustomer();
    router.push('/');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-50 text-[#c8102e] flex items-center justify-center font-black text-2xl border border-red-100">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                Welcome, {currentUser.name}
              </h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                <span>{currentUser.phone}</span>
                {currentUser.email && <span>&bull; {currentUser.email}</span>}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/account/orders"
              className="py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Package className="w-4 h-4 text-gray-600" />
              <span>My Orders ({customerOrders.length})</span>
            </Link>

            <button
              onClick={handleLogout}
              className="py-2.5 px-4 bg-white border border-gray-300 hover:bg-red-50 hover:text-red-700 text-gray-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Dashboard Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Profile & Saved Addresses */}
          <div className="lg:col-span-6 space-y-6">
            {/* Customer Details Box */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
                <User className="w-4 h-4 text-[#c8102e]" />
                <span>Profile Information</span>
              </h2>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-gray-500 block">Full Name</span>
                  <span className="font-bold text-gray-900 text-sm">{currentUser.name}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Registered Phone</span>
                  <span className="font-bold text-gray-900 text-sm">{currentUser.phone}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Email</span>
                  <span className="font-bold text-gray-900 text-sm">{currentUser.email || 'Not specified'}</span>
                </div>
              </div>
            </div>

            {/* Saved Addresses Box */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#c8102e]" />
                  <span>Saved Addresses</span>
                </h2>
                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-xs font-bold text-[#c8102e] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Address
                  </button>
                )}
              </div>

              {/* Add Address Form */}
              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="p-4 bg-gray-50 rounded-xl space-y-3 border border-gray-200">
                  <h4 className="text-xs font-bold text-gray-900">Add New Shipping Address</h4>
                  <div>
                    <label className="text-[11px] text-gray-600 block mb-1">Full Street Address *</label>
                    <input
                      type="text"
                      required
                      value={newAddrLine}
                      onChange={(e) => setNewAddrLine(e.target.value)}
                      placeholder="Door No, Street Name"
                      className="w-full text-xs p-2.5 bg-white border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[11px] text-gray-600 block mb-1">City</label>
                      <input
                        type="text"
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="w-full text-xs p-2 bg-white border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-gray-600 block mb-1">State</label>
                      <input
                        type="text"
                        value={newState}
                        onChange={(e) => setNewState(e.target.value)}
                        className="w-full text-xs p-2 bg-white border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-gray-600 block mb-1">Pincode</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={newPincode}
                        onChange={(e) => setNewPincode(e.target.value)}
                        className="w-full text-xs p-2 bg-white border border-gray-300 rounded-lg font-mono font-bold"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="submit"
                      className="py-1.5 px-3 bg-[#c8102e] text-white text-xs font-bold rounded-lg shadow-xs"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="py-1.5 px-3 bg-gray-200 text-gray-700 text-xs rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Addresses List */}
              {addresses.length > 0 ? (
                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-bold text-gray-900">{addr.name}</p>
                        <p className="text-gray-600">
                          {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                        <p className="text-gray-500 text-[11px]">{addr.phone}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveAddress(addr.id)}
                        className="text-gray-400 hover:text-red-600 p-1"
                        title="Delete Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">No saved addresses yet.</p>
              )}
            </div>
          </div>

          {/* Recent Orders Box */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#c8102e]" />
                <span>My Recent Orders</span>
              </h2>
              <Link
                href="/account/orders"
                className="text-xs font-bold text-[#c8102e] hover:underline flex items-center gap-1"
              >
                <span>View All Orders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {customerOrders.length > 0 ? (
              <div className="space-y-3">
                {customerOrders.slice(0, 5).map((order) => (
                  <Link
                    key={order.id}
                    href={`/account/orders/${order.id}`}
                    className="block p-4 bg-gray-50 hover:bg-red-50/30 border border-gray-200 hover:border-red-200 rounded-xl transition-all text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold font-mono text-gray-900">
                        {order.order_number}
                      </span>
                      <span className="font-extrabold text-[#c8102e]">
                        ₹{order.total}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-gray-500">
                      <span>{order.items.length} item(s)</span>
                      <span>{new Date(order.created_at).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          order.payment_status === 'Payment Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.payment_status === 'Payment Confirmation Pending'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.payment_status}
                      </span>

                      <span className="px-2 py-0.5 rounded-full font-bold text-[10px] bg-gray-200 text-gray-800">
                        Status: {order.order_status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 space-y-2">
                <Package className="w-10 h-10 text-gray-300 mx-auto" />
                <p className="text-xs font-bold text-gray-800">No orders placed yet.</p>
                <p className="text-[11px] text-gray-500">Browse our collections and place your first order!</p>
                <Link
                  href="/shop"
                  className="inline-block mt-2 py-2 px-4 bg-[#c8102e] text-white text-xs font-bold rounded-lg"
                >
                  Explore Shop
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
