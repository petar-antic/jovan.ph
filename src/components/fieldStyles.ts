export const labelClass =
  "block text-[9px] uppercase tracking-[0.14em] text-ink/70";

export const fieldClass =
  "mt-1.5 h-10 w-full border border-ink/15 bg-transparent px-3 text-xs outline-none transition-colors placeholder:text-ink/35 focus:border-ink";

/** Same look as an input, but laid out as a button that opens a popup. */
export const triggerClass = `${fieldClass} flex items-center justify-between gap-3 text-left`;

export const popupClass =
  "absolute left-0 z-30 mt-1 border border-ink bg-background shadow-[0_12px_32px_rgba(20,20,20,0.12)]";
