'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { X, Printer, Truck, Check, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { Order } from '@/types';

interface PrintShippingLabelModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PrintShippingLabelModal({
  order,
  isOpen,
  onClose,
}: PrintShippingLabelModalProps) {
  const [printFormat, setPrintFormat] = useState<'thermal' | 'a4'>('thermal');
  const printAreaRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      {/* Non-printing Modal Wrapper */}
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-gray-200 max-h-[92vh] overflow-y-auto space-y-5 print:p-0 print:border-none print:shadow-none print:max-w-none print:w-full">
        {/* Modal Controls - Hidden during print */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 print:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center font-bold">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 leading-tight">
                Print Courier Shipping Label &amp; Invoice
              </h3>
              <p className="text-[11px] text-gray-500">Order #{order.order_number}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Format switch */}
            <div className="flex bg-gray-100 p-0.5 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setPrintFormat('thermal')}
                className={`py-1.5 px-3 rounded-lg transition-colors ${
                  printFormat === 'thermal' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'
                }`}
              >
                3-inch Thermal
              </button>
              <button
                type="button"
                onClick={() => setPrintFormat('a4')}
                className={`py-1.5 px-3 rounded-lg transition-colors ${
                  printFormat === 'a4' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'
                }`}
              >
                Standard A4/A5
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Label Viewport */}
        <div className="flex justify-center p-2 bg-gray-50 rounded-2xl border border-gray-200 print:bg-white print:border-none print:p-0">
          <div
            ref={printAreaRef}
            className={`bg-white border-2 border-dashed border-gray-400 p-5 rounded-xl text-gray-900 shadow-xs print:border-2 print:border-black print:p-4 print:shadow-none ${
              printFormat === 'thermal' ? 'w-[340px] text-xs' : 'w-full max-w-[500px] text-sm'
            }`}
          >
            {/* Top Shop Info */}
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <div className="flex items-center gap-2.5">
                <div className="relative w-12 h-12 bg-white rounded-md shrink-0">
                  <Image
                    src="/images/ksm-logo.png"
                    alt="KSM Chappals Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-black text-sm tracking-tight leading-none text-black">
                    KSM CHAPPALS
                  </h4>
                  <p className="text-[10px] text-gray-600 font-bold">25 Years of Trust • Pollachi</p>
                  <p className="text-[9px] text-gray-500">Ph: 9791349295</p>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block bg-black text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">
                  PREPAID UPI
                </span>
                <p className="text-[9px] font-bold text-red-600 mt-0.5">NO COD TO COLLECT</p>
              </div>
            </div>

            {/* Courier Barcode Representation */}
            <div className="py-2.5 text-center border-b border-gray-300 my-2">
              <p className="font-mono text-xl tracking-widest font-black uppercase text-black">
                *{order.order_number}*
              </p>
              <p className="text-[9px] text-gray-500 font-mono">
                AWB / ORDER: {order.tracking_number || order.order_number}
              </p>
              {order.courier_name && (
                <p className="text-[10px] font-extrabold text-blue-800 uppercase mt-0.5">
                  COURIER: {order.courier_name}
                </p>
              )}
            </div>

            {/* SHIP TO (Customer Address) */}
            <div className="border-b-2 border-black pb-3 space-y-1">
              <p className="text-[9px] uppercase font-black tracking-wider text-gray-500">
                DELIVER TO:
              </p>
              <p className="font-black text-sm text-black uppercase leading-tight">
                {order.customer_name}
              </p>
              <p className="text-xs leading-relaxed text-gray-800">{order.address}</p>
              <p className="text-xs font-bold text-gray-800">
                {order.city}, {order.state} -{' '}
                <span className="font-black text-sm bg-yellow-200 px-1 text-black">
                  {order.pincode}
                </span>
              </p>
              <p className="text-xs font-black text-black pt-0.5">📞 Phone: {order.phone}</p>
            </div>

            {/* Order Items Table */}
            <div className="py-2.5 border-b border-gray-300">
              <p className="text-[9px] uppercase font-black text-gray-500 mb-1">
                PACKAGE CONTENTS:
              </p>
              <div className="space-y-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="font-semibold text-gray-900 leading-tight">
                      {item.quantity}x {item.product_name}
                      {item.size && ` (Sz: ${item.size})`}
                      {item.colour && ` (${item.colour})`}
                    </span>
                    <span className="font-mono font-bold text-gray-700 shrink-0">
                      ₹{item.unit_price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals & Sender */}
            <div className="pt-2 text-xs flex justify-between items-end">
              <div>
                <p className="text-[9px] uppercase font-black text-gray-500">RETURN ADDRESS:</p>
                <p className="text-[10px] font-bold text-gray-700 leading-tight">
                  KSM Chappals, Pollachi, TN - 642001
                </p>
                <p className="text-[9px] text-gray-500">Ph: 9791349295</p>
              </div>

              <div className="text-right">
                <p className="text-[10px] text-gray-500 font-bold">TOTAL VALUE</p>
                <p className="text-base font-black text-black">₹{order.total.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-dashed border-gray-300 text-center">
              <p className="text-[11px] font-black text-black">Thank You! Visit Again!</p>
            </div>
          </div>
        </div>

        {/* Modal Action Buttons - Hidden during print */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100 print:hidden">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-5 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-extrabold rounded-xl transition-colors shadow-md flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>PRINT LABEL</span>
          </button>
        </div>
      </div>
    </div>
  );
}
