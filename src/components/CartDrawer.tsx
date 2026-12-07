import React, { useState } from 'react';
import { IMAGES } from '../data/silvaData';
import type { PurchasePlan } from './ProductPage';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  id: string;
  plan: PurchasePlan;
  quantity: number;
  unitPrice: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onQuickAddDefault: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onQuickAddDefault,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'details' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [confirmedOrderTotal, setConfirmedOrderTotal] = useState('0.00');
  const [orderNumber, setOrderNumber] = useState('SILVA-1042');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
    }
    onClose();
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmedOrderTotal(subtotal.toFixed(2));
    setOrderNumber(`SILVA-${Math.floor(1042 + Math.random() * 8900)}`);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-light-primary/60 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-light-surface text-light-on-surface h-full flex flex-col border-l border-light-outline-variant shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface-bright">
          <div className="flex items-center gap-gutter-sm">
            <h2 className="font-headline text-[20px] leading-[26px] font-normal text-light-on-surface">
              Your Ritual Bag
            </h2>
            {totalCount > 0 && checkoutStep !== 'confirmed' && (
              <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                ({totalCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg">
          {checkoutStep === 'confirmed' ? (
            <div className="flex flex-col gap-gutter-lg py-gutter-xl">
              <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  check
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-[12px] uppercase tracking-wider text-lime-text tabular-nums">
                  Order #{orderNumber} Confirmed
                </span>
                <h3 className="font-headline text-[26px] leading-[32px] font-normal text-light-on-surface">
                  Preparing your Oaxaca harvest dispatch.
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  A receipt and batch assay link have been prepared for{' '}
                  <span className="font-medium text-light-on-surface">
                    {customerEmail || 'your email'}
                  </span>
                  .
                </p>
              </div>
              <div className="rounded-md border border-light-outline-variant bg-light-surface-bright p-gutter-md flex flex-col gap-gutter-sm text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Recipient</span>
                  <span className="font-medium text-light-on-surface">
                    {customerName || 'Ritual Member'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Destination</span>
                  <span className="font-medium text-light-on-surface">
                    {shippingCity || 'Complimentary Courier'}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-light-outline-variant pt-gutter-sm tabular-nums">
                  <span className="text-light-on-surface-variant">Total Paid</span>
                  <span className="font-mono font-medium text-light-on-surface">
                    ${confirmedOrderTotal}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-11 rounded-full bg-light-primary text-light-on-primary font-body text-[14px] font-medium cursor-pointer hover:bg-light-primary-container transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-section">
              <span
                className="material-symbols-outlined text-[36px] text-light-outline"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <div className="flex flex-col gap-gutter-xs max-w-xs">
                <h3 className="font-headline text-[22px] leading-[28px] font-normal text-light-on-surface">
                  Your bag is empty
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  Begin your daily ritual with our single-origin 100g UV-protective glass jar.
                </p>
              </div>
              <button
                type="button"
                onClick={onQuickAddDefault}
                className="inline-flex items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-xl py-gutter-sm font-body text-[14px] font-medium tabular-nums cursor-pointer hover:bg-light-primary hover:text-light-on-primary transition-colors"
              >
                Add 100g Jar — $48
              </button>
            </div>
          ) : checkoutStep === 'details' ? (
            <form id="checkout-form" onSubmit={handleCompleteOrder} className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => setCheckoutStep('bag')}
                className="self-start inline-flex items-center gap-1 font-body text-[13px] text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_back
                </span>
                Back to bag
              </button>
              <h3 className="font-headline text-[22px] leading-[28px] font-normal text-light-on-surface">
                Dispatch Details
              </h3>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="checkout-name" className="font-body text-[12px] font-medium text-light-on-surface-variant">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Elena Morales"
                  className="rounded-md border border-light-outline-variant bg-light-surface-bright px-gutter-md py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="checkout-email" className="font-body text-[12px] font-medium text-light-on-surface-variant">
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="elena@studio.com"
                  className="rounded-md border border-light-outline-variant bg-light-surface-bright px-gutter-md py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="checkout-city" className="font-body text-[12px] font-medium text-light-on-surface-variant">
                  Delivery Address &amp; Postal Code
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={shippingCity}
                  onChange={(e) => setShippingCity(e.target.value)}
                  placeholder="412 Mercer St, New York, NY 10013"
                  className="rounded-md border border-light-outline-variant bg-light-surface-bright px-gutter-md py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-light-on-surface-variant">Order Total ({totalCount} item{totalCount > 1 ? 's' : ''})</span>
                <span className="font-mono font-medium text-light-on-surface">${subtotal.toFixed(2)}</span>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-[18px] text-lime-text" aria-hidden="true">
                  local_shipping
                </span>
                <span className="font-body text-[13px] text-light-on-surface">
                  Complimentary climate-controlled shipping unlocked.
                </span>
              </div>

              <div className="divide-y divide-light-outline-variant">
                {items.map((item) => (
                  <div key={item.id} className="py-gutter-md flex gap-gutter-md">
                    <div className="w-20 h-20 rounded overflow-hidden bg-light-surface-container border border-light-outline-variant shrink-0">
                      <ResilientImage
                        src={IMAGES.productJarMain}
                        alt="SILVA Ceremonial Organic Moringa Powder 100g Jar"
                        className="w-full h-full object-cover"
                        fallbackLabel="SILVA"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-xs">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <div>
                          <p className="font-body text-[14px] leading-[20px] font-medium text-light-on-surface">
                            Ceremonial Moringa Powder
                          </p>
                          <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                            {item.plan === 'subscription'
                              ? 'Monthly Ritual (-15%) · 100g'
                              : 'One-Time Purchase · 100g'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="text-light-on-surface-variant hover:text-light-error cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-gutter-xs">
                        <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-bright px-1.5 h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label="Decrease item quantity"
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              remove
                            </span>
                          </button>
                          <span className="w-7 text-center font-mono text-[12px] font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label="Increase item quantity"
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>
                        <span className="font-mono text-[14px] font-medium text-light-on-surface tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="border-t border-light-outline-variant bg-light-surface-bright px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-light-on-surface-variant">Subtotal</span>
              <span className="font-mono text-[16px] font-medium text-light-on-surface tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('details')}
                className="w-full h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-[14px] font-medium cursor-pointer hover:bg-light-primary hover:text-light-on-primary transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-[14px] font-medium cursor-pointer hover:bg-light-primary hover:text-light-on-primary transition-colors"
              >
                Confirm Order — ${subtotal.toFixed(2)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
