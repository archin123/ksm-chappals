'use client';

import React, { useState } from 'react';
import { Percent, ShieldAlert, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminOffersPage() {
  const { slipperOffer, updateSlipperOffer } = useStore();

  const [selectedDiscount, setSelectedDiscount] = useState<number>(
    slipperOffer.discount_percentage
  );
  const [isActive, setIsActive] = useState<boolean>(slipperOffer.is_active);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const allowedDiscounts = [0, 5, 10, 15];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDiscount > 15) {
      setErrorMsg('Store policy strictly prohibits slipper discounts above 15%.');
      return;
    }

    const res = updateSlipperOffer(selectedDiscount, isActive);
    if (res.success) {
      setSuccessMsg('Slipper retail offer updated successfully!');
      setErrorMsg(null);
      setTimeout(() => setSuccessMsg(null), 3000);
    } else {
      setErrorMsg(res.error || 'Failed to update offer');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c8102e] bg-red-50 px-3 py-1 rounded-full">
          Store Offers
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-2">
          Retail Slipper Offer Management
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Control the storewide retail discount applied exclusively to slippers (Men&apos;s, Women&apos;s, Kids&apos;).
        </p>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 max-w-2xl space-y-6">
        {successMsg && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2 font-bold">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          {/* Active Status Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div>
              <span className="font-bold text-sm text-gray-900 block">
                Enable Slipper Offer Banner &amp; Discounts
              </span>
              <span className="text-gray-500 text-xs">
                When enabled, qualifying slippers display the &quot;UP TO {selectedDiscount}% OFF&quot; badge on the website.
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#c8102e]"></div>
            </label>
          </div>

          {/* Discount Percentage Selector (Strictly 0%, 5%, 10%, 15% Max) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-bold uppercase tracking-wider text-gray-700 text-xs">
                Slipper Discount Percentage
              </label>
              <span className="text-[11px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded">
                Strict Limit: Max 15%
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {allowedDiscounts.map((discount) => (
                <button
                  key={discount}
                  type="button"
                  onClick={() => setSelectedDiscount(discount)}
                  className={`py-3 px-4 rounded-xl border font-black text-sm transition-all ${
                    selectedDiscount === discount
                      ? 'border-[#c8102e] bg-[#c8102e] text-white shadow-md scale-102'
                      : 'border-gray-200 bg-gray-50 text-gray-800 hover:border-gray-300'
                  }`}
                >
                  {discount}% OFF
                </button>
              ))}
            </div>
          </div>

          {/* Policy Compliance Box */}
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-2 text-gray-600 leading-relaxed">
            <h4 className="font-bold text-gray-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#c8102e]" />
              <span>Offer Policy &amp; Scope:</span>
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-[11px]">
              <li>
                <strong>Eligible Products:</strong> Applies strictly to slippers (Men&apos;s Slippers, Women&apos;s Slippers, Kids&apos; Slippers).
              </li>
              <li>
                <strong>Ineligible Products:</strong> Shoes, bags, caps, water bottles, purses, pencil boxes, pouches, raincoats, and umbrellas do not receive this offer.
              </li>
              <li>
                <strong>Retail Only:</strong> The slipper discount applies solely to retail orders. Wholesale customers must use separate wholesale prices.
              </li>
              <li>
                <strong>Ceiling Limit:</strong> The system enforces a strict 15% discount maximum.
              </li>
            </ul>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="py-3 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>SAVE OFFER SETTINGS</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
