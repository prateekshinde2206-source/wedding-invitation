'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Single exact puffy cloud silhouette path in 360x230 viewBox — shared by BOTH the photo clip & the golden outline!
const CLOUD_PATH_D =
  'M 94 202 C 36 204, 12 172, 22 134 C 10 98, 42 60, 94 62 C 112 24, 174 8, 224 30 C 270 16, 326 42, 320 82 C 350 104, 348 150, 314 172 C 310 202, 260 216, 214 204 C 176 222, 126 218, 94 202 Z';

// 5 Compact Story Clouds placed in your exact layout:
// 1) Center -> 2) Top-Right -> 3) Bottom-Left -> 4) Between Center & Left -> 5) Right
const STORY_CLOUDS = [
  {
    id: 'c1',
    num: '०१',
    hindi: 'पहली मुलाक़ात',
    year: '2022 • Jaipur',
    title: 'Lanterns & Coffee',
    text: 'An evening under brass lanterns that turned hello into laughter.',
    secret: '“The moment she laughed, I knew.” — Aarav',
    image: '/images/groom-admiring.jpg',
    // 1. Center
    desktopPos: 'md:top-[34%] md:left-1/2 md:-translate-x-1/2',
    tiltClass: 'md:rotate-0',
    accent: '#F5D77F',
  },
  {
    id: 'c2',
    num: '०२',
    hindi: 'दिल का रिश्ता',
    year: '2023 • Udaipur',
    title: 'Lake Pichola Rain',
    text: 'Monsoon clouds on palace waters — where we felt at home.',
    secret: '“He held the umbrella over me.” — Meera',
    image: '/images/story-pichola.jpg',
    // 2. Top-Right
    desktopPos: 'md:top-[3%] md:right-[6%]',
    tiltClass: 'md:rotate-2',
    accent: '#F9A8D4',
  },
  {
    id: 'c3',
    num: '०३',
    hindi: 'सुनहरा वादा',
    year: '2025 • Promise',
    title: 'A Hundred Diyas',
    text: 'Marigold garlands, candlelight, and a promise in gold.',
    secret: '“Our favorite chapter had begun.” — Together',
    image: '/images/story-promise.jpg',
    // 3. Bottom-Left
    desktopPos: 'md:bottom-[4%] md:left-[6%]',
    tiltClass: 'md:-rotate-2',
    accent: '#FDE68A',
  },
  {
    id: 'c4',
    num: '०४',
    hindi: 'परिवार का मिलन',
    year: '2026 • Blessings',
    title: 'Families Unite',
    text: 'Dhol beats, mithai, and joyful smiles uniting both families.',
    secret: '“Both families dancing together!” — Meera',
    image: '/images/bride-fountain.jpg',
    // 4. Between Center and Left (Center-Left)
    desktopPos: 'md:top-[28%] md:left-[12%]',
    tiltClass: 'md:-rotate-[1.5deg]',
    accent: '#FBCFE8',
  },
  {
    id: 'c5',
    num: '०५',
    hindi: 'शुभ विवाह',
    year: '2027 • Udaipur',
    title: 'Forever Begins',
    text: 'Seven sacred vows beneath the royal stars with you all.',
    secret: '“Can’t wait to celebrate with you!” — A & M',
    image: '/images/story-promise.jpg',
    // 5. Right
    desktopPos: 'md:top-[44%] md:right-[5%]',
    tiltClass: 'md:rotate-[1.5deg]',
    accent: '#FFF3C4',
  },
];

