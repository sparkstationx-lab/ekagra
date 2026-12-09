import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Star,
  Plus,
  Heart,
  BookOpenCheck,
  Users,
  Sparkles,
  Play,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
  Share2,
  Minus,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Banknote,
} from 'lucide-react';
import {
  COLLECTIONS_META,
  COMMUNITY_REELS,
  CollectionId,
  EKANGA_PRODUCTS,
  EMOTION_SHLOKS,
  EkangaProduct,
  HERO_IMAGES,
  ReelItem,
} from './data/ekangaData';
import { ActivePage, Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { EkangaLogo, MarketplaceStrip, PressStrip, ProductVisual } from './components/EkangaVisuals';
import { CartDrawer, CartItem, OrderRecord } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  AccountModal,
  BlogsPage,
  CorporateGiftingPage,
  PolicyModal,
  SearchModal,
} from './components/InteractivePages';

const STORAGE_CART_KEY = 'ekanga_cart_v1';
const STORAGE_ORDERS_KEY = 'ekanga_orders_v1';
const STORAGE_USER_KEY = 'ekanga_user_email_v1';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('store');
  const [activeCollection, setActiveCollection] = useState<CollectionId>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<EkangaProduct | null>(null);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  // Cart & Orders persisted in localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [giftWrap, setGiftWrap] = useState(false);
  const [shippingProtection, setShippingProtection] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_USER_KEY);
    } catch {
      return null;
    }
  });

  // Featured product spotlight state (Krishnapath Avtaram)
  const featuredProduct = useMemo(
    () => EKANGA_PRODUCTS.find((p) => p.handle === 'krishnapath-avtaram') || EKANGA_PRODUCTS[1],
    []
  );
  const [featuredGalleryIdx, setFeaturedGalleryIdx] = useState(0);
  const [featuredEdition, setFeaturedEdition] = useState(
    featuredProduct.options[0]?.values[0] || 'Collector Gift Box (English)'
  );
  const [featuredQty, setFeaturedQty] = useState(1);
  const [featuredCopied, setFeaturedCopied] = useState(false);

  // Interactive Emotion Shlok Jar explorer state
  const [selectedEmotionId, setSelectedEmotionId] = useState(EMOTION_SHLOKS[0].id);
  const [shlokLanguage, setShlokLanguage] = useState<'english' | 'hindi'>('english');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Subtle toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const catalogRef = useRef<HTMLElement | null>(null);
  const bestSellerTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const bestSellers = useMemo(
    () => EKANGA_PRODUCTS.filter((p) => p.isBestSeller),
    []
  );

  const filteredProducts = useMemo(() => {
    if (activeCollection === 'all') return EKANGA_PRODUCTS;
    return EKANGA_PRODUCTS.filter((p) => p.collection === activeCollection);
  }, [activeCollection]);

  const activeEmotion = useMemo(
    () => EMOTION_SHLOKS.find((e) => e.id === selectedEmotionId) || EMOTION_SHLOKS[0],
    [selectedEmotionId]
  );

  const handleAddToCart = (
    product: EkangaProduct,
    selectedOptions?: Record<string, string>,
    qty = 1,
    openDrawer = false
  ) => {
    const resolvedOptions: Record<string, string> = {};
    product.options.forEach((opt) => {
      resolvedOptions[opt.name] = selectedOptions?.[opt.name] || opt.values[0] || 'Default';
    });
    const optionKey = Object.entries(resolvedOptions)
      .map(([k, v]) => `${k}:${v}`)
      .join('|');
    const key = `${product.id}__${optionKey}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [...prev, { key, product, selectedOptions: resolvedOptions, quantity: qty }];
    });

    if (openDrawer) {
      setCartOpen(true);
    } else {
      setToastMessage(`Added "${product.title}" to cart`);
      window.setTimeout(() => setToastMessage(null), 3200);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSelectCollection = (col: CollectionId) => {
    setActivePage('store');
    setActiveCollection(col);
    window.setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleOpenCombo = () => {
    const combo = EKANGA_PRODUCTS.find((p) => p.handle === 'krishnapath-paint-by-numbet-kit-combo');
    if (combo) setSelectedProduct(combo);
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    setGiftWrap(false);
    setShippingProtection(false);
  };

  const handleLogin = (email: string) => {
    setUserEmail(email);
    try {
      localStorage.setItem(STORAGE_USER_KEY, email);
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setUserEmail(null);
    try {
      localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // ignore
    }
  };

  const scrollBestSellers = (dir: -1 | 1) => {
    bestSellerTrackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim().includes('@')) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const featuredGallery = featuredProduct.galleryImages || [HERO_IMAGES.avtaram];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A0000]">
      <Header
        activePage={activePage}
        activeCollection={activeCollection}
        cartCount={totalCartCount}
        onNavigateHome={() => {
          setActivePage('store');
          setActiveCollection('all');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCollection={handleSelectCollection}
        onSelectCombo={handleOpenCombo}
        onSelectPage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'corporate' ? (
          <CorporateGiftingPage onBack={() => setActivePage('store')} />
        ) : activePage === 'blogs' ? (
          <BlogsPage onBack={() => setActivePage('store')} />
        ) : (
          <>
            {/* 1. Hero Slideshow */}
            <HeroSlideshow
              onShopCollection={handleSelectCollection}
              onOpenFeaturedProduct={() => setSelectedProduct(featuredProduct)}
              onOpenCombo={handleOpenCombo}
            />

            {/* 2. Saffron Scrolling Text Marquee (#F49557) */}
            <div className="bg-[#F49557] text-white py-3 overflow-hidden select-none">
              <div className="animate-ekanga-marquee items-center gap-10 text-sm sm:text-base font-medium tracking-[0.08em]">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <span key={idx} className="inline-flex items-center gap-4 whitespace-nowrap">
                    <span>Your Spiritual Guardian</span>
                    <span aria-hidden="true" className="opacity-75">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Best Sellers Product Slider */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A0000]">
                    Best sellers
                  </h2>
                  <p className="mt-1 text-sm text-[#1A0000]/65">
                    Most loved Bhagavad Gita Shlok Jars & Guided Spiritual Art Kits
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollBestSellers(-1)}
                    aria-label="Scroll best sellers left"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/15 hover:bg-black/5 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollBestSellers(1)}
                    aria-label="Scroll best sellers right"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/15 hover:bg-black/5 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={bestSellerTrackRef}
                className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
              >
                {bestSellers.map((product) => (
                  <article
                    key={product.id}
                    className="group w-[265px] sm:w-[285px] shrink-0 snap-start flex flex-col justify-between rounded-md border border-black/8 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative block aspect-square w-full overflow-hidden text-left cursor-pointer"
                      >
                        <ProductVisual product={product} className="h-full w-full" />
                        {product.badgeText && (
                          <span className="absolute left-3 top-3 rounded bg-[#1A0000] px-2 py-0.5 text-[11px] font-semibold text-white">
                            {product.badgeText}
                          </span>
                        )}
                      </button>

                      <div className="p-4">
                        <div className="flex items-center gap-1.5 text-xs text-[#1A0000]/70">
                          <Star className="h-3.5 w-3.5 fill-[#F49557] text-[#F49557]" />
                          <span className="font-semibold tabular-nums text-[#1A0000]">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="tabular-nums">({product.reviewCount})</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="mt-1.5 block text-left text-[15px] font-semibold text-[#1A0000] hover:text-[#2A4A6F] line-clamp-2 cursor-pointer"
                        >
                          {product.title}
                        </button>

                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="text-[15px] font-semibold tabular-nums text-[#2A4A6F]">
                            Rs. {product.price.toLocaleString('en-IN')}.00
                          </span>
                          {product.compareAtPrice && (
                            <span className="text-xs text-[#1A0000]/45 line-through tabular-nums">
                              Rs. {product.compareAtPrice.toLocaleString('en-IN')}.00
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[#2A4A6F] py-2 text-xs font-semibold text-[#2A4A6F] hover:bg-[#2A4A6F] hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to cart</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 4. We Are Available On */}
            <MarketplaceStrip />

            {/* 5. Featured Product Spotlight: Krishnapath Avtaram */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Media Gallery */}
                <div className="lg:col-span-6 space-y-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-md border border-black/10 bg-[#FCFBF5]">
                    <img
                      src={featuredGallery[featuredGalleryIdx]}
                      alt={featuredProduct.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
                      {featuredGalleryIdx + 1} / {featuredGallery.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {featuredGallery.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => setFeaturedGalleryIdx(i)}
                        className={`aspect-square overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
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

                {/* Contiguous Purchase Module */}
                <div className="lg:col-span-6 lg:sticky lg:top-28">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                    Collector Spotlight
                  </p>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#1A0000] tracking-tight">
                    {featuredProduct.title}
                  </h2>

                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#F49557] text-[#F49557]" />
                      ))}
                    </div>
                    <span className="text-xs text-[#1A0000]/65">
                      5.0 · {featuredProduct.reviewCount} verified reviews
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold tabular-nums text-[#2A4A6F]">
                      Rs. {featuredProduct.price.toLocaleString('en-IN')}.00
                    </span>
                    {featuredProduct.compareAtPrice && (
                      <>
                        <span className="text-base text-[#1A0000]/45 line-through tabular-nums">
                          Rs. {featuredProduct.compareAtPrice.toLocaleString('en-IN')}.00
                        </span>
                        <span className="text-xs font-semibold text-[#C85A17]">Sale · Save 60%</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#1A0000]/60">Taxes included. Free Shipping & COD.</p>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1A0000]/75 mb-2">
                      Edition
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {featuredProduct.options[0]?.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setFeaturedEdition(val)}
                          className={`rounded-md border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            featuredEdition === val
                              ? 'border-[#2A4A6F] bg-[#2A4A6F] text-white'
                              : 'border-black/15 bg-white text-[#1A0000] hover:border-[#2A4A6F]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1A0000]/75 mb-2">
                      Quantity
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="inline-flex h-12 items-center rounded-md border border-black/15">
                        <button
                          type="button"
                          onClick={() => setFeaturedQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity for Krishnapath Avtaram"
                          className="flex h-full w-11 items-center justify-center hover:bg-black/5 cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-11 text-center text-sm font-semibold tabular-nums">
                          {featuredQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFeaturedQty((q) => q + 1)}
                          aria-label="Increase quantity for Krishnapath Avtaram"
                          className="flex h-full w-11 items-center justify-center hover:bg-black/5 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(
                            featuredProduct,
                            { Edition: featuredEdition },
                            featuredQty,
                            true
                          )
                        }
                        className="flex-1 min-w-[200px] h-12 rounded-md bg-[#2A4A6F] px-6 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[#1A0000]/80">
                    {featuredProduct.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-black/8 pt-4">
                    {featuredProduct.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#1A0000]/75">
                        <Check className="h-4 w-4 shrink-0 text-[#71925D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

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
                      <span>{featuredCopied ? 'Link Copied' : 'Share'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(featuredProduct)}
                      className="inline-flex items-center gap-1 font-semibold text-[#2A4A6F] hover:underline cursor-pointer"
                    >
                      <span>View full details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Interactive Krishna Path Emotion-Coded Shlok Experience */}
            <section className="bg-[#FCFEE6] border-y border-[#C4D8B7]/60 py-14">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div className="max-w-xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71925D]">
                      Inside the Krishna Path Jar
                    </p>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                      Pick a Shloka by How You Feel Today
                    </h2>
                    <p className="mt-2 text-sm text-[#1A0000]/70">
                      Every jar holds 64 hand-rolled Bhagavad Gita scrolls color-coded across human emotions. Select an emotion below to unroll a live verse.
                    </p>
                  </div>

                  <div className="inline-flex rounded-md border border-black/15 bg-white p-1 self-start">
                    <button
                      type="button"
                      onClick={() => setShlokLanguage('english')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                        shlokLanguage === 'english' ? 'bg-[#2A4A6F] text-white' : 'text-[#1A0000]/70'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setShlokLanguage('hindi')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                        shlokLanguage === 'hindi' ? 'bg-[#2A4A6F] text-white' : 'text-[#1A0000]/70'
                      }`}
                    >
                      हिन्दी (Hindi)
                    </button>
                  </div>
                </div>

                {/* Emotion Selector Tabs */}
                <div className="flex flex-wrap gap-2.5 mb-7">
                  {EMOTION_SHLOKS.map((em) => {
                    const active = em.id === activeEmotion.id;
                    return (
                      <button
                        key={em.id}
                        type="button"
                        onClick={() => setSelectedEmotionId(em.id)}
                        className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-transparent shadow-sm'
                            : 'border-black/12 bg-white text-[#1A0000] hover:border-black/30'
                        }`}
                        style={
                          active
                            ? { backgroundColor: em.hex, color: em.textColor }
                            : undefined
                        }
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: active ? em.textColor : em.hex }}
                        />
                        <span>{em.emotion}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Unrolled Scroll Card */}
                <div className="rounded-lg border border-black/10 bg-white p-6 sm:p-10 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1A0000]/60 pb-4 border-b border-black/8">
                    <span className="font-semibold" style={{ color: activeEmotion.hex }}>
                      {activeEmotion.colorName} · {activeEmotion.emotion}
                    </span>
                    <span>{activeEmotion.chapterVerse}</span>
                  </div>

                  <p className="mt-6 font-serif text-xl sm:text-2xl font-semibold leading-relaxed text-[#1A0000] whitespace-pre-line">
                    {activeEmotion.sanskrit}
                  </p>
                  <p className="mt-2 text-xs italic text-[#1A0000]/55">
                    {activeEmotion.transliteration}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-[#1A0000]/85">
                    {shlokLanguage === 'english' ? activeEmotion.english : activeEmotion.hindi}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md bg-[#FCFBF5] border border-black/8 p-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2A4A6F]">
                        Daily Reflection
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#1A0000]/75">
                        {activeEmotion.reflection}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(EKANGA_PRODUCTS[0], { Language: shlokLanguage === 'hindi' ? 'Hindi' : 'English' }, 1, true)}
                      className="shrink-0 rounded-md bg-[#2A4A6F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Get Gita Jar · Rs. 399
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Super Combo Promotion Banner */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-lg border border-black/10 bg-[#FCFBF5]">
                <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[420px]">
                  <img
                    src={HERO_IMAGES.superCombo}
                    alt="Krishnapath + Paint by Number Kit Super Combo"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                    Super Combo
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1A0000] leading-tight text-balance">
                    Krishnapath + Paint by Number Kit
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#1A0000]/75">
                    Two rituals, one box — start your day with wisdom, end it with calm. Pair any Bhagavad Gita Jar language with your favourite guided devotional canvas.
                  </p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold tabular-nums text-[#2A4A6F]">Rs. 799.00</span>
                    <span className="text-sm text-[#1A0000]/45 line-through tabular-nums">Rs. 1,598.00</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleOpenCombo}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2A4A6F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                    >
                      <span>Customize Combo</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 8. Full Collection Explorer (All 25 Offerings) */}
            <section ref={catalogRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                    {COLLECTIONS_META.find((c) => c.id === activeCollection)?.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#1A0000]/65">
                    {COLLECTIONS_META.find((c) => c.id === activeCollection)?.description}
                  </p>
                </div>

                {/* Collection Filter Tabs */}
                <div className="flex flex-wrap gap-1.5 rounded-md bg-[#FCFBF5] p-1 border border-black/8">
                  {COLLECTIONS_META.map((col) => {
                    const active = activeCollection === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setActiveCollection(col.id)}
                        className={`rounded px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#2A4A6F] text-white'
                            : 'text-[#1A0000]/75 hover:bg-black/5 hover:text-[#1A0000]'
                        }`}
                      >
                        {col.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between rounded-md border border-black/8 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative block aspect-[4/4] w-full overflow-hidden text-left cursor-pointer"
                      >
                        <ProductVisual
                          product={product}
                          preferIllustration={
                            product.collection === 'ekangas-wall-decor' && product.id !== '9400001000001'
                          }
                          className="h-full w-full"
                        />
                        {product.badgeText && (
                          <span className="absolute left-3 top-3 rounded bg-[#1A0000] px-2 py-0.5 text-[11px] font-semibold text-white">
                            {product.badgeText}
                          </span>
                        )}
                      </button>

                      <div className="p-4">
                        <p className="text-[11px] uppercase tracking-wider text-[#1A0000]/50">
                          {COLLECTIONS_META.find((c) => c.id === product.collection)?.shortTitle}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="mt-1 block text-left text-[15px] font-semibold text-[#1A0000] hover:text-[#2A4A6F] line-clamp-2 cursor-pointer"
                        >
                          {product.title}
                        </button>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-baseline gap-2">
                            <span className="text-sm font-semibold tabular-nums text-[#2A4A6F]">
                              Rs. {product.price.toLocaleString('en-IN')}.00
                            </span>
                            {product.compareAtPrice && (
                              <span className="text-xs text-[#1A0000]/45 line-through tabular-nums">
                                Rs. {product.compareAtPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs text-[#1A0000]/65 tabular-nums">
                            <Star className="h-3 w-3 fill-[#F49557] text-[#F49557]" />
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="w-full rounded-md border border-[#2A4A6F] py-2 text-xs font-semibold text-[#2A4A6F] hover:bg-[#2A4A6F] hover:text-white transition-colors cursor-pointer"
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 9. Why Choose Us — 3 Pillars */}
            <section className="border-y border-black/8 bg-[#FCFBF5] py-14">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-2xl sm:text-3xl font-semibold text-[#1A0000] mb-10">
                  Why choose us
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: Users,
                      title: 'Trusted by 1.5 Lakh+ Souls',
                      body: 'Transforming lives through the timeless wisdom of Krishna.',
                    },
                    {
                      icon: BookOpenCheck,
                      title: 'Verses from the Original Gita',
                      body: 'Every shloka is authentically adopted from the original Gita.',
                    },
                    {
                      icon: Heart,
                      title: '100% Customer Satisfaction',
                      body: 'Every experience crafted with care and devotion.',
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

            {/* 10. Shoppable Community Reels */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F49557]">
                    @ekanga.in Community
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#1A0000]">
                    Daily Rituals & Unboxings
                  </h2>
                </div>
                <p className="text-xs text-[#1A0000]/60">
                  Click any story to preview & shop the featured creation
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {COMMUNITY_REELS.map((reel) => {
                  const tagged = EKANGA_PRODUCTS.find((p) => p.id === reel.taggedProductId);
                  const reelBg =
                    reel.theme === 'wall-decor'
                      ? HERO_IMAGES.wallArtBloom
                      : reel.theme === 'gita-jar'
                        ? HERO_IMAGES.krishnapathJar
                        : reel.theme === 'paint-kit'
                          ? HERO_IMAGES.paintByNumberKrishna
                          : reel.theme === 'avtaram'
                            ? HERO_IMAGES.avtaram
                            : HERO_IMAGES.superCombo;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReel(reel)}
                      className="group relative aspect-[9/15] w-full overflow-hidden rounded-lg border border-black/10 text-left cursor-pointer"
                    >
                      <img
                        src={reelBg}
                        alt={reel.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

                      <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A0000] shadow">
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </div>

                      <div className="absolute inset-x-3 bottom-3 text-white">
                        <p className="text-[11px] font-medium text-white/75">
                          {reel.handle} · {reel.views} views
                        </p>
                        <p className="mt-1 text-sm font-semibold leading-snug line-clamp-2">
                          {reel.title}
                        </p>
                        {tagged && (
                          <p className="mt-2 truncate border-t border-white/20 pt-1.5 text-[11px] font-medium text-[#F49557]">
                            Shop: {tagged.title}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 11. As Featured In */}
            <PressStrip />

            {/* 12. Our Story */}
            <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F49557]">
                Our Story
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-semibold text-[#1A0000] leading-tight text-balance">
                Ancient Indian Wisdom for Modern Living
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1A0000]/80">
                <p>
                  Ekanga was founded by <strong>Ritik, Rishabh, and Aditya</strong> with a simple yet powerful vision — to bring ancient Indian wisdom into modern living. What began as a personal journey of finding peace and purpose soon grew into a mission to help others reconnect with their inner self.
                </p>
                <p>
                  At Ekanga, we create products that inspire mindfulness, emotional balance, and spiritual growth — blending tradition with thoughtful design. Each creation, whether it’s a daily ritual, a mindful tool, or a piece of art, is made to help you slow down and realign with calmness in your everyday life.
                </p>
                <p>
                  We’re here to remind you that spirituality isn’t distant — it’s within you, waiting to be rediscovered.
                </p>
                <p className="font-serif text-xl italic font-medium text-[#2A4A6F] pt-2">
                  Ekanga — your spiritual guardian in modern times.
                </p>
              </div>
            </section>
          </>
        )}
      </main>

      {/* 13. Footer */}
      <footer className="bg-[#252525] text-white/85 pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
            {/* Col 1: Need Help */}
            <div>
              <EkangaLogo dark />
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-white">
                Need help
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F49557] mt-0.5" />
                  <div>
                    <p className="text-xs text-white/55">Got questions? Call us 9AM - 6PM (Mon-Sat)</p>
                    <a href="tel:+919302944112" className="font-medium text-white hover:underline">
                      +91 9302944112
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F49557] mt-0.5" />
                  <div>
                    <p className="text-xs text-white/55">Need help with your order?</p>
                    <a href="mailto:support@ekanga.in" className="font-medium text-white hover:underline">
                      support@ekanga.in
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F49557] mt-0.5" />
                  <div>
                    <p className="text-xs text-white/55">Address</p>
                    <p className="text-xs leading-relaxed">
                      Kalpi Bridge Colony, Morar, opposite to petrol pump, Gwalior, Madhya Pradesh, 474006
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Col 2: Categories */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Gita jar (English)', action: () => handleSelectCollection('krishna-path-gita-jar') },
                  { label: 'Gita jar (Hindi)', action: () => handleSelectCollection('krishna-path-gita-jar') },
                  { label: 'Gita Jar (Marathi)', action: () => handleSelectCollection('krishna-path-gita-jar') },
                  { label: 'Paint By Number Kits', action: () => handleSelectCollection('paint-by-number') },
                  { label: 'Spiritual Wall Decor', action: () => handleSelectCollection('ekangas-wall-decor') },
                  { label: 'Art Supplies', action: () => handleSelectCollection('ekangas-art-supplies') },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="hover:text-[#F49557] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Help & Policies */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Help</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {[
                  'Store Policy',
                  'Return Policy',
                  'Privacy policy',
                  'Refund & Cancellation Policy',
                  'Become Affiliate & Earn',
                ].map((policy) => (
                  <li key={policy}>
                    <button
                      type="button"
                      onClick={() => setActivePolicy(policy)}
                      className="hover:text-[#F49557] transition-colors cursor-pointer text-left"
                    >
                      {policy}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePage('corporate');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#F49557] transition-colors cursor-pointer text-left"
                  >
                    Corporate Gift / Bulk Order
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Subscribe */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Subscribe to our emails
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/65">
                Receive weekly Bhagavad Gita reflections, new artwork launches, and subscriber offers.
              </p>
              {newsletterSubscribed ? (
                <div className="mt-4 rounded-md bg-white/10 p-3 text-xs text-[#C4D8B7] flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Thank you for subscribing to Ekanga.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="mt-4 flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email"
                    className="min-w-0 flex-1 rounded-l-md border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#F49557] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="rounded-r-md bg-[#F49557] px-4 py-2.5 text-sm font-semibold text-[#1A0000] hover:bg-[#f6a571] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>© 2026, Ekanga · Crafted in Gwalior, India</p>
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <ShieldCheck className="h-4 w-4 text-[#C4D8B7]" />
                Safe & Secure Payment Processing
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Banknote className="h-4 w-4 text-[#F49557]" />
                Cash on Delivery
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Reel Preview Modal */}
      {activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={() => setActiveReel(null)}
          />
          <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-xl bg-[#18181B] text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[9/13] w-full">
              <img
                src={
                  activeReel.theme === 'wall-decor'
                    ? HERO_IMAGES.wallArtBloom
                    : activeReel.theme === 'gita-jar'
                      ? HERO_IMAGES.krishnapathJar
                      : activeReel.theme === 'paint-kit'
                        ? HERO_IMAGES.paintByNumberKrishna
                        : activeReel.theme === 'avtaram'
                          ? HERO_IMAGES.avtaram
                          : HERO_IMAGES.superCombo
                }
                alt={activeReel.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="text-xs font-medium text-[#F49557]">
                  {activeReel.handle} · {activeReel.duration}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{activeReel.title}</h3>
                <p className="mt-1.5 text-xs text-white/80 leading-relaxed">{activeReel.caption}</p>
                {(() => {
                  const prod = EKANGA_PRODUCTS.find((p) => p.id === activeReel.taggedProductId);
                  if (!prod) return null;
                  return (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-md bg-white/12 p-2.5 backdrop-blur-sm">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{prod.title}</p>
                        <p className="text-xs text-[#F49557] tabular-nums">
                          Rs. {prod.price.toLocaleString('en-IN')}.00
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleAddToCart(prod, undefined, 1, true);
                          setActiveReel(null);
                        }}
                        className="shrink-0 rounded bg-[#F49557] px-3 py-1.5 text-xs font-semibold text-[#1A0000] hover:bg-[#f6a571] cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-md bg-[#252525] px-4 py-3 text-xs font-medium text-white shadow-lg">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="font-semibold text-[#F49557] hover:underline cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        giftWrap={giftWrap}
        shippingProtection={shippingProtection}
        onToggleGiftWrap={() => setGiftWrap((v) => !v)}
        onToggleShippingProtection={() => setShippingProtection((v) => !v)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClose={() => setCartOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        userEmail={userEmail}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onClose={() => setAccountOpen(false)}
      />

      <PolicyModal policyName={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
