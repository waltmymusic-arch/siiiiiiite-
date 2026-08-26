'use client';

import React from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function Footer() {
  const navLinks = [
    { label: 'मुख्यपृष्ठ', href: '/' },
    { label: 'सभासद नोंदणी', href: '/membership' },
    { label: 'वधू-वर सूचक मंडळ', href: '/vadhu-var' },
    { label: 'रोजगार / नोकरी', href: '/employment' },
  ];

  return (
    <footer id="main-site-footer" className="bg-[#24060C] text-[#FAF7F2] border-t border-[#C5A059]/30">
      {/* Decorative Golden Top Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Organization & Identity */}
          <div className="md:col-span-7 space-y-4">

            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-serif">
                विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)
              </h2>
              <p className="text-sm sm:text-base text-[#C5A059] mt-1 font-medium">
                रजिस्टर नंबर 42242
              </p>
            </div>

            <p className="text-sm text-stone-300 max-w-xl leading-relaxed">
              परंपरा, एकोपा आणि समाजसेवेच्या माध्यमातून एकत्र येणारा आपला समाज.
            </p>

            <div className="text-xs text-stone-400 pt-2 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1">
              <span>समाज • परंपरा • एकोपा • सेवा • आधुनिकता</span>
            </div>
          </div>

          {/* Right Column: Navigation */}
          <div className="md:col-span-5 flex flex-col md:items-end space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
              मुख्य दुवे (Main Navigation)
            </span>
            <nav className="flex flex-col md:items-end space-y-2" aria-label="फुटर मेनू">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-stone-300 hover:text-[#DFCA95] transition-colors text-base font-medium py-1"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-stone-400">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059]" />
            <span className="text-[#DFCA95] font-semibold text-sm">
              विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-center sm:text-right text-stone-500">
              © {new Date().getFullYear()} सर्व हक्क राखीव. रजिस्टर नंबर 42242
            </p>
            <span className="text-stone-600">•</span>
            <Link
              href="/admin/submissions"
              className="p-1.5 rounded-full bg-white/5 hover:bg-[#C5A059] text-stone-400 hover:text-[#24060C] transition-all cursor-pointer shadow-sm"
              title="ॲडमिन लॉगिन (Admin Panel)"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
