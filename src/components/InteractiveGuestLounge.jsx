'use client';

import { useState, useEffect, useRef } from 'react';
import { COUPLE } from '@/data/names';
import { sanitizeInput } from '@/lib/sanitize';

const INITIAL_WISHES = [
  {
    id: 'w1',
    name: 'Dadi & Dadaji',
    side: 'Family Elder',
    message: 'May Lord Ganesha fill your new home with endless laughter and prosperity. सदा सौभाग्यवती भव!',
    hearts: 14,
  },
  {
    id: 'w2',
    name: 'Rohan & Ananya',
    side: "Groom's Side",
    message: 'Counting down every single day to dance at your Sangeet! Best jodi ever.',
    hearts: 9,
  },
  {
    id: 'w3',
    name: 'Kavya Sharma',
    side: "Bride's Side",
    message: 'Watching you two together is pure magic. Wishing you a lifetime of adventures!',
    hearts: 11,
  },
];

const INITIAL_SONGS = [
  { id: 's1', title: 'Din Shagna Da', by: 'Meera’s Cousins', votes: 18 },
  { id: 's2', title: 'Gallan Goodiyaan', by: 'Team Groom', votes: 15 },
  { id: 's3', title: 'Kesariya', by: 'Ananya', votes: 12 },
];

const POLLS = [
  {
    id: 'varmala',
    question: 'Who will win the Varmala ceremony first?',
    options: [
      { id: 'groom', label: `${COUPLE.groom} (Team Groom)`, baseVotes: 24 },
      { id: 'bride', label: `${COUPLE.bride} (Team Bride)`, baseVotes: 31 },
    ],
  },
  {
    id: 'dance',
    question: 'Who will steal the Sangeet dance floor?',
    options: [
      { id: 'groom', label: `${COUPLE.groom}’s Squad`, baseVotes: 19 },
      { id: 'bride', label: `${COUPLE.bride}’s Squad`, baseVotes: 27 },
    ],
  },
];

