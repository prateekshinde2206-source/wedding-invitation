'use client';

import { useEffect, useRef } from 'react';

// Little Indian flowers trailing smoothly behind the cursor + subtle golden click ripples + Pushpa Varsha petal shower
export default function MinimalClickRipple() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let running = false;
    const ripples = [];
    const cursorFlowers = [];
    const petals = [];

    const ensureLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    // Delicate miniature wedding flower themes (pink lotus, marigold, rose, white jasmine)
    const flowerThemes = [
      { petal: '#F472B6', inner: '#FBCFE8', center: '#F59E0B', petals: 6 },
      { petal: '#FB7185', inner: '#FFE4E6', center: '#FBBF24', petals: 5 },
      { petal: '#F59E0B', inner: '#FDE68A', center: '#B45309', petals: 6 },
      { petal: '#FFFDF7', inner: '#FEF3C7', center: '#D97706', petals: 5 },
      { petal: '#E11D48', inner: '#FDA4AF', center: '#FDE047', petals: 6 },
    ];

    const petalPalette = ['#D97706', '#F59E0B', '#B91C1C', '#E11D48', '#D4AF37', '#F472B6'];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastX = -999;
    let lastY = -999;

    const spawnLittleFlower = (x, y, burst = false) => {
      const theme = flowerThemes[Math.floor(Math.random() * flowerThemes.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.2 + Math.random() * 2.2 : 0.25 + Math.random() * 0.7;
      cursorFlowers.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + 0.35,
        size: (burst ? 6.5 : 5.2) + Math.random() * 4.2,
        scale: 0.35,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.06,
        alpha: 0.95,
        life: 0,
        maxLife: 48 + Math.random() * 24,
        theme,
      });
    };

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const dx = x - lastX;
      const dy = y - lastY;
      // Spawn a delicate little flower every ~26px of cursor travel
      if (dx * dx + dy * dy >= 680) {
        lastX = x;
        lastY = y;
        spawnLittleFlower(x, y, false);
        // Cap active trail flowers for silky 60fps performance
        if (cursorFlowers.length > 40) {
          cursorFlowers.shift();
        }
        ensureLoop();
      }
    };

    const onDown = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      ripples.push({ x, y, r: 4, maxR: 50, alpha: 0.72 });
      for (let i = 0; i < 5; i++) {
        spawnLittleFlower(x, y, true);
      }
      ensureLoop();
    };

    const onPetalShower = () => {
      const count = window.innerWidth < 768 ? 22 : 34;
      for (let i = 0; i < count; i++) {
        petals.push({
          x: Math.random() * window.innerWidth,
          y: -20 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 1.6,
          vy: 1.6 + Math.random() * 2.4,
          size: 6 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          swayPhase: Math.random() * Math.PI * 2,
          color: petalPalette[Math.floor(Math.random() * petalPalette.length)],
          alpha: 0.92,
        });
      }
      ensureLoop();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('wedding:petal-shower', onPetalShower);

    const drawFlower = (f) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.scale(f.scale, f.scale);
      ctx.globalAlpha = f.alpha;

      const count = f.theme.petals;
      const r = f.size;

      // Soft petal ring
      for (let i = 0; i < count; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / count);
        ctx.fillStyle = f.theme.petal;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.62, r * 0.36, r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();

        // Delicate lighter inner petal sheen
        ctx.fillStyle = f.theme.inner;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.45, r * 0.18, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Golden flower center
      ctx.fillStyle = f.theme.center;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Golden click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.14;
        rp.alpha -= 0.032;
        if (rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(181, 128, 20, ${rp.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Little flowers following the cursor
      for (let i = cursorFlowers.length - 1; i >= 0; i--) {
        const f = cursorFlowers[i];
        f.life += 1;
        f.scale += (1 - f.scale) * 0.18;
        f.vx *= 0.96;
        f.vy = f.vy * 0.96 + 0.025;
        f.x += f.vx + Math.sin(f.life * 0.14) * 0.35;
        f.y += f.vy;
        f.rot += f.rotSpeed;
        f.alpha = Math.max(0, 1 - f.life / f.maxLife);

        if (f.life >= f.maxLife) {
          cursorFlowers.splice(i, 1);
        } else {
          drawFlower(f);
        }
      }

      // Cascading Marigold & Rose Petals (Pushpa Varsha)
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.swayPhase += 0.045;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.9;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        if (p.y > window.innerHeight + 30) {
          petals.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }

      if (ripples.length === 0 && cursorFlowers.length === 0 && petals.length === 0) {
        running = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('wedding:petal-shower', onPetalShower);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
