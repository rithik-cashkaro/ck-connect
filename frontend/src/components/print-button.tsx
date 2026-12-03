"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 text-[15px] font-semibold text-white hover:border-white/60 hover:bg-white/10"
    >
      Print or save as PDF
    </button>
  );
}
