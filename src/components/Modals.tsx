import React from 'react';
import {
  LAB_ASSAY_METRICS,
  POLICY_DOCS,
  type CustomerReview,
  type PolicyDoc,
  type StudioReel,
} from '../data/silvaData';
import { ResilientImage } from './ResilientImage';

interface ReelModalProps {
  reel: StudioReel | null;
  onClose: () => void;
  onShopNow: () => void;
}

export const ReelModal: React.FC<ReelModalProps> = ({ reel, onClose, onShopNow }) => {
  if (!reel) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${reel.title} Studio Reel`}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-light-primary/70 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-lg overflow-hidden bg-light-surface border border-light-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative aspect-[9/16] md:aspect-auto md:min-h-[420px] bg-light-primary">
          <ResilientImage
            src={reel.image}
            alt={reel.alt}
            className="w-full h-full object-cover"
            fallbackLabel={reel.title}
          />
          <span className="absolute top-gutter-md left-gutter-md rounded-full bg-light-primary/90 text-electric-lime px-gutter-sm py-gutter-xs font-mono text-[11px] tabular-nums">
            {reel.duration} · Studio Guide
          </span>
        </div>

        <div className="md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <span className="font-body text-[12px] uppercase tracking-widest text-lime-text font-medium">
                  Ritual Preparation
                </span>
                <h3 className="font-headline text-[28px] leading-[34px] font-normal text-light-on-surface">
                  {reel.title}
                </h3>
                <p className="font-body text-[13px] text-light-on-surface-variant">
                  {reel.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reel guide"
                className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-sm text-[12px]">
              <div>
                <span className="text-light-on-surface-variant block">Temperature</span>
                <span className="font-mono font-medium text-light-on-surface tabular-nums">
                  {reel.temp}
                </span>
              </div>
              <div>
                <span className="text-light-on-surface-variant block">Measure</span>
                <span className="font-mono font-medium text-light-on-surface tabular-nums">
                  {reel.ratio}
                </span>
              </div>
            </div>

            <ol className="flex flex-col gap-gutter-sm">
              {reel.notes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-gutter-sm text-[14px] leading-[22px] text-light-on-surface-variant">
                  <span className="font-mono text-[12px] font-medium text-lime-text pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-light-outline-variant px-gutter-lg py-2 font-body text-[14px] font-medium text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopNow();
              }}
              className="rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-lg py-2 font-body text-[14px] font-medium hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              Shop The Powder — $48
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReviewModalProps {
  review: CustomerReview | null;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ review, onClose }) => {
  if (!review) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Review by ${review.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-light-primary/65 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full max-w-lg rounded-lg bg-light-surface-bright border border-light-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ResilientImage
              src={review.avatar}
              alt={review.name}
              className="w-12 h-12 rounded-full object-cover shrink-0"
              fallbackLabel={review.name}
            />
            <div>
              <h3 className="font-body text-[16px] font-medium text-light-on-surface">
                {review.name}
              </h3>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                {review.role} · {review.ritualCadence}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review detail"
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }).map((_, idx) => (
            <span
              key={idx}
              className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-lime-text text-light-surface"
            >
              <span
                className="material-symbols-outlined text-[13px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                star
              </span>
            </span>
          ))}
          <span className="ml-2 font-mono text-[12px] text-light-on-surface-variant tabular-nums">
            Lot {review.batchCode}
          </span>
        </div>

        <p className="font-body text-[16px] leading-[26px] text-light-on-surface text-pretty">
          {review.quote}
        </p>
        <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty border-t border-light-outline-variant pt-gutter-md">
          {review.extendedNote}
        </p>
      </div>
    </div>
  );
};

interface PolicyModalProps {
  policyId: PolicyDoc['id'] | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyId, onClose }) => {
  if (!policyId) return null;
  const doc = POLICY_DOCS[policyId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-light-primary/65 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-lg bg-light-surface-bright border border-light-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <span className="font-mono text-[12px] uppercase tracking-wider text-lime-text">
              SILVA Documentation
            </span>
            <h3 className="font-headline text-[24px] leading-[30px] font-normal text-light-on-surface">
              {doc.title}
            </h3>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
              {doc.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {doc.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-1">
              <h4 className="font-body text-[15px] font-medium text-light-on-surface">
                {section.heading}
              </h4>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {policyId === 'lab' && (
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low divide-y divide-light-outline-variant">
            {LAB_ASSAY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm text-[13px]"
              >
                <span className="text-light-on-surface-variant">{metric.label}</span>
                <span className="font-mono font-medium text-light-on-surface text-right tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
