'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { User, Phone, Mail, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const { loginAsCustomer, currentUser } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      router.push('/account');
    }
  }, [currentUser, router]);

  if (currentUser) {
    return null;
  }

  // Google OAuth Login
  const handleGoogleLogin = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: `${window.location.origin}/account`,
          },
        });
        if (error) throw error;
      } catch (err: any) {
        console.error('Google OAuth error:', err);
        setError(err.message || 'Google sign-in failed. Please try again.');
      }
    } else {
      // Demo simulated Google Sign-in for immediate local testing
      loginAsCustomer('Google User', 'customer@gmail.com', '9876543210');
      router.push('/account');
    }
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please provide your name and mobile number.');
      return;
    }
    setIsSubmitting(true);
    loginAsCustomer(name.trim(), email.trim() || `${phone.trim()}@ksmcustomer.in`, phone.trim());
    router.push('/account');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-8 sm:p-10 space-y-6">
          {/* Logo & Heading */}
          <div className="text-center space-y-2">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gray-100 bg-white p-1 mx-auto shadow-xs">
              <Image
                src="/images/ksm-logo.png"
                alt="KEY YES YEM Chappals 25 YEARS Official Logo"
                fill
                priority
                className="object-contain p-1"
              />
            </div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              Customer Account
            </h1>
            <p className="text-xs text-gray-500">
              Sign in to view your orders, delivery updates, and saved addresses.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
              {error}
            </div>
          )}

          {/* 1. CONTINUE WITH GOOGLE (Primary OAuth) */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3.5 px-4 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-300 hover:border-gray-400 font-bold text-sm rounded-xl transition-all shadow-xs flex items-center justify-center gap-3 active:scale-98"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>CONTINUE WITH GOOGLE</span>
            </button>

            <div className="relative flex items-center justify-center py-2">
              <div className="border-t border-gray-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 absolute">
                Or Quick Login
              </span>
            </div>
          </div>

          {/* Quick Details Login Form */}
          <form onSubmit={handleManualLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Your Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anand Kumar"
                  className="w-full text-sm p-3 pl-10 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Mobile Number *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="w-full text-sm p-3 pl-10 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                />
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Email Address (Optional)
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full text-sm p-3 pl-10 border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#c8102e]"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-bold text-sm rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
            >
              <span>ACCESS MY ACCOUNT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Guest browsing notice */}
          <div className="pt-2 text-center text-xs text-gray-500">
            <p>
              Guests can freely browse and add products without logging in.
            </p>
            <Link href="/shop" className="text-[#c8102e] font-bold hover:underline mt-1 inline-block">
              Continue Browsing as Guest
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
