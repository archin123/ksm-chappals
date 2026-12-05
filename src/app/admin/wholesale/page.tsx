'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Phone,
  MessageCircle,
  Building,
  MapPin,
  Calendar,
  CheckCircle,
  Filter,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { WholesaleStatus } from '@/types';

export default function AdminWholesalePage() {
  const { wholesaleEnquiries, updateWholesaleStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredEnquiries = wholesaleEnquiries.filter((e) => {
    if (statusFilter === 'all') return true;
    return e.status === statusFilter;
  });

  const getStatusBadge = (status: WholesaleStatus) => {
    switch (status) {
      case 'New':
        return 'bg-amber-100 text-amber-800 border-amber-300 font-extrabold';
      case 'Contacted':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Closed':
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Wholesale Enquiries
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Bulk orders, merchant requests, and wholesale dealer communications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700"
          >
            <option value="all">All Enquiries ({wholesaleEnquiries.length})</option>
            <option value="New">New Enquiries</option>
            <option value="Contacted">Contacted</option>
            <option value="Completed">Completed</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Enquiries Grid / Cards */}
      {filteredEnquiries.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredEnquiries.map((enquiry) => {
            const cleanPhone = (enquiry.whatsapp || enquiry.phone).replace(/\D/g, '');
            const whatsappMsg = `Hello ${enquiry.name}, regarding your wholesale enquiry for ${enquiry.business_name} from KSM Chappals Pollachi...`;

            return (
              <div
                key={enquiry.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-gray-900">{enquiry.name}</span>
                      <span className="text-gray-400">&bull;</span>
                      <span className="font-bold text-sm text-[#c8102e] flex items-center gap-1">
                        <Building className="w-3.5 h-3.5" />
                        {enquiry.business_name}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Received on {new Date(enquiry.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-semibold">Status:</span>
                    <select
                      value={enquiry.status}
                      onChange={(e) =>
                        updateWholesaleStatus(enquiry.id, e.target.value as WholesaleStatus)
                      }
                      className={`text-xs font-bold rounded-lg border py-1 px-2.5 ${getStatusBadge(
                        enquiry.status
                      )}`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Completed">Completed</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                    <span className="text-gray-400 uppercase tracking-wider font-bold block text-[10px]">
                      Contact Details
                    </span>
                    <p className="font-semibold text-gray-800">Phone: {enquiry.phone}</p>
                    {enquiry.whatsapp && (
                      <p className="text-emerald-700">WhatsApp: {enquiry.whatsapp}</p>
                    )}
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                    <span className="text-gray-400 uppercase tracking-wider font-bold block text-[10px]">
                      Store Location
                    </span>
                    <p className="font-semibold text-gray-800 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-500" />
                      {enquiry.location}
                    </p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                    <span className="text-gray-400 uppercase tracking-wider font-bold block text-[10px]">
                      Requirements
                    </span>
                    <p className="font-bold text-gray-900">{enquiry.products_interested}</p>
                    <p className="text-gray-600">Quantity: {enquiry.approximate_quantity}</p>
                  </div>
                </div>

                {/* Message */}
                {enquiry.message && (
                  <div className="p-3 bg-gray-50/80 rounded-xl text-xs text-gray-700">
                    <strong className="text-gray-900 block mb-0.5">Message:</strong>
                    <p className="italic leading-relaxed">{enquiry.message}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-2 flex items-center justify-between">
                  <a
                    href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Merchant</span>
                  </a>

                  <a
                    href={`tel:${enquiry.phone}`}
                    className="inline-flex items-center gap-1.5 py-2 px-3 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Phone</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 border border-gray-200 shadow-xs text-center space-y-2">
          <Briefcase className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-gray-800">
            No wholesale enquiries yet.
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            When bulk buyers and merchants submit the enquiry form on the Wholesale page, they will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
