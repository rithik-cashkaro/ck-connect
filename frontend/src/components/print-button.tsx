"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-white px-4 text-[15px] font-semibold text-ink hover:border-brand hover:text-brand"
    >
      Print or save as PDF
    </button>
  );
}
