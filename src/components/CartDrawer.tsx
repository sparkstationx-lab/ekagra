import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShieldCheck, Gift, CheckCircle2, Truck } from 'lucide-react';
import { EkangaProduct } from '../data/ekangaData';
import { ProductVisual } from './EkangaVisuals';

export interface CartItem {
  key: string;
  product: EkangaProduct;
  selectedOptions: Record<string, string>;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'COD' | 'UPI / Card';
  total: number;
  itemsSummary: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  giftWrap: boolean;
  shippingProtection: boolean;
  onToggleGiftWrap: () => void;
  onToggleShippingProtection: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClose: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
}

export function CartDrawer({
  open,
  items,
  giftWrap,
  shippingProtection,
  onToggleGiftWrap,
  onToggleShippingProtection,
  onUpdateQty,
  onRemoveItem,
  onClose,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI / Card'>('COD');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  if (!open) return null;

  const itemsSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const extrasTotal = (items.length > 0 && giftWrap ? 49 : 0) + (items.length > 0 && shippingProtection ? 5 : 0);
  const grandTotal = itemsSubtotal + extrasTotal;

  const handleClose = () => {
    setCheckoutStep('cart');
    setFormError('');
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 10 || !address.trim() || !pincode.trim()) {
      setFormError('Please fill in your full name, 10-digit mobile number, delivery address, and PIN code.');
      return;
    }
    setFormError('');
    const order: OrderRecord = {
      orderId: `EK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: `${address.trim()}, ${city.trim()} - ${pincode.trim()}`,
      paymentMethod,
      total: grandTotal,
      itemsSummary: items.map((i) => `${i.quantity}x ${i.product.title}`).join(', '),
    };
    setConfirmedOrder(order);
    onOrderConfirmed(order);
    setCheckoutStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[1px]" onClick={handleClose} />
      <aside
        aria-label="Shopping Cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[#1A0000]">
              {checkoutStep === 'cart'
                ? `Your Cart (${items.reduce((s, i) => s + i.quantity, 0)})`
                : checkoutStep === 'checkout'
                  ? 'Express Checkout'
                  : 'Order Confirmed'}
            </h2>
            {checkoutStep === 'cart' && (
              <p className="text-xs text-[#71925D] font-medium flex items-center gap-1.5 mt-0.5">
                <Truck className="h-3.5 w-3.5" />
                <span>Free Shipping Unlocked on All Orders</span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A0000]/70 hover:bg-black/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Cart Items */}
        {checkoutStep === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <p className="text-base font-medium text-[#1A0000]">Your Ekanga cart is empty</p>
                  <p className="mt-2 text-sm text-[#1A0000]/60 max-w-xs">
                    Explore Krishna Path Gita Shlok Jars, Guided Paint By Number kits, and Spiritual Wall Decor.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-md bg-[#2A4A6F] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1E3653] cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  {items.map((item) => {
                    const optionEntries = Object.entries(item.selectedOptions);
                    return (
                      <div
                        key={item.key}
                        className="flex gap-4 border-b border-black/8 pb-5 last:border-b-0"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-black/8">
                          <ProductVisual product={item.product} className="h-full w-full" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#1A0000] truncate">
                                {item.product.title}
                              </h3>
                              {optionEntries.length > 0 && (
                                <p className="mt-0.5 text-xs text-[#1A0000]/60">
                                  {optionEntries.map(([k, v]) => `${k}: ${v}`).join(' · ')}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.product.title}`}
                              className="text-[#1A0000]/45 hover:text-red-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md border border-black/15">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#1A0000] hover:bg-black/5 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#1A0000] hover:bg-black/5 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold tabular-nums text-[#1A0000]">
                              Rs. {(item.product.price * item.quantity).toLocaleString('en-IN')}.00
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Ekanga Cart Add-ons */}
                  <div className="space-y-2.5 pt-2 border-t border-black/10">
                    <label className="flex items-center justify-between rounded-md border border-black/10 bg-[#FCFBF5] p-3 cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={giftWrap}
                          onChange={onToggleGiftWrap}
                          className="h-4 w-4 accent-[#2A4A6F]"
                        />
                        <Gift className="h-4 w-4 text-[#F49557]" />
                        <div>
                          <p className="text-xs font-semibold text-[#1A0000]">Add Ekanga Gift Wrapping</p>
                          <p className="text-[11px] text-[#1A0000]/60">Ribbon wrap + mindfulness note card</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold tabular-nums">+₹49</span>
                    </label>

                    <label className="flex items-center justify-between rounded-md border border-black/10 bg-[#FCFBF5] p-3 cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={shippingProtection}
                          onChange={onToggleShippingProtection}
                          className="h-4 w-4 accent-[#2A4A6F]"
                        />
                        <ShieldCheck className="h-4 w-4 text-[#71925D]" />
                        <div>
                          <p className="text-xs font-semibold text-[#1A0000]">Transit Damage Protection</p>
                          <p className="text-[11px] text-[#1A0000]/60">Instant free glass jar replacement</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold tabular-nums">+₹5</span>
                    </label>
                  </div>
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/10 bg-[#FCFBF5] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#1A0000]/75">Shipping</span>
                  <span className="font-medium text-[#71925D]">FREE</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-base font-semibold text-[#1A0000]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">Rs. {grandTotal.toLocaleString('en-IN')}.00</span>
                </div>
                <p className="mt-1 text-[11px] text-[#1A0000]/55">Taxes included. Cash on Delivery available.</p>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('checkout')}
                  className="mt-4 w-full rounded-md bg-[#2A4A6F] py-3.5 text-sm font-semibold text-white hover:bg-[#1E3653] transition-colors cursor-pointer"
                >
                  Proceed to Checkout · Rs. {grandTotal.toLocaleString('en-IN')}
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form (COD / Prepaid) */}
        {checkoutStep === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col overflow-y-auto">
            <div className="flex-1 space-y-4 px-6 py-5">
              <div className="rounded-md bg-[#FCFEE6] border border-[#C4D8B7] px-4 py-3 flex items-center justify-between">
                <span className="text-xs font-medium text-[#1A0000]">Order Total ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="text-sm font-bold tabular-nums text-[#2A4A6F]">
                  Rs. {grandTotal.toLocaleString('en-IN')}.00
                </span>
              </div>

              {formError && (
                <p className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                  {formError}
                </p>
              )}

              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">Mobile Number (10 digits)</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">Delivery Address</label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat No., Street, Landmark"
                  className="w-full rounded-md border border-black/15 px-3 py-2 text-sm focus:border-[#2A4A6F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Gwalior"
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A0000]/80 mb-1">PIN Code</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="474006"
                    className="w-full rounded-md border border-black/15 px-3 py-2.5 text-sm tabular-nums focus:border-[#2A4A6F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#1A0000]/80 mb-2">Payment Method</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['COD', 'UPI / Card'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'border-[#2A4A6F] bg-[#2A4A6F] text-white'
                          : 'border-black/15 bg-white text-[#1A0000] hover:bg-black/5'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery (COD)' : 'UPI / Card (Free Ship)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 bg-[#FCFBF5] px-6 py-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="rounded-md border border-black/15 px-4 py-3 text-xs font-semibold text-[#1A0000] hover:bg-black/5 cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] cursor-pointer"
              >
                Complete Order · Rs. {grandTotal.toLocaleString('en-IN')}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmed Receipt */}
        {checkoutStep === 'confirmed' && confirmedOrder && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-[#71925D]" />
            <h3 className="mt-4 text-xl font-semibold text-[#1A0000]">
              Order #{confirmedOrder.orderId} Confirmed
            </h3>
            <p className="mt-2 text-sm text-[#1A0000]/70">
              Preparing your Ekanga parcel for dispatch from Gwalior within 24–48 hours.
            </p>
            <div className="mt-6 w-full rounded-md border border-black/10 bg-[#FCFBF5] p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#1A0000]/60">Recipient</span>
                <span className="font-medium text-[#1A0000]">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#1A0000]/60">Payment</span>
                <span className="font-medium text-[#1A0000]">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#1A0000]/60">Total Paid / Due</span>
                <span className="font-semibold tabular-nums text-[#2A4A6F]">
                  Rs. {confirmedOrder.total.toLocaleString('en-IN')}.00
                </span>
              </div>
              <div className="pt-2 border-t border-black/8">
                <span className="text-[#1A0000]/60 block mb-0.5">Shipping To</span>
                <span className="text-[#1A0000]">{confirmedOrder.address}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-md bg-[#2A4A6F] py-3 text-sm font-semibold text-white hover:bg-[#1E3653] cursor-pointer"
            >
              Continue Exploring Ekanga
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
