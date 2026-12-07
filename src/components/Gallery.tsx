"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { galleryPhotos } from "@/lib/photos";

type GalleryProps = {
  title: string;
  startSrc?: string;
  onClose: () => void;
};

export default function Gallery({ title, startSrc, onClose }: GalleryProps) {
  const { t } = useLanguage();
  const photos = galleryPhotos;
  const [active, setActive] = useState<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((i) =>
        i === null ? i : (i + dir + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (active !== null) setActive(null);
        else onClose();
      } else if (active !== null && e.key === "ArrowRight") step(1);
      else if (active !== null && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onClose, step]);

  // Put the service's cover photo first.
  const ordered = startSrc
    ? [startSrc, ...photos.filter((p) => p !== startSrc)]
    : photos;

  const btn =
    "absolute z-10 flex size-11 items-center justify-center bg-background/90 text-ink transition-opacity hover:opacity-80";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] overflow-y-auto bg-background text-ink"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between bg-background/95 px-5 py-4 backdrop-blur md:px-8 lg:px-10">
        <p className="text-sm font-medium uppercase tracking-[0.14em]">
          {title}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("galleryClose")}
          className="text-2xl leading-none transition-opacity hover:opacity-60"
        >
          ✕
        </button>
      </div>

      <div className="columns-2 gap-2 px-5 pb-10 md:columns-3 md:px-8 lg:columns-4 lg:gap-3 lg:px-10">
        {ordered.map((src) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(photos.indexOf(src))}
            className="group mb-2 block w-full overflow-hidden bg-ink lg:mb-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={title}
              loading="lazy"
              className="block h-auto w-full transition-transform duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null ? (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] bg-ink/95"
            onClick={() => setActive(null)}
          >
            <Image
              src={photos[active]}
              alt={title}
              fill
              sizes="100vw"
              className="object-contain p-4 md:p-12"
              priority
            />
            <button
              type="button"
              aria-label={t("galleryClose")}
              onClick={() => setActive(null)}
              className={`${btn} right-4 top-4`}
            >
              ✕
            </button>
            <button
              type="button"
              aria-label={t("galleryPrev")}
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className={`${btn} left-4 top-1/2 -translate-y-1/2`}
            >
              ←
            </button>
            <button
              type="button"
              aria-label={t("galleryNext")}
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className={`${btn} right-4 top-1/2 -translate-y-1/2`}
            >
              →
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
