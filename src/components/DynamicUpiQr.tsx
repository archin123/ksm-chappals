'use client';

import React, { useState } from 'react';
import { Copy, Check, ExternalLink, QrCode, Smartphone } from 'lucide-react';

interface DynamicUpiQrProps {
  upiId?: string;
  payeeName?: string;
  amount: number;
  orderNumber?: string;
}

export default function DynamicUpiQr({
  upiId = '9791349295@upi',
  payeeName = 'KSM Chappals',
  amount,
  orderNumber,
}: DynamicUpiQrProps) {
  const [copied, setCopied] = useState(false);

  const formattedAmount = amount.toFixed(2);
  const note = orderNumber ? `KSM Order ${orderNumber}` : 'KSM Chappals Footwear Order';

  // Standard NPCI UPI URI Scheme
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    payeeName
  )}&am=${formattedAmount}&cu=INR&tn=${encodeURIComponent(note)}`;

  // High-reliability QR Server generator
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&data=${encodeURIComponent(
    upiUri
  )}`;

  const handleCopyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white border-2 border-[#c8102e]/30 rounded-3xl p-5 shadow-lg space-y-4 text-center">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2 text-left">
          <div className="w-8 h-8 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center font-black">
            <QrCode className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-gray-900 leading-tight">
              Instant Dynamic UPI QR
            </h4>
            <p className="text-[11px] text-gray-500">Auto-filled: ₹{amount.toLocaleString('en-IN')}</p>
          </div>
        </div>

        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
          Exact Bill Ready
        </span>
      </div>

      {/* QR Code Container */}
      <div className="relative inline-block mx-auto p-3 bg-white rounded-2xl border-2 border-dashed border-gray-200 shadow-xs">
        <img
          src={qrImageUrl}
          alt={`Scan to pay ₹${amount} to KSM Chappals`}
          className="w-52 h-52 mx-auto rounded-lg"
          loading="eager"
        />
        <div className="mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          GPay • PhonePe • Paytm • BHIM
        </div>
      </div>

      {/* UPI Details Pill */}
      <div className="bg-gray-50 rounded-2xl p-3 flex items-center justify-between gap-2 border border-gray-200">
        <div className="text-left overflow-hidden">
          <p className="text-[10px] uppercase font-bold text-gray-500">Shop UPI ID</p>
          <p className="text-xs sm:text-sm font-black text-gray-900 truncate">{upiId}</p>
        </div>
        <button
          type="button"
          onClick={handleCopyUpiId}
          className="py-1.5 px-3 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1 shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Direct Mobile UPI Link (Opens App on Android / iOS) */}
      <div className="pt-1">
        <a
          href={upiUri}
          className="w-full py-3 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs sm:text-sm font-extrabold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          <Smartphone className="w-4 h-4" />
          <span>Pay via UPI App (Tap on Mobile)</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
        <p className="text-[10px] text-gray-400 mt-1.5">
          Scan with your camera or any UPI app. Amount and Order Note are already set.
        </p>
      </div>
    </div>
  );
}
