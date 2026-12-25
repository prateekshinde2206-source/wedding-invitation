'use client';

import { useEffect, useState } from 'react';

// Ultra-lightweight royal Indian animated preloader that cross-dissolves seamlessly into the Reveal
export default function RoyalLoader({ onStartReveal, onDone }) {
  const [progress, setProgress] = useState(18);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let current = 18;

    const ticker = setInterval(() => {
      current = Math.min(90, current + Math.random() * 14);
      if (!cancelled) setProgress(Math.round(current));
    }, 110);

    const finishLoading = () => {
      if (cancelled) return;
      clearInterval(ticker);
      setProgress(100);

      // Start the GoldenNameReveal underneath FIRST so there is ZERO blank gap,
      // then smoothly cross-dissolve the loader away!
      window.setTimeout(() => {
        if (cancelled) return;
        onStartReveal?.();
        setFading(true);
        window.setTimeout(() => {
          if (!cancelled) onDone?.();
        }, 720);
      }, 180);
    };

    const fontPromise =
      typeof document !== 'undefined' && document.fonts
        ? document.fonts.ready
        : Promise.resolve();

    const loadPromise = new Promise((resolve) => {
      if (typeof document === 'undefined' || document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', resolve, { once: true });
      }
    });

    const safetyTimeout = new Promise((resolve) => {
      window.setTimeout(resolve, 2000);
    });

    Promise.race([Promise.all([fontPromise, loadPromise]), safetyTimeout]).then(() => {
      window.setTimeout(finishLoading, 320);
    });

    return () => {
      cancelled = true;
      clearInterval(ticker);
    };
  }, [onStartReveal, onDone]);

  return (
    <div
      style={{
        background:
          'radial-gradient(circle at center, #FFFDF6 0%, #FAF2E1 58%, #F2E3C4 100%)',
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none transition-all duration-700 ease-out ${
        fading
          ? 'opacity-0 scale-105 blur-[4px] pointer-events-none'
          : 'opacity-100 scale-100 blur-0'
      }`}
    >
      {/* Lightweight Animated Golden Lotus-Mandala Spinner */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          className="absolute inset-0 h-full w-full animate-[spin_6s_linear_infinite]"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="#C9921A"
            strokeWidth="1.4"
            strokeDasharray="6 6"
            opacity="0.7"
          />
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 45} 50 50)`}
              d="M50 8 C53 16 53 22 50 28 C47 22 47 16 50 8 Z"
              fill="rgba(181, 128, 20, 0.35)"
              stroke="#B58014"
              strokeWidth="0.9"
            />
          ))}
        </svg>

        <svg
          viewBox="0 0 100 100"
          fill="none"
          className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] animate-[spin_4s_linear_infinite_reverse]"
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="#8F1426"
            strokeWidth="1.6"
            strokeDasharray="18 14"
            opacity="0.75"
          />
        </svg>

        <span className="animate-pulse text-xl text-[#8F1426]">❖</span>
      </div>

      <p className="mt-5 font-indian text-lg text-[#8F1426] tracking-wide">
        शुभ विवाह
      </p>

      <div className="mt-3 h-[3px] w-36 overflow-hidden rounded-full bg-[#C9921A]/20">
        <div
          style={{ width: `${progress}%` }}
          className="h-full rounded-full bg-gradient-to-r from-[#8F1426] via-[#C9921A] to-[#F5D77F] transition-all duration-200 ease-out"
        />
      </div>

      <p className="mt-2 text-[10px] font-medium tracking-[0.26em] uppercase text-[#9E6E14]/80">
        Loading {progress}%
      </p>
    </div>
  );
}
