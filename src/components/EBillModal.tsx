'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Download, Printer, MessageCircle, Receipt, Check } from 'lucide-react';
import { Order } from '@/types';
import { downloadEBill, sendEBillToCustomer } from '@/lib/ebill';

interface EBillModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  isAdmin?: boolean;
}

export default function EBillModal({
  order,
  isOpen,
  onClose,
  isAdmin = false,
}: EBillModalProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendFeedback, setSendFeedback] = useState<string | null>(null);

  if (!isOpen || !order) return null;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadEBill(order);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSendToCustomer = async () => {
    setIsSending(true);
    setSendFeedback(null);
    try {
      const result = await sendEBillToCustomer(order);
      if (result === 'shared') {
        setSendFeedback('E-Bill shared successfully!');
      } else {
        setSendFeedback(
          'E-Bill PNG downloaded & customer WhatsApp opened! Attach the downloaded bill image in chat.'
        );
      }
    } finally {
      setIsSending(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs print:bg-white print:p-0">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-gray-200 max-h-[92vh] overflow-y-auto space-y-5 print:p-0 print:border-none print:shadow-none print:max-w-none print:w-full print:max-h-none">
        {/* Modal Header - Hidden during print */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-50 text-[#c8102e] flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 leading-tight">
                KSM Chappals E-Bill
              </h3>
              <p className="text-[11px] text-gray-500">Order #{order.order_number}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            aria-label="Close E-Bill modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable / Visual E-Bill Card */}
        <div className="bg-gray-50 p-3 sm:p-4 rounded-2xl border border-gray-200 print:bg-white print:border-none print:p-0">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs print:border-black print:shadow-none">
            {/* Top Brand Bar */}
            <div className="h-2 bg-[#c8102e]" />

            <div className="p-5 sm:p-6 space-y-5">
              {/* Shop Header with Logo */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white border border-gray-100 shrink-0">
                    <Image
                      src="/images/ksm-logo.png"
                      alt="KSM Chappals Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-lg tracking-tight text-gray-900 leading-none">
                      KSM CHAPPALS
                    </h4>
                    <p className="text-[11px] font-semibold text-gray-500 mt-1">
                      Pollachi&apos;s Trusted Footwear Shop &bull; 25 Years of Trust
                    </p>
                    <p className="text-[11px] text-gray-500">Pollachi, Tamil Nadu - 642001</p>
                    <p className="text-xs font-extrabold text-[#c8102e] mt-0.5">
                      Ph / WhatsApp: 9791349295
                    </p>
                  </div>
                </div>

                <span className="bg-gray-900 text-white text-[10px] font-black px-3 py-1 rounded tracking-wider uppercase shrink-0">
                  E-BILL
                </span>
              </div>

              {/* Bill Metadata */}
              <div className="grid grid-cols-3 gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">
                    Bill / Order No
                  </span>
                  <span className="font-mono font-extrabold text-gray-900">
                    {order.order_number}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">
                    Date &amp; Time
                  </span>
                  <span className="font-semibold text-gray-800">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">
                    Payment
                  </span>
                  <span
                    className={`font-extrabold ${
                      order.payment_status === 'Payment Confirmed'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {order.payment_status === 'Payment Confirmed'
                      ? 'PAID (UPI)'
                      : order.payment_status}
                  </span>
                </div>
              </div>

              {/* Billed To */}
              <div className="text-xs space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                  Billed To
                </span>
                <p className="font-extrabold text-sm text-gray-900">
                  {order.customer_name} &bull; Ph: {order.phone}
                </p>
                <p className="text-gray-600">
                  {order.address}, {order.city}, {order.state} - {order.pincode}
                </p>
              </div>

              {/* Items Table */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-900 text-white text-[10px] uppercase tracking-wider">
                    <tr>
                      <th className="py-2 px-3">Item Description</th>
                      <th className="py-2 px-2 text-center">Qty</th>
                      <th className="py-2 px-2 text-right">Rate</th>
                      <th className="py-2 px-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {order.items.map((item, idx) => (
                      <tr key={idx} className={idx % 2 === 1 ? 'bg-gray-50/70' : 'bg-white'}>
                        <td className="py-2.5 px-3">
                          <p className="font-bold text-gray-900">{item.product_name}</p>
                          {(item.size || item.colour) && (
                            <p className="text-[10px] text-gray-500">
                              {item.size ? `Size: ${item.size}` : ''}
                              {item.size && item.colour ? ' • ' : ''}
                              {item.colour ? `Colour: ${item.colour}` : ''}
                            </p>
                          )}
                        </td>
                        <td className="py-2.5 px-2 text-center font-bold text-gray-800">
                          {item.quantity}
                        </td>
                        <td className="py-2.5 px-2 text-right text-gray-600">
                          ₹{item.unit_price}
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-gray-900">
                          ₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Breakdown */}
              <div className="flex justify-end">
                <div className="w-full sm:w-64 space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">
                      ₹{order.subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {order.retail_discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Retail Discount</span>
                      <span className="font-bold">
                        -₹{order.retail_discount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Charge</span>
                    <span className="font-bold text-gray-900">
                      {order.delivery_charge !== null
                        ? order.delivery_charge === 0
                          ? 'FREE'
                          : `₹${order.delivery_charge.toLocaleString('en-IN')}`
                        : 'To be confirmed'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-red-50 border border-red-200 rounded-lg mt-2">
                    <span className="font-extrabold text-gray-900">GRAND TOTAL</span>
                    <span className="text-base font-black text-[#c8102e]">
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {order.utr_number && (
                <p className="text-[11px] font-mono text-gray-500">
                  UPI Ref / UTR: {order.utr_number}
                </p>
              )}

              {/* Thank You Footer */}
              <div className="pt-4 border-t border-dashed border-gray-300 text-center space-y-1">
                <p className="text-base font-black text-[#c8102e] tracking-tight">
                  Thank You! Visit Again!
                </p>
                <p className="text-[11px] font-semibold text-gray-600">
                  KSM Chappals, Pollachi &bull; For Orders &amp; Support: 9791349295
                </p>
                <p className="text-[10px] text-gray-400">
                  This is a computer-generated E-Bill.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Banner */}
        {sendFeedback && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2 print:hidden">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{sendFeedback}</span>
          </div>
        )}

        {/* Action Buttons - Hidden during print */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-gray-100 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="py-2.5 px-4 bg-gray-900 hover:bg-black text-white text-xs font-extrabold rounded-xl transition-colors flex items-center gap-1.5 disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Generating...' : 'Download E-Bill'}</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={handleSendToCustomer}
              disabled={isSending}
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl transition-colors shadow-md flex items-center gap-1.5 disabled:opacity-60"
            >
              <MessageCircle className="w-4 h-4" />
              <span>
                {isSending ? 'Preparing...' : 'Send E-Bill to Customer (WhatsApp)'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
