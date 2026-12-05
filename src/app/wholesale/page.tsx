'use client';

import React, { useState } from 'react';
import {
  PackageCheck,
  MessageCircle,
  Send,
  Building,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  CheckCircle2,
  AlertCircle,
  Package,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useLanguage } from '@/context/LanguageContext';

export default function WholesalePage() {
  const { language, t } = useLanguage();
  const { submitWholesaleEnquiry, generateWholesaleWhatsAppUrl, siteSettings } = useStore();

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [location, setLocation] = useState('');
  const [productsInterested, setProductsInterested] = useState('');
  const [approxQuantity, setApproxQuantity] = useState('');
  const [message, setMessage] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !businessName.trim() || !phone.trim() || !location.trim()) {
      setError('Please fill in your name, business name, phone, and shop location.');
      return;
    }

    submitWholesaleEnquiry({
      name: name.trim(),
      business_name: businessName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim() || phone.trim(),
      location: location.trim(),
      products_interested: productsInterested.trim() || 'Footwear & Accessories',
      approximate_quantity: approxQuantity.trim() || 'Bulk / Assorted',
      message: message.trim(),
    });

    setSubmitted(true);
    setError(null);
  };

  const whatsappUrl = generateWholesaleWhatsAppUrl({
    name,
    business_name: businessName,
    location,
    products_interested: productsInterested,
    approximate_quantity: approxQuantity,
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Hero */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-8 sm:p-12 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c8102e] bg-red-50 px-3 py-1 rounded-full mb-3">
              <PackageCheck className="w-3.5 h-3.5" />
              <span>B2B & Merchant Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
              Wholesale Footwear &amp; Accessories
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mt-3 leading-relaxed">
              Bulk orders are welcome. Contact KSM Chappals for wholesale pricing and availability. We supply high-demand slippers, formal and casual shoes, school and college backpacks, umbrellas, raincoats, and accessories across India with reliable packing and dedicated merchant support.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP FOR WHOLESALE</span>
              </a>

              <a
                href={`https://wa.me/91${siteSettings.whatsapp}?text=${encodeURIComponent(
                  'Hello KSM Chappals, please send me your wholesale footwear rate sheet and product catalog.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#111827] hover:bg-black text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md"
              >
                <Package className="w-4 h-4 text-red-400" />
                <span>REQUEST WHOLESALE CATALOG</span>
              </a>
            </div>

            {/* Standard Carton Pack Info */}
            <div className="mt-8 p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 font-bold">
                <Package className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-extrabold text-amber-900 text-sm">
                  Standard Carton Multi-Pack (12 &amp; 24 Pairs)
                </h4>
                <p className="text-gray-600 mt-0.5">
                  Pre-packed cartons with assorted size runs (UK Sizes 6, 7, 8, 9, 10) in standard color ratios. Ready for immediate transport dispatch across Tamil Nadu &amp; South India.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Grid: Form & Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Wholesale Enquiry */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs">
            <h2 className="text-xl font-black text-gray-900 mb-1">
              WHOLESALE ENQUIRY
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Submit your business details and requirements below. Our wholesale division will reach out promptly.
            </p>

            {submitted ? (
              <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-black text-emerald-900">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Thank you for your interest in KSM Chappals wholesale. Our Pollachi store management will contact you at {phone} with our wholesale catalog.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setBusinessName('');
                    setPhone('');
                    setWhatsapp('');
                    setLocation('');
                    setProductsInterested('');
                    setApproxQuantity('');
                    setMessage('');
                  }}
                  className="mt-4 text-xs font-bold text-emerald-800 underline hover:text-emerald-900"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Sri Balaji Footwear"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="If different from phone"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Shop / Warehouse Location (City & State) *
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Coimbatore, Tamil Nadu"
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Products Interested In
                    </label>
                    <input
                      type="text"
                      value={productsInterested}
                      onChange={(e) => setProductsInterested(e.target.value)}
                      placeholder="e.g. Men's slippers, school bags"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Approximate Quantity
                    </label>
                    <input
                      type="text"
                      value={approxQuantity}
                      onChange={(e) => setApproxQuantity(e.target.value)}
                      placeholder="e.g. 50 pairs / 100 units"
                      className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Message / Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your requirements, target price points, or delivery timeline..."
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>SEND WHOLESALE ENQUIRY</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Information & Policies */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-5">
              <h3 className="text-base font-black text-gray-900">
                Wholesale Terms &amp; Policies
              </h3>

              <div className="space-y-4 text-xs text-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Distinct Wholesale Pricing</h4>
                    <p className="mt-0.5">
                      Wholesale rates are strictly calculated per bulk quantity. Retail slipper offers do not automatically apply to wholesale purchases.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0 mt-0.5">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Pan-India Parcel &amp; Transport</h4>
                    <p className="mt-0.5">
                      We dispatch bulk consignments across Tamil Nadu and Pan-India via dependable logistics and lorry transport.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center shrink-0 mt-0.5">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">25 Years of Trust</h4>
                    <p className="mt-0.5">
                      KEY YES YEM Chappals has built relationships with retail dealers, schools, and institutional buyers for over 25 years.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <p className="text-xs font-bold text-gray-900">Need Immediate Assistance?</p>
                <p className="text-xs text-gray-500">
                  Call or WhatsApp our shop team directly at <span className="font-bold text-gray-900">{siteSettings.phone}</span>.
                </p>
                <a
                  href={`tel:${siteSettings.phone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c8102e] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" /> Call +91 {siteSettings.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
