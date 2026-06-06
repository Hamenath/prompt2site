'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles, Menu, X, User, LogOut, Layout } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/65 backdrop-blur-xl border-b border-white/8 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-white hover:opacity-95 transition-opacity">
            <Sparkles className="h-5 w-5 text-accent-cyan" />
            <span className="bg-linear-to-r from-white via-white to-accent-purple bg-clip-text text-transparent">Prompt2Site</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-400">
            <Link href="#features" className="hover:text-white transition-all py-1.5 px-3 rounded-lg hover:bg-white/3 relative group">
              Features
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-linear-to-r from-accent-purple to-accent-cyan scale-x-0 transition-transform origin-left duration-300 group-hover:scale-x-100" />
            </Link>
            <Link href="#showcase" className="hover:text-white transition-all py-1.5 px-3 rounded-lg hover:bg-white/3 relative group">
              AI Showcase
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-linear-to-r from-accent-purple to-accent-cyan scale-x-0 transition-transform origin-left duration-300 group-hover:scale-x-100" />
            </Link>
            <Link href="#pricing" className="hover:text-white transition-all py-1.5 px-3 rounded-lg hover:bg-white/3 relative group">
              Pricing
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-linear-to-r from-accent-purple to-accent-cyan scale-x-0 transition-transform origin-left duration-300 group-hover:scale-x-100" />
            </Link>
            <Link href="#faq" className="hover:text-white transition-all py-1.5 px-3 rounded-lg hover:bg-white/3 relative group">
              FAQ
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-linear-to-r from-accent-purple to-accent-cyan scale-x-0 transition-transform origin-left duration-300 group-hover:scale-x-100" />
            </Link>
          </nav>

          {/* Auth Button / Dropdown */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="h-6 w-6 rounded-full" />
                  ) : (
                    <User className="h-4 w-4 text-accent-cyan" />
                  )}
                  <span>{user.displayName || 'Profile'}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-bg-card border border-white/8 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.9)] z-50">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <Layout className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm font-semibold text-zinc-300 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-full bg-linear-to-r from-accent-purple via-accent-violet to-accent-cyan text-sm font-bold text-white hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bg-darker border-b border-white/5 py-4 px-6 space-y-4">
          <nav className="flex flex-col gap-4">
            <Link
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Features
            </Link>
            <Link
              href="#showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors"
            >
              AI Showcase
            </Link>
            <Link
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors"
            >
              FAQ
            </Link>
          </nav>
          <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-300 hover:text-white"
                >
                  <Layout className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 text-left"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block py-2 text-center rounded-lg bg-primary-600 text-white font-semibold"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