export default function InteractiveGuestLounge() {
  // Compact mobile tab switcher ('wishes' | 'sangeet' | 'polls')
  const [mobileTab, setMobileTab] = useState('wishes');

  // 1. Light a Diya & Blessings Wall
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [wishName, setWishName] = useState('');
  const [wishSide, setWishSide] = useState("Bride's Side");
  const [wishText, setWishText] = useState('');
  const [diyaLit, setDiyaLit] = useState(false);

  // 2. Sangeet Song Request Jukebox
  const [songs, setSongs] = useState(INITIAL_SONGS);
  const [songTitle, setSongTitle] = useState('');
  const [songBy, setSongBy] = useState('');
  const [votedSongs, setVotedSongs] = useState({});

  // 3. Fun Couple Polls
  const [pollVotes, setPollVotes] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('wedding_wishes_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setWishes(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const triggerPetalShower = () => {
    window.dispatchEvent(new CustomEvent('wedding:petal-shower'));
  };

  // Anti-spam cooldown refs (prevents rapid submission flooding)
  const lastWishTimeRef = useRef(0);
  const lastSongTimeRef = useRef(0);
  const [cooldownMsg, setCooldownMsg] = useState('');

  const handlePostWish = (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastWishTimeRef.current < 5000) {
      setCooldownMsg('Please wait a few seconds before sending another blessing.');
      return;
    }

    const cleanName = sanitizeInput(wishName, 50);
    const cleanText = sanitizeInput(wishText, 240);
    if (!cleanName || !cleanText) return;

    lastWishTimeRef.current = now;
    setCooldownMsg('');

    const entry = {
      id: `w-${now}`,
      name: cleanName,
      side: wishSide,
      message: cleanText,
      hearts: 1,
    };

    // Cap stored wishes at 40 to prevent localStorage bloat/crash
    const next = [entry, ...wishes].slice(0, 40);
    setWishes(next);
    setWishName('');
    setWishText('');
    setDiyaLit(true);
    triggerPetalShower();

    try {
      localStorage.setItem('wedding_wishes_v2', JSON.stringify(next));
    } catch {
      // ignore storage quota errors gracefully
    }

    window.setTimeout(() => setDiyaLit(false), 3200);
  };

  const handleHeartWish = (id) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, hearts: w.hearts + 1 } : w))
    );
  };

  const handleAddSong = (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastSongTimeRef.current < 4000) return;

    const cleanTitle = sanitizeInput(songTitle, 70);
    const cleanBy = sanitizeInput(songBy, 35);
    if (!cleanTitle) return;

    lastSongTimeRef.current = now;
    const entry = {
      id: `s-${now}`,
      title: cleanTitle,
      by: cleanBy || 'A Friend',
      votes: 1,
    };
    setSongs((prev) => [entry, ...prev].slice(0, 25));
    setSongTitle('');
    setSongBy('');
  };

  const handleVoteSong = (id) => {
    if (votedSongs[id]) return;
    setVotedSongs((prev) => ({ ...prev, [id]: true }));
    setSongs((prev) =>
      prev
        .map((s) => (s.id === id ? { ...s, votes: s.votes + 1 } : s))
        .sort((a, b) => b.votes - a.votes)
    );
  };

  const handleVotePoll = (pollId, optionId) => {
    setPollVotes((prev) => ({ ...prev, [pollId]: optionId }));
  };

  return (
    <section
      id="blessings"
      className="scroll-reveal mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-24"
    >
      {/* Compact Header */}
      <div className="text-center">
        <p className="font-indian text-base sm:text-lg text-[#8F1426]">
          दीपदान एवं आशीर्वाद
        </p>
        <h2 className="mt-0.5 font-editorial text-2xl sm:text-5xl text-[#3A2508]">
          Celebrate With Us
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs sm:text-base text-[#5E3C06]/80">
          Light a Diya, request a Sangeet song, or cast your fun wedding vote.
        </p>
      </div>

      {/* Compact Mobile Tab Bar (hidden on desktop where all cards show cleanly) */}
      <div className="mt-6 flex lg:hidden items-center justify-center">
        <div className="inline-flex rounded-full border border-[#C9921A]/40 bg-[#FFFDF7]/90 p-1 shadow-xs">
          {[
            { id: 'wishes', label: '🪔 Blessings' },
            { id: 'sangeet', label: '🎶 Sangeet' },
            { id: 'polls', label: '🎉 Polls' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-all ${
                mobileTab === tab.id
                  ? 'bg-[#6B0F1A] text-[#FFF8E7] shadow-sm'
                  : 'text-[#6E4909]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= 1. LIGHT A DIYA & BLESSINGS WALL ================= */}
      <div
        className={`mt-6 sm:mt-10 grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start ${
          mobileTab === 'wishes' ? 'grid' : 'hidden lg:grid'
        }`}
      >
        {/* Compact Diya Composer */}
        <form
          onSubmit={handlePostWish}
          className="lg:col-span-5 rounded-3xl border border-[#C9921A]/35 bg-[#FFFDF7]/92 p-4 sm:p-7 shadow-[0_14px_40px_rgba(110,73,9,0.08)] space-y-3.5 sm:space-y-4"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                diyaLit
                  ? 'border-[#D4AF37] bg-[#FFF4C2] shadow-[0_0_24px_rgba(245,180,42,0.75)] scale-110'
                  : 'border-[#C9921A]/40 bg-[#FAF2E1]'
              }`}
            >
              <span className="text-xl" role="img" aria-label="Diya">
                🪔
              </span>
            </div>
            <div className="text-left">
              <p className="font-editorial text-base sm:text-lg font-semibold text-[#3A2508] leading-tight">
                Light a Diya for {COUPLE.groom} &amp; {COUPLE.bride}
              </p>
              <p className="text-[11px] text-[#8C5E0A]">
                Showers petals &amp; adds your wish below
              </p>
            </div>
          </div>

          <input
            type="text"
            required
            maxLength={50}
            value={wishName}
            onChange={(e) => setWishName(e.target.value)}
            placeholder="Your Name (e.g., Priya & Arjun)"
            className="w-full rounded-xl border border-[#C9921A]/35 bg-[#FAF2E1]/50 px-3.5 py-2 text-xs sm:text-sm text-[#3A2508] placeholder:text-[#6E4909]/45 focus:border-[#6B0F1A] focus:outline-none"
          />

          <div className="flex flex-wrap gap-1.5">
            {["Bride's Side", "Groom's Side", 'Friend', 'Family'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setWishSide(tag)}
                className={`rounded-full px-3 py-1 text-[11px] transition-all ${
                  wishSide === tag
                    ? 'bg-[#6B0F1A] text-[#FFF8E7]'
                    : 'border border-[#C9921A]/35 text-[#6E4909]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <textarea
            required
            rows={2}
            maxLength={240}
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
            placeholder="Write a heartfelt blessing..."
            className="w-full rounded-xl border border-[#C9921A]/35 bg-[#FAF2E1]/50 px-3.5 py-2 text-xs sm:text-sm text-[#3A2508] placeholder:text-[#6E4909]/45 focus:border-[#6B0F1A] focus:outline-none resize-none"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-[#6B0F1A] py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#FFF8E7] shadow-md transition-all active:scale-95 hover:bg-[#8F1426]"
          >
            🪔 Light Diya &amp; Send Wish
          </button>

          {cooldownMsg && (
            <p className="text-center text-[11px] text-[#9E6E14]">{cooldownMsg}</p>
          )}

          {diyaLit && (
            <p className="text-center text-[11px] font-medium text-[#8F1426]">
              ✦ Your Diya is glowing on the wall!
            </p>
          )}
        </form>

        {/* Compact Wall of Wishes */}
        <div className="lg:col-span-7 space-y-2.5 sm:space-y-3.5 max-h-[340px] lg:max-h-none overflow-y-auto pr-0.5">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl sm:rounded-3xl border border-[#C9921A]/30 bg-[#FFFDF7]/85 px-4 py-3.5 sm:p-5 transition-all hover:border-[#C9921A]/65"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-editorial text-sm sm:text-base font-semibold text-[#3A2508]">
                    {w.name}
                  </h3>
                  <span className="text-[9px] tracking-[0.16em] uppercase text-[#9E6E14]">
                    • {w.side}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleHeartWish(w.id)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C9921A]/35 bg-[#FAF2E1]/75 px-2.5 py-1 text-[11px] font-medium text-[#8F1426] active:scale-90"
                  title="Send Aashirwad"
                >
                  <span>🙏</span>
                  <span>{w.hearts}</span>
                </button>
              </div>
              <p className="mt-1.5 font-editorial italic text-xs sm:text-sm leading-relaxed text-[#5E3C06]/90">
                “{w.message}”
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 2. SANGEET JUKEBOX + TEAM BRIDE/GROOM POLLS ================= */}
      <div className="mt-6 lg:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Sangeet Song Request Jukebox */}
        <div
          className={`rounded-3xl border border-[#C9921A]/35 bg-[#FFFDF7]/90 p-4 sm:p-7 shadow-[0_14px_40px_rgba(110,73,9,0.07)] ${
            mobileTab === 'sangeet' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-baseline justify-between">
            <h3 className="font-editorial text-xl sm:text-2xl text-[#3A2508]">
              Sangeet Jukebox
            </h3>
            <span className="font-indian text-sm text-[#8F1426]">संगीत फरमाइश</span>
          </div>

          <form onSubmit={handleAddSong} className="mt-3.5 flex gap-2">
            <input
              type="text"
              required
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              placeholder="Request a dance song..."
              className="flex-1 min-w-0 rounded-full border border-[#C9921A]/35 bg-[#FAF2E1]/50 px-3.5 py-2 text-xs text-[#3A2508] placeholder:text-[#6E4909]/45 focus:border-[#6B0F1A] focus:outline-none"
            />
            <input
              type="text"
              value={songBy}
              onChange={(e) => setSongBy(e.target.value)}
              placeholder="Name"
              className="hidden sm:block w-24 rounded-full border border-[#C9921A]/35 bg-[#FAF2E1]/50 px-3 py-2 text-xs text-[#3A2508] placeholder:text-[#6E4909]/45 focus:border-[#6B0F1A] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#6B0F1A] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#FFF8E7] hover:bg-[#8F1426]"
            >
              Add
            </button>
          </form>

          <div className="mt-3.5 space-y-2">
            {songs.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#C9921A]/25 bg-[#FAF2E1]/45 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-semibold text-[#3A2508]">
                    {s.title}
                  </p>
                  <p className="text-[10px] text-[#8C5E0A]">by {s.by}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleVoteSong(s.id)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                    votedSongs[s.id]
                      ? 'bg-[#6B0F1A] text-[#FFF8E7]'
                      : 'border border-[#C9921A]/40 bg-[#FFFDF7] text-[#6B0F1A]'
                  }`}
                >
                  🔥 {s.votes}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Interactive Couple Polls */}
        <div
          className={`rounded-3xl border border-[#C9921A]/35 bg-[#FFFDF7]/90 p-4 sm:p-7 shadow-[0_14px_40px_rgba(110,73,9,0.07)] flex-col justify-between ${
            mobileTab === 'polls' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="font-editorial text-xl sm:text-2xl text-[#3A2508]">
                Pick Your Side
              </h3>
              <span className="font-indian text-sm text-[#8F1426]">मज़ेदार सवाल</span>
            </div>

            <div className="mt-4 space-y-4">
              {POLLS.map((poll) => {
                const chosen = pollVotes[poll.id];
                const total = poll.options.reduce(
                  (sum, o) => sum + o.baseVotes + (chosen === o.id ? 1 : 0),
                  0
                );

                return (
                  <div key={poll.id} className="space-y-2">
                    <p className="font-editorial text-sm sm:text-base font-semibold text-[#3A2508]">
                      {poll.question}
                    </p>
                    {poll.options.map((opt) => {
                      const count = opt.baseVotes + (chosen === opt.id ? 1 : 0);
                      const pct = Math.round((count / total) * 100);
                      const isPicked = chosen === opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleVotePoll(poll.id, opt.id)}
                          className={`relative w-full overflow-hidden rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                            isPicked
                              ? 'border-[#6B0F1A] text-[#6B0F1A]'
                              : 'border-[#C9921A]/35 text-[#5E3C06]'
                          }`}
                        >
                          {chosen && (
                            <span
                              style={{ width: `${pct}%` }}
                              className={`pointer-events-none absolute inset-y-0 left-0 transition-all duration-700 ${
                                isPicked ? 'bg-[#6B0F1A]/15' : 'bg-[#C9921A]/15'
                              }`}
                            />
                          )}
                          <span className="relative z-10 flex items-center justify-between">
                            <span>{opt.label}</span>
                            {chosen && <span className="font-semibold">{pct}%</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#C9921A]/20 flex items-center justify-between">
            <span className="text-[11px] text-[#8C5E0A]">Send love &amp; joy!</span>
            <button
              type="button"
              onClick={triggerPetalShower}
              className="rounded-full border border-[#C9921A]/50 bg-[#FAF2E1] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#8F1426]"
            >
              🌸 Shower Petals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
