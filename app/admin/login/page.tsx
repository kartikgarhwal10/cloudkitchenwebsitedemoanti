'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Flame, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useToast } from '@/context/toast-context';

export default function AdminLoginPage() {
  const router = useRouter();
  const { success, error } = useToast();

  const [email, setEmail] = useState('admin@urbantadka.com');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (email.trim() && password.trim()) {
        success('Admin authenticated successfully! Welcome back.');
        router.push('/admin');
      } else {
        error('Please enter valid email and password');
        setIsLoading(false);
      }
    }, 600);
  };

  const handleQuickFill = () => {
    setEmail('admin@urbantadka.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-stone-900/90 backdrop-blur-xl rounded-3xl p-8 border border-stone-800 shadow-2xl space-y-6 text-white">
        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-red flex items-center justify-center text-white mx-auto shadow-glow">
            <Flame className="w-8 h-8 fill-current" />
          </div>
          <h1 className="font-heading font-black text-2xl tracking-tight text-white">
            Urban Tadka Kitchen
          </h1>
          <p className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
            Cloud Kitchen Admin Portal
          </p>
        </div>

        {/* Demo credentials notification pill */}
        <div className="bg-stone-800/80 border border-stone-700 p-3.5 rounded-2xl text-xs space-y-1.5">
          <div className="flex items-center justify-between font-bold text-amber-300">
            <span className="flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Demo Credentials Pre-configured:
            </span>
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-brand-orange hover:underline font-extrabold"
            >
              Auto Fill
            </button>
          </div>
          <p className="text-stone-300">Email: <span className="font-mono text-white">admin@urbantadka.com</span></p>
          <p className="text-stone-300">Password: <span className="font-mono text-white">admin123</span></p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-800 border border-stone-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-stone-750"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
              Secret Key / Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-stone-800 border border-stone-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-stone-750"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-black text-sm py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
          >
            <span>{isLoading ? 'Authenticating...' : 'LOG IN TO DASHBOARD'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs text-stone-400 hover:text-white transition-colors"
          >
            ← Back to Customer Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
