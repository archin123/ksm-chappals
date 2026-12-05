'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, ArrowRight, ShieldCheck, KeyRound, AlertCircle } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginAsAdmin, isAdminLoggedIn } = useStore();

  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAdminLoggedIn) {
      router.push('/admin');
    }
  }, [isAdminLoggedIn, router]);

  if (isAdminLoggedIn) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter the admin security password.');
      return;
    }

    const success = loginAsAdmin(password.trim());
    if (success) {
      router.push('/admin');
    } else {
      setError('Invalid admin credentials. Please enter the correct password (default: admin123).');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-10 space-y-6">
        {/* Logo & Heading */}
        <div className="text-center space-y-3">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gray-100 bg-white p-1 mx-auto shadow-md">
            <Image
              src="/images/ksm-logo.png"
              alt="KSM Chappals Official Logo"
              fill
              priority
              className="object-contain p-1"
            />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              KSM Admin Portal
            </h1>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Shop Management Dashboard &bull; Pollachi
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Admin Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (default: admin123)"
                className="w-full text-sm p-3.5 pl-10 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
              />
              <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-4" />
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              Default demo password: <span className="font-mono font-bold text-gray-700">admin123</span>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            <span>LOGIN TO ADMIN DASHBOARD</span>
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link
            href="/"
            className="text-xs text-gray-500 hover:text-gray-900 hover:underline inline-flex items-center gap-1"
          >
            <span>&larr; Back to Public Shop</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
