'use client';

import React, { useMemo } from 'react';
import { Users, Phone, Mail, ShoppingBag, MessageCircle, MapPin } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminCustomersPage() {
  const { orders, currentUser } = useStore();

  // Aggregate unique customers from placed orders
  const customers = useMemo(() => {
    const map = new Map<string, {
      name: string;
      phone: string;
      email: string;
      city: string;
      state: string;
      orderCount: number;
      totalSpent: number;
      lastOrderDate: string;
    }>();

    orders.forEach((o) => {
      const key = o.phone.trim();
      if (!map.has(key)) {
        map.set(key, {
          name: o.customer_name,
          phone: o.phone,
          email: o.email,
          city: o.city,
          state: o.state,
          orderCount: 1,
          totalSpent: o.total,
          lastOrderDate: o.created_at,
        });
      } else {
        const existing = map.get(key)!;
        existing.orderCount += 1;
        existing.totalSpent += o.total;
        if (new Date(o.created_at) > new Date(existing.lastOrderDate)) {
          existing.lastOrderDate = o.created_at;
        }
      }
    });

    // Also include logged in user if not placed order yet
    if (currentUser && !map.has(currentUser.phone)) {
      map.set(currentUser.phone, {
        name: currentUser.name,
        phone: currentUser.phone,
        email: currentUser.email,
        city: 'Pollachi',
        state: 'Tamil Nadu',
        orderCount: 0,
        totalSpent: 0,
        lastOrderDate: 'Registered User',
      });
    }

    return Array.from(map.values());
  }, [orders, currentUser]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Customer Directory
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Registered customer accounts, contact details, and purchase records.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-gray-600">Total Customers:</span>
          <span className="font-black text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg">
            {customers.length}
          </span>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        {customers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-200">
                <tr>
                  <th className="py-3.5 px-4">Customer Name</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Orders Placed</th>
                  <th className="py-3.5 px-4">Total Spent</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {customers.map((c, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900 text-sm">
                      {c.name}
                    </td>
                    <td className="py-3 px-4 font-mono">{c.phone}</td>
                    <td className="py-3 px-4 text-gray-500">{c.email || '—'}</td>
                    <td className="py-3 px-4">
                      {c.city}, {c.state}
                    </td>
                    <td className="py-3 px-4 font-bold text-gray-900">
                      {c.orderCount}
                    </td>
                    <td className="py-3 px-4 font-black text-[#c8102e]">
                      ₹{c.totalSpent}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <a
                        href={`https://wa.me/91${c.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                          `Hello ${c.name}, greetings from KSM Chappals Pollachi!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-lg border border-emerald-200"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-gray-500">
            No customers registered or placed orders yet.
          </div>
        )}
      </div>
    </div>
  );
}
