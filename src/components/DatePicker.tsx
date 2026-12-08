"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { popupClass, triggerClass } from "./fieldStyles";
import { useDismiss } from "./useDismiss";

type DatePickerProps = {
  name: string;
  labelId: string;
  locale: string;
  placeholder: string;
  prevLabel: string;
  nextLabel: string;
  required?: boolean;
  onChange?: (value: string) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (y: number, m: number, d: number) =>
  `${y}-${pad(m + 1)}-${pad(d)}`;

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d={dir === "left" ? "M7.75 2 4 6l3.75 4" : "M4.25 2 8 6l-3.75 4"} />
    </svg>
  );
}

export default function DatePicker({
  name,
  labelId,
  locale,
  placeholder,
  prevLabel,
  nextLabel,
  required,
  onChange,
}: DatePickerProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [value, setValue] = useState(""); // YYYY-MM-DD
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const monthLabel = useMemo(() => {
    const text = new Intl.DateTimeFormat(locale, {
      month: "long",
      year: "numeric",
    }).format(new Date(view.year, view.month, 1));
    return text.charAt(0).toUpperCase() + text.slice(1);
  }, [locale, view]);

  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) =>
        new Intl.DateTimeFormat(locale, { weekday: "short" })
          // 2024-01-01 is a Monday
          .format(new Date(2024, 0, 1 + i))
          .slice(0, 3),
      ),
    [locale],
  );

  const displayValue = useMemo(() => {
    if (!value) return "";
    const [y, m, d] = value.split("-").map(Number);
    return new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(y, m - 1, d));
  }, [value, locale]);

  const firstWeekday = (new Date(view.year, view.month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const cells = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const shiftMonth = (delta: number) =>
    setView(({ year, month }) => {
      const next = new Date(year, month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const atCurrentMonth =
    view.year === today.getFullYear() && view.month === today.getMonth();

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={labelId}
        onClick={() => setOpen((v) => !v)}
        className={`${triggerClass} ${open ? "border-ink" : ""}`}
      >
        <span className={value ? "" : "text-ink/35"}>
          {displayValue || placeholder}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5 shrink-0 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          <rect x="2" y="3" width="12" height="11" />
          <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" />
        </svg>
      </button>

      {/* Mirrors the value into the form and drives native "required" validation. */}
      <input
        name={name}
        value={value}
        required={required}
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full opacity-0"
      />

      <AnimatePresence>
        {open ? (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="dialog"
            aria-labelledby={labelId}
            className={`${popupClass} w-72 max-w-[calc(100vw-3rem)] p-4`}
          >
            <div className="flex items-center justify-between pb-3">
              <button
                type="button"
                aria-label={prevLabel}
                disabled={atCurrentMonth}
                onClick={() => shiftMonth(-1)}
                className="flex size-8 items-center justify-center transition-colors hover:bg-ink/[0.06] disabled:opacity-25 disabled:hover:bg-transparent"
              >
                <Arrow dir="left" />
              </button>
              <p
                className="text-xs font-medium tracking-[-0.01em]"
                aria-live="polite"
              >
                {monthLabel}
              </p>
              <button
                type="button"
                aria-label={nextLabel}
                onClick={() => shiftMonth(1)}
                className="flex size-8 items-center justify-center transition-colors hover:bg-ink/[0.06]"
              >
                <Arrow dir="right" />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-[9px] uppercase tracking-[0.08em] text-ink/45">
              {weekdays.map((day) => (
                <span key={day} className="py-2">
                  {day}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-0.5 text-center text-xs">
              {cells.map((day, i) => {
                if (day === null) return <span key={`blank-${i}`} />;
                const iso = toIso(view.year, view.month, day);
                const isPast = new Date(view.year, view.month, day) < today;
                const isSelected = iso === value;
                const isToday =
                  iso ===
                  toIso(today.getFullYear(), today.getMonth(), today.getDate());
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={isPast}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setValue(iso);
                      onChange?.(iso);
                      setOpen(false);
                    }}
                    className={`mx-auto flex size-9 items-center justify-center tabular-nums transition-colors disabled:text-ink/20 ${
                      isSelected
                        ? "bg-ink text-background"
                        : "hover:bg-ink/[0.06] disabled:hover:bg-transparent"
                    } ${isToday && !isSelected ? "border border-ink/30" : ""}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
