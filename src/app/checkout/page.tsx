'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  CreditCard,
  QrCode,
  ShieldCheck,
  Truck,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  MapPin,
  User,
  Phone,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useLanguage } from '@/context/LanguageContext';
import DynamicUpiQr from '@/components/DynamicUpiQr';
import { OrderItem, PaymentStatus } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    calculateDeliveryCharge,
    createOrder,
    clearCart,
    siteSettings,
    currentUser,
  } = useStore();

  // Form Fields
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Pollachi');
  const [state, setState] = useState('Tamil Nadu');
  const [pincode, setPincode] = useState('642001');
  const [utrNumber, setUtrNumber] = useState('');

  // UPI payment state
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const isPollachiLocal = pincode.trim().startsWith('642');

  // Delivery charge calculation
  const subtotalAfterDiscount = cartSubtotal - cartDiscount;
  const { charge: calculatedDelivery, ruleApplied } = calculateDeliveryCharge(
    pincode,
    state,
    subtotalAfterDiscount
  );

  const finalDeliveryCharge = calculatedDelivery !== null ? calculatedDelivery : null;
  const grandTotal = subtotalAfterDiscount + (finalDeliveryCharge || 0);

  // Auto redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      router.push('/cart');
    }
  }, [cart, router]);

  // Copy UPI ID helper
  const handleCopyUpi = () => {
    navigator.clipboard.writeText(siteSettings.upi_id);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) errors.name = 'Please enter your full name';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10)
      errors.phone = 'Please enter a valid 10-digit mobile number';
    if (!email.trim() || !email.includes('@'))
      errors.email = 'Please enter a valid email address';
    if (!addressLine.trim()) errors.address = 'Please enter complete delivery address';
    if (!city.trim()) errors.city = 'Please enter your city / town';
    if (!state.trim()) errors.state = 'Please enter your state';
    if (!pincode.trim() || pincode.trim().length !== 6)
      errors.pincode = 'Please enter a valid 6-digit postal pincode';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setShowUpiModal(true);
  };

  // Submit order with selected Payment Status
  const handleFinalizeOrder = (paymentStatusChoice: 'completed' | 'pending') => {
    setIsSubmitting(true);

    const paymentStatus: PaymentStatus =
      paymentStatusChoice === 'completed'
        ? 'Payment Confirmation Pending' // Customer claims paid -> awaits admin confirmation
        : 'Payment Pending'; // Customer will pay later

    const orderItems: OrderItem[] = cart.map((item) => ({
      product_id: item.product.id,
      product_name: item.product.name,
      quantity: item.quantity,
      size: item.size,
      colour: item.colour,
      unit_price: item.unit_price,
      original_price: item.original_unit_price,
      image_url: item.product.images?.[0] || undefined,
    }));

    const newOrder = createOrder({
      customer_name: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: addressLine.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      items: orderItems,
      subtotal: cartSubtotal,
      retail_discount: cartDiscount,
      delivery_charge: finalDeliveryCharge,
      total: grandTotal,
      payment_method: 'UPI',
      upi_id: siteSettings.upi_id,
      payment_status: paymentStatus,
      order_status: 'Pending',
      utr_number: utrNumber.trim() || undefined,
      delivery_type: isPollachiLocal ? 'pollachi_local' : (pincode.startsWith('6') ? 'tamil_nadu' : 'pan_india'),
    });

    clearCart();
    router.push(`/order-confirmation/${newOrder.id}`);
  };

  // UPI deep link
  const upiDeepLink = `upi://pay?pa=${siteSettings.upi_id}&pn=KSM%20Chappals&am=${grandTotal}&cu=INR&tn=KSM%20Order`;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-8">
          Checkout & UPI Payment
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Delivery Address */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <MapPin className="w-5 h-5 text-[#c8102e]" />
              <h2 className="text-lg font-bold text-gray-900">
                Delivery Address (Pan-India Shipping)
              </h2>
            </div>

            <form onSubmit={handleOpenPayment} className="space-y-4">
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Customer Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter full name"
                    className={`w-full text-sm p-3 pl-10 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                      formErrors.name ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                    }`}
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                </div>
                {formErrors.name && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.name}</p>
                )}
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Mobile Phone Number *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full text-sm p-3 pl-10 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                        formErrors.phone ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                      }`}
                    />
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  </div>
                  {formErrors.phone && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={`w-full text-sm p-3 pl-10 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                        formErrors.email ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                      }`}
                    />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  </div>
                  {formErrors.email && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Full Street Address (Door No, Building, Street) *
                </label>
                <textarea
                  rows={2}
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="e.g. 14/B, Gandhi Road, Near Bus Stand"
                  className={`w-full text-sm p-3 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                    formErrors.address ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                  }`}
                />
                {formErrors.address && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.address}</p>
                )}
              </div>

              {/* City, State, Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={`w-full text-sm p-3 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                      formErrors.city ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                    }`}
                  />
                  {formErrors.city && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className={`w-full text-sm p-3 border rounded-xl focus:outline-hidden focus:border-[#c8102e] ${
                      formErrors.state ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                    }`}
                  />
                  {formErrors.state && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.state}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Postal Pincode *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="642001"
                    className={`w-full text-sm p-3 border rounded-xl focus:outline-hidden focus:border-[#c8102e] font-mono font-bold ${
                      formErrors.pincode ? 'border-red-500 bg-red-50/30' : 'border-gray-300'
                    }`}
                  />
                  {formErrors.pincode && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.pincode}</p>
                  )}
                </div>
              </div>

              {/* Delivery Zone Rule Feedback & Pollachi Express Badge */}
              <div className="pt-2 text-xs space-y-2">
                {isPollachiLocal && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>📍 Pollachi Local Express Delivery Qualified! (Same-Day / 1-Day Dispatch from Shop)</span>
                  </div>
                )}
                {finalDeliveryCharge !== null ? (
                  <p className="text-emerald-700 font-semibold flex items-center gap-1.5 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                    <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Delivery rule applied: {ruleApplied} &bull; Charge: ₹{finalDeliveryCharge}
                    </span>
                  </p>
                ) : (
                  <p className="text-amber-800 font-semibold flex items-center gap-1.5 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Delivery charge will be confirmed by KSM Chappals.</span>
                  </p>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-base rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>PROCEED TO UPI PAYMENT</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Summary: Cart Items & Totals */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6 sticky top-28">
            <h2 className="text-lg font-black text-gray-900 pb-3 border-b border-gray-100">
              Order Summary ({cart.length} items)
            </h2>

            {/* Items scroll */}
            <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs gap-3">
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="text-gray-500">
                      {item.size ? `Size: ${item.size} ` : ''}
                      {item.colour ? `• Col: ${item.colour} ` : ''}
                      • Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-extrabold text-gray-900 shrink-0">
                    ₹{item.total_price}
                  </span>
                </div>
              ))}
            </div>

            {/* Breakdown */}
            <div className="space-y-2.5 text-sm pt-4 border-t border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">₹{cartSubtotal}</span>
              </div>

              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Retail Discount</span>
                  <span className="font-bold">-₹{cartDiscount}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span className="font-bold text-gray-900">
                  {finalDeliveryCharge !== null ? (
                    finalDeliveryCharge === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE</span>
                    ) : (
                      `₹${finalDeliveryCharge}`
                    )
                  ) : (
                    <span className="text-xs text-amber-700 font-medium">To be confirmed</span>
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                <span className="text-base font-bold text-gray-900">Final Total</span>
                <span className="text-2xl font-black text-[#c8102e]">
                  ₹{grandTotal}
                </span>
              </div>
            </div>

            {/* Payment Method Notice */}
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1">
              <p className="font-bold text-gray-900 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#c8102e]" />
                <span>Payment Method: UPI Only</span>
              </p>
              <p className="text-gray-500">
                UPI ID: <span className="font-mono font-bold text-gray-800">{siteSettings.upi_id}</span>
              </p>
              <p className="text-red-700 font-semibold pt-1">
                *Cash on Delivery is NOT available.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* UPI PAYMENT CONFIRMATION MODAL (Strictly respects Sections 19, 20, 21, 57) */}
      {/* ========================================================================= */}
      {showUpiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-200 space-y-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-red-50 text-[#c8102e] flex items-center justify-center mx-auto mb-2">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-gray-900">
                Pay via UPI ({siteSettings.upi_id})
              </h3>
              <p className="text-xs text-gray-500">
                KSM Chappals &bull; Pollachi&apos;s Trusted Footwear Shop
              </p>
            </div>

            {/* Amount Box */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold block">
                Order Amount to Pay
              </span>
              <span className="text-3xl font-black text-[#c8102e] mt-1 block">
                ₹{grandTotal}
              </span>
            </div>

            {/* Dynamic Auto-Filled UPI QR */}
            <DynamicUpiQr
              amount={grandTotal}
              upiId={siteSettings.upi_id}
            />

            {/* Optional UTR / Reference Number Input */}
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-1.5 text-left">
              <label className="block text-xs font-bold text-gray-700">
                {language === 'ta' ? '12 இலக்க UPI பரிவர்த்தனை எண் / UTR (விருப்பப்பட்டால்)' : 'UPI Reference / UTR Number (Optional)'}
              </label>
              <input
                type="text"
                maxLength={16}
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="e.g. 423871928371 (from GPay / PhonePe / Paytm)"
                className="w-full text-xs p-2.5 bg-white border border-gray-300 rounded-xl font-mono focus:outline-hidden focus:border-[#c8102e]"
              />
              <p className="text-[10px] text-gray-500">
                Entering this helps our shop team confirm your payment instantly. Screenshot upload is not required!
              </p>
            </div>

            {/* Question: Have you completed the payment? */}
            <div className="pt-4 border-t border-gray-200 text-center space-y-3">
              <p className="font-extrabold text-sm sm:text-base text-gray-900">
                Have you completed the payment?
              </p>

              <div className="space-y-2">
                {/* Button 1: YES, PAYMENT COMPLETED */}
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleFinalizeOrder('completed')}
                  className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>YES, PAYMENT COMPLETED</span>
                </button>

                {/* Button 2: PAY LATER / PAYMENT PENDING */}
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleFinalizeOrder('pending')}
                  className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>PAY LATER / PAYMENT PENDING</span>
                </button>
              </div>

              <div className="text-[11px] text-gray-400 text-left pt-2">
                <p>
                  <strong>Note:</strong> Selecting &quot;YES, PAYMENT COMPLETED&quot; registers your order under &quot;Payment Confirmation Pending&quot;. Our shop team will manually verify the credit before dispatching.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
