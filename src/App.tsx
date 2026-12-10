import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mail,
  MapPin,
  Phone,
  Printer,
  Share2,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_IMAGES,
  PORTFOLIO_WORKS,
  PRINT_FORMAT_SPECS,
  PortfolioCategoryId,
  PortfolioWork,
  STUDIO_PROCESS_ITEMS,
  StudioProcessItem,
} from './data/sakshamData';
import { Header, NavSection } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import {
  ClientSectorsStrip,
  PortfolioVisual,
  PrintCredentialsStrip,
  SakshamLogo,
} from './components/SakshamVisuals';
import { PortfolioDetailModal } from './components/PortfolioDetailModal';
import { EnquiryModal } from './components/EnquiryModal';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);
  const [activeProcess, setActiveProcess] = useState<StudioProcessItem | null>(null);

  // Enquiry Modal state
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryFormat, setEnquiryFormat] = useState<string | undefined>(undefined);
  const [enquiryRef, setEnquiryRef] = useState<string | undefined>(undefined);

  // Featured capability spotlight state
  const featuredWork = useMemo(
    () => PORTFOLIO_WORKS.find((w) => w.id === 'sc-finish-01') || PORTFOLIO_WORKS[4],
    []
  );
  const [featuredGalleryIdx, setFeaturedGalleryIdx] = useState(0);
  const [featuredCopied, setFeaturedCopied] = useState(false);

  // Interactive Print Specification Explorer state
  const [selectedSpecId, setSelectedSpecId] = useState(PRINT_FORMAT_SPECS[0].id);
  const [specViewTab, setSpecViewTab] = useState<'specs' | 'use-cases'>('specs');

  // Inline Contact Us Form state
  const [contactName, setContactName] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactFormat, setContactFormat] = useState('Wall Spiral Calendar');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  // Section refs for smooth scrolling
  const galleryRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const sliderTrackRef = useRef<HTMLDivElement | null>(null);

  const featuredWorks = useMemo(
    () => PORTFOLIO_WORKS.filter((w) => w.featuredInSlider),
    []
  );

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory]);

  const activeSpec = useMemo(
    () => PRINT_FORMAT_SPECS.find((s) => s.id === selectedSpecId) || PRINT_FORMAT_SPECS[0],
    [selectedSpecId]
  );

  const featuredGallery = featuredWork.galleryImages || [PORTFOLIO_IMAGES.foilSamples];

  const handleNavigate = (section: NavSection) => {
    setActiveNav(section);
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'gallery') {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'about') {
      aboutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'contact') {
      contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenEnquiry = (format?: string, reference?: string) => {
    setEnquiryFormat(format);
    setEnquiryRef(reference);
    setEnquiryOpen(true);
  };

  const handleSelectCategoryAndScroll = (cat: PortfolioCategoryId) => {
    setActiveCategory(cat);
    setActiveNav('gallery');
    window.setTimeout(() => {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleInlineContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim().includes('@') || contactPhone.trim().length < 10) {
      setContactError('Please enter your full name, valid email address, and 10-digit phone number.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
    setContactName('');
    setContactCompany('');
    setContactEmail('');
    setContactPhone('');
    setContactMessage('');
  };

  const scrollSlider = (dir: -1 | 1) => {
    sliderTrackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A0000]">
      <Header
        activeSection={activeNav}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <main className="flex-1">
        {/* 1. Hero Slideshow */}
        <HeroSlideshow
          onExploreGallery={() => handleNavigate('gallery')}
          onOpenEnquiry={(fmt) => handleOpenEnquiry(fmt)}
        />

        {/* 2. Saffron Scrolling Marquee (#F49557) */}
        <div className="bg-[#F49557] text-white py-3 overflow-hidden select-none">
          <div className="animate-ekanga-marquee items-center gap-10 text-sm sm:text-base font-medium tracking-[0.08em]">
            {Array.from({ length: 14 }).map((_, idx) => (
              <span key={idx} className="inline-flex items-center gap-4 whitespace-nowrap">
                <span>Precision Offset &amp; Bespoke Calendar Printing</span>
                <span aria-hidden="true" className="opacity-75">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* 3. Signature Capabilities Slider */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A0000]">
                Signature Print Capabilities
              </h2>
              <p className="mt-1 text-sm text-[#1A0000]/65">
                Representative formats produced for corporate houses, institutions &amp; cultural brands
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider(-1)}
                aria-label="Scroll capabilities left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/15 hover:bg-black/5 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(1)}
                aria-label="Scroll capabilities right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/15 hover:bg-black/5 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={sliderTrackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {featuredWorks.map((work) => (
              <article
                key={work.id}
                className="group w-[275px] sm:w-[295px] shrink-0 snap-start flex flex-col justify-between rounded-md border border-black/8 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                  >
                    <PortfolioVisual work={work} className="h-full w-full" />
                  </button>

                  <div className="p-4">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#1A0000]/55">
                      {work.categoryLabel} · {work.clientSector}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedWork(work)}
                      className="mt-1.5 block text-left text-[15px] font-semibold text-[#1A0000] hover:text-[#2A4A6F] line-clamp-2 cursor-pointer"
                    >
                      {work.title}
                    </button>
                    <p className="mt-2 text-xs text-[#1A0000]/65 line-clamp-1">
                      {work.paperStock}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="flex-1 rounded-md border border-black/15 py-2 text-xs font-semibold text-[#1A0000] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    View Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry(work.categoryLabel, work.title)}
                    className="flex-1 rounded-md border border-[#2A4A6F] py-2 text-xs font-semibold text-[#2A4A6F] hover:bg-[#2A4A6F] hover:text-white transition-colors cursor-pointer"
                  >
                    Get a Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Industries We Print For */}
        <ClientSectorsStrip />

        {/* 5. Featured Craft Spotlight (2-Column Gallery + Print Details) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-black/10 bg-[#FCFBF5]">
                <img
                  src={featuredGallery[featuredGalleryIdx]}
                  alt={featuredWork.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
                  {featuredGalleryIdx + 1} / {featuredGallery.length}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {featuredGallery.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setFeaturedGalleryIdx(i)}
                    className={`aspect-[4/3] overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
                      featuredGalleryIdx === i
                        ? 'border-[#2A4A6F]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specification Spotlight Column */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                Featured Finishing Capability
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#1A0000] tracking-tight">
                {featuredWork.title}
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#1A0000]/65">
                <span className="font-medium text-[#2A4A6F]">{featuredWork.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredWork.clientSector}</span>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#1A0000]/80">
                {featuredWork.summary}
              </p>

              {/* Spec Summary Block */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-md border border-black/10 bg-[#FCFBF5] p-4 text-xs">
                <div>
                  <span className="text-[#1A0000]/55 block">Recommended Stock</span>
                  <span className="mt-0.5 font-semibold text-[#1A0000] block">
                    {featuredWork.paperStock}
                  </span>
                </div>
                <div>
                  <span className="text-[#1A0000]/55 block">Finishing Technique</span>
                  <span className="mt-0.5 font-semibold text-[#1A0000] block">
                    {featuredWork.finishSpec}
                  </span>
                </div>
                <div>
                  <span className="text-[#1A0000]/55 block">Binding Architecture</span>
                  <span className="mt-0.5 font-semibold text-[#1A0000] block">
                    {featuredWork.bindingMethod}
                  </span>
                </div>
                <div>
                  <span className="text-[#1A0000]/55 block">Custom Sizing</span>
                  <span className="mt-0.5 font-semibold text-[#1A0000] block">
                    {featuredWork.dimensions}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-black/8 pt-4">
                {featuredWork.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#1A0000]/75">
                    <Check className="h-4 w-4 shrink-0 text-[#71925D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry('Foil & Specialty Edition', featuredWork.title)}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-[#2A4A6F] px-7 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWork(featuredWork)}
                  className="inline-flex h-12 items-center rounded-md border border-black/15 px-5 text-sm font-medium text-[#1A0000] hover:bg-black/5 transition-colors cursor-pointer"
                >
                  View Full Specifications
                </button>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href).catch(() => {});
                    setFeaturedCopied(true);
                    window.setTimeout(() => setFeaturedCopied(false), 2000);
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1A0000]/75 hover:text-[#2A4A6F] cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{featuredCopied ? 'Portfolio Link Copied' : 'Share Capability'}</span>
                </button>
                <span className="text-[#1A0000]/55">Pantone® &amp; Wet Proofing Available</span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Interactive Print Format & Specification Explorer (#FCFEE6) */}
        <section className="bg-[#FCFEE6] border-y border-[#C4D8B7]/60 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71925D]">
                  Tailored Production Specifications
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                  Explore Calendar Formats &amp; Paper Grades
                </h2>
                <p className="mt-2 text-sm text-[#1A0000]/70">
                  Select a calendar format below to inspect recommended GSM stocks, binding methods, and production timelines before requesting a quote.
                </p>
              </div>

              <div className="inline-flex rounded-md border border-black/15 bg-white p-1 self-start">
                <button
                  type="button"
                  onClick={() => setSpecViewTab('specs')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    specViewTab === 'specs' ? 'bg-[#2A4A6F] text-white' : 'text-[#1A0000]/70'
                  }`}
                >
                  Technical Specs
                </button>
                <button
                  type="button"
                  onClick={() => setSpecViewTab('use-cases')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    specViewTab === 'use-cases' ? 'bg-[#2A4A6F] text-white' : 'text-[#1A0000]/70'
                  }`}
                >
                  Applications &amp; Lead Time
                </button>
              </div>
            </div>

            {/* Format Selector Buttons */}
            <div className="flex flex-wrap gap-2.5 mb-7">
              {PRINT_FORMAT_SPECS.map((spec) => {
                const active = spec.id === activeSpec.id;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setSelectedSpecId(spec.id)}
                    className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-transparent shadow-sm'
                        : 'border-black/12 bg-white text-[#1A0000] hover:border-black/30'
                    }`}
                    style={
                      active
                        ? { backgroundColor: spec.tagColor, color: spec.textColor }
                        : undefined
                    }
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: active ? spec.textColor : spec.tagColor }}
                    />
                    <span>{spec.formatName}</span>
                  </button>
                );
              })}
            </div>

            {/* Spec Sheet Card */}
            <div className="rounded-lg border border-black/10 bg-white p-6 sm:p-10 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1A0000]/60 pb-4 border-b border-black/8">
                <span className="font-semibold text-sm" style={{ color: activeSpec.tagColor }}>
                  {activeSpec.formatName}
                </span>
                <span>Custom Branding &amp; Bilingual Typesetting Supported</span>
              </div>

              {specViewTab === 'specs' ? (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Recommended Paper Stock
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.recommendedPaper}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Standard Trim Sizes
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.standardSizes}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Binding Options
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.bindingOptions}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Finishing Enhancements
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.finishingOptions}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Ideal Sector Applications
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.idealFor}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A0000]/55">
                      Typical Production Turnaround
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A0000]">
                      {activeSpec.turnaround}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md bg-[#FCFBF5] border border-black/8 p-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2A4A6F]">
                    Studio Note
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#1A0000]/75">
                    {activeSpec.editorialNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry(activeSpec.formatName)}
                  className="shrink-0 rounded-md bg-[#2A4A6F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Get a Quote for This Format
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Print Studio Highlight Split Banner */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-lg border border-black/10 bg-[#FCFBF5]">
            <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[420px]">
              <img
                src={PORTFOLIO_IMAGES.printingPress}
                alt="Saksham Calendars commercial offset printing studio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-left"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                In-House Production Floor
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A0000] leading-tight text-balance">
                Pre-Press, Offset Press &amp; Automated Bindery Under One Roof
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1A0000]/75">
                From layout grid typesetting and wet color proofing to twin-loop wire-o binding and moisture-safe bulk dispatch, every stage is controlled in-house for consistent quality and punctual delivery.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry('Custom / Multiple Formats')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#2A4A6F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                >
                  <span>Request Sample Kit &amp; Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Portfolio Gallery (#gallery) */}
        <section ref={galleryRef} id="gallery" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                Portfolio Gallery
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                {PORTFOLIO_CATEGORIES.find((c) => c.id === activeCategory)?.title}
              </h2>
              <p className="mt-1 text-sm text-[#1A0000]/65">
                {PORTFOLIO_CATEGORIES.find((c) => c.id === activeCategory)?.description}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-md bg-[#FCFBF5] p-1 border border-black/8">
              {PORTFOLIO_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#2A4A6F] text-white'
                        : 'text-[#1A0000]/75 hover:bg-black/5 hover:text-[#1A0000]'
                    }`}
                  >
                    {cat.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredWorks.map((work) => (
              <article
                key={work.id}
                className="group flex flex-col justify-between rounded-md border border-black/8 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                  >
                    <PortfolioVisual work={work} className="h-full w-full" />
                  </button>

                  <div className="p-4">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#1A0000]/55">
                      <span>{work.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{work.dimensions}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedWork(work)}
                      className="mt-1.5 block text-left text-[15px] font-semibold text-[#1A0000] hover:text-[#2A4A6F] line-clamp-2 cursor-pointer"
                    >
                      {work.title}
                    </button>
                    <p className="mt-2 text-xs text-[#1A0000]/65 line-clamp-2">
                      {work.paperStock}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 flex items-center justify-between gap-2 border-t border-black/6 pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="text-xs font-semibold text-[#1A0000]/75 hover:text-[#2A4A6F] cursor-pointer"
                  >
                    Inspect Work
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEnquiry(work.categoryLabel, work.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2A4A6F] hover:underline cursor-pointer"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 9. Why Partner With Saksham Calendars — 3 Pillars */}
        <section className="border-y border-black/8 bg-[#FCFBF5] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl sm:text-3xl font-semibold text-[#1A0000] mb-10">
              Why Partner With Saksham Calendars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Printer,
                  title: 'Calibrated 4-Color Offset Precision',
                  body: 'Every print run undergoes digital wet-proofing and Pantone color calibration for consistent brand fidelity.',
                },
                {
                  icon: Layers,
                  title: 'Custom Paper Stocks & Bilingual Layouts',
                  body: 'From 90 GSM almanac sheets to 350 GSM textured cotton boards with in-house English, Hindi & Marathi typesetting.',
                },
                {
                  icon: Truck,
                  title: 'Scheduled Pan-India B2B Fulfillment',
                  body: 'Protective moisture-barrier packaging and coordinated bulk dispatch to corporate headquarters or regional branches.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-md border border-black/8 bg-white p-7 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FCFEE6] text-[#2A4A6F] border border-[#C4D8B7]">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#1A0000]">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-[#1A0000]/70 leading-relaxed">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Studio Process Visual Showcase (5 Vertical Editorial Cards) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                Inside Our Print Studio
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                From Pre-Press Proofing to Final Bindery
              </h2>
            </div>
            <p className="text-xs text-[#1A0000]/60">
              Select any stage to inspect our production standards
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {STUDIO_PROCESS_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveProcess(item)}
                className="group relative aspect-[9/14] w-full overflow-hidden rounded-lg border border-black/10 text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.stepTitle}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />

                <div className="absolute left-3 top-3 rounded bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-[#F49557] tabular-nums">
                  0{idx + 1}
                </div>

                <div className="absolute inset-x-3 bottom-3 text-white">
                  <p className="text-[11px] font-medium text-white/75">
                    {item.department} · {item.metric}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug line-clamp-2">
                    {item.stepTitle}
                  </p>
                  <p className="mt-2 border-t border-white/20 pt-1.5 text-[11px] font-medium text-[#F49557]">
                    Inspect Stage →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 11. Press Standards Strip */}
        <PrintCredentialsStrip />

        {/* 12. About Us (#about) */}
        <section ref={aboutRef} id="about" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F49557]">
            About Us
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-semibold text-[#1A0000] leading-tight text-balance">
            Crafted Print Excellence for Brands That Endure All Year
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1A0000]/80">
            <p>
              <strong>Saksham Calendars</strong> is a dedicated commercial calendar design and offset printing studio built on precision typography, durable paper engineering, and dependable B2B fulfillment.
            </p>
            <p>
              A well-crafted calendar sits on your client’s desk or office wall for 365 days. That is why we treat every project—whether an executive brass wire-o desk tent, a 12-sheet botanical wall series, or a bilingual panchang edition—as a lasting reflection of your brand’s standards.
            </p>
            <p>
              With in-house pre-press proofing, calibrated 4-color offset presses, brass-die foil stamping, and automated bindery lines, we partner with banks, healthcare organizations, educational trusts, and enterprises across India.
            </p>
            <p className="font-serif text-xl italic font-medium text-[#2A4A6F] pt-2">
              Saksham Calendars — precision print craftsmanship for every day of the year.
            </p>
          </div>
        </section>

        {/* 13. Contact Us & Enquiry Section (#contact) */}
        <section
          ref={contactRef}
          id="contact"
          className="border-t border-black/8 bg-[#FCFBF5] py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Contact Information */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                  Contact Us
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A0000] leading-tight text-balance">
                  Discuss Your Custom Calendar Print Run
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1A0000]/75">
                  Share your preferred calendar format, approximate quantity, and artwork status. Our production team responds within 1 business day with paper recommendations and a detailed quote.
                </p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-1" />
                    <div>
                      <p className="text-xs text-[#1A0000]/55">Studio Desk (Mon–Sat, 9:30 AM – 6:30 PM)</p>
                      <a href="tel:+919302944112" className="font-semibold text-[#1A0000] hover:text-[#2A4A6F]">
                        +91 93029 44112
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-1" />
                    <div>
                      <p className="text-xs text-[#1A0000]/55">Print Enquiries &amp; Artwork Desk</p>
                      <a
                        href="mailto:enquiries@sakshamcalendars.in"
                        className="font-semibold text-[#1A0000] hover:text-[#2A4A6F]"
                      >
                        enquiries@sakshamcalendars.in
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-1" />
                    <div>
                      <p className="text-xs text-[#1A0000]/55">Press &amp; Design Studio</p>
                      <p className="text-[#1A0000]/80 leading-relaxed">
                        Kalpi Bridge Colony, Morar, Gwalior, Madhya Pradesh, 474006
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-4 w-4 shrink-0 text-[#71925D] mt-1" />
                    <div>
                      <p className="text-xs text-[#1A0000]/55">Sample Swatch Dispatch</p>
                      <p className="text-[#1A0000]/80">
                        Physical paper &amp; previous edition sample kits available for corporate evaluation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <div className="lg:col-span-7 rounded-lg border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
                {contactSubmitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#71925D]" />
                    <h3 className="mt-4 text-xl font-semibold text-[#1A0000]">
                      Thank You — Enquiry Sent
                    </h3>
                    <p className="mt-2 text-sm text-[#1A0000]/75 max-w-md mx-auto">
                      Our print coordinators have logged your request and will get in touch within 1 business day with tailored paper specs and pricing estimates.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="mt-6 rounded-md border border-black/15 px-5 py-2 text-xs font-semibold text-[#1A0000] hover:bg-black/5 cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineContactSubmit} className="space-y-4">
                    <h3 className="text-xl font-semibold text-[#1A0000]">Send an Enquiry</h3>

                    {contactError && (
                      <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                        {contactError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Ananya Sharma"
                          className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                          Company / Institution
                        </label>
                        <input
                          type="text"
                          value={contactCompany}
                          onChange={(e) => setContactCompany(e.target.value)}
                          placeholder="Optional"
                          className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="ananya@organization.in"
                          className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                        Calendar Format of Interest
                      </label>
                      <select
                        value={contactFormat}
                        onChange={(e) => setContactFormat(e.target.value)}
                        className="w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                      >
                        <option>Wall Spiral Calendar</option>
                        <option>Tabletop Desk Tent</option>
                        <option>Tin-Rim Sheet Calendar</option>
                        <option>Bilingual Panchang</option>
                        <option>Wooden-Block Desk Set</option>
                        <option>Foil &amp; Specialty Edition</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                        Project Requirements &amp; Estimated Quantity
                      </label>
                      <textarea
                        rows={3}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Tell us your estimated print quantity, preferred size, or whether you need custom graphic design..."
                        className="w-full rounded-md border border-black/15 px-3 py-2 text-sm focus:border-[#2A4A6F] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                    >
                      Get a Quote
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. Quiet Minimalist Footer (#252525) */}
      <footer className="bg-[#252525] text-white/85 pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
            {/* Col 1: Studio Contact */}
            <div>
              <SakshamLogo dark />
              <p className="mt-4 text-xs leading-relaxed text-white/65">
                Custom corporate wall calendars, tabletop desk editions, and archival offset printing crafted in India.
              </p>
              <div className="mt-5 space-y-2 text-xs text-white/75">
                <p>Phone: +91 93029 44112</p>
                <p>Email: enquiries@sakshamcalendars.in</p>
                <p>Gwalior, Madhya Pradesh, 474006</p>
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Home', nav: 'home' as const },
                  { label: 'About Us', nav: 'about' as const },
                  { label: 'Gallery', nav: 'gallery' as const },
                  { label: 'Contact Us', nav: 'contact' as const },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.nav)}
                      className="hover:text-[#F49557] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Portfolio Formats */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Print Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Wall Calendars', cat: 'wall-calendars' as const },
                  { label: 'Desk & Tabletop Calendars', cat: 'desk-tabletop' as const },
                  { label: 'Panchang & Sheet Editions', cat: 'panchang-sheets' as const },
                  { label: 'Foil & Embossed Covers', cat: 'specialty-finishes' as const },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategoryAndScroll(item.cat)}
                      className="hover:text-[#F49557] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Direct Quote Callout */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Start a Print Project
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/65">
                Planning corporate gifting or annual dealer calendars? Request a tailored quote and sample swatch kit.
              </p>
              <button
                type="button"
                onClick={() => handleOpenEnquiry()}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#F49557] px-5 py-2.5 text-xs font-semibold text-[#1A0000] hover:bg-[#f6a571] transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>© 2026, Saksham Calendars · Custom Commercial Printing Studio</p>
            <div className="flex items-center gap-2 text-white/75">
              <Sparkles className="h-3.5 w-3.5 text-[#F49557]" />
              <span>B2B Offset &amp; Bespoke Print Portfolio</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Studio Process Lightbox Modal */}
      {activeProcess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={() => setActiveProcess(null)}
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-xl bg-[#18181B] text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveProcess(null)}
              aria-label="Close process view"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] w-full">
              <img
                src={activeProcess.image}
                alt={activeProcess.stepTitle}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#F49557]">
                {activeProcess.department} · {activeProcess.metric}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{activeProcess.stepTitle}</h3>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">{activeProcess.caption}</p>
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeProcess.relatedCategory;
                    setActiveProcess(null);
                    handleSelectCategoryAndScroll(cat);
                  }}
                  className="flex-1 rounded-md border border-white/25 py-2.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  View Related Works
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveProcess(null);
                    handleOpenEnquiry();
                  }}
                  className="flex-1 rounded-md bg-[#F49557] py-2.5 text-xs font-semibold text-[#1A0000] hover:bg-[#f6a571] cursor-pointer"
                >
                  Send an Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Work Detail Modal */}
      <PortfolioDetailModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
        onEnquire={(work) => handleOpenEnquiry(work.categoryLabel, work.title)}
      />

      {/* Quote / Enquiry Modal */}
      <EnquiryModal
        open={enquiryOpen}
        initialFormat={enquiryFormat}
        initialReference={enquiryRef}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
