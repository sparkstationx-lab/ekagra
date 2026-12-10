import React, { useState } from 'react';
import { PortfolioWork } from '../data/sakshamData';

export function SakshamLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${
        dark ? 'text-white' : 'text-[#1A0000]'
      }`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="7"
          width="28"
          height="24"
          rx="3"
          stroke={dark ? '#F49557' : '#2A4A6F'}
          strokeWidth="1.7"
        />
        <path
          d="M4 13.5H32"
          stroke={dark ? '#F49557' : '#2A4A6F'}
          strokeWidth="1.5"
        />
        <path
          d="M11 4.5V9M18 4.5V9M25 4.5V9"
          stroke="#F49557"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect x="9.5" y="17.5" width="4" height="3.5" rx="0.6" fill={dark ? '#C4D8B7' : '#2A4A6F'} />
        <rect x="16" y="17.5" width="4" height="3.5" rx="0.6" fill="#F49557" />
        <rect x="22.5" y="17.5" width="4" height="3.5" rx="0.6" fill={dark ? '#C4D8B7' : '#2A4A6F'} />
        <rect x="9.5" y="23.5" width="4" height="3.5" rx="0.6" fill={dark ? '#C4D8B7' : '#2A4A6F'} opacity="0.65" />
        <rect x="16" y="23.5" width="4" height="3.5" rx="0.6" fill={dark ? '#C4D8B7' : '#2A4A6F'} opacity="0.65" />
      </svg>
      <span className="text-[20px] sm:text-[21px] font-semibold tracking-tight leading-none">
        Saksham Calendars
      </span>
    </span>
  );
}

const VISUAL_SPECS: Record<
  PortfolioWork['visualTheme'],
  {
    bg: string;
    accent: string;
    secondary: string;
    headerText: string;
    specTag: string;
    layout: 'wall' | 'desk' | 'sheet' | 'finish';
  }
> = {
  'wall-botanical': {
    bg: '#F5EFE3',
    accent: '#2A4A6F',
    secondary: '#71925D',
    headerText: 'BOTANICAL SERIES',
    specTag: '170 GSM MATTE ART',
    layout: 'wall',
  },
  'wall-architectural': {
    bg: '#EDF1F4',
    accent: '#252525',
    secondary: '#2A4A6F',
    headerText: 'MONOGRAPH EDITION',
    specTag: '210 GSM NATURAL CARD',
    layout: 'wall',
  },
  'wall-heritage': {
    bg: '#FAF0E6',
    accent: '#9B4D3D',
    secondary: '#F49557',
    headerText: 'HERITAGE TAPESTRY',
    specTag: 'CENTRE-STITCHED',
    layout: 'wall',
  },
  'desk-tent': {
    bg: '#F7F3E9',
    accent: '#2A4A6F',
    secondary: '#F49557',
    headerText: 'EXECUTIVE TENT',
    specTag: '300 GSM IVORY',
    layout: 'desk',
  },
  'desk-executive': {
    bg: '#EEF2F5',
    accent: '#2A4A6F',
    secondary: '#71925D',
    headerText: 'STRATEGY PLANNER',
    specTag: '250 GSM UNCOATED',
    layout: 'desk',
  },
  'desk-wood-base': {
    bg: '#F3ECE2',
    accent: '#5A4332',
    secondary: '#F49557',
    headerText: 'OAK STAND CARDS',
    specTag: '350 GSM COTTON',
    layout: 'desk',
  },
  'panchang-bilingual': {
    bg: '#FCFEE6',
    accent: '#B9382C',
    secondary: '#2A4A6F',
    headerText: 'पंचांग · ALMANAC',
    specTag: 'DEVANAGARI + ENGLISH',
    layout: 'sheet',
  },
  'panchang-tin-rim': {
    bg: '#F9F3E8',
    accent: '#2A4A6F',
    secondary: '#F49557',
    headerText: 'TIN-RIMMED POSTER',
    specTag: '20 × 30 IN · UV COAT',
    layout: 'sheet',
  },
  'pocket-card': {
    bg: '#EEF4F9',
    accent: '#2A4A6F',
    secondary: '#71925D',
    headerText: 'POCKET EDITION',
    specTag: '300 GSM DIE-CUT',
    layout: 'sheet',
  },
  'finish-gold-foil': {
    bg: '#1D334D',
    accent: '#E8C57B',
    secondary: '#F49557',
    headerText: 'GOLD FOIL STAMP',
    specTag: 'BRASS DIE FINISH',
    layout: 'finish',
  },
  'finish-blind-emboss': {
    bg: '#2A2C30',
    accent: '#D6D8DC',
    secondary: '#9CA3AF',
    headerText: 'BLIND EMBOSSING',
    specTag: '320 GSM DYED BOARD',
    layout: 'finish',
  },
  'finish-spot-uv': {
    bg: '#18181B',
    accent: '#FFFFFF',
    secondary: '#F49557',
    headerText: 'RAISED SPOT UV',
    specTag: 'VELVET SOFT-TOUCH',
    layout: 'finish',
  },
};

export function PortfolioVisual({
  work,
  className = '',
  preferIllustration = false,
}: {
  work: PortfolioWork;
  className?: string;
  preferIllustration?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const spec = VISUAL_SPECS[work.visualTheme];
  const isDark = spec.layout === 'finish';

  if (work.primaryImage && !preferIllustration && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F7F5F0] ${className}`}>
        <img
          src={work.primaryImage}
          alt={work.title}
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
      {spec.layout === 'finish' ? (
        <div className="relative flex h-[82%] w-[82%] flex-col items-center justify-between rounded-sm border border-white/15 bg-white/5 p-5 shadow-md transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex w-full items-center justify-between text-[9px] tracking-[0.2em] uppercase text-white/60">
            <span>Saksham Press</span>
            <span>Pantone® Proof</span>
          </div>
          <div className="text-center">
            <div
              className="mx-auto mb-3 h-12 w-12 rounded-full border-2 flex items-center justify-center"
              style={{ borderColor: spec.accent }}
            >
              <span className="font-serif text-lg font-bold" style={{ color: spec.accent }}>
                SC
              </span>
            </div>
            <p className="font-serif text-lg font-semibold tracking-wide" style={{ color: spec.accent }}>
              {spec.headerText}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-white/65">
              {spec.specTag}
            </p>
          </div>
          <div className="h-1 w-16 rounded-full" style={{ backgroundColor: spec.secondary }} />
        </div>
      ) : (
        <div className="relative flex h-[86%] w-[78%] flex-col justify-between rounded-sm border border-black/12 bg-white p-4 shadow-sm transition-transform duration-500 group-hover:scale-[1.03]">
          {/* Wire-o / Tin-strip top detail */}
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <span className="text-[9px] font-semibold tracking-[0.18em] uppercase" style={{ color: spec.accent }}>
              {spec.headerText}
            </span>
            <span className="text-[9px] font-medium text-[#1A0000]/50">{spec.specTag}</span>
          </div>

          {/* Graphic preview block */}
          <div
            className="my-2.5 flex-1 rounded-xs border border-black/8 flex items-center justify-center"
            style={{ backgroundColor: spec.bg }}
          >
            <svg viewBox="0 0 120 70" className="h-14 w-24" aria-hidden="true">
              <rect x="12" y="10" width="96" height="50" rx="2" fill="white" stroke={spec.accent} strokeWidth="1.2" />
              <line x1="12" y1="22" x2="108" y2="22" stroke={spec.secondary} strokeWidth="1.5" />
              {[0, 1, 2, 3, 4].map((col) =>
                [0, 1, 2].map((row) => (
                  <rect
                    key={`${col}-${row}`}
                    x={20 + col * 17}
                    y={28 + row * 10}
                    width="11"
                    height="6"
                    rx="1"
                    fill={col === 2 && row === 1 ? spec.secondary : spec.accent}
                    opacity={col === 2 && row === 1 ? 0.9 : 0.22}
                  />
                ))
              )}
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#1A0000]/65 pt-1 border-t border-black/8">
            <span className="font-medium">{work.dimensions}</span>
            <span className="font-semibold" style={{ color: spec.accent }}>
              Print Sample
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ClientSectorsStrip() {
  const sectors = [
    { name: 'Banking & Finance', sub: 'EXECUTIVE DESK TENTS' },
    { name: 'Healthcare & Pharma', sub: 'ANNUAL WALL SERIES' },
    { name: 'Architecture & Realty', sub: 'MATTE MONOGRAPHS' },
    { name: 'Retail & Jewelers', sub: 'BILINGUAL PANCHANG' },
    { name: 'Educational Trusts', sub: 'INSTITUTIONAL RUNS' },
    { name: 'Hospitality', sub: 'OAK BLOCK SETS' },
  ];

  const items = [...sectors, ...sectors, ...sectors];

  return (
    <section className="border-y border-black/8 bg-white py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6">
        <h2 className="text-sm font-medium tracking-[0.18em] uppercase text-[#1A0000]/65">
          Industries We Print For
        </h2>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-ekanga-marquee items-center gap-16 px-8">
          {items.map((s, idx) => (
            <div
              key={`${s.name}-${idx}`}
              className="flex shrink-0 flex-col items-center opacity-80 transition-opacity hover:opacity-100 select-none"
            >
              <span className="text-lg sm:text-xl font-semibold tracking-tight text-[#2A4A6F]">
                {s.name}
              </span>
              <span className="text-[9px] font-medium tracking-[0.2em] text-[#1A0000]/50">
                {s.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrintCredentialsStrip() {
  const specs = [
    { label: '4-COLOR OFFSET', sub: '200 LPI PRECISION' },
    { label: 'PANTONE® MATCHED', sub: 'BRAND COLOR PROOFING' },
    { label: 'HOT FOIL STAMPING', sub: 'BRASS DIE TOOLING' },
    { label: 'TWIN-LOOP WIRE-O', sub: 'AUTOMATED BINDERY' },
    { label: '170–350 GSM STOCKS', sub: 'MATTE · IVORY · ART' },
  ];

  const items = [...specs, ...specs, ...specs];

  return (
    <section className="border-y border-black/8 bg-[#FCFBF5] py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6">
        <h2 className="text-sm font-medium tracking-[0.18em] uppercase text-[#1A0000]/65">
          Press Standards &amp; Finishing Capabilities
        </h2>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-ekanga-marquee-slow items-center gap-16 px-8">
          {items.map((o, idx) => (
            <div
              key={`${o.label}-${idx}`}
              className="flex shrink-0 flex-col items-center opacity-80 transition-opacity hover:opacity-100 select-none"
            >
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1A0000]">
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
