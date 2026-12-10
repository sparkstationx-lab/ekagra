import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SakshamLogo } from './SakshamVisuals';

export type NavSection = 'home' | 'about' | 'gallery' | 'contact';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenEnquiry: () => void;
}

export function Header({ activeSection, onNavigate, onOpenEnquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNav = (id: NavSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* Slim Studio Notice Bar */}
      <div className="bg-[#252525] text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-4 text-white/75 shrink-0">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
          </div>
          <p className="mx-auto sm:mx-0 text-center font-medium tracking-[0.14em] uppercase text-[11px] sm:text-xs text-[#FCFEE6] whitespace-nowrap">
            BESPOKE CORPORATE &amp; CULTURAL CALENDAR PRINTING
          </p>
          <span className="hidden sm:inline-block text-[11px] text-white/70 whitespace-nowrap shrink-0">
            Pan-India B2B Studio
          </span>
        </div>
      </div>

      {/* Simplified 3-Zone Navigation Bar: Logo — [Home, About Us, Gallery, Contact Us] — Get a Quote */}
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A0000] hover:bg-black/5 md:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A4A6F] rounded"
          >
            <SakshamLogo />
          </button>
        </div>

        {/* Simplified 4-Item Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#1A0000]/80"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
                activeSection === item.id
                  ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                  : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Enquiry Action CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex h-10 items-center rounded-md bg-[#2A4A6F] px-5 text-xs sm:text-sm font-medium text-white hover:bg-[#1E3653] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Get a Quote
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-80 max-w-[85vw] flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/8 pb-4">
              <SakshamLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-black/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-left text-[15px] font-medium text-[#1A0000] hover:bg-[#FCFBF5] hover:text-[#2A4A6F] cursor-pointer"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="mt-6 w-full rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] cursor-pointer"
            >
              Get a Quote
            </button>
            <div className="mt-auto border-t border-black/8 pt-4 text-xs text-[#1A0000]/65 space-y-1">
              <p>Studio Desk: +91 93029 44112</p>
              <p>Email: enquiries@sakshamcalendars.in</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
