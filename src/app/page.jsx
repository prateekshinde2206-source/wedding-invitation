'use client';

import { useState, useCallback } from 'react';
import RoyalLoader from '@/components/RoyalLoader';
import GoldenNameReveal from '@/components/GoldenNameReveal';
import ModernHomepage from '@/components/ModernHomepage';
import MinimalClickRipple from '@/components/MinimalClickRipple';

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(true);
  const [revealStarted, setRevealStarted] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Start the Hindi reveal right as the loader begins its 700ms cross-dissolve
  const handleStartReveal = useCallback(() => {
    setRevealStarted(true);
  }, []);

  const handleLoaderDone = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleComplete = useCallback(() => {
    setRevealed(true);
  }, []);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setRevealed(false);
    setRevealStarted(true);
    setRevealKey((k) => k + 1);
  };

  return (
    <div
      style={{
        background:
          'radial-gradient(circle at 50% 0%, #FFFDF7 0%, #FAF2E1 52%, #F3E5C8 100%)',
      }}
      className="relative min-h-screen w-full text-[#3A2508]"
    >
      {/* 0. Animated Royal Loader cross-dissolving seamlessly into the Reveal */}
      {showLoader && (
        <RoyalLoader
          onStartReveal={handleStartReveal}
          onDone={handleLoaderDone}
        />
      )}

      {/* Subtle flower cursor trail & click ripples */}
      {revealStarted && <MinimalClickRipple />}

      {/* 1. Opening Reveal (begins blooming right underneath the dissolving loader) */}
      {revealStarted && !revealed && (
        <GoldenNameReveal key={revealKey} onComplete={handleComplete} />
      )}

      {/* 2. Modern Luxury Indian Wedding Homepage */}
      {revealed && (
        <ModernHomepage
          key={`home-${revealKey}`}
          active={revealed}
          onReplay={handleReplay}
        />
      )}
    </div>
  );
}
