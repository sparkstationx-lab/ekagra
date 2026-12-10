import React, { useEffect, useState } from 'react';
import { X, Check, Share2, ArrowRight, Layers, Ruler, BookOpen } from 'lucide-react';
import { PortfolioWork } from '../data/sakshamData';
import { PortfolioVisual } from './SakshamVisuals';

interface PortfolioDetailModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
  onEnquire: (work: PortfolioWork) => void;
}

export function PortfolioDetailModal({ work, onClose, onEnquire }: PortfolioDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (work) {
      setActiveImageIdx(0);
      setCopiedLink(false);
    }
  }, [work]);

  if (!work) return null;

  const images = work.galleryImages?.length
    ? work.galleryImages
    : work.primaryImage
      ? [work.primaryImage]
      : [];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-[1px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={work.title}
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close portfolio item"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1A0000] shadow-sm hover:bg-black/5 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Gallery Column */}
          <div className="bg-[#FCFBF5] p-6 flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-black/8 bg-white">
              {images.length > 0 ? (
                <img
                  src={images[activeImageIdx] || images[0]}
                  alt={work.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <PortfolioVisual work={work} className="h-full w-full" />
              )}
              {images.length > 1 && (
                <span className="absolute bottom-3 right-3 rounded bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums">
                  {activeImageIdx + 1} / {images.length}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto">
                {images.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#2A4A6F]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Print Specification Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#1A0000]/60">
                <span className="font-medium text-[#2A4A6F]">{work.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{work.clientSector}</span>
              </div>

              <h2 className="mt-2 text-2xl font-semibold text-[#1A0000] leading-snug">
                {work.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#1A0000]/80">{work.summary}</p>

              {/* Technical Print Specs */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-md border border-black/8 bg-[#FCFBF5] p-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-0.5" />
                  <div>
                    <span className="text-[#1A0000]/55 block">Paper Stock</span>
                    <span className="font-semibold text-[#1A0000]">{work.paperStock}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <BookOpen className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-0.5" />
                  <div>
                    <span className="text-[#1A0000]/55 block">Binding &amp; Finish</span>
                    <span className="font-semibold text-[#1A0000]">
                      {work.bindingMethod} · {work.finishSpec}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ruler className="h-4 w-4 shrink-0 text-[#2A4A6F] mt-0.5" />
                  <div>
                    <span className="text-[#1A0000]/55 block">Standard Dimensions</span>
                    <span className="font-semibold text-[#1A0000]">{work.dimensions}</span>
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-black/8 pt-4">
                {work.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-xs text-[#1A0000]/75">
                    <Check className="h-4 w-4 shrink-0 text-[#71925D]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-5">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A0000]/70 hover:text-[#2A4A6F] cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{copiedLink ? 'Link Copied' : 'Share Sample'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquire(work);
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#2A4A6F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
              >
                <span>Send an Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
