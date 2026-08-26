'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'मुख्यपृष्ठ', href: '/' },
    { label: 'सभासद नोंदणी', href: '/membership' },
    { label: 'वधू-वर सूचक मंडळ', href: '/vadhu-var' },
    { label: 'रोजगार / नोकरी', href: '/employment' },
  ];

  return (
    <header
      id="main-site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-md border-b border-[#C5A059]/30 py-3 text-[#1E1B18]'
          : 'bg-gradient-to-b from-[#2B0810]/95 via-[#2B0810]/70 to-transparent py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* LEFT SIDE: Main Organization Title & Address Info Placeholder */}
          <Link
            href="/"
            id="header-title-link"
            className="flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] group"
          >
            <div className="flex items-center gap-2">
              <span
                className={`font-serif font-bold text-lg sm:text-xl lg:text-2xl leading-tight tracking-wide transition-colors ${
                  isScrolled ? 'text-[#320A12]' : 'text-white'
                }`}
              >
                विश्वकर्मा पांचाळ सुवर्णकार समाज
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 text-xs sm:text-sm mt-0.5">
              <span
                className={`font-medium tracking-wide transition-colors ${
                  isScrolled ? 'text-[#C5A059]' : 'text-[#DFCA95]'
                }`}
              >
                पुणे • रजिस्टर नंबर 42242
              </span>

              {/* Contact Phone Numbers */}
              <a
                href="tel:9422308422"
                className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold border-l pl-3 hover:underline ${
                  isScrolled ? 'text-[#320A12] border-[#C5A059]/40' : 'text-white border-white/30'
                }`}
              >
                <span>📞 संपर्क: 9422308422 / 9822295393</span>
              </a>
            </div>
          </Link>

          {/* RIGHT SIDE: Navigation & Dedicated Logo Image Area */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Main Navigation (Strictly 4 Items) */}
            <nav
              id="desktop-nav-menu"
              className="hidden md:flex items-center gap-5 lg:gap-7"
              aria-label="मुख्य मेनू"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm lg:text-base font-medium transition-colors relative py-1 focus:outline-none ${
                      isActive
                        ? isScrolled
                          ? 'text-[#320A12] font-semibold'
                          : 'text-[#DFCA95] font-semibold'
                        : isScrolled
                        ? 'text-[#57524E] hover:text-[#320A12]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C5A059] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* DEDICATED LOGO IMAGE AREA ON THE RIGHT SIDE */}
            <div className="flex items-center">
              <div
                title="विश्वकर्मा समाज लोगो"
                className={`relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl border-2 overflow-hidden transition-all shadow-md ${
                  isScrolled
                    ? 'border-[#C5A059]'
                    : 'border-[#DFCA95] shadow-lg'
                }`}
              >
                <Image
                  src="/images/logo.jpg"
                  alt="विश्वकर्मा समाज लोगो"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center">
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A059] ${
                  isScrolled
                    ? 'text-[#320A12] hover:bg-[#F4EFE6]'
                    : 'text-white hover:bg-white/10'
                }`}
                aria-expanded={mobileMenuOpen}
                aria-label="मेनू उघडा"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#FAF7F2] border-b border-[#C5A059]/30 text-[#1E1B18] px-6 py-5 shadow-2xl animate-in slide-in-from-top-4 duration-200"
        >
          <div className="flex flex-col space-y-3">
            <div className="text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1 pb-1 border-b border-[#C5A059]/20">
              नेव्हिगेशन मेनू
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2.5 px-4 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#320A12] text-[#FAF7F2] font-semibold shadow-sm'
                      : 'text-[#1E1B18] hover:bg-[#F4EFE6]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Mobile Direct Call Box */}
            <div className="pt-2 border-t border-[#C5A059]/20 flex flex-col gap-2 text-xs">
              <span className="font-semibold text-stone-500">थेट संपर्क साधा:</span>
              <div className="flex gap-2">
                <a
                  href="tel:9422308422"
                  className="flex-1 py-2 px-3 rounded-lg bg-[#320A12] text-[#DFCA95] text-center font-bold"
                >
                  📞 9422308422
                </a>
                <a
                  href="tel:9822295393"
                  className="flex-1 py-2 px-3 rounded-lg bg-[#320A12] text-[#DFCA95] text-center font-bold"
                >
                  📞 9822295393
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
