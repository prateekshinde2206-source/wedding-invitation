'use client';

export default function GlobalError({ reset }) {
  return (
    <div
      style={{
        background:
          'radial-gradient(circle at center, #FFFDF6 0%, #FAF2E1 58%, #F2E3C4 100%)',
      }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-[#3A2508]"
    >
      <p className="font-indian text-2xl text-[#8F1426]">शुभ विवाह</p>
      <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold">
        Something briefly paused
      </h2>
      <p className="mt-2 max-w-sm text-sm text-[#5E3C06]/80">
        Please tap below to reload the celebration smoothly.
      </p>
      <button
        type="button"
        onClick={() => reset?.()}
        className="mt-6 rounded-full bg-[#6B0F1A] px-6 py-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#FFF8E7] hover:bg-[#8F1426]"
      >
        Reload Invitation
      </button>
    </div>
  );
}
