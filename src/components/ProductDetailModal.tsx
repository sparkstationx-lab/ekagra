import React, { useState, useEffect } from 'react';
import { X, Star, Minus, Plus, Share2, Check, ShieldCheck, Truck } from 'lucide-react';
import { EkangaProduct } from '../data/ekangaData';
import { ProductVisual } from './EkangaVisuals';

interface ProductDetailModalProps {
  product: EkangaProduct | null;
  onClose: () => void;
  onAddToCart: (product: EkangaProduct, options: Record<string, string>, qty: number, openDrawer?: boolean) => void;
}

export function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (product) {
      const defaults: Record<string, string> = {};
      product.options.forEach((opt) => {
        if (opt.values[0]) defaults[opt.name] = opt.values[0];
      });
      setSelectedOptions(defaults);
      setQty(1);
      setActiveImageIdx(0);
      setCopiedLink(false);
    }
  }, [product]);

  if (!product) return null;

  const images = product.galleryImages?.length ? product.galleryImages : product.primaryImage ? [product.primaryImage] : [];
  const discountPct = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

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
        aria-label={product.title}
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1A0000] shadow-sm hover:bg-black/5 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Gallery Column */}
          <div className="bg-[#FCFBF5] p-6 flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-md border border-black/8 bg-white">
              {images.length > 0 ? (
                <img
                  src={images[activeImageIdx] || images[0]}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProductVisual product={product} className="h-full w-full" />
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
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx ? 'border-[#2A4A6F]' : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Module Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#1A0000]/60">
                <span>Ekanga Originals</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#1A0000]">
                  <Star className="h-3.5 w-3.5 fill-[#F49557] text-[#F49557]" />
                  <span className="font-semibold tabular-nums">{product.rating.toFixed(1)}</span>
                  <span>({product.reviewCount} reviews)</span>
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-semibold text-[#1A0000] leading-snug">
                {product.title}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-semibold tabular-nums text-[#2A4A6F]">
                  Rs. {product.price.toLocaleString('en-IN')}.00
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-sm text-[#1A0000]/45 line-through tabular-nums">
                      Rs. {product.compareAtPrice.toLocaleString('en-IN')}.00
                    </span>
                    <span className="text-xs font-semibold text-[#C85A17]">
                      Save {discountPct}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-[#1A0000]/55">Taxes included. Free shipping across India.</p>

              {/* Variant Options */}
              <div className="mt-5 space-y-4">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1A0000]/75 mb-2">
                      {opt.name}: <span className="text-[#2A4A6F]">{selectedOptions[opt.name]}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {opt.values.map((val) => {
                        const active = selectedOptions[opt.name] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedOptions((prev) => ({ ...prev, [opt.name]: val }))}
                            className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-[#2A4A6F] bg-[#2A4A6F] text-white'
                                : 'border-black/15 bg-white text-[#1A0000] hover:border-[#2A4A6F]'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quantity & Primary Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex h-11 items-center rounded-md border border-black/15">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedOptions, qty, true);
                    onClose();
                  }}
                  className="flex-1 min-w-[160px] h-11 rounded-md bg-[#2A4A6F] px-5 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add to Cart
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#1A0000]/80">{product.description}</p>

              <ul className="mt-4 space-y-1.5 border-t border-black/8 pt-4">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#1A0000]/75">
                    <Check className="h-4 w-4 shrink-0 text-[#71925D]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {product.reviews.length > 0 && (
                <div className="mt-5 border-t border-black/8 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1A0000]/65 mb-2.5">
                    Verified Customer Notes
                  </p>
                  <div className="space-y-3">
                    {product.reviews.map((rev) => (
                      <div key={rev.author} className="rounded-md bg-[#FCFBF5] p-3 text-xs">
                        <div className="flex items-center justify-between text-[#1A0000]/60 mb-1">
                          <span className="font-semibold text-[#1A0000]">
                            {rev.author} · {rev.city}
                          </span>
                          <span>{rev.date}</span>
                        </div>
                        <p className="text-[#1A0000]/80 leading-relaxed">“{rev.comment}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4 text-xs text-[#1A0000]/65">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#2A4A6F]" /> Free Shipping
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#71925D]" /> COD Available
                </span>
              </div>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 font-medium text-[#2A4A6F] hover:underline cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
