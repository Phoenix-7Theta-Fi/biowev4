"use client";

import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import Link from 'next/link';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream border-b border-gray-200 font-sans shadow-sm">
      {/* Main Header Row */}
      <div className="container mx-auto px-4 py-3 md:py-5">
        <div className="flex items-center justify-between gap-4">

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-3xl font-bold text-primary tracking-tighter">
              BioWe<span className="text-secondary">.</span>
            </Link>
          </div>

          {/* Search Bar - Desktop (Centered & Wide) */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-auto relative">
             <input
              type="text"
              placeholder="Search for plants, seeds, pots..."
              className="w-full pl-12 pr-4 py-2.5 rounded-full bg-white border border-gray-300 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm placeholder-gray-400"
             />
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5 text-gray-700">
            <button className="hover:text-primary md:hidden">
              <Search size={24} />
            </button>
            <button className="hover:text-primary transition-colors">
              <User size={24} />
            </button>
            <button className="hover:text-primary transition-colors relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-1.5 -right-1.5 bg-secondary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-white">
                2
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Row - Desktop */}
      <div className="hidden md:block border-t border-gray-100 bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex justify-center space-x-8 py-3 text-xs font-bold tracking-widest text-gray-600 uppercase">
            <Link href="/" className="hover:text-primary transition-colors">Plants</Link>
            <Link href="/" className="hover:text-primary transition-colors">Seeds</Link>
            <Link href="/" className="hover:text-primary transition-colors">Pots & Planters</Link>
            <Link href="/" className="hover:text-primary transition-colors">Plant Care</Link>
            <Link href="/" className="hover:text-primary transition-colors">Gifting</Link>
            <Link href="/" className="hover:text-primary transition-colors">Corporate Gifts</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/" className="hover:text-red-500 transition-colors text-red-500">Offers</Link>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col space-y-4 border-t z-50 max-h-[80vh] overflow-y-auto">
            <div className="relative mb-2">
               <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
               />
               <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Plants</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Seeds</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Pots & Planters</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Plant Care</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Gifting</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Corporate Gifts</Link>
            <Link href="/blog" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-800 border-b border-gray-100 pb-2">Blog</Link>
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-red-500 pb-2">Offers</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
