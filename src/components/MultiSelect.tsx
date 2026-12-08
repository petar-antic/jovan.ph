"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { popupClass, triggerClass } from "./fieldStyles";
import { useDismiss } from "./useDismiss";

export type MultiOption = { value: string; label: string; hint?: string };

type MultiSelectProps = {
  name: string;
  labelId: string;
  values: string[];
  onChange: (values: string[]) => void;
  options: MultiOption[];
  placeholder: string;
};

export default function MultiSelect({
  name,
  labelId,
  values,
  onChange,
  options,
  placeholder,
}: MultiSelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${highlight}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, highlight]);

  const toggle = (value: string) =>
    onChange(
      values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value],
    );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setHighlight((i) => (i + step + options.length) % options.length);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      toggle(options[highlight].value);
    }
  };

  const labels = options
    .filter((option) => values.includes(option.value))
    .map((option) => option.label);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKeyDown}
        className={`${triggerClass} ${open ? "border-ink" : ""}`}
      >
        <span className={`truncate ${labels.length ? "" : "text-ink/35"}`}>
          {labels.length ? labels.join(", ") : placeholder}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`size-3 shrink-0 text-ink transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2 4.25 6 8l4-3.75" />
        </svg>
      </button>

      {values.map((value) => (
        <input key={value} type="hidden" name={name} value={value} />
      ))}

      <AnimatePresence>
        {open ? (
          <motion.ul
            key="list"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            id={listId}
            ref={listRef}
            role="listbox"
            aria-multiselectable="true"
            aria-labelledby={labelId}
            className={`${popupClass} w-full py-1`}
          >
            {options.map((option, i) => {
              const checked = values.includes(option.value);
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={checked}
                  data-index={i}
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => toggle(option.value)}
                  className={`flex cursor-pointer items-center gap-3 px-3 py-2.5 text-xs ${
                    i === highlight ? "bg-ink/[0.06]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-3.5 shrink-0 items-center justify-center border transition-colors ${
                      checked
                        ? "border-ink bg-ink text-background"
                        : "border-ink/30"
                    }`}
                  >
                    {checked ? (
                      <svg
                        viewBox="0 0 12 12"
                        className="size-2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="m2.5 6.25 2.5 2.5 4.5-5" />
                      </svg>
                    ) : null}
                  </span>
                  <span className="flex-1">{option.label}</span>
                  {option.hint ? (
                    <span className="text-ink/55">{option.hint}</span>
                  ) : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
