'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COUPLE } from '@/data/names';

gsap.registerPlugin(ScrollTrigger);

function useCountdown(targetISO) {
  const [left, setLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(targetISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  return left;
}

// Reusable realistic ruffled marigold blossom (layered scalloped petals + warm shading)
function RealisticMarigold({ cx, cy, r = 16, tone = 'orange' }) {
  const outer = tone === 'orange' ? '#E85D04' : '#F48C06';
  const mid = tone === 'orange' ? '#F48C06' : '#FAA307';
  const inner = tone === 'orange' ? '#FFBA08' : '#FFD166';
  const core = '#9D0208';

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Soft cast shadow */}
      <circle cx="2" cy="4" r={r * 1.02} fill="rgba(70,12,5,0.28)" />
      {/* 12 scalloped outer marigold petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={`o-${i}`}
          cx="0"
          cy={-r * 0.56}
          rx={r * 0.34}
          ry={r * 0.54}
          fill={outer}
          transform={`rotate(${i * 30})`}
        />
      ))}
      {/* 10 mid sunlit petals */}
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={`m-${i}`}
          cx="0"
          cy={-r * 0.38}
          rx={r * 0.28}
          ry={r * 0.42}
          fill={mid}
          transform={`rotate(${i * 36 + 15})`}
        />
      ))}
      {/* 8 bright inner ruffled petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={`in-${i}`}
          cx="0"
          cy={-r * 0.22}
          rx={r * 0.2}
          ry={r * 0.28}
          fill={inner}
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.22} fill={core} opacity="0.65" />
      <circle cx="-2" cy="-2" r={r * 0.12} fill="#FFF3B0" opacity="0.7" />
    </g>
  );
}

// Reusable realistic blooming royal rose / pink floral blossom
function RealisticRose({ cx, cy, r = 18, palette = 'pink' }) {
  const colors =
    palette === 'pink'
      ? ['#9D174D', '#DB2777', '#F472B6', '#FBCFE8', '#FFF1F5']
      : ['#7F1D1D', '#B91C1C', '#E11D48', '#FB7185', '#FFE4E6'];

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="2" cy="4" r={r * 1.04} fill="rgba(55,6,16,0.28)" />
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={`r1-${i}`}
          cx="0"
          cy={-r * 0.48}
          rx={r * 0.44}
          ry={r * 0.54}
          fill={colors[0]}
          transform={`rotate(${i * 45})`}
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <ellipse
          key={`r2-${i}`}
          cx="0"
          cy={-r * 0.34}
          rx={r * 0.36}
          ry={r * 0.44}
          fill={colors[1]}
          transform={`rotate(${i * 51.4 + 20})`}
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={`r3-${i}`}
          cx="0"
          cy={-r * 0.22}
          rx={r * 0.28}
          ry={r * 0.34}
          fill={colors[2]}
          transform={`rotate(${i * 60 + 10})`}
        />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse
          key={`r4-${i}`}
          cx="0"
          cy={-r * 0.12}
          rx={r * 0.2}
          ry={r * 0.24}
          fill={colors[3]}
          transform={`rotate(${i * 72})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.16} fill={colors[4]} />
    </g>
  );
}

// Reusable fragrant white Mogra / Jasmine blossom
function JasmineBlossom({ cx, cy, r = 9 }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="1" cy="2" r={r * 0.95} fill="rgba(50,10,16,0.2)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy={-r * 0.55}
          rx={r * 0.32}
          ry={r * 0.56}
          fill="#FFFDF7"
          stroke="#F3E4C6"
          strokeWidth="0.6"
          transform={`rotate(${i * 60})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.24} fill="#F59E0B" />
    </g>
  );
}

// Reusable realistic Oriental Lily (6 graceful pointed petals + golden stamens)
function RealisticLily({ cx, cy, r = 24, angle = 0, tone = 'white' }) {
  const outer = tone === 'white' ? '#FFFDF9' : '#FCE7F3';
  const mid = tone === 'white' ? '#FCE7F3' : '#F472B6';
  const throat = tone === 'white' ? '#FDE047' : '#FBBF24';
  const edge = tone === 'white' ? '#F5D0E0' : '#BE185D';

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      <circle cx="2" cy="4" r={r * 0.9} fill="rgba(55,6,16,0.22)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 60})`}>
          <path
            d={`M 0 0 C ${-r * 0.34} ${-r * 0.38}, ${-r * 0.28} ${-r * 0.85}, 0 ${-r * 1.12} C ${r * 0.28} ${-r * 0.85}, ${r * 0.34} ${-r * 0.38}, 0 0 Z`}
            fill={i % 2 === 0 ? outer : mid}
            stroke={edge}
            strokeWidth="0.9"
          />
          <line x1="0" y1={-r * 0.12} x2="0" y2={-r * 0.88} stroke={edge} strokeWidth="0.7" opacity="0.55" />
        </g>
      ))}
      {/* Golden Lily Stamens */}
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={`st-${i}`} transform={`rotate(${i * 72 + 18})`}>
          <line x1="0" y1="0" x2="0" y2={-r * 0.48} stroke={throat} strokeWidth="1.1" />
          <ellipse cx="0" cy={-r * 0.52} rx="2.6" ry="1.4" fill="#B45309" />
        </g>
      ))}
      <circle cx="0" cy="0" r={r * 0.16} fill={throat} />
    </g>
  );
}

