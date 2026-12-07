import React, { useState } from 'react';
import {
  LAB_ASSAY_METRICS,
  PRODUCT_GALLERY,
  PRODUCT_HIGHLIGHTS,
  type PolicyDoc,
} from '../data/silvaData';
import { ResilientImage } from './ResilientImage';

export type PurchasePlan = 'subscription' | 'onetime';

interface ProductPageProps {
  cartCount: number;
  onBackHome: () => void;
  onAddToCart: (plan: PurchasePlan, quantity: number) => void;
  onOpenBag: () => void;
  onOpenLabCert: (policyId: PolicyDoc['id']) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  cartCount,
  onBackHome,
  onAddToCart,
  onOpenBag,
  onOpenLabCert,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [plan, setPlan] = useState<PurchasePlan>('subscription');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = PRODUCT_GALLERY[selectedImageIdx];
  const unitPrice = plan === 'subscription' ? 40.8 : 48.0;
  const lineTotal = (unitPrice * quantity).toFixed(2);

  const handleDecrement = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrement = () => {
    setQuantity((q) => Math.min(10, q + 1));
  };

  const handleAdd = () => {
    onAddToCart(plan, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <main className="w-full bg-light-surface">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-gutter-xs font-body text-[14px] leading-[20px] font-medium text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Overview</span>
          </button>
          <div className="flex items-center gap-gutter-md">
            <span className="hidden sm:inline font-mono text-[12px] leading-[18px] tracking-[0.4px] text-light-on-surface-variant tabular-nums">
              Single-Origin Harvest · Lot OAX-26-04A
            </span>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-bright px-3.5 py-1.5 font-body text-[13px] font-medium text-light-on-surface hover:border-light-primary transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                shopping_bag
              </span>
              <span>Bag{cartCount > 0 ? ` (${cartCount})` : ''}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section items-start">
        {/* Left: Sticky Product Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col gap-gutter-md">
          <div className="relative aspect-square w-full overflow-hidden rounded bg-light-surface-container border border-light-outline-variant">
            <ResilientImage
              src={activeImage.src}
              alt={activeImage.alt}
              className="w-full h-full object-cover"
              fallbackLabel="SILVA Ceremonial Moringa"
            />
            <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md rounded bg-light-primary/90 text-light-on-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-[12px] leading-[18px] text-light-on-primary">
                {activeImage.caption}
              </span>
              <span className="font-mono text-[11px] text-electric-lime tabular-nums shrink-0">
                {selectedImageIdx + 1} / {PRODUCT_GALLERY.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-gutter-sm">
            {PRODUCT_GALLERY.map((thumb, idx) => {
              const isSelected = idx === selectedImageIdx;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View ${thumb.caption}`}
                  aria-pressed={isSelected}
                  className={`gallery-thumb aspect-square overflow-hidden rounded border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary ring-1 ring-light-primary'
                      : 'border-light-outline-variant hover:border-light-outline'
                  }`}
                >
                  <ResilientImage
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={thumb.id}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Panel */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="self-start inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase">
              Signature SKU · 100g UV Glass Jar
            </span>
            <h1 className="font-headline text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] tracking-[-0.25px] font-normal text-light-on-surface text-balance">
              SILVA Ceremonial Organic Moringa Powder
            </h1>
            <div className="flex flex-wrap items-center gap-gutter-sm text-[13px] leading-[18px] text-light-on-surface-variant font-body tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-light-on-surface">
                <span
                  className="material-symbols-outlined text-[16px] text-lime-text"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                4.9
              </span>
              <span aria-hidden="true">·</span>
              <span>1,073 Verified Reviews</span>
              <span aria-hidden="true">·</span>
              <span>50 Daily Servings (100g)</span>
            </div>
          </div>

          <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant text-pretty">
            Shade-dried within four hours of dawn harvest in Sierra Norte, Oaxaca and stone cold-milled to 800-mesh fineness. Smooth, luminous green vitality with zero caffeine crash.
          </p>

          {/* Purchase Plan Selector */}
          <fieldset className="flex flex-col gap-gutter-sm">
            <legend className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-light-on-surface-variant pb-gutter-xs">
              Select Delivery Cadence
            </legend>

            <label
              className={`flex items-start justify-between gap-gutter-md rounded-md border p-gutter-md cursor-pointer transition-colors ${
                plan === 'subscription'
                  ? 'border-light-primary bg-light-surface-bright ring-1 ring-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low hover:border-light-outline'
              }`}
            >
              <div className="flex items-start gap-gutter-sm">
                <input
                  type="radio"
                  name="purchase-plan"
                  value="subscription"
                  checked={plan === 'subscription'}
                  onChange={() => setPlan('subscription')}
                  className="mt-1 accent-[#141413]"
                />
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-body text-[15px] leading-[22px] font-medium text-light-on-surface">
                      Monthly Ritual
                    </span>
                    <span className="font-body text-[12px] leading-[16px] font-medium text-lime-text">
                      Save 15%
                    </span>
                  </div>
                  <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                    Delivered every 30 days · Pause or cancel anytime
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0 tabular-nums">
                <div className="font-body text-[16px] leading-[22px] font-medium text-light-on-surface">
                  $40.80
                </div>
                <div className="font-body text-[12px] leading-[16px] text-light-on-surface-variant line-through">
                  $48.00
                </div>
              </div>
            </label>

            <label
              className={`flex items-start justify-between gap-gutter-md rounded-md border p-gutter-md cursor-pointer transition-colors ${
                plan === 'onetime'
                  ? 'border-light-primary bg-light-surface-bright ring-1 ring-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low hover:border-light-outline'
              }`}
            >
              <div className="flex items-start gap-gutter-sm">
                <input
                  type="radio"
                  name="purchase-plan"
                  value="onetime"
                  checked={plan === 'onetime'}
                  onChange={() => setPlan('onetime')}
                  className="mt-1 accent-[#141413]"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-[15px] leading-[22px] font-medium text-light-on-surface">
                    One-Time Purchase
                  </span>
                  <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                    Single 100g frosted UV glass jar · Complimentary shipping
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0 tabular-nums">
                <div className="font-body text-[16px] leading-[22px] font-medium text-light-on-surface">
                  $48.00
                </div>
              </div>
            </label>
          </fieldset>

          {/* Quantity Stepper + Add to Cart CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
            <div className="inline-flex items-center justify-between rounded-full border border-light-outline-variant bg-light-surface-bright px-2 h-12 sm:w-36 shrink-0">
              <button
                id="qty-dec"
                type="button"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  remove
                </span>
              </button>
              <input
                id="qty-input"
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) {
                    setQuantity(Math.min(10, Math.max(1, val)));
                  }
                }}
                aria-label="Quantity"
                className="w-10 text-center font-mono text-[14px] font-medium text-light-on-surface bg-transparent tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                id="qty-inc"
                type="button"
                onClick={handleIncrement}
                disabled={quantity >= 10}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
              </button>
            </div>

            <button
              id="add-to-cart-btn"
              type="button"
              onClick={handleAdd}
              className="flex-1 h-12 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-xl font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium tabular-nums whitespace-nowrap cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span id="add-to-cart-label">
                {justAdded ? `Added to Bag (${quantity})` : `Add to Bag — $${lineTotal}`}
              </span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {justAdded ? 'check' : 'shopping_bag'}
              </span>
            </button>
          </div>

          {/* Key Highlights */}
          <ul className="flex flex-col gap-gutter-sm border-y border-light-outline-variant py-gutter-lg">
            {PRODUCT_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-lime-text pt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  check
                </span>
                <span className="font-body text-[14px] leading-[22px] text-light-on-surface">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Batch Assay & Origin Table */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-[20px] leading-[26px] font-normal text-light-on-surface">
                Batch Assay &amp; Provenance
              </h2>
              <button
                type="button"
                onClick={() => onOpenLabCert('lab')}
                className="font-body text-[13px] leading-[18px] font-medium text-lime-text hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                View Lab Certificate
              </button>
            </div>

            <div className="rounded-md border border-light-outline-variant bg-light-surface-bright divide-y divide-light-outline-variant">
              {LAB_ASSAY_METRICS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm text-[13px] leading-[20px]"
                >
                  <span className="font-body text-light-on-surface-variant">{row.label}</span>
                  <span className="font-mono font-medium text-light-on-surface text-right tabular-nums">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