// Compact Puffy Cloud Card with exact-fit golden outline & smooth pop-up on hover
function StoryCloudCard({ cloud, isOpen, onToggle }) {
  const clipId = `exact-cloud-clip-${cloud.id}`;

  return (
    <div
      onClick={onToggle}
      className={`group relative w-[225px] sm:w-[240px] lg:w-[260px] aspect-[360/230] cursor-pointer transition-all duration-300 ease-out hover:z-50 hover:rotate-0 hover:scale-[1.2] hover:-translate-y-2 ${cloud.tiltClass}`}
    >
      {/* Unified SVG: Clipped Photograph + Velvet Veil + Exact-Fit Golden Cloud Outline */}
      <svg
        viewBox="0 0 360 230"
        className="h-full w-full overflow-visible drop-shadow-[0_16px_32px_rgba(74,16,22,0.26)] transition-all duration-400 group-hover:drop-shadow-[0_24px_48px_rgba(143,20,38,0.42)]"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={CLOUD_PATH_D} />
          </clipPath>
          <radialGradient id={`veil-${cloud.id}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#1A040A" stopOpacity="0.54" />
            <stop offset="75%" stopColor="#160308" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#0E0205" stopOpacity="0.92" />
          </radialGradient>
        </defs>

        {/* Photo + Velvet Veil clipped to the exact cloud path */}
        <g clipPath={`url(#${clipId})`}>
          <image
            href={cloud.image}
            x="0"
            y="0"
            width="360"
            height="230"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="360" height="230" fill={`url(#veil-${cloud.id})`} />
        </g>

        {/* Pixel-Perfect Matching Golden Outline hugging every puff of the cloud */}
        <path
          d={CLOUD_PATH_D}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3.2"
          strokeLinejoin="round"
          className="transition-all duration-300 group-hover:stroke-[#FFF2B2] group-hover:stroke-[4.2]"
        />
        {/* Delicate inner dashed gold shimmer hugging the cloud */}
        <path
          d={CLOUD_PATH_D}
          fill="none"
          stroke="#FFF4C2"
          strokeWidth="1"
          strokeDasharray="5 6"
          opacity="0.65"
          transform="translate(180 115) scale(0.955) translate(-180 -115)"
        />
      </svg>

      {/* Crisp Compact Story Text Perfectly Centered Inside the Cloud */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 py-4 text-center text-[#FFFDF7]">
        <span style={{ color: cloud.accent }} className="font-indian text-[11px] sm:text-xs leading-none">
          {cloud.num} • {cloud.hindi}
        </span>
        <p className="mt-0.5 text-[7px] sm:text-[8px] font-semibold tracking-[0.2em] uppercase text-[#FFF3C4]/85">
          {cloud.year}
        </p>
        <h3 className="mt-0.5 font-editorial text-sm sm:text-base font-semibold text-[#FFFDF7] leading-tight">
          {cloud.title}
        </h3>
        <p className="mt-1 max-w-[165px] text-[9px] sm:text-[10px] leading-snug text-[#FAF2E1]/92">
          {isOpen ? cloud.secret : cloud.text}
        </p>
      </div>
    </div>
  );
}

export default function PreciousStorySection() {
  const pinSectionRef = useRef(null);
  const [openSecrets, setOpenSecrets] = useState({});

  const toggleSecret = (id) => {
    setOpenSecrets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!pinSectionRef.current) return;

    const mm = gsap.matchMedia();

    // DESKTOP & TABLET: Pin the single screen and reveal the 5 clouds ONE BY ONE as you scroll!
    // Sequence: Top-Left -> Center -> Bottom-Right -> Upper-Right -> Lower-Left
    mm.add('(min-width: 768px)', () => {
      const clouds = gsap.utils.toArray('.story-cloud-slot');
      gsap.set(clouds, { opacity: 0, scale: 0.45, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: '+=1550',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      clouds.forEach((el, idx) => {
        tl.to(
          el,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'back.out(1.35)',
          },
          idx * 0.85
        );
      });
    });

    // MOBILE: Graceful stacked reveal one by one
    mm.add('(max-width: 767px)', () => {
      gsap.utils.toArray('.story-cloud-slot').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.72, y: 36 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.85,
            ease: 'back.out(1.3)',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    const ctx = gsap.context(() => {
      // Gentle twinkling stars & slow drifting background mist clouds
      gsap.to('.story-star-twinkle', {
        opacity: 0.9,
        scale: 1.35,
        duration: 1.6,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.story-mist-drift', {
        x: 24,
        duration: 7,
        stagger: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, pinSectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="story"
      ref={pinSectionRef}
      style={{
        background:
          'linear-gradient(180deg, #FAF2E1 0%, #FCE9EC 26%, #FBE5D8 55%, #F8E8C8 82%, #FAF2E1 100%)',
      }}
      className="relative w-full min-h-screen md:h-screen overflow-hidden py-14 md:py-0 flex flex-col items-center"
    >
      {/* Dreamy Golden-Hour Rose & Champagne Sky Glows */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 22% 30%, rgba(244, 114, 182, 0.22) 0%, transparent 45%), radial-gradient(circle at 78% 28%, rgba(245, 180, 42, 0.24) 0%, transparent 46%), radial-gradient(circle at 50% 65%, rgba(255, 248, 224, 0.65) 0%, transparent 55%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Soft Floating Atmospheric Background Mist Clouds & Golden Celestial Arcs */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Sweeping Golden Celestial Orbit Arcs across the sky */}
        <path
          d="M-40 520 Q420 180 760 400 T1480 260"
          stroke="#C9921A"
          strokeWidth="1.2"
          strokeDasharray="4 8"
          opacity="0.32"
        />
        <path
          d="M-40 240 Q480 480 960 220 T1480 480"
          stroke="#BE185D"
          strokeWidth="1"
          strokeDasharray="3 9"
          opacity="0.2"
        />

        {/* Soft Translucent Drifting Sky Mist Clouds */}
        <g className="story-mist-drift" opacity="0.48">
          <ellipse cx="220" cy="210" rx="190" ry="52" fill="#FFFDF9" />
          <ellipse cx="1180" cy="560" rx="220" ry="58" fill="#FFFDF9" />
          <ellipse cx="760" cy="140" rx="170" ry="42" fill="#FFFDF9" />
        </g>

        {/* Faint Distant Royal Rajasthani Palace Silhouette at the Bottom Horizon */}
        <g opacity="0.14" fill="#8F1426">
          <path d="M0 800 L0 742 L90 742 L110 710 Q140 676 170 710 L190 742 L340 742 L360 720 Q385 696 410 720 L430 742 L640 742 L670 698 Q720 648 770 698 L800 742 L1010 742 L1030 720 Q1055 696 1080 720 L1100 742 L1250 742 L1270 710 Q1300 676 1330 710 L1350 742 L1440 742 L1440 800 Z" />
        </g>

        {/* Twinkling Golden Stardust Sparkles */}
        {[
          [160, 120], [340, 260], [520, 110], [880, 145], [1080, 240],
          [1280, 130], [260, 610], [640, 660], [980, 620], [1310, 480],
        ].map(([sx, sy], i) => (
          <g key={i} className="story-star-twinkle" opacity="0.35" transform={`translate(${sx}, ${sy})`}>
            <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#C9921A" />
          </g>
        ))}
      </svg>

      {/* Compact Top Centered Header so the cloud stage below has maximum breathing room */}
      <div className="relative z-10 md:pt-16 pb-2 px-4 text-center shrink-0">
        <p className="font-indian text-base sm:text-lg text-[#8F1426] leading-none">
          हमारी प्रेम कहानी
        </p>
        <h2 className="mt-1 font-editorial text-2xl sm:text-4xl text-[#3A2508]">
          Our Story in the Clouds
        </h2>
        <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[#9E6E14]">
          Scroll to reveal each memory • Hover any cloud to pop it up
        </p>
      </div>

      {/* ================= CLEANLY FITTED SAME-SCREEN CLOUD STAGE ================= */}
      <div className="relative z-20 mt-6 md:mt-2 w-full max-w-[1320px] flex-1 md:h-[calc(100vh-135px)] flex flex-col md:block items-center gap-4 px-4 pb-6">
        {STORY_CLOUDS.map((cloud, idx) => (
          <div
            key={cloud.id}
            style={{ zIndex: 10 + idx }}
            className={`story-cloud-slot relative md:absolute ${
              idx % 2 === 0 ? 'self-start ml-1' : 'self-end mr-1'
            } md:self-auto md:m-0 ${cloud.desktopPos} hover:z-50`}
          >
            <StoryCloudCard
              cloud={cloud}
              isOpen={!!openSecrets[cloud.id]}
              onToggle={() => toggleSecret(cloud.id)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