// Reusable delicate Hibiscus / Pink Blossom
function PinkBlossom({ cx, cy, r = 16, angle = 0 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      <circle cx="1.5" cy="3" r={r * 0.92} fill="rgba(55,6,16,0.2)" />
      {Array.from({ length: 5 }).map((_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 72})`}
          d={`M 0 0 C ${-r * 0.55} ${-r * 0.45}, ${-r * 0.45} ${-r * 1.05}, 0 ${-r * 0.96} C ${r * 0.45} ${-r * 1.05}, ${r * 0.55} ${-r * 0.45}, 0 0 Z`}
          fill="#FB7185"
          stroke="#FFE4E6"
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.24} fill="#FDE047" />
    </g>
  );
}

// Organic, non-triangular, uniquely shaped floral clusters for each of the 4 corners
function OrganicCornerFlowers() {
  return (
    <>
      {/* TOP-LEFT: Sweeping organic horizontal vine with Lilies, Crimson Roses & Jasmine */}
      <svg
        viewBox="0 0 340 210"
        fill="none"
        aria-hidden="true"
        className="corner-realistic opacity-0 pointer-events-none absolute top-0 left-0 z-10 w-[115px] sm:w-[250px] md:w-[320px] drop-shadow-[0_10px_20px_rgba(60,5,14,0.28)]"
      >
        <path d="M-10 38 Q78 82 155 44 Q232 10 308 32" stroke="#14532D" strokeWidth="3.2" fill="none" />
        <path d="M18 46 Q46 112 24 166" stroke="#166534" strokeWidth="2.4" fill="none" />
        {/* Scattered asymmetrical botanical leaves */}
        <path d="M58 62 C82 40 112 42 126 58 C100 72 74 74 58 62 Z" fill="#15803D" />
        <path d="M168 38 C186 12 216 14 232 28 C208 44 184 48 168 38 Z" fill="#166534" />
        <path d="M28 110 C56 106 78 122 80 144 C56 140 38 128 28 110 Z" fill="#14532D" />
        <path d="M244 26 C266 10 292 14 306 28 C284 40 260 38 244 26 Z" fill="#15803D" />

        <RealisticLily cx={64} cy={46} r={30} angle={18} tone="white" />
        <RealisticRose cx={136} cy={48} r={22} palette="red" />
        <PinkBlossom cx={34} cy={104} r={19} angle={25} />
        <RealisticMarigold cx={192} cy={34} r={17} tone="yellow" />
        <RealisticLily cx={246} cy={32} r={21} angle={-22} tone="pink" />
        <RealisticRose cx={28} cy={154} r={15} palette="pink" />
        <JasmineBlossom cx={102} cy={74} r={10} />
        <JasmineBlossom cx={168} cy={62} r={9} />
        <JasmineBlossom cx={292} cy={34} r={9} />
        <JasmineBlossom cx={66} cy={128} r={8.5} />
      </svg>

      {/* TOP-RIGHT: Cascading vertical floral spray with Pink Lilies, Roses & Marigolds */}
      <svg
        viewBox="0 0 230 320"
        fill="none"
        aria-hidden="true"
        className="corner-realistic opacity-0 pointer-events-none absolute top-0 right-0 z-10 w-[85px] sm:w-[185px] md:w-[225px] drop-shadow-[0_10px_20px_rgba(60,5,14,0.28)]"
      >
        <path d="M210 -8 Q155 78 184 166 Q204 228 168 292" stroke="#14532D" strokeWidth="3" fill="none" />
        <path d="M188 32 Q122 48 64 26" stroke="#166534" strokeWidth="2.4" fill="none" />
        <path d="M168 96 C136 86 114 102 108 124 C136 124 156 114 168 96 Z" fill="#15803D" />
        <path d="M186 196 C156 190 136 208 134 230 C160 226 176 214 186 196 Z" fill="#166534" />
        <path d="M118 36 C96 14 70 16 54 32 C78 46 100 46 118 36 Z" fill="#14532D" />

        <RealisticRose cx={176} cy={46} r={25} palette="pink" />
        <RealisticLily cx={112} cy={36} r={24} angle={-15} tone="white" />
        <RealisticMarigold cx={172} cy={112} r={19} tone="orange" />
        <RealisticLily cx={182} cy={176} r={26} angle={32} tone="pink" />
        <RealisticRose cx={178} cy={240} r={18} palette="red" />
        <PinkBlossom cx={54} cy={28} r={14} angle={14} />
        <JasmineBlossom cx={142} cy={78} r={10} />
        <JasmineBlossom cx={148} cy={146} r={9} />
        <JasmineBlossom cx={158} cy={276} r={9.5} />
      </svg>

      {/* BOTTOM-LEFT: Low sprawling garden cluster of White Lilies, Roses & Marigolds */}
      <svg
        viewBox="0 0 320 220"
        fill="none"
        aria-hidden="true"
        className="corner-realistic opacity-0 pointer-events-none absolute bottom-0 left-0 z-10 w-[110px] sm:w-[240px] md:w-[300px] drop-shadow-[0_10px_20px_rgba(60,5,14,0.28)]"
      >
        <path d="M-8 164 Q86 126 174 176 Q234 206 296 184" stroke="#14532D" strokeWidth="3" fill="none" />
        <path d="M36 154 Q22 92 54 44" stroke="#166534" strokeWidth="2.3" fill="none" />
        <path d="M92 146 C112 118 144 118 160 136 C136 152 112 156 92 146 Z" fill="#15803D" />
        <path d="M34 104 C60 88 86 96 96 116 C70 120 48 116 34 104 Z" fill="#166534" />
        <path d="M214 184 C236 162 266 164 282 180 C258 194 234 196 214 184 Z" fill="#14532D" />

        <RealisticLily cx={74} cy={156} r={29} angle={-24} tone="pink" />
        <RealisticRose cx={152} cy={170} r={23} palette="red" />
        <RealisticMarigold cx={42} cy={92} r={17} tone="yellow" />
        <RealisticLily cx={224} cy={180} r={23} angle={20} tone="white" />
        <PinkBlossom cx={56} cy={46} r={15} angle={-12} />
        <RealisticMarigold cx={116} cy={130} r={14} tone="orange" />
        <JasmineBlossom cx={188} cy={154} r={10} />
        <JasmineBlossom cx={276} cy={184} r={9} />
        <JasmineBlossom cx={26} cy={134} r={9} />
      </svg>

      {/* BOTTOM-RIGHT: Curving asymmetrical botanical cluster with Red Roses, White Lilies & Blossoms */}
      <svg
        viewBox="0 0 290 250"
        fill="none"
        aria-hidden="true"
        className="corner-realistic opacity-0 pointer-events-none absolute bottom-0 right-0 z-10 w-[102px] sm:w-[220px] md:w-[275px] drop-shadow-[0_10px_20px_rgba(60,5,14,0.28)]"
      >
        <path d="M298 196 Q204 176 144 212 Q92 242 28 222" stroke="#14532D" strokeWidth="3" fill="none" />
        <path d="M236 188 Q254 114 218 46" stroke="#166534" strokeWidth="2.4" fill="none" />
        <path d="M238 124 C208 110 184 124 178 146 C206 148 226 140 238 124 Z" fill="#15803D" />
        <path d="M168 196 C144 172 114 174 98 192 C124 206 148 208 168 196 Z" fill="#166534" />
        <path d="M226 78 C198 62 176 72 168 92 C194 96 214 90 226 78 Z" fill="#14532D" />

        <RealisticRose cx={232} cy={184} r={26} palette="red" />
        <RealisticLily cx={160} cy={204} r={28} angle={16} tone="white" />
        <PinkBlossom cx={236} cy={112} r={20} angle={-18} />
        <RealisticRose cx={218} cy={54} r={16} palette="pink" />
        <RealisticMarigold cx={94} cy={216} r={18} tone="orange" />
        <RealisticLily cx={44} cy={220} r={18} angle={-28} tone="pink" />
        <JasmineBlossom cx={196} cy={150} r={10} />
        <JasmineBlossom cx={126} cy={186} r={9.5} />
        <JasmineBlossom cx={256} cy={146} r={8.5} />
      </svg>
    </>
  );
}

// Reusable realistic botanical lotus petal with delicate translucent veining & soft highlight
function LotusPetal({ angle, length, width, fillId, strokeColor, veinColor, opacity = 1 }) {
  const halfW = width / 2;
  const d = `M 0 0 C ${-halfW} ${-length * 0.32}, ${-halfW * 0.92} ${-length * 0.78}, 0 ${-length} C ${halfW * 0.92} ${-length * 0.78}, ${halfW} ${-length * 0.32}, 0 0 Z`;

  return (
    <g transform={`rotate(${angle})`} opacity={opacity}>
      <path d={d} fill={`url(#${fillId})`} stroke={strokeColor} strokeWidth="1.1" />
      {/* Center botanical midrib & delicate curved petal veins */}
      <path d={`M 0 ${-length * 0.08} Q 0 ${-length * 0.52} 0 ${-length * 0.94}`} stroke={veinColor} strokeWidth="0.85" opacity="0.48" fill="none" />
      <path d={`M 0 ${-length * 0.18} Q ${-halfW * 0.38} ${-length * 0.52} ${-halfW * 0.16} ${-length * 0.84}`} stroke={veinColor} strokeWidth="0.6" opacity="0.34" fill="none" />
      <path d={`M 0 ${-length * 0.18} Q ${halfW * 0.38} ${-length * 0.52} ${halfW * 0.16} ${-length * 0.84}`} stroke={veinColor} strokeWidth="0.6" opacity="0.34" fill="none" />
      <path d={`M 0 ${-length * 0.28} Q ${-halfW * 0.62} ${-length * 0.54} ${-halfW * 0.38} ${-length * 0.74}`} stroke={veinColor} strokeWidth="0.5" opacity="0.25" fill="none" />
      <path d={`M 0 ${-length * 0.28} Q ${halfW * 0.62} ${-length * 0.54} ${halfW * 0.38} ${-length * 0.74}`} stroke={veinColor} strokeWidth="0.5" opacity="0.25" fill="none" />
    </g>
  );
}

export default function RoyalLotusHero({ active, petalCount, onShowerBlessings }) {
  const heroRef = useRef(null);
  const countdown = useCountdown(COUPLE.weddingDateISO);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 3.5, ry: x * 4.5 });
  };

  useEffect(() => {
    if (!active || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Full-screen pink & red lotus blooms outward from the center in 3 lush layers
      tl.fromTo(
        '.lotus-ring-outer',
        { opacity: 0, scale: 0.62, rotation: -12 },
        { opacity: 1, scale: 1, rotation: 0, duration: 1.4, ease: 'power3.out', transformOrigin: '50% 50%' },
        0.04
      );
      tl.fromTo(
        '.lotus-ring-mid',
        { opacity: 0, scale: 0.68, rotation: 10 },
        { opacity: 1, scale: 1, rotation: 0, duration: 1.3, ease: 'power3.out', transformOrigin: '50% 50%' },
        0.14
      );
      tl.fromTo(
        '.lotus-ring-inner',
        { opacity: 0, scale: 0.74 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out', transformOrigin: '50% 50%' },
        0.24
      );

      // 2. Realistic marigold corner garlands & glowing brass diyas settle in
      tl.fromTo(
        '.corner-realistic',
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 1.0, stagger: 0.1, ease: 'power2.out' },
        0.2
      );

      // 3. Royal wedding text reveals gracefully on the luminous lotus heart
      tl.fromTo(
        '.lotus-text-reveal',
        { opacity: 0, y: 20, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.14,
          ease: 'power2.out',
        },
        0.55
      );

      gsap.to('.lotus-breathe', {
        scale: 1.028,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '50% 50%',
      });

      // Subtle scroll-scrubbed exit as user scrolls from Hero into Section 2
      gsap.to('.hero-scroll-exit', {
        y: -26,
        opacity: 0.65,
        scale: 0.98,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.latkan-sway', {
        rotation: 3.2,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '50% 0%',
      });

      gsap.to('.real-diya-flame', {
        scaleY: 1.18,
        scaleX: 0.94,
        opacity: 0.88,
        duration: 0.55,
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '50% 100%',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [active]);

  // 16 outer deep crimson-red petals, 14 mid rose-pink petals, 12 inner blush-pink petals
  const outerAngles = Array.from({ length: 16 }, (_, i) => i * (360 / 16));
  const midAngles = Array.from({ length: 14 }, (_, i) => i * (360 / 14) + 12);
  const innerAngles = Array.from({ length: 12 }, (_, i) => i * (360 / 12) + 6);

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 sm:px-10 pt-24 pb-16 text-center overflow-hidden"
    >
      {/* ================= FULL-SCREEN REALISTIC PINK & RED BLOOMING LOTUS ================= */}
      <div
        aria-hidden="true"
        style={{
          transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out"
      >
        <svg
          viewBox="-560 -560 1120 1120"
          preserveAspectRatio="xMidYMid slice"
          className="lotus-breathe w-[145vmax] h-[145vmax] max-w-none drop-shadow-[0_24px_65px_rgba(122,14,30,0.28)]"
        >
          <defs>
            {/* Ring 1: Deep Royal Crimson-Red Velvet Petals */}
            <radialGradient id="petalDeepRed" cx="50%" cy="18%" r="85%">
              <stop offset="0%" stopColor="#FF7597" />
              <stop offset="28%" stopColor="#D81B4F" />
              <stop offset="68%" stopColor="#8F0E2B" />
              <stop offset="100%" stopColor="#4A0413" />
            </radialGradient>

            {/* Ring 2: Vibrant Pink & Rose Petals */}
            <radialGradient id="petalVibrantPink" cx="50%" cy="14%" r="88%">
              <stop offset="0%" stopColor="#FFD1E1" />
              <stop offset="26%" stopColor="#F45B8E" />
              <stop offset="66%" stopColor="#C81D52" />
              <stop offset="100%" stopColor="#7A0B29" />
            </radialGradient>

            {/* Ring 3: Luminous Soft Blush-Pink Inner Petals */}
            <radialGradient id="petalBlushPink" cx="50%" cy="12%" r="88%">
              <stop offset="0%" stopColor="#FFF7FA" />
              <stop offset="30%" stopColor="#FFC2D7" />
              <stop offset="72%" stopColor="#F06B98" />
              <stop offset="100%" stopColor="#B81D4D" />
            </radialGradient>

            {/* Luminous Pearlescent Lotus Center Heart (holds the text cleanly!) */}
            <radialGradient id="lotusHeartGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.98" />
              <stop offset="56%" stopColor="#FFF5F7" stopOpacity="0.94" />
              <stop offset="82%" stopColor="#FFDCE7" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
            </radialGradient>

            {/* Soft realistic drop shadow between petal layers */}
            <filter id="petalShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#3D0310" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* LAYER 1: Outer Spreading Royal Crimson-Red Petals (fills the entire viewport!) */}
          <g className="lotus-ring-outer opacity-0">
            {outerAngles.map((a) => (
              <LotusPetal
                key={`outer-${a}`}
                angle={a}
                length={540}
                width={255}
                fillId="petalDeepRed"
                strokeColor="rgba(255, 198, 214, 0.45)"
                veinColor="#FFDCE7"
              />
            ))}
          </g>

          {/* LAYER 2: Mid Lush Vibrant Rose-Pink Petals */}
          <g className="lotus-ring-mid opacity-0">
            {midAngles.map((a) => (
              <LotusPetal
                key={`mid-${a}`}
                angle={a}
                length={435}
                width={220}
                fillId="petalVibrantPink"
                strokeColor="rgba(255, 224, 234, 0.55)"
                veinColor="#FFF0F5"
              />
            ))}
          </g>

          {/* LAYER 3: Inner Velvety Blush-Pink Petals */}
          <g className="lotus-ring-inner opacity-0">
            {innerAngles.map((a) => (
              <LotusPetal
                key={`inner-${a}`}
                angle={a}
                length={330}
                width={185}
                fillId="petalBlushPink"
                strokeColor="rgba(255, 240, 245, 0.72)"
                veinColor="#FFFFFF"
              />
            ))}

            {/* Delicate Golden Botanical Lotus Stamens Ring */}
            {Array.from({ length: 36 }).map((_, i) => {
              const deg = i * 10;
              return (
                <g key={`stamen-${i}`} transform={`rotate(${deg})`}>
                  <line x1="0" y1="-175" x2="0" y2="-212" stroke="#E5B84B" strokeWidth="1.4" opacity="0.7" />
                  <circle cx="0" cy="-215" r="3.4" fill="#FFF2B2" stroke="#C9921A" strokeWidth="0.9" />
                </g>
              );
            })}

            {/* Luminous Soft Pearlescent Center Heart for Razor-Sharp Text Readability */}
            <circle cx="0" cy="0" r="245" fill="url(#lotusHeartGlow)" />
            <circle
              cx="0"
              cy="0"
              r="204"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.2"
              strokeDasharray="4 7"
              opacity="0.65"
            />
          </g>
        </svg>
      </div>

      {/* ================= ORGANIC ASYMMETRICAL CORNER FLOWERS (ROSES, LILIES, MARIGOLDS & JASMINE) ================= */}
      <OrganicCornerFlowers />

      {/* ================= ROYAL TEXT RESTING ON THE LUMINOUS LOTUS HEART ================= */}
      <div className="hero-scroll-exit relative z-20 flex flex-col items-center px-4 sm:px-10 py-4 sm:py-8 max-w-xl">
        <p className="lotus-text-reveal opacity-0 font-indian text-base sm:text-xl text-[#8F0E2B] drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]">
          {COUPLE.blessing}
        </p>

        <p className="lotus-text-reveal opacity-0 mt-2 rounded-full border border-[#C9921A]/55 bg-[#FFFDF9]/92 px-3.5 py-1 text-[9px] sm:text-[11px] font-semibold tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#8C5E0A] shadow-sm">
          {COUPLE.dateRange} • {COUPLE.city}
        </p>

        <h1 className="lotus-text-reveal opacity-0 mt-3 sm:mt-4 font-indian text-4xl sm:text-6xl md:text-[4.5rem] text-[#8F0E2B] leading-tight drop-shadow-[0_4px_18px_rgba(255,245,248,0.95)]">
          {COUPLE.groom}{' '}
          <span className="mx-1 text-xl sm:text-3xl text-[#C9921A] align-middle">
            ❖
          </span>{' '}
          {COUPLE.bride}
        </h1>

        <p className="lotus-text-reveal opacity-0 mt-0.5 sm:mt-1 font-editorial italic text-base sm:text-xl font-semibold text-[#5E1624] tracking-wide">
          {COUPLE.groomEnglish} &amp; {COUPLE.brideEnglish}
        </p>

        <div className="lotus-text-reveal opacity-0 my-3 sm:my-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#B58014]" />
          <span className="text-xs text-[#9F1239]">❧ ✦ ☙</span>
          <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#B58014]" />
        </div>

        <p className="lotus-text-reveal opacity-0 max-w-xs sm:max-w-md font-editorial text-xs sm:text-base text-[#4A121D]/90 leading-relaxed">
          {COUPLE.tagline} Join us in celebrating our sacred union at{' '}
          <span className="font-bold text-[#8F0E2B]">{COUPLE.venue.name}</span>.
        </p>

        {/* Royal Countdown on Pearlescent Glass */}
        <div className="lotus-text-reveal opacity-0 mt-4 sm:mt-6 inline-flex items-center divide-x divide-[#C9921A]/40 rounded-2xl border border-[#C9921A]/50 bg-[#FFFDF9]/90 py-2 sm:py-2.5 px-1.5 sm:px-2 shadow-[0_10px_30px_rgba(122,14,30,0.14)] backdrop-blur-sm">
          {[
            { label: 'Days', val: countdown.days },
            { label: 'Hours', val: countdown.hours },
            { label: 'Mins', val: countdown.minutes },
            { label: 'Secs', val: countdown.seconds },
          ].map((item) => (
            <div key={item.label} className="px-2.5 sm:px-5 text-center">
              <span className="block font-editorial text-lg sm:text-2xl font-bold text-[#8F0E2B]">
                {String(item.val).padStart(2, '0')}
              </span>
              <span className="text-[8px] sm:text-[10px] font-medium tracking-[0.18em] uppercase text-[#9E6E14]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Royal CTAs */}
        <div className="lotus-text-reveal opacity-0 mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onShowerBlessings}
            className="rounded-full bg-gradient-to-r from-[#8F0E2B] via-[#C81D52] to-[#8F0E2B] px-5 sm:px-7 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#FFFDF9] shadow-[0_12px_30px_rgba(143,14,43,0.38)] transition-all active:scale-95 hover:-translate-y-0.5"
          >
            🌸 Shower Blessings • {petalCount}
          </button>
          <a
            href="#blessings"
            className="rounded-full border border-[#B58014] bg-[#FFFDF9]/92 px-5 sm:px-7 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#7A0E1E] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#FFF6E0]"
          >
            🪔 Light a Diya
          </a>
        </div>
      </div>

      {/* Faint, compact bottom dissolve into Section 2 */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250,242,225,0) 0%, rgba(250,242,225,0.32) 55%, rgba(250,242,225,0.68) 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 z-20"
      />
    </section>
  );
}
