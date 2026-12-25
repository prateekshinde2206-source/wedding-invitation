'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COUPLE } from '@/data/names';

gsap.registerPlugin(ScrollTrigger);

// Full-bleed split section: Left = Bride chilling at the marble palace fountain,
// Right = Groom admiring her from a glowing twilight sandstone courtyard,
// merging seamlessly at the center like shimmering liquid water + 3D interactive elements!
export default function CouplePhotosSection() {
  const sectionRef = useRef(null);
  const waterCanvasRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, active: true };
    setParallax({ x: (nx - 0.5) * 2, y: (ny - 0.5) * 2 });
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    setParallax({ x: 0, y: 0 });
  };

  // GSAP scroll-scrubbed seamless entrance & reveal for the full-bleed split showcase
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle scroll-scrubbed glide as Section 2 enters from Hero
      gsap.fromTo(
        '.split-scene-backdrop',
        { scale: 1.06, opacity: 0.72 },
        {
          scale: 1.02,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.split-overlay-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 60fps 3D Liquid Water-Merge Seam, Glassy 3D Water Droplets, Floating Petals & Golden Bokeh
  useEffect(() => {
    const canvas = waterCanvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let width = 0;
    let height = 0;
    const isMobile = window.innerWidth < 768;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // 3D Glassy Water Droplets rising & drifting near the central water-merge seam
    const droplets = Array.from({ length: isMobile ? 16 : 36 }, () => ({
      offsetX: (Math.random() - 0.5) * 220,
      y: Math.random() * 900,
      r: 3 + Math.random() * 8.5,
      z: 0.4 + Math.random() * 1.1, // 3D depth factor
      vy: 0.45 + Math.random() * 1.15,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.4 + Math.random() * 1.2,
      alpha: 0.35 + Math.random() * 0.5,
    }));

    // 3D Floating Rose & Marigold Petals drifting across both vibrant scenes
    const petalColors = ['#F472B6', '#FB7185', '#F59E0B', '#FDE68A', '#E11D48'];
    const floatingPetals = Array.from({ length: isMobile ? 10 : 20 }, () => ({
      x: Math.random() * 1400,
      y: Math.random() * 900,
      z: 0.5 + Math.random() * 1.2,
      vx: (Math.random() - 0.5) * 0.6,
      vy: 0.35 + Math.random() * 0.75,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.035,
      tumble: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    // Live concentric water ripples spawned along the center water seam
    const ripples = [];
    let lastRippleTime = 0;

    const draw3DDroplet = (x, y, r, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      // Translucent glassy water sphere gradient
      const grad = ctx.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.08, x, y, r);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.32, 'rgba(224, 244, 255, 0.55)');
      grad.addColorStop(0.75, 'rgba(255, 232, 178, 0.25)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.08)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Specular highlight dot
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(x - r * 0.3, y - r * 0.3, Math.max(1.1, r * 0.22), 0, Math.PI * 2);
      ctx.fill();

      // Subtle glass rim
      ctx.strokeStyle = 'rgba(255, 250, 230, 0.5)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const centerX = width * 0.5;
      const px = (pointerRef.current.x - 0.5) * 34;
      const py = (pointerRef.current.y - 0.5) * 24;

      // 1. Flowing Liquid Water-Merge Currents undulating gracefully down the center seam
      for (let stream = 0; stream < 4; stream++) {
        ctx.save();
        ctx.beginPath();
        const amp = 14 + stream * 7;
        const freq = 0.009 + stream * 0.0025;
        const phase = t * (1.2 + stream * 0.35) + stream * 1.4;
        const xShift = (stream - 1.5) * 14 + px * 0.25;

        for (let y = 0; y <= height; y += 14) {
          const waveX = centerX + xShift + Math.sin(y * freq + phase) * amp;
          if (y === 0) ctx.moveTo(waveX, y);
          else ctx.lineTo(waveX, y);
        }

        const streamGrad = ctx.createLinearGradient(0, 0, 0, height);
        streamGrad.addColorStop(0, 'rgba(255, 250, 235, 0)');
        streamGrad.addColorStop(0.2, 'rgba(224, 245, 255, 0.35)');
        streamGrad.addColorStop(0.5, 'rgba(255, 244, 204, 0.52)');
        streamGrad.addColorStop(0.8, 'rgba(210, 240, 255, 0.32)');
        streamGrad.addColorStop(1, 'rgba(255, 250, 235, 0)');

        ctx.strokeStyle = streamGrad;
        ctx.lineWidth = 2.4 - stream * 0.35;
        ctx.shadowColor = 'rgba(255, 242, 198, 0.75)';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Spawn organic liquid ripples along the center merge seam (or where cursor crosses)
      if (now - lastRippleTime > 520) {
        lastRippleTime = now;
        const rx = pointerRef.current.active
          ? centerX + (pointerRef.current.x - 0.5) * 90
          : centerX + (Math.random() - 0.5) * 44;
        const ry = pointerRef.current.active
          ? pointerRef.current.y * height
          : height * (0.2 + Math.random() * 0.65);
        ripples.push({ x: rx, y: ry, r: 6, maxR: 54 + Math.random() * 40, alpha: 0.65 });
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.95;
        rp.alpha -= 0.0085;
        if (rp.alpha <= 0.01 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(255, 248, 224, ${rp.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r * 0.68, rp.r, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3. 3D Glassy Water Droplets floating with depth parallax
      droplets.forEach((d) => {
        d.swayPhase += 0.028;
        d.y += d.vy * d.z;
        if (d.y > height + 20) {
          d.y = -20;
          d.offsetX = (Math.random() - 0.5) * 240;
        }
        const x = centerX + d.offsetX + Math.sin(d.swayPhase) * 14 * d.swayAmp + px * d.z;
        const y = d.y + py * d.z * 0.6;
        draw3DDroplet(x, y, d.r * d.z, d.alpha);
      });

      // 4. 3D Floating Rose & Marigold Petals tumbling gently across both scenes
      floatingPetals.forEach((p) => {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        p.rot += p.rotSpeed;
        p.tumble += 0.04;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const sx = p.x + px * p.z * 1.1;
        const sy = p.y + py * p.z * 0.7;
        const scaleY = 0.45 + Math.abs(Math.cos(p.tumble)) * 0.55;

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(p.rot);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size * p.z);
        ctx.quadraticCurveTo(p.size * p.z * 0.85, 0, 0, p.size * p.z);
        ctx.quadraticCurveTo(-p.size * p.z * 0.85, 0, 0, -p.size * p.z);
        ctx.fill();
        ctx.restore();
      });

      if (!isVisible) return;
      rafId = requestAnimationFrame(tick);
    };

    // Pause the 3D water canvas completely whenever Section 2 is scrolled off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(tick);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="couple"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[88vh] sm:min-h-[92vh] overflow-hidden bg-[#1D080D] select-none"
    >
      {/* ================= FULL-BLEED MERGED DUAL SCENES WITH 3D PARALLAX ================= */}
      <div className="split-scene-backdrop absolute inset-0 will-change-transform">
        <div
          style={{
            transform: `perspective(1400px) rotateX(${-parallax.y * 1.8}deg) rotateY(${parallax.x * 2.2}deg) scale(1.04)`,
          }}
          className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
        >
          {/* LEFT / MOBILE-TOP SCENE: Vibrant Bride chilling beside the carved white marble palace fountain */}
          <div
            style={{
              transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -6}px, 0)`,
            }}
            className="absolute top-0 left-0 h-[56%] md:h-full w-full md:w-[62%] transition-transform duration-500 ease-out"
          >
            <img
              src={COUPLE.bridePhoto || '/images/bride-fountain.jpg'}
              alt={`${COUPLE.brideEnglish} relaxing by the royal palace fountain`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center brightness-[1.04] saturate-[1.15]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          </div>

          {/* RIGHT SCENE (Desktop): Vibrant Groom admiring her from twilight sandstone courtyard */}
          <div
            style={{
              transform: `translate3d(${parallax.x * 10}px, ${parallax.y * -6}px, 0)`,
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 14%, rgba(0,0,0,0.68) 28%, black 42%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 14%, rgba(0,0,0,0.68) 28%, black 42%)',
            }}
            className="hidden md:block absolute inset-y-0 right-0 w-[64%] transition-transform duration-500 ease-out"
          >
            <img
              src={COUPLE.groomPhoto || '/images/groom-admiring.jpg'}
              alt={`${COUPLE.groomEnglish} admiring the bride from the royal palace courtyard`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center brightness-[1.04] saturate-[1.18]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35" />
          </div>

          {/* MOBILE BOTTOM SCENE: Groom admiring her, merging horizontally like water at the middle */}
          <div
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.22) 18%, black 38%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.22) 18%, black 38%)',
            }}
            className="md:hidden absolute inset-x-0 bottom-0 h-[56%]"
          >
            <img
              src={COUPLE.groomPhoto || '/images/groom-admiring.jpg'}
              alt={`${COUPLE.groomEnglish} admiring the bride`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top saturate-[1.15]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          </div>

        {/* Soft Shimmering Liquid Mist Band right down the center merge seam */}
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to right, transparent 34%, rgba(255,248,232,0.16) 46%, rgba(224,244,255,0.28) 50%, rgba(255,242,204,0.16) 54%, transparent 66%)',
          }}
          className="pointer-events-none hidden md:block absolute inset-0 backdrop-blur-[1.5px]"
        />
        </div>
      </div>

      {/* ================= 60FPS 3D LIQUID WATER-MERGE & DROPLET CANVAS ================= */}
      <canvas
        ref={waterCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* ================= TOP FLOATING ROYAL TITLE ================= */}
      <div className="relative z-20 pt-10 sm:pt-14 px-4 text-center">
        <span className="inline-block rounded-full border border-[#F5D77F]/55 bg-black/40 px-5 py-1.5 text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#FFF3C4] backdrop-blur-md">
          ✦ वर एवं वधू • Two Worlds Merging Into One ✦
        </span>
      </div>

      {/* ================= FLOATING 3D GLASS NAMEPLATES (COMPACT ON PHONE, WIDE ON DESKTOP) ================= */}
      <div className="relative z-20 flex min-h-[76vh] flex-col md:flex-row items-stretch md:items-end justify-between gap-4 px-4 sm:px-12 pt-4 pb-8 sm:pb-14">
        {/* LEFT / TOP — THE BRIDE AT THE FOUNTAIN */}
        <div
          style={{
            transform: `perspective(900px) translate3d(${parallax.x * -14}px, ${parallax.y * -8}px, 28px) rotateY(${parallax.x * 4}deg)`,
          }}
          className="split-overlay-card max-w-[270px] sm:max-w-sm rounded-2xl sm:rounded-3xl border border-[#F5D77F]/45 bg-black/48 p-4 sm:p-6 text-left text-[#FFFDF7] shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 ease-out"
        >
          <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.24em] uppercase text-[#F9A8D4]">
            The Bride • वधू
          </p>
          <h3 className="mt-0.5 font-indian text-2xl sm:text-4xl text-[#FFF3C4]">
            {COUPLE.bride}
          </h3>
          <p className="font-editorial italic text-sm sm:text-lg text-[#FFFDF7]/90">
            {COUPLE.brideEnglish}
          </p>
          <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#FAF2E1]/85 line-clamp-2 sm:line-clamp-none">
            {COUPLE.brideBio}
          </p>
          <p className="mt-1.5 hidden sm:block text-[11px] text-[#F5D77F]/90">{COUPLE.brideParents}</p>
        </div>

        {/* CENTER — FLOATING LIQUID-GOLD MEDALLION */}
        <div
          style={{
            transform: `translate3d(${parallax.x * 4}px, ${parallax.y * -12}px, 40px)`,
          }}
          className="split-overlay-card hidden lg:flex flex-col items-center justify-center mb-8 transition-transform duration-300 ease-out"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFF3C4]/80 bg-white/15 shadow-[0_0_35px_rgba(255,244,200,0.55)] backdrop-blur-md">
            <span className="font-indian text-2xl text-[#FFF8DC]">एवं</span>
          </div>
          <span className="mt-2 rounded-full bg-black/45 px-3 py-0.5 text-[9px] tracking-[0.25em] uppercase text-[#FFF3C4]/90 backdrop-blur-sm">
            Move for 3D Ripples
          </span>
        </div>

        {/* RIGHT / BOTTOM — THE GROOM ADMIRING HER */}
        <div
          style={{
            transform: `perspective(900px) translate3d(${parallax.x * 14}px, ${parallax.y * -8}px, 28px) rotateY(${parallax.x * 4}deg)`,
          }}
          className="split-overlay-card self-end max-w-[270px] sm:max-w-sm rounded-2xl sm:rounded-3xl border border-[#F5D77F]/45 bg-black/48 p-4 sm:p-6 text-right text-[#FFFDF7] shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 ease-out"
        >
          <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.24em] uppercase text-[#F5D77F]">
            The Groom • वर
          </p>
          <h3 className="mt-0.5 font-indian text-2xl sm:text-4xl text-[#FFF3C4]">
            {COUPLE.groom}
          </h3>
          <p className="font-editorial italic text-sm sm:text-lg text-[#FFFDF7]/90">
            {COUPLE.groomEnglish}
          </p>
          <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#FAF2E1]/85 line-clamp-2 sm:line-clamp-none">
            {COUPLE.groomBio}
          </p>
          <p className="mt-1.5 hidden sm:block text-[11px] text-[#F5D77F]/90">{COUPLE.groomParents}</p>
        </div>
      </div>

      {/* Faint, compact top & bottom dissolve borders */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250,242,225,0.65) 0%, rgba(250,242,225,0.22) 55%, rgba(250,242,225,0) 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-20 z-20"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to top, rgba(250,242,225,0.75) 0%, rgba(250,242,225,0.25) 55%, rgba(250,242,225,0) 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 z-20"
      />
    </section>
  );
}
