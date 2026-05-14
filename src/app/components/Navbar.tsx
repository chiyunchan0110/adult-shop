'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    { name: '男用專區', href: '/#male' },
    { name: '女用專區', href: '/#female' },
    { name: '情侶專區', href: '/#couples' },
    { name: '情趣周邊', href: '/#accessories' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#E8B4B8]/10 bg-[#12101A]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src="/logo.svg" alt="慾所 YuSuo" className="h-10 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="text-sm text-[#8B8B9E] transition-colors hover:text-[#E8B4B8]"
              >
                {cat.name}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button className="rounded-full p-2 text-[#8B8B9E] transition-colors hover:bg-[#1E1B2E] hover:text-white"
              onClick={() => alert('搜索功能開發中')}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* User */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => router.push('/profile/')}
                  className="flex items-center gap-2 rounded-full bg-[#1E1B2E] px-3 py-1.5 text-sm text-[#E8B4B8] transition-colors hover:bg-[#2A2640]"
                >
                  <span>👤</span>
                  <span className="hidden sm:inline">{user?.name}</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => router.push('/login/')}
                className="rounded-full p-2 text-[#8B8B9E] transition-colors hover:bg-[#1E1B2E] hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            )}

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full p-2 text-[#8B8B9E] transition-colors hover:bg-[#1E1B2E] hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF2D6F] text-xs font-bold text-white"
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full p-2 text-[#8B8B9E] md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-[#E8B4B8]/10 pb-4 md:hidden">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="block py-3 text-sm text-[#8B8B9E] transition-colors hover:text-[#E8B4B8]"
                onClick={() => setIsMenuOpen(false)}
              >
                {cat.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
