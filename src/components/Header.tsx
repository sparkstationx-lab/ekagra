import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { CollectionId } from '../data/ekangaData';
import { EkangaLogo } from './EkangaVisuals';

export type ActivePage = 'store' | 'corporate' | 'blogs';

interface HeaderProps {
  activePage: ActivePage;
  activeCollection: CollectionId;
  cartCount: number;
  onNavigateHome: () => void;
  onSelectCollection: (collection: CollectionId) => void;
  onSelectCombo: () => void;
  onSelectPage: (page: ActivePage) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export function Header({
  activePage,
  activeCollection,
  cartCount,
  onNavigateHome,
  onSelectCollection,
  onSelectCombo,
  onSelectPage,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* Slim Announcement Bar (<= 36px) */}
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
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              YouTube
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              X (Twitter)
            </a>
          </div>
          <p className="mx-auto sm:mx-0 text-center font-medium tracking-[0.14em] uppercase text-[11px] sm:text-xs text-[#FCFEE6] whitespace-nowrap">
            NOW GET FREE SHIPPING ON ALL ORDERS
          </p>
          <span className="hidden sm:inline-block text-[11px] text-white/70 whitespace-nowrap shrink-0">
            COD Available
          </span>
        </div>
      </div>

      {/* Main Navigation Bar — Clean 3-Zone Contract */}
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Trigger + Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A0000] hover:bg-black/5 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A4A6F] rounded"
          >
            <EkangaLogo />
          </button>
        </div>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#1A0000]/80"
        >
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'store' && activeCollection === 'all'
                ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectCollection('krishna-path-gita-jar'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'store' && activeCollection === 'krishna-path-gita-jar'
                ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                : ''
            }`}
          >
            Gita Shlok Jars
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectCollection('paint-by-number'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'store' && activeCollection === 'paint-by-number'
                ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                : ''
            }`}
          >
            Paint By Number
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectCollection('ekangas-wall-decor'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'store' && activeCollection === 'ekangas-wall-decor'
                ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                : ''
            }`}
          >
            Wall Decor
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectCollection('ekangas-art-supplies'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'store' && activeCollection === 'ekangas-art-supplies'
                ? 'text-[#2A4A6F] border-b border-[#2A4A6F]'
                : ''
            }`}
          >
            Art Supplies
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onSelectCombo)}
            className="whitespace-nowrap shrink-0 pb-0.5 text-[#C85A17] hover:text-[#1A0000] transition-colors cursor-pointer"
          >
            Super Combo
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectPage('corporate'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'corporate' ? 'text-[#2A4A6F] border-b border-[#2A4A6F]' : ''
            }`}
          >
            Corporate Gifts
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectPage('blogs'))}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer hover:text-[#2A4A6F] ${
              activePage === 'blogs' ? 'text-[#2A4A6F] border-b border-[#2A4A6F]' : ''
            }`}
          >
            Blogs
          </button>
        </nav>

        {/* Zone 3: Search, Account & Cart Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A0000]/80 hover:bg-black/5 hover:text-[#2A4A6F] transition-colors cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Log in or account"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A0000]/80 hover:bg-black/5 hover:text-[#2A4A6F] transition-colors cursor-pointer"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-md bg-[#2A4A6F] px-3.5 text-sm font-medium text-white hover:bg-[#1E3653] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-80 max-w-[85vw] flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/8 pb-4">
              <EkangaLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-1">
              {[
                { label: 'Home', onClick: onNavigateHome },
                {
                  label: 'Krishna Path - Gita Shlok Jars',
                  onClick: () => onSelectCollection('krishna-path-gita-jar'),
                },
                {
                  label: 'Paint By Number - Guided Painting Kits',
                  onClick: () => onSelectCollection('paint-by-number'),
                },
                {
                  label: 'Wall Decor (New)',
                  onClick: () => onSelectCollection('ekangas-wall-decor'),
                },
                {
                  label: 'Art Supplies (New)',
                  onClick: () => onSelectCollection('ekangas-art-supplies'),
                },
                { label: 'Super Combo', onClick: onSelectCombo },
                {
                  label: 'Corporate Gift / Bulk Order',
                  onClick: () => onSelectPage('corporate'),
                },
                { label: 'Blogs', onClick: () => onSelectPage('blogs') },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.onClick)}
                  className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-left text-[15px] font-medium text-[#1A0000] hover:bg-[#FCFBF5] hover:text-[#2A4A6F]"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-auto border-t border-black/8 pt-4 text-xs text-[#1A0000]/65 space-y-1">
              <p>Call: +91 9302944112 (9AM - 6PM)</p>
              <p>Email: support@ekanga.in</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
