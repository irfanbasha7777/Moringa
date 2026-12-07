import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

export type FloatingNavTabId = 'home' | 'shop' | 'reviews';

interface FloatingLiquidNavProps {
  activeTab: FloatingNavTabId;
  onSelectTab: (tab: FloatingNavTabId) => void;
}

interface NavItemConfig {
  id: FloatingNavTabId;
  label: string;
  renderIcon: (active: boolean) => React.ReactNode;
}

const SLOT_WIDTH = 94;
const TRACK_PADDING_X = 8;
const LENS_WIDTH = 104;
const LENS_HEIGHT = 96;

const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'home',
    label: 'Home',
    renderIcon: (active) => (
      <svg
        viewBox="0 0 24 24"
        className={`w-[24px] h-[24px] transition-all duration-200 ${
          active ? 'text-white liquid-icon-glow scale-[1.06]' : 'text-[#616161] group-hover:text-[#969696]'
        }`}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10.74 3.55a2 2 0 0 1 2.52 0l6.46 5.29A2.2 2.2 0 0 1 20.5 10.55V18a2.5 2.5 0 0 1-2.5 2.5h-2.75a1.25 1.25 0 0 1-1.25-1.25V15.5a1.5 1.5 0 0 0-1.5-1.5h-1a1.5 1.5 0 0 0-1.5 1.5v3.75A1.25 1.25 0 0 1 8.75 20.5H6A2.5 2.5 0 0 1 3.5 18v-7.45a2.2 2.2 0 0 1 .78-1.71l6.46-5.29Z" />
      </svg>
    ),
  },
  {
    id: 'shop',
    label: 'Powder',
    renderIcon: (active) => (
      <svg
        viewBox="0 0 28 28"
        className={`w-[27px] h-[27px] transition-all duration-200 ${
          active ? 'text-white liquid-icon-glow scale-[1.06]' : 'text-[#616161] group-hover:text-[#969696]'
        }`}
        fill="none"
        aria-hidden="true"
      >
        {/* Rounded-square badge silhouette matching the reference center icon */}
        <path
          d="M15.8 5.2H10.5C7.18 5.2 4.5 7.88 4.5 11.2v6.3c0 3.32 2.68 6 6 6h6.3c3.32 0 6-2.68 6-6v-5.3a4.6 4.6 0 0 1-7-7Z"
          fill="currentColor"
        />
        {/* Top-right floating pearl dot */}
        <circle cx="20.4" cy="7.6" r="2.6" fill="currentColor" />
        {/* Crisp interior botanical/vitality line cutout */}
        <path
          d="M8.8 17.6c1.5-3.4 4.2-5.4 7.7-5.8-0.5 3.6-2.8 6.2-6.1 6.7-.5.1-1.1.1-1.6-.9Z"
          stroke={active ? '#0A0A0A' : '#070707'}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'reviews',
    label: 'Reviews',
    renderIcon: (active) => (
      <svg
        viewBox="0 0 24 24"
        className={`w-[25px] h-[25px] transition-all duration-200 ${
          active ? 'text-white liquid-icon-glow scale-[1.06]' : 'text-[#616161] group-hover:text-[#969696]'
        }`}
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Primary foreground person */}
        <circle cx="9.6" cy="8.2" r="3.4" />
        <path d="M3.6 18.2c0-2.9 2.68-4.8 6-4.8s6 1.9 6 4.8c0 .72-.58 1.3-1.3 1.3H4.9c-.72 0-1.3-.58-1.3-1.3Z" />
        {/* Secondary background person */}
        <circle cx="16.4" cy="9.2" r="2.55" opacity="0.72" />
        <path
          d="M16.1 13.8c2.45.22 4.3 1.75 4.3 4.05 0 .64-.5 1.15-1.14 1.15h-2.52c.18-.42.26-.88.26-1.38 0-1.5-.34-2.8-.9-3.82Z"
          opacity="0.72"
        />
      </svg>
    ),
  },
];

