import React, { useState } from 'react';
import type { PolicyDoc } from '../data/silvaData';

interface FooterProps {
  onOpenPolicy: (policyId: PolicyDoc['id']) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, onNavigateHome }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-light-primary text-light-on-primary">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin pt-section pb-36 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Brand & Newsletter */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md max-w-md">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="self-start font-display text-[22px] leading-[28px] tracking-wider text-light-on-primary cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-lime rounded-sm"
            >
              SILVA
            </button>
            <p className="font-body text-[14px] leading-[22px] text-light-on-primary/85 text-pretty">
              Join the Ritual. Receive seasonal harvest notes and quiet apothecary dispatches.
            </p>
            <form
              id="newsletter-form"
              onSubmit={handleSubscribe}
              className="flex items-center gap-gutter-sm pt-gutter-xs"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={subscribed ? 'Welcome to the harvest list' : 'you@domain.com'}
                className="flex-1 min-w-0 rounded-full border border-light-outline bg-light-primary-container px-gutter-lg py-gutter-sm font-body text-[14px] leading-[22px] text-light-on-primary placeholder:text-light-on-primary/60 focus:border-electric-lime focus:outline-none"
              />
              <button
                id="newsletter-btn"
                type="submit"
                className="rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-lg py-gutter-sm font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change hover:bg-light-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-lime"
              >
                {subscribed ? 'Subscribed' : 'Join'}
              </button>
            </form>
            {subscribed && (
              <p className="font-body text-[12px] leading-[18px] text-electric-lime">
                You are subscribed to seasonal Oaxaca harvest dispatches.
              </p>
            )}
          </div>

          {/* Legal, Policy & Social Links */}
          <div className="md:col-span-6 flex flex-col md:items-end justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <a
                href="#ritual"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('ritual');
                }}
                aria-label="SILVA Daily Rituals"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-primary-container text-light-on-primary hover:border-electric-lime hover:text-electric-lime transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.05 2.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                </svg>
              </a>
              <a
                href="#reels"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('reels');
                }}
                aria-label="SILVA Studio Reels"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-primary-container text-light-on-primary hover:border-electric-lime hover:text-electric-lime transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
                </svg>
              </a>
              <a
                href="#purity"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('purity');
                }}
                aria-label="SILVA Botanical Process"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-primary-container text-light-on-primary hover:border-electric-lime hover:text-electric-lime transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
                </svg>
              </a>
            </div>

            <nav aria-label="Legal and Policy Links" className="flex flex-wrap gap-gutter-lg">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-primary/85 hover:text-light-on-primary transition-opacity duration-state-change cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-primary/85 hover:text-light-on-primary transition-opacity duration-state-change cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('shipping')}
                className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-primary/85 hover:text-light-on-primary transition-opacity duration-state-change cursor-pointer"
              >
                Shipping Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('lab')}
                className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-primary/85 hover:text-light-on-primary transition-opacity duration-state-change cursor-pointer"
              >
                Lab Certificates
              </button>
            </nav>
          </div>
        </div>

        {/* Copyright & Payment Cards Bar */}
        <div className="border-t border-light-primary-container pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-primary/75">
            © 2026 SILVA Botanicals. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-xs" aria-label="Accepted payment methods">
            {['VISA', 'MASTERCARD', 'AMEX', 'APPLE PAY', 'SHOP PAY'].map((method) => (
              <span
                key={method}
                className="rounded-sm border border-light-primary-container bg-light-primary-container px-2.5 py-1 font-mono text-[11px] tracking-wider text-light-on-primary"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
