'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COUPLE } from '@/data/names';
import RoyalLotusHero from '@/components/RoyalLotusHero';

// Lazy-load below-the-fold sections so the initial mobile load is instant
const CouplePhotosSection = dynamic(() => import('@/components/CouplePhotosSection'));
const PreciousStorySection = dynamic(() => import('@/components/PreciousStorySection'));
const StackingCeremoniesSection = dynamic(() => import('@/components/StackingCeremoniesSection'));
const LocationSection = dynamic(() => import('@/components/LocationSection'));
const InteractiveGuestLounge = dynamic(() => import('@/components/InteractiveGuestLounge'));

gsap.registerPlugin(ScrollTrigger);

export default function ModernHomepage({ active, onReplay }) {
  const rootRef = useRef(null);

  // Live "Pushpa Varsha" (Shower Blessings) counter
  const [petalCount, setPetalCount] = useState(108);

  const handleShowerBlessings = () => {
    setPetalCount((c) => c + 1);
    window.dispatchEvent(new CustomEvent('wedding:petal-shower'));
  };

  useEffect(() => {
    if (!active || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-reveal',
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }
      );

      gsap.utils.toArray('.scroll-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <div ref={rootRef} className="relative min-h-screen w-full text-[#3A2508]">
      {/* ================= FLOATING MODERN EDITORIAL NAVBAR (COMPACT ON MOBILE) ================= */}
      <header className="nav-reveal opacity-0 fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl">
        <nav className="flex items-center justify-between rounded-full border border-[#C9921A]/35 bg-[#FFFDF7]/88 px-3.5 sm:px-7 py-2 sm:py-2.5 shadow-[0_8px_28px_rgba(110,73,9,0.1)] backdrop-blur-md">
          <a
            href="#top"
            className="font-indian text-base sm:text-lg text-[#8F1426] hover:text-[#A67414] transition-colors shrink-0"
          >
            {COUPLE.groom} ❖ {COUPLE.bride}
          </a>

          <div className="hidden md:flex items-center gap-6 text-[11px] font-medium tracking-[0.2em] uppercase text-[#6E4909]/80">
            <a href="#couple" className="hover:text-[#8F1426] transition-colors">
              Couple
            </a>
            <a href="#story" className="hover:text-[#8F1426] transition-colors">
              Story
            </a>
            <a href="#ceremonies" className="hover:text-[#8F1426] transition-colors">
              Ceremonies
            </a>
            <a href="#location" className="hover:text-[#8F1426] transition-colors">
              Location
            </a>
            <a href="#blessings" className="hover:text-[#8F1426] transition-colors">
              Blessings
            </a>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onReplay}
              className="rounded-full border border-[#C9921A]/40 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-medium tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#8C5E0A] hover:border-[#8F1426] hover:text-[#8F1426] transition-colors"
            >
              Replay
            </button>
            <a
              href="#blessings"
              className="rounded-full bg-[#6B0F1A] px-3 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-medium tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#FFF8E7] hover:bg-[#8F1426] transition-colors"
            >
              🪔 Diya
            </a>
          </div>
        </nav>

        {/* Compact Mobile Quick-Jump Pill Bar */}
        <div className="mt-1.5 flex md:hidden items-center justify-center gap-1.5 overflow-x-auto px-1">
          {[
            { href: '#couple', label: 'Couple' },
            { href: '#story', label: 'Story' },
            { href: '#ceremonies', label: 'Events' },
            { href: '#location', label: 'Map' },
            { href: '#blessings', label: 'Wishes' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-[#C9921A]/35 bg-[#FFFDF7]/85 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] uppercase text-[#6E4909] shadow-xs backdrop-blur-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      {/* ================= 1. GRAND BLOOMING ROYAL LOTUS HERO ================= */}
      <RoyalLotusHero
        active={active}
        petalCount={petalCount}
        onShowerBlessings={handleShowerBlessings}
      />

      {/* ================= 2. GROOM & BRIDE PORTRAITS + COUPLE PHOTOS ================= */}
      <CouplePhotosSection />

      {/* ================= 3. OUR PRECIOUS STORY (SACRED GOLDEN THREAD & SECRET NOTES) ================= */}
      <PreciousStorySection />

      {/* ================= 4. SCROLL-STACKING CEREMONY CARDS (HALDI, MEHENDI, SANGEET, PHERAS, RECEPTION) ================= */}
      <StackingCeremoniesSection />

      {/* ================= 5. WEDDING LOCATION & INTERACTIVE MAP ================= */}
      <LocationSection />

      {/* ================= 6. INTERACTIVE GUEST LOUNGE ================= */}
      <InteractiveGuestLounge />

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#C9921A]/25 py-12 px-6 text-center">
        <p className="font-indian text-2xl text-[#A67414]">
          {COUPLE.groom} ❖ {COUPLE.bride}
        </p>
        <p className="mt-2 text-xs tracking-[0.28em] uppercase text-[#9E6E14]">
          {COUPLE.weddingDateDisplay} • {COUPLE.city}
        </p>
      </footer>
    </div>
  );
}
