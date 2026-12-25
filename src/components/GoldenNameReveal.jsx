'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { COUPLE } from '@/data/names';

const SPARKLES = [
  { x: '-118px', y: '-68px', size: 4, delay: 0.15 },
  { x: '124px', y: '-54px', size: 3.5, delay: 0.3 },
  { x: '-132px', y: '48px', size: 3, delay: 0.45 },
  { x: '116px', y: '72px', size: 4.5, delay: 0.25 },
  { x: '-62px', y: '-112px', size: 3, delay: 0.4 },
  { x: '74px', y: '108px', size: 3.5, delay: 0.35 },
  { x: '148px', y: '6px', size: 3, delay: 0.5 },
  { x: '-148px', y: '-8px', size: 3.5, delay: 0.2 },
];

export default function GoldenNameReveal({ onComplete }) {
  const overlayRef = useRef(null);
  const zoomStageRef = useRef(null);
  const groomRef = useRef(null);
  const brideRef = useRef(null);
  const auraRef = useRef(null);
  const outerMandalaRef = useRef(null);
  const innerMandalaRef = useRef(null);
  const ornamentsRef = useRef(null);
  const sparklesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onComplete?.(),
      });

      // Dual counter-rotating royal Mandala rings (stored so we can accelerate their spin after text reveal)
      const outerSpin = gsap.to(outerMandalaRef.current, {
        rotation: 360,
        duration: 36,
        repeat: -1,
        ease: 'none',
      });
      const innerSpin = gsap.to(innerMandalaRef.current, {
        rotation: -360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });

      // 1. Intricate golden Mandala & Indian flourishes bloom around the center
      tl.fromTo(
        [outerMandalaRef.current, innerMandalaRef.current, ornamentsRef.current],
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 1.35, ease: 'power2.out' },
        0.1
      );

      // Twinkling golden stardust motes around the crest
      sparklesRef.current.forEach((dot, i) => {
        if (!dot) return;
        tl.fromTo(
          dot,
          { opacity: 0, scale: 0 },
          {
            opacity: 0.95,
            scale: 1.25,
            duration: 0.75,
            ease: 'power2.out',
          },
          SPARKLES[i].delay + 0.15
        );
      });

      // 2. Groom (top-left) reveals smoothly & unhurriedly in calligraphic cursive Hindi
      tl.fromTo(
        groomRef.current,
        {
          opacity: 0,
          y: 12,
          scale: 0.94,
          filter: 'blur(6px)',
          textShadow: '0 0 0px rgba(212, 160, 42, 0)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          textShadow:
            '0 0 10px rgba(226, 178, 56, 0.45), 0 0 24px rgba(196, 142, 24, 0.25)',
          duration: 1.25,
          ease: 'power2.out',
        },
        0.15
      );

      // 3. Bride (bottom-right) reveals smoothly right after Groom
      tl.fromTo(
        brideRef.current,
        {
          opacity: 0,
          y: 12,
          scale: 0.94,
          filter: 'blur(6px)',
          textShadow: '0 0 0px rgba(212, 160, 42, 0)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          textShadow:
            '0 0 10px rgba(226, 178, 56, 0.45), 0 0 24px rgba(196, 142, 24, 0.25)',
          duration: 1.25,
          ease: 'power2.out',
        },
        0.85
      );

      // 4. Organic radial golden glow intensifies + Mandala rings accelerate spinning faster!
      tl.to(
        [outerSpin, innerSpin],
        {
          timeScale: 10,
          duration: 0.95,
          ease: 'power2.in',
        },
        2.12
      );

      tl.to(
        auraRef.current,
        {
          opacity: 1,
          scale: 1.22,
          duration: 0.5,
          ease: 'power2.out',
        },
        2.12
      );

      tl.to(
        [groomRef.current, brideRef.current],
        {
          color: '#c48d1a',
          textShadow:
            '0 0 14px rgba(255, 224, 118, 0.95), 0 0 32px rgba(224, 170, 42, 0.7), 0 0 58px rgba(196, 140, 22, 0.4)',
          duration: 0.5,
          ease: 'power2.inOut',
        },
        2.12
      );

      // 5. Fast accelerating zoom OUT toward/past the screen
      tl.to(
        zoomStageRef.current,
        {
          scale: 24,
          duration: 0.58,
          ease: 'expo.in',
          transformOrigin: '50% 50%',
        },
        2.68
      );

      // 6. Black veil fades smoothly during the surge to reveal homepage
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        },
        3.04
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      style={{
        background:
          'radial-gradient(circle at center, #FFFDF6 0%, #FAF2E1 55%, #F2E3C4 100%)',
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Centered Royal Indian Crest Lockup */}
      <div
        ref={zoomStageRef}
        className="relative flex flex-col items-center justify-center px-16 py-16 will-change-transform"
      >
        {/* Soft circular warm golden aura (zero rectangular edges) */}
        <div
          ref={auraRef}
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at center, rgba(235, 186, 56, 0.32) 0%, rgba(212, 165, 42, 0.12) 45%, rgba(250, 242, 225, 0) 72%)',
          }}
          className="pointer-events-none absolute -inset-24 rounded-full opacity-0 blur-2xl"
        />

        {/* Twinkling Golden Stardust Motes */}
        {SPARKLES.map((s, idx) => (
          <span
            key={idx}
            ref={(el) => {
              sparklesRef.current[idx] = el;
            }}
            aria-hidden="true"
            style={{
              transform: `translate(${s.x}, ${s.y})`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              boxShadow: '0 0 10px 2px rgba(212, 160, 36, 0.7)',
            }}
            className="pointer-events-none absolute rounded-full bg-[#C9921A] opacity-0"
          />
        ))}

        {/* Outer Ornate 24-Petal Golden Lotus Mandala Ring */}
        <svg
          ref={outerMandalaRef}
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[390px] sm:h-[390px] opacity-0 drop-shadow-[0_0_10px_rgba(196,144,28,0.3)]"
        >
          <defs>
            <linearGradient id="mandalaGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D6A128" />
              <stop offset="50%" stopColor="#B58014" />
              <stop offset="100%" stopColor="#8C5E0A" />
            </linearGradient>
          </defs>
          <g stroke="url(#mandalaGold)">
            <circle cx="210" cy="210" r="196" strokeWidth="0.8" strokeDasharray="2 7" opacity="0.7" />
            <circle cx="210" cy="210" r="176" strokeWidth="1.2" opacity="0.65" />
            <circle cx="210" cy="210" r="154" strokeWidth="0.8" strokeDasharray="5 5" opacity="0.45" />
            {Array.from({ length: 24 }).map((_, i) => {
              const deg = (i * 360) / 24;
              const isMajor = i % 2 === 0;
              return (
                <g key={i} transform={`rotate(${deg} 210 210)`}>
                  <path
                    d={
                      isMajor
                        ? 'M210 14 C218 28 218 42 210 54 C202 42 202 28 210 14 Z'
                        : 'M210 24 C215 34 215 44 210 52 C205 44 205 34 210 24 Z'
                    }
                    fill={isMajor ? 'rgba(201, 146, 26, 0.22)' : 'rgba(181, 128, 20, 0.1)'}
                    strokeWidth={isMajor ? '1.05' : '0.75'}
                  />
                  {isMajor && <circle cx="210" cy="8" r="2.2" fill="#B88316" stroke="none" />}
                </g>
              );
            })}
          </g>
        </svg>

        {/* Inner Counter-Rotating Filigree Diamond Halo */}
        <svg
          ref={innerMandalaRef}
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute w-[190px] h-[190px] sm:w-[295px] sm:h-[295px] opacity-0"
        >
          <g stroke="#B88316" strokeWidth="0.9" opacity="0.45">
            <circle cx="160" cy="160" r="128" />
            {Array.from({ length: 12 }).map((_, i) => {
              const deg = (i * 360) / 12;
              return (
                <g key={i} transform={`rotate(${deg} 160 160)`}>
                  <path d="M160 26 L165 36 L160 46 L155 36 Z" fill="rgba(196, 142, 24, 0.26)" />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Intricate Royal Indian Crown (Top), Paisley Side Arcs & Toran Vine (Bottom) */}
        <div
          ref={ornamentsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-2 opacity-0"
        >
          {/* Top Royal Lotus & Kalash Crown with Sweeping Paisley Scrolls */}
          <svg
            width="160"
            height="46"
            viewBox="0 0 180 52"
            fill="none"
            className="text-[#B57E12] drop-shadow-[0_0_8px_rgba(201,146,26,0.35)]"
          >
            {/* Center Lotus Flame */}
            <path
              d="M90 4 C95 14 97 23 90 34 C83 23 85 14 90 4 Z"
              fill="rgba(212, 160, 36, 0.3)"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            {/* Inner Lotus Petals */}
            <path
              d="M90 34 C79 29 70 21 66 11 C76 14 84 22 90 34 Z"
              fill="rgba(196, 142, 24, 0.2)"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <path
              d="M90 34 C101 29 110 21 114 11 C104 14 96 22 90 34 Z"
              fill="rgba(196, 142, 24, 0.2)"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            {/* Outer Sweeping Royal Scrolls */}
            <path
              d="M16 36 C36 22 58 24 76 35 C66 42 52 40 46 33"
              stroke="currentColor"
              strokeWidth="1.15"
              opacity="0.9"
            />
            <path
              d="M164 36 C144 22 122 24 104 35 C114 42 128 40 134 33"
              stroke="currentColor"
              strokeWidth="1.15"
              opacity="0.9"
            />
            {/* Pearl Dots */}
            <circle cx="90" cy="40" r="2.2" fill="#B57E12" />
            <circle cx="14" cy="37" r="2" fill="currentColor" />
            <circle cx="166" cy="37" r="2" fill="currentColor" />
            <circle cx="52" cy="22" r="1.4" fill="#B57E12" />
            <circle cx="128" cy="22" r="1.4" fill="#B57E12" />
          </svg>

          {/* Bottom Ornate Indian Toran Vine & Hanging Golden Teardrop */}
          <svg
            width="165"
            height="38"
            viewBox="0 0 185 44"
            fill="none"
            className="text-[#B57E12] drop-shadow-[0_0_8px_rgba(201,146,26,0.35)]"
          >
            <path
              d="M20 14 C48 28 72 24 92.5 12 C113 24 137 28 165 14"
              stroke="currentColor"
              strokeWidth="1.25"
              opacity="0.9"
            />
            <path
              d="M44 20 C60 12 76 14 92.5 22 C109 14 125 12 141 20"
              stroke="currentColor"
              strokeWidth="0.95"
              opacity="0.65"
            />
            {/* Center Hanging Jewel Drop */}
            <path
              d="M92.5 16 C97 24 97 31 92.5 38 C88 31 88 24 92.5 16 Z"
              fill="rgba(212, 160, 36, 0.35)"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <circle cx="18" cy="14" r="2" fill="currentColor" />
            <circle cx="167" cy="14" r="2" fill="currentColor" />
            <circle cx="62" cy="26" r="1.5" fill="#B57E12" />
            <circle cx="123" cy="26" r="1.5" fill="#B57E12" />
          </svg>
        </div>

        {/* Groom (Top-Left) */}
        <span
          ref={groomRef}
          className="relative font-indian text-royal-gold text-2xl sm:text-4xl md:text-[2.6rem] leading-snug pr-8 sm:pr-14 md:pr-16"
        >
          {COUPLE.groom}
        </span>

        {/* Delicate Golden Lotus Spark in the Diagonal Center */}
        <span
          aria-hidden="true"
          className="relative -my-1 text-xs sm:text-sm text-[#B88316] drop-shadow-[0_0_8px_rgba(201,146,26,0.5)]"
        >
          ❖
        </span>

        {/* Bride (Bottom-Right) */}
        <span
          ref={brideRef}
          className="relative font-indian text-royal-gold text-2xl sm:text-4xl md:text-[2.6rem] leading-snug pl-8 sm:pl-14 md:pl-16"
        >
          {COUPLE.bride}
        </span>
      </div>
    </div>
  );
}
