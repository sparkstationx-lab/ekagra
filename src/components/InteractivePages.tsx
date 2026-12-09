import React, { useState } from 'react';
import { X, Search, CheckCircle2, ArrowLeft, BookOpen, Building2, PackageCheck } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  EKANGA_PRODUCTS,
  EkangaProduct,
  STORE_POLICIES,
} from '../data/ekangaData';
import { OrderRecord } from './CartDrawer';
import { ProductVisual } from './EkangaVisuals';

/* -------------------- SEARCH OVERLAY -------------------- */
export function SearchModal({
  open,
  onClose,
  onSelectProduct,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (p: EkangaProduct) => void;
}) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? EKANGA_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed)
      )
    : EKANGA_PRODUCTS.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-black/10 px-5 py-4">
          <Search className="h-5 w-5 text-[#1A0000]/50" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Gita Shlok Jars, Paint By Number, Wall Decor, Canvas..."
            className="flex-1 text-sm text-[#1A0000] placeholder:text-[#1A0000]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#1A0000]/55 mb-3">
            {trimmed ? `Results (${matches.length})` : 'Popular Offerings'}
          </p>
          {matches.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#1A0000]/60">
              No offerings found matching “{query}”. Try “Gita”, “Krishna”, “Ganesh”, or “Canvas”.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="flex items-center gap-3 rounded-md border border-black/8 p-2.5 text-left hover:bg-[#FCFBF5] transition-colors cursor-pointer"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded border border-black/8">
                    <ProductVisual product={item} className="h-full w-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1A0000] truncate">{item.title}</p>
                    <p className="text-xs font-semibold tabular-nums text-[#2A4A6F] mt-0.5">
                      Rs. {item.price.toLocaleString('en-IN')}.00
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------- ACCOUNT / ORDERS MODAL -------------------- */
export function AccountModal({
  open,
  orders,
  userEmail,
  onLogin,
  onLogout,
  onClose,
}: {
  open: boolean;
  orders: OrderRecord[];
  userEmail: string | null;
  onLogin: (email: string) => void;
  onLogout: () => void;
  onClose: () => void;
}) {
  const [emailInput, setEmailInput] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim().includes('@')) {
      onLogin(emailInput.trim());
      setEmailInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/8 pb-4">
          <h3 className="text-lg font-semibold text-[#1A0000]">
            {userEmail ? 'My Ekanga Account' : 'Log in to Ekanga'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!userEmail ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <p className="text-sm text-[#1A0000]/70">
              Sign in with your email to view your recent Ekanga orders and saved shipping details.
            </p>
            <div>
              <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#2A4A6F] py-2.5 text-sm font-semibold text-white hover:bg-[#1E3653] cursor-pointer"
            >
              Continue
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-md bg-[#FCFBF5] p-3 text-sm">
              <span className="font-medium text-[#1A0000] truncate">{userEmail}</span>
              <button
                type="button"
                onClick={onLogout}
                className="text-xs font-semibold text-[#2A4A6F] hover:underline cursor-pointer"
              >
                Log out
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1A0000]/60 mb-2">
                Recent Orders ({orders.length})
              </p>
              {orders.length === 0 ? (
                <p className="text-xs text-[#1A0000]/60 py-4 text-center border border-dashed border-black/15 rounded-md">
                  No orders placed yet in this session.
                </p>
              ) : (
                <div className="max-h-56 space-y-2.5 overflow-y-auto">
                  {orders.map((ord) => (
                    <div key={ord.orderId} className="rounded-md border border-black/10 p-3 text-xs space-y-1">
                      <div className="flex justify-between font-semibold text-[#1A0000]">
                        <span>Order #{ord.orderId}</span>
                        <span className="tabular-nums text-[#2A4A6F]">Rs. {ord.total.toLocaleString('en-IN')}</span>
                      </div>
                      <p className="text-[#1A0000]/70">{ord.itemsSummary}</p>
                      <p className="text-[#71925D] font-medium">
                        {ord.date} · {ord.paymentMethod}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------- POLICY MODAL -------------------- */
export function PolicyModal({
  policyName,
  onClose,
}: {
  policyName: string | null;
  onClose: () => void;
}) {
  if (!policyName) return null;
  const policy = STORE_POLICIES[policyName];
  if (!policy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-lg bg-white p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/8 pb-4">
          <h3 className="text-xl font-semibold text-[#1A0000]">{policy.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#1A0000]/80">
          {policy.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-6 border-t border-black/8 pt-4 text-xs text-[#1A0000]/60">
          Questions? Contact support@ekanga.in or +91 9302944112 (Mon–Sat, 9AM–6PM).
        </div>
      </div>
    </div>
  );
}

/* -------------------- CORPORATE GIFT / BULK ORDER PAGE -------------------- */
export function CorporateGiftingPage({ onBack }: { onBack: () => void }) {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qtyTier, setQtyTier] = useState('50 - 150 Units');
  const [productChoice, setProductChoice] = useState('Krishna Path - Bi-fold Gita Jar');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#2A4A6F] hover:underline mb-8 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Storefront</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F49557]">
            Corporate & Festive Gifting
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#1A0000] leading-tight text-balance">
            Meaningful Spiritual Keepsakes for Your Team & Clients
          </h1>
          <p className="mt-4 text-base text-[#1A0000]/75 leading-relaxed">
            Replace disposable corporate hampers with Ekanga’s Krishna Path Gita Shlok Jars and Guided Painting Kits — thoughtful gifts that inspire daily mindfulness, calm, and cultural warmth.
          </p>

          <div className="mt-8 space-y-5">
            {[
              {
                icon: Building2,
                title: 'Custom Brand Co-Branding',
                desc: 'Complimentary logo sleeve, personalized founder message card, and festive ribbon packaging for orders of 25+ units.',
              },
              {
                icon: PackageCheck,
                title: 'Pan-India Direct Dispatch',
                desc: 'Single bulk shipment to your office or individual doorstep dispatch across India for remote teams.',
              },
            ].map((feat) => (
              <div key={feat.title} className="flex gap-4 rounded-md border border-black/10 bg-[#FCFBF5] p-4">
                <feat.icon className="h-5 w-5 shrink-0 text-[#2A4A6F] mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1A0000]">{feat.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1A0000]/70">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#71925D]" />
              <h2 className="mt-4 text-xl font-semibold text-[#1A0000]">Bulk Inquiry Received</h2>
              <p className="mt-2 text-sm text-[#1A0000]/70">
                Thank you, {contactName}. Our Gwalior gifting desk will share a custom volume quote for {company} ({qtyTier}) within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-md border border-black/15 px-5 py-2 text-xs font-semibold text-[#1A0000] hover:bg-black/5 cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-semibold text-[#1A0000]">Request Bulk Order Quote</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Priya Mehta"
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Company / Organization</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme India Pvt. Ltd."
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@company.in"
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Preferred Gift</label>
                  <select
                    value={productChoice}
                    onChange={(e) => setProductChoice(e.target.value)}
                    className="w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  >
                    <option>Krishna Path - Bi-fold Gita Jar</option>
                    <option>Krishnapath Avtaram (Collector Box)</option>
                    <option>Krishnapath + Paint By Number Combo</option>
                    <option>Framed Spiritual Wall Decor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/75 mb-1">Estimated Quantity</label>
                  <select
                    value={qtyTier}
                    onChange={(e) => setQtyTier(e.target.value)}
                    className="w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  >
                    <option>25 - 50 Units</option>
                    <option>50 - 150 Units</option>
                    <option>150 - 500 Units</option>
                    <option>500+ Units</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
              >
                Request Corporate Proposal
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------- BLOGS PAGE -------------------- */
export function BlogsPage({ onBack }: { onBack: () => void }) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <button
        type="button"
        onClick={selectedArticle ? () => setSelectedArticle(null) : onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#2A4A6F] hover:underline mb-8 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{selectedArticle ? 'Back to All Articles' : 'Back to Storefront'}</span>
      </button>

      {selectedArticle ? (
        <article className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-[#1A0000]/60">
            <span>{selectedArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.readTime}</span>
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#1A0000] leading-tight">
            {selectedArticle.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-[#2A4A6F]">By {selectedArticle.author}</p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#1A0000]/80">
            {selectedArticle.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>
      ) : (
        <>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F49557]">
              Ekanga Journal
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#1A0000]">
              Mindfulness, Gita Wisdom & Sacred Art
            </h1>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {BLOG_ARTICLES.map((art) => (
              <div
                key={art.id}
                className="flex flex-col justify-between rounded-md border border-black/10 bg-[#FCFBF5] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#1A0000]/55">
                    <span>{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-[#1A0000] leading-snug">
                    {art.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#1A0000]/70">{art.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A4A6F] hover:underline cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Article</span>
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
