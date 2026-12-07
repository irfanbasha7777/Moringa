import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  IMAGES,
  PRODUCT_HIGHLIGHTS,
  RITUAL_STEPS,
  STUDIO_REELS,
  TRUST_STANDARDS,
  type CustomerReview,
  type FaqItem,
  type StudioReel,
} from '../data/silvaData';
import { ResilientImage } from './ResilientImage';
import ScrollReveal from './ScrollReveal';

interface HomePageProps {
  onNavigateProduct: () => void;
  onSelectReel: (reel: StudioReel) => void;
  onSelectReview: (review: CustomerReview) => void;
}

const REEL_TRACK_HALF: StudioReel[] = [...STUDIO_REELS, ...STUDIO_REELS];
const REVIEW_TRACK_HALF: CustomerReview[] = [...CUSTOMER_REVIEWS, ...CUSTOMER_REVIEWS];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateProduct,
  onSelectReel,
  onSelectReview,
}) => {
  const [hoveredFaq, setHoveredFaq] = useState<FaqItem | null>(null);

  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const cursorRotate = useMotionValue(0);

  const smoothX = useSpring(cursorX, { stiffness: 280, damping: 26, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 280, damping: 26, mass: 0.5 });
  const smoothRotate = useSpring(cursorRotate, { stiffness: 220, damping: 20 });

  const handleFaqPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const prevX = cursorX.get();
    const dx = prevX > -300 ? e.clientX - prevX : 0;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    cursorRotate.set(Math.max(-6, Math.min(6, dx * 0.16)));
  };

  const handleFaqEnter = (item: FaqItem, e: React.MouseEvent<HTMLElement>) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    setHoveredFaq(item);
  };

  const handleFaqListLeave = () => {
    setHoveredFaq(null);
    cursorRotate.set(0);
  };

  const renderReelCard = (reel: StudioReel, key: string, isClone: boolean) => (
    <button
      key={key}
      type="button"
      onClick={() => onSelectReel(reel)}
      aria-hidden={isClone ? true : undefined}
      tabIndex={isClone ? -1 : 0}
      aria-label={isClone ? undefined : `Watch ${reel.title} studio reel (${reel.duration})`}
      className="group relative w-60 aspect-[9/16] shrink-0 overflow-hidden rounded bg-light-primary text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-lime"
    >
      <ResilientImage
        src={reel.image}
        alt={isClone ? '' : reel.alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        fallbackLabel={reel.title}
      />
      <span className="absolute top-gutter-md right-gutter-md rounded-full bg-light-primary text-light-on-primary px-gutter-sm py-gutter-xs font-mono text-[12px] leading-[18px] tracking-[0.4px] font-medium tabular-nums">
        {reel.duration}
      </span>
      <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md rounded bg-light-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <span className="font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium text-light-on-primary">
          {reel.title}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0 transition-transform duration-state-change group-hover:scale-105">
          <span
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            play_arrow
          </span>
        </span>
      </div>
    </button>
  );

  const renderReviewCard = (review: CustomerReview, key: string, isClone: boolean) => (
    <article
      key={key}
      aria-hidden={isClone ? true : undefined}
      className="w-80 shrink-0 flex flex-col justify-between gap-gutter-md rounded-md bg-light-surface-bright border border-light-outline-variant text-light-on-surface p-gutter-lg"
    >
      <div className="flex items-center gap-gutter-sm">
        <ResilientImage
          src={review.avatar}
          alt={isClone ? '' : review.name}
          className="w-10 h-10 rounded-full object-cover shrink-0"
          fallbackLabel={review.name}
        />
        <div className="flex flex-col">
          <span className="font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium text-light-on-surface">
            {review.name}
          </span>
          <span className="font-body text-[12px] leading-[18px] tracking-[0.1px] text-light-on-surface-variant">
            {review.role}
          </span>
        </div>
      </div>
      <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
        {review.quote}
      </p>
      <div className="flex items-center justify-between pt-gutter-xs">
        <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }).map((_, sIdx) => (
            <span
              key={sIdx}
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
        </div>
        <button
          type="button"
          tabIndex={isClone ? -1 : 0}
          onClick={() => onSelectReview(review)}
          aria-label={isClone ? undefined : `Read full note from ${review.name}`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            add
          </span>
        </button>
      </div>
    </article>
  );

  return (
    <main>
      {/* SECTION 3: Full-Bleed Editorial Banner Hero */}
      <section className="relative w-full min-h-[640px] md:min-h-[760px] flex items-center justify-center overflow-hidden bg-light-primary">
        <ResilientImage
          src={IMAGES.heroBanner}
          alt="Dark-green frosted glass apothecary jar of SILVA organic moringa powder on slate and travertine stone surrounded by lush moringa leaves"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackLabel="SILVA Ceremonial Moringa"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-light-primary/65 via-light-primary/50 to-light-primary/70"
        />

        <div className="relative z-10 max-w-3xl mx-auto px-gutter-lg md:px-page-margin py-section-lg flex flex-col items-center text-center gap-gutter-lg">
          <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase">
            Ceremonial Grade · Single-Origin Harvest
          </span>
          <h1 className="font-display text-[36px] leading-[42px] tracking-[-0.25px] md:text-[60px] md:leading-[66px] md:tracking-[-0.5px] font-normal text-light-on-primary text-balance">
            Pure Botanical Vitality.
          </h1>
          <p className="font-body text-[16px] leading-[26px] text-light-on-primary max-w-xl text-pretty">
            Shade-dried organic moringa leaf, cold-milled at origin for calm, sustained daily nourishment.
          </p>
          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={onNavigateProduct}
              className="inline-flex items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-xl py-gutter-md font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-lime"
            >
              Shop The Powder — $48
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: Hairline-Divided Trust Box */}
      <section aria-label="Purity Standards" className="w-full bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl">
          <div className="rounded-md border border-light-outline-variant bg-light-surface-bright overflow-hidden grid grid-cols-2 md:grid-cols-3">
            {TRUST_STANDARDS.map((item, idx) => {
              const borderClasses = [
                'border-b border-r border-light-outline-variant',
                'border-b md:border-r border-light-outline-variant',
                'border-b border-r md:border-r-0 border-light-outline-variant',
                'border-b md:border-b-0 md:border-r border-light-outline-variant',
                'border-r border-light-outline-variant',
                '',
              ][idx];

              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-gutter-md ${borderClasses}`}
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-lime-text shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium text-light-on-surface tabular-nums">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Featured Product Spotlight */}
      <section id="buy-box" className="w-full bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-section md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section items-center">
          {/* Left: Signature Jar Preview */}
          <div className="lg:col-span-6">
            <div className="aspect-square w-full overflow-hidden rounded bg-light-surface-container border border-light-outline-variant">
              <ResilientImage
                src={IMAGES.productJarMain}
                alt="SILVA Ceremonial Organic Moringa Powder in dark-green frosted glass apothecary jar"
                className="w-full h-full object-cover"
                fallbackLabel="100g UV Glass Jar"
              />
            </div>
          </div>

          {/* Right: Single-SKU Spotlight & CTA */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase">
              Signature SKU · 100g UV Glass Jar
            </span>
            <ScrollReveal
              highlightColor={null}
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              duration={0.8}
              smoothing={0}
              baseOpacity={0.1}
              baseRotation={3}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 72%"
              rotationEnd="bottom 72%"
              textClassName="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface text-balance"
            >
              One Harvest. Zero Compromises.
            </ScrollReveal>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              We formulate a single ceremonial-grade moringa powder—shade-dried within four hours of picking and cold-milled in small batches for vibrant chlorophyll and calm, sustained focus.
            </p>
            <ul className="flex flex-col gap-gutter-sm border-y border-light-outline-variant py-gutter-lg w-full">
              {PRODUCT_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[18px] text-lime-text pt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check
                  </span>
                  <span className="font-body text-[14px] leading-[22px] text-light-on-surface">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={onNavigateProduct}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-xl py-gutter-md font-body text-[14px] leading-[20px] tracking-[0.2px] font-medium tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Explore Product &amp; Order — $48</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Editorial Brand Story with React Bits ScrollReveal */}
      <section id="purity" className="w-full bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-section md:py-section-lg grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl lg:gap-section items-center">
          <div className="aspect-[4/3] w-full overflow-hidden rounded bg-light-surface-container">
            <ResilientImage
              src={IMAGES.storyWhiskWater}
              alt="Vibrant green ceremonial moringa powder whisked into clear water in a ceramic bowl"
              className="w-full h-full object-cover"
              fallbackLabel="Shade-Dried & Cold-Milled"
            />
          </div>

          <div className="flex flex-col items-start gap-gutter-md lg:pl-gutter-xl">
            <span className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-lime-text">
              Shade-Dried &amp; Cold-Milled
            </span>
            <ScrollReveal
              highlightColor={null}
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              duration={0.8}
              smoothing={0}
              baseOpacity={0.1}
              baseRotation={3}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 70%"
              rotationEnd="bottom 70%"
              textClassName="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface text-balance"
            >
              Preserved in Shade, Milled in Stone.
            </ScrollReveal>
            <ScrollReveal
              highlightColor={null}
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              duration={0.8}
              smoothing={0}
              baseOpacity={0.1}
              baseRotation={3}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 62%"
              rotationEnd="bottom 62%"
              textClassName="font-body text-[17px] leading-[28px] font-normal text-light-on-surface-variant max-w-prose text-pretty"
            >
              Conventional drying scorches delicate leaf nutrients. We harvest young moringa leaves at dawn and dry them slowly in shaded cedar racks, preserving their luminous emerald chlorophyll before cold-milling them to a velvety ceremonial micro-powder.
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 7: The Daily Ritual (3-Column Step Strip) */}
      <section id="ritual" className="w-full bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-section md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <span className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-lime-text">
              Morning Practice
            </span>
            <ScrollReveal
              highlightColor={null}
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              duration={0.8}
              smoothing={0}
              baseOpacity={0.1}
              baseRotation={3}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 74%"
              rotationEnd="bottom 74%"
              textClassName="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface"
            >
              The Daily Ritual
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {RITUAL_STEPS.map((item) => (
              <article key={item.step} className="flex flex-col gap-gutter-md h-full bg-light-surface">
                <div className="aspect-[3/4] w-full overflow-hidden rounded bg-light-surface-container">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.title}
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <h3 className="font-headline text-[22px] leading-[28px] font-normal text-light-on-surface tabular-nums">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7B: Seamless Infinite 9:16 Vertical Video Ticker */}
      <section
        id="reels"
        className="w-full bg-light-surface border-t border-light-outline-variant py-section md:py-section-lg flex flex-col gap-gutter-xl"
      >
        <div className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin flex items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-lime-text">
              In Motion · 9:16 Reels
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface">
              Rituals in Motion
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[12px] leading-[18px] tracking-[0.4px] font-medium text-light-on-surface-variant">
            Hover to pause · 9:16 Studio Reels
          </span>
        </div>

        <div className="ticker-wrap w-full overflow-hidden">
          <div className="animate-ticker flex w-max">
            {/* Track Half 1 (8 cards = 2,112px wide) */}
            <div className="flex shrink-0 gap-gutter-lg pr-gutter-lg">
              {REEL_TRACK_HALF.map((reel, idx) =>
                renderReelCard(reel, `reel-a-${reel.id}-${idx}`, idx >= STUDIO_REELS.length)
              )}
            </div>
            {/* Track Half 2 (pixel-identical mirror for zero-whitespace 50% seamless loop) */}
            <div className="flex shrink-0 gap-gutter-lg pr-gutter-lg" aria-hidden="true">
              {REEL_TRACK_HALF.map((reel, idx) =>
                renderReelCard(reel, `reel-b-${reel.id}-${idx}`, true)
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Seamless Infinite Horizontal Testimonial Ticker */}
      <section
        id="reviews"
        className="w-full bg-light-surface-container-low py-section md:py-section-lg flex flex-col gap-gutter-xl"
      >
        <div className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin flex items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-lime-text">
              Community Notes
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface">
              Trusted Daily Rituals
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[12px] leading-[18px] tracking-[0.4px] font-medium text-light-on-surface-variant">
            Hover to pause · Verified Reviews
          </span>
        </div>

        <div className="ticker-wrap w-full overflow-hidden">
          <div className="animate-ticker-slow flex w-max items-stretch">
            {/* Track Half 1 (8 cards = 2,688px wide) */}
            <div className="flex shrink-0 gap-gutter-md pr-gutter-md items-stretch">
              {REVIEW_TRACK_HALF.map((review, idx) =>
                renderReviewCard(review, `rev-a-${review.id}-${idx}`, idx >= CUSTOMER_REVIEWS.length)
              )}
            </div>
            {/* Track Half 2 (pixel-identical mirror for zero-whitespace 50% seamless loop) */}
            <div className="flex shrink-0 gap-gutter-md pr-gutter-md items-stretch" aria-hidden="true">
              {REVIEW_TRACK_HALF.map((review, idx) =>
                renderReviewCard(review, `rev-b-${review.id}-${idx}`, true)
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Centered Minimalist FAQ Accordion with Cursor Hover Image Reveal */}
      <section id="faq" className="relative w-full bg-light-surface">
        <div className="max-w-3xl mx-auto px-gutter-lg md:px-page-margin py-section md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="text-center flex flex-col items-center gap-gutter-xs">
            <span className="font-body text-[12px] leading-[16px] tracking-[0.4px] font-medium uppercase text-lime-text">
              Questions
            </span>
            <ScrollReveal
              highlightColor={null}
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              duration={0.8}
              smoothing={0}
              baseOpacity={0.1}
              baseRotation={3}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              wordAnimationEnd="bottom 78%"
              rotationEnd="bottom 78%"
              textClassName="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-0.25px] font-normal text-light-on-surface"
            >
              Formulation &amp; Care
            </ScrollReveal>
          </div>

          <div
            onMouseMove={handleFaqPointerMove}
            onMouseLeave={handleFaqListLeave}
            className="divide-y divide-light-outline-variant border-y border-light-outline-variant"
          >
            {FAQ_ITEMS.map((item) => {
              const isHovered = hoveredFaq?.question === item.question;
              return (
                <details
                  key={item.question}
                  onMouseEnter={(e) => handleFaqEnter(item, e)}
                  className="group py-gutter-md transition-colors duration-state-change"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md text-light-on-surface select-none [&::-webkit-details-marker]:hidden">
                    <span
                      className={`font-body text-[16px] leading-[24px] font-medium transition-colors duration-state-change ${
                        isHovered ? 'text-lime-text' : 'text-light-on-surface'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-gutter-sm pr-gutter-xl">
                    <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  </div>
                </details>
              );
            })}
          </div>
        </div>

        {/* Floating Cursor-Following Image Reveal Preview (Desktop Fine Pointer) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            rotate: smoothRotate,
          }}
          className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block"
        >
          <AnimatePresence>
            {hoveredFaq && (
              <motion.div
                key="faq-cursor-card"
                initial={{ opacity: 0, scale: 0.84 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.86 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="-translate-x-1/2 -translate-y-[112%] w-[224px] overflow-hidden rounded-md border border-light-outline-variant bg-light-primary shadow-2xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-light-primary">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredFaq.question}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={hoveredFaq.image}
                        alt={hoveredFaq.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackLabel="SILVA"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-primary/90 via-light-primary/45 to-transparent px-3 py-2.5">
                    <span className="font-mono text-[11px] leading-[15px] tracking-[0.3px] text-light-on-primary block">
                      {hoveredFaq.imageCaption}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
};
