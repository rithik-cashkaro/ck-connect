/** Decorative hero composition: a payment card, the in-app offer and partner events. CSS only. */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[440px] w-full max-w-[460px] select-none sm:h-[480px]">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-brand blur-[90px]" />

      {/* Payment card */}
      <div className="absolute left-2 top-14 animate-float sm:left-6">
        <div className="pay-card flex h-48 w-80 -rotate-[9deg] flex-col justify-between rounded-3xl p-6 text-white">
          <div className="flex items-start justify-between">
            <span className="h-9 w-12 rounded-lg bg-gradient-to-br from-amber to-[#ff8a00] shadow-inner" />
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/80">Connect</span>
          </div>
          <div>
            <p className="font-mono text-lg tracking-[0.3em] text-white/90">•••• •••• •••• 2026</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-white/60">Your user · Approved</p>
          </div>
        </div>
      </div>

      {/* In-app offer */}
      <div className="absolute bottom-10 right-0 w-64 animate-float-slow sm:right-2">
        <div className="rounded-3xl bg-white p-5 text-ink shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Inside your app</p>
          <p className="mt-2 font-display text-xl font-bold leading-tight">3 cards match your profile</p>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-full rounded-full bg-brand-100" />
            <div className="h-2.5 w-2/3 rounded-full bg-brand-50" />
          </div>
          <div className="mt-4 rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white">Check eligibility</div>
        </div>
      </div>

      {/* Event chips */}
      <div className="glass absolute right-2 top-0 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-white">
        <span className="h-2 w-2 rounded-full bg-[#3ddc84] shadow-[0_0_12px_#3ddc84]" />
        application.approved
      </div>
      <div className="glass absolute bottom-0 left-0 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-white">
        <span className="h-2 w-2 rounded-full bg-amber shadow-[0_0_12px_#ffb224]" />
        payout.recorded
      </div>
    </div>
  );
}
