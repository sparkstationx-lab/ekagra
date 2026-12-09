import React, { useState } from 'react';
import { EkangaProduct } from '../data/ekangaData';

export function EkangaLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${dark ? 'text-white' : 'text-[#1A0000]'}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16.5" stroke={dark ? '#F49557' : '#2A4A6F'} strokeWidth="1.5" />
        {/* Stylized Lotus + Peacock Crown Motif */}
        <path
          d="M18 7C15.2 12 14.5 16.5 18 22.5C21.5 16.5 20.8 12 18 7Z"
          fill="#F49557"
        />
        <path
          d="M18 22.5C13.5 21.2 10.2 17.8 9.2 13.5C13.2 14.2 16 17 18 22.5Z"
          fill={dark ? '#C4D8B7' : '#2A4A6F'}
        />
        <path
          d="M18 22.5C22.5 21.2 25.8 17.8 26.8 13.5C22.8 14.2 20 17 18 22.5Z"
          fill={dark ? '#C4D8B7' : '#2A4A6F'}
        />
        <path
          d="M12.5 25.5C14.5 24 21.5 24 23.5 25.5"
          stroke={dark ? '#F49557' : '#2A4A6F'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[22px] font-semibold tracking-tight leading-none">ekanga</span>
    </span>
  );
}

const ARTWORK_PALETTES: Record<
  EkangaProduct['artworkTheme'],
  { bg: string; accent: string; secondary: string; sanskritLabel: string; motif: 'jar' | 'flute' | 'shiv' | 'ganesh' | 'devi' | 'wall' | 'supply' }
> = {
  'gita-bifold': { bg: '#F7F3E9', accent: '#2A4A6F', secondary: '#F49557', sanskritLabel: 'गीता श्लोक', motif: 'jar' },
  'gita-avtaram': { bg: '#1D334D', accent: '#E8C57B', secondary: '#F49557', sanskritLabel: 'अवतारम्', motif: 'jar' },
  'gita-trifold': { bg: '#F3EFE4', accent: '#71925D', secondary: '#F49557', sanskritLabel: 'त्रि-पर्णी गीता', motif: 'jar' },
  'combo-kit': { bg: '#FDF5EB', accent: '#2A4A6F', secondary: '#F49557', sanskritLabel: 'कृष्णपथ + कला', motif: 'flute' },
  'pbn-krishna-flute': { bg: '#EEF4F9', accent: '#2A4A6F', secondary: '#F49557', sanskritLabel: 'वेणुगोपाल', motif: 'flute' },
  'pbn-radha-krishna': { bg: '#F9F1EC', accent: '#9B4D3D', secondary: '#2A4A6F', sanskritLabel: 'राधा कृष्ण', motif: 'flute' },
  'pbn-shiv-parvati-calm': { bg: '#EDF1F4', accent: '#2D4459', secondary: '#C4D8B7', sanskritLabel: 'शिव पार्वती', motif: 'shiv' },
  'pbn-shiv-parvati-love': { bg: '#F3EFEA', accent: '#483D5B', secondary: '#F49557', sanskritLabel: 'गौरी शंकर', motif: 'shiv' },
  'pbn-shiv-parvati-walk': { bg: '#EAEFF2', accent: '#2A4A6F', secondary: '#71925D', sanskritLabel: 'अनंत यात्रा', motif: 'shiv' },
  'pbn-ganesha-little': { bg: '#FDF3E7', accent: '#C86D2D', secondary: '#2A4A6F', sanskritLabel: 'बाल गणेश', motif: 'ganesh' },
  'pbn-ganesha-mangal': { bg: '#FBF0E4', accent: '#A8422B', secondary: '#E0A854', sanskritLabel: 'मंगलमूर्ति', motif: 'ganesh' },
  'pbn-ganesha-shree': { bg: '#F6F4EC', accent: '#71925D', secondary: '#D9821E', sanskritLabel: 'श्री गणेश', motif: 'ganesh' },
  'pbn-kamadhenu': { bg: '#F4F3EB', accent: '#6B7D54', secondary: '#C88D55', sanskritLabel: 'कामधेनु', motif: 'devi' },
  'pbn-rudra': { bg: '#1D2838', accent: '#93B1CC', secondary: '#F49557', sanskritLabel: 'रुद्र', motif: 'shiv' },
  'pbn-lakshmi': { bg: '#FBF0EE', accent: '#A63A43', secondary: '#D9A043', sanskritLabel: 'महालक्ष्मी', motif: 'devi' },
  'pbn-kali': { bg: '#1F1B2C', accent: '#E06B58', secondary: '#E8C57B', sanskritLabel: 'माँ काली', motif: 'devi' },
  'wall-vrindavan': { bg: '#F5EFE3', accent: '#2A4A6F', secondary: '#71925D', sanskritLabel: 'वृन्दावन', motif: 'wall' },
  'wall-hanuman': { bg: '#FAF0E6', accent: '#B94726', secondary: '#252525', sanskritLabel: 'हनुमान ध्यान', motif: 'wall' },
  'wall-touch': { bg: '#F3EEE7', accent: '#4C3B32', secondary: '#F49557', sanskritLabel: 'शाश्वत स्पर्श', motif: 'wall' },
  'wall-gaze': { bg: '#EEF2F5', accent: '#2A4A6F', secondary: '#D9A043', sanskritLabel: 'दिव्य दृष्टि', motif: 'wall' },
  'wall-spirit': { bg: '#F4F1EA', accent: '#5A4A42', secondary: '#71925D', sanskritLabel: 'एक आत्मा', motif: 'wall' },
  'wall-dharma': { bg: '#F7F5EE', accent: '#1A0000', secondary: '#F49557', sanskritLabel: 'धर्मो रक्षति', motif: 'wall' },
  'wall-madhur': { bg: '#F8EFE8', accent: '#8E3F39', secondary: '#2A4A6F', sanskritLabel: 'मधुर मिलन', motif: 'wall' },
  'supply-mdf': { bg: '#F3ECE2', accent: '#7D5A3C', secondary: '#2A4A6F', sanskritLabel: 'MDF BOARD · 6X', motif: 'supply' },
  'supply-canvas-board': { bg: '#F7F6F1', accent: '#2A4A6F', secondary: '#71925D', sanskritLabel: 'COTTON CANVAS · 6X', motif: 'supply' },
  'supply-canvas-roll': { bg: '#EFECE3', accent: '#2A4A6F', secondary: '#F49557', sanskritLabel: '380 GSM PRIMED', motif: 'supply' },
};

