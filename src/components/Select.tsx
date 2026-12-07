"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { popupClass, triggerClass } from "./fieldStyles";
import { useDismiss } from "./useDismiss";

export type SelectGroup = {
  label: string;
  options: { value: string; label: string }[];
};

type SelectProps = {
  name: string;
  labelId: string;
  value: string;
  onChange: (value: string) => void;
  groups: SelectGroup[];
  placeholder: string;
  required?: boolean;
};

function Chevron({ open }: { open: boolean }) {
  return (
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
  );
}

export default function Select({
  name,
  labelId,
  value,
  onChange,
  groups,
  placeholder,
  required,
}: SelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const flat = groups.flatMap((group) => group.options);
  const offsets = groups.map((_, g) =>
    groups.slice(0, g).reduce((sum, group) => sum + group.options.length, 0),
  );
  const selected = flat.find((option) => option.value === value);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const openList = () => {
    setHighlight(
      Math.max(
        0,
        flat.findIndex((o) => o.value === value),
      ),
    );
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${highlight}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, highlight]);

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return openList();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setHighlight((i) => (i + step + flat.length) % flat.length);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      choose(flat[highlight].value);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
        className={`${triggerClass} ${open ? "border-ink" : ""}`}
      >
        <span className={selected ? "" : "text-ink/35"}>
          {selected ? selected.label : placeholder}
        </span>
        <Chevron open={open} />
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
          <motion.ul
            key="list"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            id={listId}
            ref={listRef}
            role="listbox"
            aria-labelledby={labelId}
            className={`${popupClass} max-h-72 w-full overflow-y-auto py-1`}
          >
            {groups.map((group, groupIndex) => (
              <li key={group.label} role="presentation">
                <p className="px-3 pb-1 pt-3 text-[9px] uppercase tracking-[0.14em] text-ink/45">
                  {group.label}
                </p>
                <ul role="group" aria-label={group.label}>
                  {group.options.map((option, optionIndex) => {
                    const i = offsets[groupIndex] + optionIndex;
                    const isSelected = option.value === value;
                    return (
                      <li
                        key={option.value}
                        role="option"
                        aria-selected={isSelected}
                        data-index={i}
                        onMouseEnter={() => setHighlight(i)}
                        onClick={() => choose(option.value)}
                        className={`flex cursor-pointer items-center justify-between px-3 py-2.5 text-xs ${
                          i === highlight ? "bg-ink/[0.06]" : ""
                        }`}
                      >
                        {option.label}
                        {isSelected ? (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 12 12"
                            className="size-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path d="m2.5 6.25 2.5 2.5 4.5-5" />
                          </svg>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
