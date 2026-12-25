'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COUPLE } from '@/data/names';

gsap.registerPlugin(ScrollTrigger);

const CEREMONY_ICONS = {
  haldi: '🌼',
  mehendi: '🌿',
  sangeet: '🎶',
  pheras: '🔥',
  reception: '✨',
};

// Ceremonies section featuring the scroll-drawn Sacred Golden Thread (Gathbandhan)
// and alternating royal ceremony keepsake cards for Haldi, Mehendi, Sangeet, Pheras & Reception!
export default function StackingCeremoniesSection() {
  const sectionRef = useRef(null);
  const threadPathRef = useRef(null);
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Scroll-scrubbed curved Golden Sacred Thread drawing down through all ceremonies
      const path = threadPathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
            end: 'bottom 80%',
            scrub: 0.6,
          },
        });
      }

      // 2. Each ceremony card glides in smoothly from its alternating side
      gsap.utils.toArray('.ceremony-thread-row').forEach((row, idx) => {
        const isLeft = idx % 2 === 0;
        const card = row.querySelector('.ceremony-keepsake-card');
        const node = row.querySelector('.ceremony-node');

        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, x: isLeft ? -48 : 48, y: 24, rotate: isLeft ? -1.4 : 1.4 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.4, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(1.8)',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      });

      gsap.to('.ceremony-node-float', {
        y: -5,
        duration: 2.5,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const total = COUPLE.events.length;

  return (
    <section
      id="ceremonies"
      ref={sectionRef}
      className="relative mx-auto max-w-5xl px-4 sm:px-8 py-16 sm:py-28 overflow-hidden"
    >
      {/* Section Header */}
      <div className="relative z-10 text-center">
        <p className="font-indian text-xl text-[#8F1426]">विवाह कार्यक्रम</p>
        <h2 className="mt-1 font-editorial text-3xl sm:text-5xl text-[#3A2508]">
          Wedding Ceremonies &amp; Dates
        </h2>
        <div className="my-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C9921A]" />
          <span className="text-xs text-[#8F1426]">❧ ✦ ☙</span>
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C9921A]" />
        </div>
        <p className="mx-auto max-w-lg font-editorial italic text-base sm:text-lg text-[#5E3C06]/85">
          Follow the golden thread through every auspicious ritual — tap any ceremony for dress code &amp; details.
        </p>
      </div>

      {/* ================= SACRED GOLDEN THREAD CEREMONIES TIMELINE ================= */}
      <div className="relative z-10 mt-16 sm:mt-20">
        {/* Scroll-Drawn Curved Golden Thread (Desktop Center) */}
        <svg
          viewBox="0 0 120 1200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 h-full w-28"
        >
          <defs>
            <linearGradient id="ceremonyThreadGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="35%" stopColor="#0B5D4B" />
              <stop offset="70%" stopColor="#8F1426" />
              <stop offset="100%" stopColor="#C9921A" />
            </linearGradient>
          </defs>
          <path
            d="M60 0 C105 160, 15 320, 60 480 C105 640, 15 800, 60 960 C95 1060, 35 1140, 60 1200"
            fill="none"
            stroke="#C9921A"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            opacity="0.28"
          />
          <path
            ref={threadPathRef}
            d="M60 0 C105 160, 15 320, 60 480 C105 640, 15 800, 60 960 C95 1060, 35 1140, 60 1200"
            fill="none"
            stroke="url(#ceremonyThreadGold)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Mobile Straight Thread */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D97706]/40 via-[#8F1426]/60 to-[#C9921A]/40"
        />

        <div className="space-y-7 sm:space-y-14">
          {COUPLE.events.map((ev, idx) => {
            const isLeft = idx % 2 === 0;
            const isOpen = expandedId === ev.id;

            return (
              <div
                key={ev.id}
                className={`ceremony-thread-row relative flex flex-col md:flex-row items-start md:items-center ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Floating Royal Medallion Node */}
                <div
                  style={{ borderColor: ev.borderColor }}
                  className="ceremony-node absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 bg-gradient-to-br from-[#FFFDF7] to-[#F5E1B8] shadow-[0_0_24px_rgba(212,175,55,0.45)]"
                >
                  <span className="ceremony-node-float text-sm sm:text-lg" role="img" aria-hidden="true">
                    {CEREMONY_ICONS[ev.id] || '✦'}
                  </span>
                </div>

                {/* Alternating Royal Ceremony Card */}
                <div
                  className={`ml-11 md:ml-0 w-[calc(100%-2.75rem)] md:w-[45%] ${
                    isLeft ? 'md:pr-5' : 'md:pl-5'
                  }`}
                >
                  <article
                    onClick={() => toggleExpand(ev.id)}
                    style={{
                      background: ev.cardBg,
                      borderColor: ev.borderColor,
                    }}
                    className="ceremony-keepsake-card group relative cursor-pointer overflow-hidden rounded-2xl sm:rounded-[1.85rem] border-2 p-4 sm:p-7 shadow-[0_14px_38px_rgba(45,18,6,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(45,18,6,0.24)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ color: ev.accentText }}
                        className="font-indian text-lg"
                      >
                        {ev.hindi}
                      </span>
                      <span
                        style={{ borderColor: ev.borderColor, color: ev.accentText }}
                        className="rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] uppercase"
                      >
                        0{idx + 1} / 0{total}
                      </span>
                    </div>

                    <h3
                      style={{ color: ev.titleColor }}
                      className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold"
                    >
                      {ev.name}
                    </h3>

                    <div
                      className={`mt-3 space-y-1 text-xs sm:text-sm font-medium ${
                        ev.dark ? 'text-[#FFF8E7]/90' : 'text-[#4A2E07]/90'
                      }`}
                    >
                      <p>📅 {ev.date}</p>
                      <p>🕒 {ev.time}</p>
                      <p>📍 {ev.venue}</p>
                    </div>

                    {/* Expandable Attire & Ceremony Note */}
                    <div
                      className={`mt-4 pt-3 border-t ${
                        ev.dark ? 'border-[#F5D77F]/25' : 'border-[#C9921A]/30'
                      }`}
                    >
                      <div
                        style={{ color: ev.accentText }}
                        className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] uppercase"
                      >
                        <span>{isOpen ? 'Hide Details' : 'Tap for Attire & Details'}</span>
                        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          ▾
                        </span>
                      </div>

                      <div
                        className={`grid transition-all duration-400 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden space-y-2.5">
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              ev.dark ? 'text-[#FAF2E1]/85' : 'text-[#4A2E07]/85'
                            }`}
                          >
                            {ev.note}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            {ev.swatches.map((hex) => (
                              <span
                                key={hex}
                                style={{ backgroundColor: hex }}
                                className="h-4 w-4 rounded-full border border-white/50 shadow-xs"
                              />
                            ))}
                            <span
                              className={`text-xs ${
                                ev.dark ? 'text-[#FFF4C2]' : 'text-[#5E3C06]'
                              }`}
                            >
                              {ev.attire}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Auspicious Emblem */}
        <div className="mt-14 flex flex-col items-center text-center">
          <div className="ceremony-node-float flex h-12 w-12 items-center justify-center rounded-full border border-[#C9921A]/60 bg-[#FFFDF7] text-sm text-[#8F1426] shadow-[0_0_24px_rgba(212,175,55,0.3)]">
            ❖
          </div>
          <p className="mt-3 font-indian text-lg text-[#9E6E14]">शुभ विवाह</p>
        </div>
      </div>
    </section>
  );
}