export function ProductVisual({
  product,
  className = '',
  preferIllustration = false,
}: {
  product: EkangaProduct;
  className?: string;
  preferIllustration?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const spec = ARTWORK_PALETTES[product.artworkTheme];
  const isDarkTheme =
    product.artworkTheme === 'gita-avtaram' ||
    product.artworkTheme === 'pbn-rudra' ||
    product.artworkTheme === 'pbn-kali';

  if (product.primaryImage && !preferIllustration && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F7F5F0] ${className}`}>
        <img
          src={product.primaryImage}
          alt={product.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden p-5 ${className}`}
      style={{ backgroundColor: spec.bg }}
    >
      {/* Subtle archival border / frame for Wall Decor & Paint By Number */}
      {spec.motif === 'wall' ? (
        <div
          className="relative flex h-[84%] w-[72%] flex-col items-center justify-between border-[8px] border-[#3E2D23] bg-[#FCFBF5] p-4 shadow-md transition-transform duration-500 group-hover:scale-[1.03]"
        >
          <div className="flex w-full items-center justify-between text-[9px] tracking-[0.2em] uppercase text-[#6D655E]">
            <span>Ekanga</span>
            <span>Archival</span>
          </div>
          <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
            <circle cx="60" cy="60" r="46" stroke={spec.accent} strokeWidth="1.2" fill="none" opacity="0.35" />
            <circle cx="60" cy="54" r="24" fill={spec.secondary} opacity="0.2" />
            <path
              d="M60 22 C48 40, 48 64, 60 88 C72 64, 72 40, 60 22 Z"
              fill={spec.accent}
              opacity="0.88"
            />
            <path
              d="M60 88 C43 82, 32 70, 29 54 C43 56, 52 67, 60 88 Z"
              fill={spec.secondary}
              opacity="0.82"
            />
            <path
              d="M60 88 C77 82, 88 70, 91 54 C77 56, 68 67, 60 88 Z"
              fill={spec.secondary}
              opacity="0.82"
            />
            <path d="M38 96 Q60 104 82 96" stroke={spec.accent} strokeWidth="1.5" fill="none" />
          </svg>
          <div className="text-center">
            <p className="font-serif text-base font-semibold tracking-wide" style={{ color: spec.accent }}>
              {spec.sanskritLabel}
            </p>
            <p className="mt-0.5 text-[10px] tracking-widest uppercase text-[#6D655E]">
              300 GSM Framed Print
            </p>
          </div>
        </div>
      ) : spec.motif === 'supply' ? (
        <div className="relative flex h-[80%] w-[80%] flex-col items-center justify-center rounded-sm border border-black/10 bg-white/85 p-5 shadow-sm transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="relative mb-3 h-24 w-28">
            <div
              className="absolute inset-0 translate-x-2 -translate-y-2 rounded-xs border border-black/15"
              style={{ backgroundColor: spec.bg }}
            />
            <div
              className="absolute inset-0 translate-x-1 -translate-y-1 rounded-xs border border-black/15 bg-white"
            />
            <div
              className="relative flex h-full w-full items-center justify-center rounded-xs border border-black/20 bg-[#FCFBF5]"
            >
              <span className="font-mono text-[10px] font-semibold tracking-widest" style={{ color: spec.accent }}>
                {spec.sanskritLabel}
              </span>
            </div>
          </div>
          <p className="text-xs font-medium text-[#1A0000]/70">Studio Grade Surface</p>
        </div>
      ) : (
        <div
          className={`relative flex h-[86%] w-[78%] flex-col items-center justify-between rounded-sm border p-4 shadow-sm transition-transform duration-500 group-hover:scale-[1.03] ${
            isDarkTheme ? 'border-white/15 bg-white/5' : 'border-black/10 bg-white/80'
          }`}
        >
          <div className="flex w-full items-center justify-between text-[9px] tracking-[0.18em] uppercase opacity-70" style={{ color: isDarkTheme ? '#F5F5F5' : '#1A0000' }}>
            <span>{product.collection === 'paint-by-number' ? 'Paint By Number' : 'Krishna Path'}</span>
            <span>{product.collection === 'paint-by-number' ? '24 Colors' : '64 Shlokas'}</span>
          </div>

          <svg viewBox="0 0 120 110" className="h-24 w-28" aria-hidden="true">
            {spec.motif === 'jar' ? (
              <>
                <rect x="40" y="14" width="40" height="10" rx="3" fill={spec.accent} />
                <rect x="33" y="24" width="54" height="72" rx="10" fill="none" stroke={spec.accent} strokeWidth="2" />
                <rect x="41" y="34" width="9" height="44" rx="4" fill="#B9382C" opacity="0.88" />
                <rect x="52" y="31" width="9" height="48" rx="4" fill="#F49557" opacity="0.92" />
                <rect x="63" y="36" width="9" height="42" rx="4" fill="#71925D" opacity="0.9" />
                <rect x="74" y="33" width="8" height="45" rx="4" fill="#2A4A6F" opacity="0.9" />
              </>
            ) : spec.motif === 'ganesh' ? (
              <>
                <circle cx="60" cy="55" r="38" stroke={spec.secondary} strokeWidth="1.2" fill="none" opacity="0.5" />
                <path d="M60 24 C45 30, 38 46, 44 60 C48 68, 56 64, 58 78 C60 86, 68 85, 67 77" stroke={spec.accent} strokeWidth="3.2" fill="none" strokeLinecap="round" />
                <circle cx="52" cy="46" r="2.2" fill={spec.accent} />
                <circle cx="66" cy="46" r="2.2" fill={spec.accent} />
                <path d="M40 34 Q60 18 80 34" stroke={spec.secondary} strokeWidth="2" fill="none" />
              </>
            ) : spec.motif === 'shiv' ? (
              <>
                <circle cx="60" cy="55" r="38" stroke={spec.secondary} strokeWidth="1.2" fill="none" opacity="0.45" />
                {/* Crescent Moon & Trishul */}
                <path d="M60 20 L60 90" stroke={spec.accent} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M45 30 C45 48, 75 48, 75 30" stroke={spec.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M72 22 A10 10 0 1 1 62 32 A8 8 0 1 0 72 22 Z" fill={spec.secondary} />
              </>
            ) : spec.motif === 'devi' ? (
              <>
                <circle cx="60" cy="55" r="38" stroke={spec.secondary} strokeWidth="1.2" fill="none" opacity="0.45" />
                <path d="M60 25 C50 45, 50 65, 60 80 C70 65, 70 45, 60 25 Z" fill={spec.accent} opacity="0.85" />
                <path d="M35 65 Q60 92 85 65 Q60 76 35 65 Z" fill={spec.secondary} opacity="0.85" />
                <circle cx="60" cy="52" r="5" fill={spec.secondary} />
              </>
            ) : (
              <>
                {/* Flute & Peacock Feather */}
                <circle cx="60" cy="54" r="36" stroke={spec.secondary} strokeWidth="1.2" fill="none" opacity="0.45" />
                <path d="M26 70 L94 42" stroke={spec.accent} strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="44" cy="62" r="1.8" fill={spec.bg} />
                <circle cx="53" cy="58.5" r="1.8" fill={spec.bg} />
                <circle cx="62" cy="55" r="1.8" fill={spec.bg} />
                <path d="M66 24 C56 34, 56 46, 64 52 C72 44, 74 32, 66 24 Z" fill={spec.secondary} opacity="0.9" />
                <circle cx="65" cy="36" r="3.5" fill={spec.accent} />
              </>
            )}
          </svg>

          <div className="text-center">
            <p
              className="font-serif text-lg font-semibold tracking-wide"
              style={{ color: isDarkTheme ? '#F49557' : spec.accent }}
            >
              {spec.sanskritLabel}
            </p>
            <p className="mt-0.5 text-[10px] tracking-widest uppercase opacity-65" style={{ color: isDarkTheme ? '#E5E7EB' : '#1A0000' }}>
              {product.collection === 'paint-by-number' ? 'Guided Canvas Kit' : '64 Verses Edition'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function MarketplaceStrip() {
  const platforms = [
    { name: 'amazon', sub: '.in', color: '#111111', accent: '#FF9900' },
    { name: 'Flipkart', sub: '', color: '#2874F0', accent: '#FFE500' },
    { name: 'blinkit', sub: '', color: '#0C831F', accent: '#F8CB46' },
    { name: 'meesho', sub: '', color: '#9F2089', accent: '#9F2089' },
    { name: 'JioMart', sub: '', color: '#0078AD', accent: '#E31837' },
  ];

  const items = [...platforms, ...platforms, ...platforms];

  return (
    <section className="border-y border-black/8 bg-white py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6">
        <h2 className="text-sm font-medium tracking-[0.18em] uppercase text-[#1A0000]/65">
          We Are Available On
        </h2>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-ekanga-marquee items-center gap-16 px-8">
          {items.map((p, idx) => (
            <div
              key={`${p.name}-${idx}`}
              className="flex shrink-0 items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100 select-none"
            >
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ color: p.color }}
              >
                {p.name}
              </span>
              {p.sub && (
                <span className="text-sm font-semibold" style={{ color: p.accent }}>
                  {p.sub}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PressStrip() {
  const outlets = [
    { label: 'MW', sub: "MEN'S WORLD INDIA" },
    { label: 'HG', sub: 'HOMEGROWN' },
    { label: 'Inc42', sub: 'STARTUP MEDIA' },
    { label: 'THE TIMES OF INDIA', sub: 'NATIONAL PRESS' },
  ];

  const items = [...outlets, ...outlets, ...outlets];

  return (
    <section className="border-y border-black/8 bg-[#FCFBF5] py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6">
        <h2 className="text-sm font-medium tracking-[0.18em] uppercase text-[#1A0000]/65">
          As Featured In
        </h2>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-ekanga-marquee-slow items-center gap-16 px-8">
          {items.map((o, idx) => (
            <div
              key={`${o.label}-${idx}`}
              className="flex shrink-0 flex-col items-center opacity-75 transition-opacity hover:opacity-100 select-none"
            >
              <span className="font-serif text-2xl font-bold tracking-tight text-[#1A0000]">
                {o.label}
              </span>
              <span className="text-[9px] font-medium tracking-[0.22em] text-[#1A0000]/50">
                {o.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
