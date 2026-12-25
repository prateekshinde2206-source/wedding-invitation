'use client';

import { useState } from 'react';
import { COUPLE } from '@/data/names';

export default function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const full = `${COUPLE.venue.name}, ${COUPLE.venue.address}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="location" className="scroll-reveal mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24">
      {/* Section Header */}
      <div className="text-center">
        <p className="font-indian text-xl text-[#8F1426]">{COUPLE.venue.hindi}</p>
        <h2 className="mt-1 font-editorial text-3xl sm:text-5xl text-[#3A2508]">
          Wedding Location &amp; Directions
        </h2>
        <div className="my-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C9921A]" />
          <span className="text-xs text-[#8F1426]">❧ 📍 ☙</span>
          <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C9921A]" />
        </div>
        <p className="mx-auto max-w-lg font-editorial italic text-base sm:text-lg text-[#5E3C06]/85">
          We look forward to welcoming you amidst the serene lakeside palaces of {COUPLE.city}.
        </p>
      </div>

      {/* Main Split Location Showcase: Left Royal Details + Right Live Interactive Map */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT: Royal Maroon & Gold Destination Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl sm:rounded-[2rem] border-2 border-[#C9921A]/55 bg-gradient-to-br from-[#5C0813] via-[#7A0E1E] to-[#46040C] p-5 sm:p-9 text-[#FFF8E7] shadow-[0_24px_60px_rgba(92,8,19,0.28)]">
          <div>
            <span className="inline-block rounded-full border border-[#F5D77F]/50 bg-black/20 px-3.5 py-1 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#F5D77F]">
              ✦ The Royal Venue ✦
            </span>

            <h3 className="mt-4 font-editorial text-2xl sm:text-3xl font-semibold text-[#FFFDF7]">
              {COUPLE.venue.name}
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#FAF2E1]/85">
              {COUPLE.venue.address}
            </p>

            {/* Travel & Hospitality Highlights */}
            <div className="mt-7 space-y-3.5 border-t border-[#F5D77F]/25 pt-6 text-xs sm:text-sm text-[#FAF2E1]/90">
              <div className="flex items-start gap-3">
                <span className="text-base">✈️</span>
                <span>{COUPLE.venue.airport}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-base">🚆</span>
                <span>{COUPLE.venue.railway}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-base">🛎️</span>
                <span>{COUPLE.venue.checkin}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-base">🚘</span>
                <span>{COUPLE.venue.concierge}</span>
              </div>
            </div>
          </div>

          {/* Interactive Directions & Copy Address Actions */}
          <div className="mt-8 flex flex-wrap gap-3 pt-4">
            <a
              href={COUPLE.venue.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] text-center rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D77F] to-[#D4AF37] px-5 py-3 text-[11px] font-bold tracking-[0.18em] uppercase text-[#3A1605] shadow-[0_10px_25px_rgba(212,175,55,0.3)] transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              📍 Open Google Maps
            </a>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="rounded-full border border-[#F5D77F]/60 bg-black/20 px-5 py-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#FFF3C4] transition-all hover:bg-black/35"
            >
              {copied ? '✓ Copied!' : 'Copy Address'}
            </button>
          </div>
        </div>

        {/* RIGHT: Ornate Gold-Framed Live Interactive Map */}
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[430px] overflow-hidden rounded-3xl sm:rounded-[2rem] border-2 border-[#C9921A]/55 bg-[#FFFDF7] p-2 sm:p-2.5 shadow-[0_24px_60px_rgba(110,73,9,0.12)]">
          <div className="relative h-full w-full overflow-hidden rounded-2xl sm:rounded-[1.5rem] bg-[#F3E5C8]">
            <iframe
              title={`${COUPLE.venue.name} Map`}
              src={COUPLE.venue.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[245px] sm:min-h-[410px] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