export const FloatingLiquidNav: React.FC<FloatingLiquidNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  );

  // Center the 104px lens directly over the active 94px slot
  const lensX = TRACK_PADDING_X + activeIndex * SLOT_WIDTH - (LENS_WIDTH - SLOT_WIDTH) / 2;

  const triggerSelect = (tab: FloatingNavTabId) => {
    if (tab !== activeTab) {
      setPulseKey((k) => k + 1);
    }
    onSelectTab(tab);
  };

  const resolveTabFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = clientX - rect.left - TRACK_PADDING_X;
    const idx = Math.min(
      NAV_ITEMS.length - 1,
      Math.max(0, Math.floor(relX / SLOT_WIDTH))
    );
    const nextTab = NAV_ITEMS[idx]?.id;
    if (nextTab && nextTab !== activeTab) {
      triggerSelect(nextTab);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsScrubbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    resolveTabFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const lensCenterX = rect.left + lensX + LENS_WIDTH / 2;
      const lensCenterY = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - lensCenterX) / 60));
      const dy = Math.max(-1, Math.min(1, (e.clientY - lensCenterY) / 50));
      setPointerShift({ x: dx, y: dy });
    }
    if (isScrubbing) {
      resolveTabFromClientX(e.clientX);
    }
  };

  const handlePointerUp = () => {
    setIsScrubbing(false);
  };

  const handlePointerLeave = () => {
    setIsScrubbing(false);
    setPointerShift({ x: 0, y: 0 });
  };

  const trackWidth = TRACK_PADDING_X * 2 + SLOT_WIDTH * NAV_ITEMS.length;

  return (
    <nav
      aria-label="Floating navigation"
      className="fixed bottom-7 left-1/2 -translate-x-1/2 z-40 select-none"
    >
      {/* Hidden SVG refraction filter for Chromium liquid-glass edge magnification */}
      <svg className="sr-only" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="silva-liquid-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="1"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Outer Capsule Track */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{ width: `${trackWidth}px` }}
        className="liquid-dock-track relative h-[68px] rounded-full flex items-center px-[8px] touch-none"
      >
        {/* Protruding Liquid Glass Squircle Lens */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            x: lensX,
            scaleX: isScrubbing ? 1.06 : 1,
            scaleY: isScrubbing ? 0.96 : 1,
          }}
          transition={{
            x: { type: 'spring', stiffness: 360, damping: 27, mass: 0.85 },
            scaleX: { type: 'spring', stiffness: 420, damping: 24 },
            scaleY: { type: 'spring', stiffness: 420, damping: 24 },
          }}
          style={{
            width: `${LENS_WIDTH}px`,
            height: `${LENS_HEIGHT}px`,
            top: `${(68 - LENS_HEIGHT) / 2}px`,
            left: 0,
          }}
          className="liquid-glass-lens pointer-events-none absolute z-10 overflow-hidden"
        >
          {/* Jelly elasticity pulse on tab switch */}
          <motion.div
            key={pulseKey}
            initial={{ scaleX: 1.08, scaleY: 0.94 }}
            animate={{ scaleX: 1, scaleY: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="relative w-full h-full"
          >
            {/* Subtle Fresnel chromatic dispersion on curved corners */}
            <div className="liquid-glass-chromatic-ring absolute inset-0 pointer-events-none" />

            {/* Top Curved Glass Caustic Reflection */}
            <div
              style={{
                transform: `translate3d(${pointerShift.x * 3}px, ${pointerShift.y * 1.5}px, 0)`,
              }}
              className="liquid-glass-caustic-top absolute top-[2px] left-[16%] right-[16%] h-[14px] rounded-full transition-transform duration-150"
            />

            {/* Bottom Curved Glass Caustic Reflection */}
            <div
              style={{
                transform: `translate3d(${-pointerShift.x * 3}px, ${-pointerShift.y * 1.5}px, 0)`,
              }}
              className="liquid-glass-caustic-bottom absolute bottom-[2px] left-[16%] right-[16%] h-[14px] rounded-full transition-transform duration-150"
            />

            {/* Left & Right Curved Specular Edge Sheen */}
            <div
              className="absolute inset-y-[18%] left-[1px] w-[4px] rounded-full opacity-55"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute inset-y-[18%] right-[1px] w-[4px] rounded-full opacity-60"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Interactive Navigation Slots */}
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => triggerSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              style={{ width: `${SLOT_WIDTH}px` }}
              className="group relative z-20 h-[68px] flex flex-col items-center justify-center gap-[5px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-lime rounded-full"
            >
              <span className="flex items-center justify-center">
                {item.renderIcon(isActive)}
              </span>
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="font-body text-[12px] leading-[14px] font-medium tracking-[-0.01em] text-white whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
