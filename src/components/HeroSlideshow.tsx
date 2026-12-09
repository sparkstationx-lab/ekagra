import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { CollectionId, HERO_IMAGES } from '../data/ekangaData';

interface HeroSlideshowProps {
  onShopCollection: (collection: CollectionId) => void;
  onOpenFeaturedProduct: () => void;
  onOpenCombo: () => void;
}

const SLIDES = [
  {
    id: 'wall-art',
    kicker: 'Ekanga Studio Collection',
    title: 'Spiritual Wall Art Collection in Bloom',
    description:
      'Museum-grade archival prints of Krishna, Radha & sacred traditions crafted to bring quiet reverence into modern living rooms.',
    ctaLabel: 'Explore Wall Decor',
    image: HERO_IMAGES.wallArtBloom,
    actionType: 'wall' as const,
  },
  {
    id: 'krishnapath',
    kicker: 'Trusted by 1.5 Lakh+ Souls',
    title: 'Krishna Path — Gita Shlok Jars',
    description:
      '64 handpicked Bhagavad Gita verses color-coded by human emotion. Pick a scroll each morning for timeless clarity and inner peace.',
    ctaLabel: 'Shop Gita Jars',
    image: HERO_IMAGES.krishnapathJar,
    actionType: 'jars' as const,
  },
  {
    id: 'super-combo',
    kicker: 'Morning Wisdom · Evening Calm',
    title: 'Two Sacred Rituals in One Mindful Box',
    description:
      'Pair your emotion-guided Krishnapath Gita Shlok Jar with a beginner-friendly Paint By Number spiritual canvas kit.',
    ctaLabel: 'Shop Super Combo · ₹799',
    image: HERO_IMAGES.superCombo,
    actionType: 'combo' as const,
  },
];

export function HeroSlideshow({
  onShopCollection,
  onOpenFeaturedProduct,
  onOpenCombo,
}: HeroSlideshowProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  const handleCta = () => {
    if (slide.actionType === 'wall') onShopCollection('ekangas-wall-decor');
    else if (slide.actionType === 'jars') onOpenFeaturedProduct();
    else onOpenCombo();
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#1D2838]">
      <div className="relative h-[460px] sm:h-[520px] lg:h-[580px] w-full">
        {SLIDES.map((item, idx) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
          </div>
        ))}

        {/* Hero Copy Overlay */}
        <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-white">
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#F49557]">
              {slide.kicker}
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-tight text-balance">
              {slide.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/88 max-w-lg">
              {slide.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCta}
                className="inline-flex items-center gap-2 rounded-md bg-[#F49557] px-6 py-3 text-sm font-semibold text-[#1A0000] hover:bg-[#f6a571] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onShopCollection('paint-by-number')}
                className="inline-flex items-center rounded-md border border-white/45 bg-black/25 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Paint By Number
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/60 transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/60 transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-7 bg-[#F49557]' : 'w-2 bg-white/55 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
