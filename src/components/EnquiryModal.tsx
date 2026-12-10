import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface EnquiryModalProps {
  open: boolean;
  initialFormat?: string;
  initialReference?: string;
  onClose: () => void;
}

const FORMAT_OPTIONS = [
  'Wall Spiral Calendar',
  'Tabletop Desk Tent',
  'Tin-Rim Sheet Calendar',
  'Bilingual Panchang',
  'Wooden-Block Desk Set',
  'Foil & Specialty Edition',
  'Custom / Multiple Formats',
];

const QUANTITY_TIERS = [
  '100 – 500 Copies',
  '500 – 2,000 Copies',
  '2,000 – 10,000 Copies',
  '10,000+ Copies',
];

export function EnquiryModal({
  open,
  initialFormat,
  initialReference,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [format, setFormat] = useState(initialFormat || FORMAT_OPTIONS[0]);
  const [quantity, setQuantity] = useState(QUANTITY_TIERS[1]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setError('');
      if (initialFormat) setFormat(initialFormat);
      if (initialReference) {
        setNotes(`Enquiring about specifications similar to: ${initialReference}`);
      } else {
        setNotes('');
      }
    }
  }, [open, initialFormat, initialReference]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim().includes('@') || phone.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-[1px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Send an Enquiry"
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-black/8 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F49557]">
              Saksham Calendars · Print Desk
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#1A0000]">
              Request a Custom Print Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#71925D]" />
            <h3 className="mt-4 text-xl font-semibold text-[#1A0000]">
              Enquiry Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1A0000]/75">
              Thank you, {name}. Our production desk has received your request for{' '}
              <span className="font-semibold text-[#2A4A6F]">{format}</span> ({quantity}) and will reach out within 1 business day with paper swatches and a tailored quotation.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-md bg-[#2A4A6F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3653] cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Kulkarni"
                  className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                  Organization / Brand
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                  Business Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.in"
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                  Calendar Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                >
                  {FORMAT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                  Estimated Print Run
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                >
                  {QUANTITY_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">
                Paper, Binding &amp; Finishing Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share preferred paper GSM, dimensions, foil/UV accents, or delivery timeline..."
                className="w-full rounded-md border border-black/15 px-3 py-2 text-sm focus:border-[#2A4A6F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
            >
              Send an Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
