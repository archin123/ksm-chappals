'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Smartphone,
  Tablet,
  Monitor,
  RotateCw,
  ExternalLink,
  QrCode,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Home,
  ShoppingBag,
  ShoppingCart,
  Lock,
} from 'lucide-react';

export default function MobilePreviewPage() {
  const [currentPath, setCurrentPath] = useState('/');
  const [selectedDevice, setSelectedDevice] = useState<'iphone' | 'android' | 'tablet'>('iphone');
  const [isLandscape, setIsLandscape] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const localWifiIp = '192.168.1.240';
  const mobileWifiUrl = `http://${localWifiIp}:3000${currentPath}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    `http://${localWifiIp}:3000`
  )}`;

  // Device dimensions
  const deviceDimensions = {
    iphone: { width: 393, height: 852, label: 'iPhone 15 Pro (393 × 852)' },
    android: { width: 412, height: 915, label: 'Samsung Galaxy S24 (412 × 915)' },
    tablet: { width: 768, height: 1024, label: 'iPad / Tablet (768 × 1024)' },
  };

  const currentDim = deviceDimensions[selectedDevice];
  const frameWidth = isLandscape ? currentDim.height : currentDim.width;
  const frameHeight = isLandscape ? currentDim.width : currentDim.height;

  const quickNav = [
    { label: 'Home Storefront', path: '/' },
    { label: 'Shop Catalog', path: '/shop' },
    { label: 'Men Sizing', path: '/category/men' },
    { label: 'Cart Page', path: '/cart' },
    { label: 'UPI Checkout', path: '/checkout' },
    { label: 'Wholesale B2B', path: '/wholesale' },
    { label: 'Admin Camera', path: '/admin/products' },
    { label: 'Admin Orders', path: '/admin/orders' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Top Controller Bar */}
      <header className="bg-gray-950 border-b border-gray-800 px-4 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#c8102e] text-white flex items-center justify-center font-bold">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm sm:text-base leading-tight">
              KSM Chappals &bull; Interactive Mobile Simulator
            </h1>
            <p className="text-[11px] text-gray-400">
              Test customer experience, responsive layout, UPI checkout, and camera tools
            </p>
          </div>
        </div>

        {/* Device Switcher Controls */}
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-800 p-1 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => setSelectedDevice('iphone')}
              className={`py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-colors ${
                selectedDevice === 'iphone' ? 'bg-[#c8102e] text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>iPhone</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedDevice('android')}
              className={`py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-colors ${
                selectedDevice === 'android' ? 'bg-[#c8102e] text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedDevice('tablet')}
              className={`py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-colors ${
                selectedDevice === 'tablet' ? 'bg-[#c8102e] text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsLandscape(!isLandscape)}
            className={`p-2 rounded-xl border text-xs font-bold transition-colors flex items-center gap-1 ${
              isLandscape ? 'bg-gray-800 border-white text-white' : 'border-gray-700 text-gray-400 hover:text-white'
            }`}
            title="Rotate Orientation"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isLandscape ? 'Landscape' : 'Portrait'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIframeKey((k) => k + 1)}
            className="p-2 rounded-xl border border-gray-700 text-gray-400 hover:text-white transition-colors"
            title="Reload Screen"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <Link
            href="/"
            className="py-1.5 px-3 bg-white hover:bg-gray-100 text-gray-900 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm ml-2"
            title="Exit Simulator and Open Standard Full Desktop Website"
          >
            <Monitor className="w-3.5 h-3.5 text-[#c8102e]" />
            <span>Desktop View</span>
          </Link>
        </div>
      </header>

      {/* Main Preview Work Area */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 p-4 sm:p-8 overflow-auto">
        {/* Mobile Phone Mockup Device */}
        <div className="flex flex-col items-center">
          <div className="text-center mb-3">
            <span className="text-xs font-semibold text-gray-400">
              Simulating: <strong className="text-white">{currentDim.label}</strong>
            </span>
          </div>

          {/* Smartphone Hardware Frame */}
          <div
            style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
            className="relative bg-black rounded-[52px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-gray-700 ring-1 ring-white/10 transition-all duration-300 flex flex-col overflow-hidden"
          >
            {/* Dynamic Island / Camera Notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end px-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-900 border border-gray-800" />
            </div>

            {/* Simulated Mobile Status Bar */}
            <div className="h-6 w-full bg-white text-black flex items-center justify-between px-6 text-[10px] font-bold shrink-0 z-20 select-none">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <span>5G</span>
                <span className="inline-block w-4 h-2 bg-black rounded-xs" />
              </div>
            </div>

            {/* Mobile Viewport Screen */}
            <div className="flex-1 w-full bg-white rounded-[38px] overflow-hidden relative">
              <iframe
                key={iframeKey}
                src={currentPath}
                title="KSM Chappals Mobile View"
                className="w-full h-full border-none select-auto"
              />
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-30 pointer-events-none" />
          </div>
        </div>

        {/* Sidebar Controls & Real Phone QR Code */}
        <div className="max-w-md w-full space-y-6">
          {/* Quick Route Navigator */}
          <div className="bg-gray-950 p-5 rounded-3xl border border-gray-800 space-y-3">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-gray-400">
              Quick Mobile Page Switcher
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {quickNav.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => setCurrentPath(item.path)}
                  className={`py-2 px-3 rounded-xl font-bold text-left transition-colors truncate ${
                    currentPath === item.path
                      ? 'bg-[#c8102e] text-white shadow-xs'
                      : 'bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Real Phone Wi-Fi Connect Card */}
          <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800 space-y-4 text-center">
            <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold">
              <QrCode className="w-4 h-4" />
              <span>OPEN ON YOUR REAL SMARTPHONE</span>
            </div>

            <div className="inline-block p-3 bg-white rounded-2xl shadow-md mx-auto">
              <img
                src={qrCodeUrl}
                alt="Scan with mobile camera to open KSM Chappals"
                className="w-36 h-36 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <p className="text-xs text-gray-300 font-semibold">
                Scan with your phone&apos;s camera on Wi-Fi:
              </p>
              <a
                href={mobileWifiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold text-[#c8102e] hover:underline"
              >
                <span>http://{localWifiIp}:3000</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-[11px] text-gray-500 pt-1">
                Make sure your phone is connected to the same Wi-Fi network as this PC!
              </p>
            </div>
          </div>

          {/* Browser DevTools Hint */}
          <div className="p-4 bg-gray-950/60 rounded-2xl border border-gray-800/80 text-xs text-gray-400 space-y-1">
            <p className="font-bold text-gray-300 flex items-center gap-1.5">
              <span>💡 Chrome / Edge Shortcut:</span>
            </p>
            <p className="text-[11px] leading-relaxed">
              Press <kbd className="bg-gray-800 px-1.5 py-0.5 rounded text-white font-mono">F12</kbd> (or Right Click &rarr; Inspect), then press{' '}
              <kbd className="bg-gray-800 px-1.5 py-0.5 rounded text-white font-mono">Ctrl + Shift + M</kbd> to toggle native browser mobile view anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
