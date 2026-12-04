'use client';

export function Hero3DFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#090f22] via-[#050811] to-[#0d1128] p-8"
      aria-label="AG geometric digital identity emblem"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.16),transparent_62%)]" />

      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <div className="absolute inset-0 rounded-full border border-cyan-400/25 shadow-[0_0_50px_rgba(34,211,238,0.12)]" />
        <div className="absolute inset-4 rotate-12 rounded-full border border-blue-500/30 border-dashed" />
        <div className="absolute inset-9 -rotate-12 rounded-full border border-violet-500/30" />

        <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-cyan-300/30 bg-slate-950/80 shadow-[0_0_40px_rgba(59,130,246,0.22)] backdrop-blur-xl">
          <span className="bg-gradient-to-br from-white via-cyan-200 to-blue-400 bg-clip-text font-display text-5xl font-bold tracking-tight text-transparent">
            AG
          </span>
        </div>

        <span className="absolute top-3 right-10 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
        <span className="absolute bottom-6 left-7 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_#8b5cf6]" />
        <span className="absolute top-1/2 -left-1 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_#3b82f6]" />
      </div>
    </div>
  );
}
