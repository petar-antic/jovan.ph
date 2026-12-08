"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useBooking } from "@/booking/BookingProvider";
import { useLanguage } from "@/i18n/LanguageProvider";
import { collections, packageExtras, packageId } from "@/lib/packages";

export default function Packages() {
  const { t, locale } = useLanguage();
  const { selectPackage } = useBooking();
  const [active, setActive] = useState(0);
  const current = collections[active];

  return (
    <section
      id="packages"
      className="bg-background px-5 py-12 text-ink md:px-8 md:py-28 lg:px-10"
    >
      <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-6 md:mb-12">
        <div>
          <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em]">
            <span className="size-1 bg-ink" />
            {t("packagesLabel")}
          </p>
          <h2 className="mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.045em] md:text-5xl">
            {t("packagesTitle")}
          </h2>
        </div>

        <a
          href="#contact"
          className="shrink-0 bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-80 md:px-7 md:text-xs"
        >
          {t("contact")}
        </a>
      </Reveal>

      <div
        role="tablist"
        className="-mx-5 flex overflow-x-auto border-b border-ink/15 px-5 md:mx-0 md:px-0"
      >
        {collections.map((collection, index) => {
          const isActive = index === active;
          return (
            <button
              key={collection.titleKey}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`relative -mb-px mr-7 shrink-0 whitespace-nowrap py-4 text-base tracking-[-0.03em] transition-colors md:mr-10 md:py-5 md:text-2xl ${
                isActive ? "text-ink" : "text-ink/55 hover:text-ink"
              }`}
            >
              <span className="mr-3 text-[10px] uppercase tracking-[0.14em] md:text-[11px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {t(collection.titleKey)}
              {isActive ? (
                <motion.span
                  layoutId="packages-tab-underline"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 36 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6 md:mt-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.6fr] md:gap-10"
          >
            <div className="md:sticky md:top-24 md:self-start">
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-[4/5] bg-ink">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={t(current.titleKey)}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover grayscale"
                />
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/60">
                {current.blurb[locale]}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {current.packages[locale].map((pkg, index) => (
                <button
                  key={pkg.name}
                  type="button"
                  onClick={() => selectPackage(packageId(current.id, index))}
                  className="group flex flex-col gap-4 border border-ink/15 p-5 text-left transition-colors hover:border-ink md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-normal tracking-[-0.035em] md:text-2xl">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">
                        {pkg.desc}
                      </p>
                    </div>
                    <p className="shrink-0 pt-1.5 text-[10px] uppercase tracking-[0.14em] transition-transform group-hover:translate-x-1">
                      {t("packagesSelect")} →
                    </p>
                  </div>

                  <ul className="grid gap-2 border-t border-ink/10 pt-5 text-[13px] leading-relaxed text-ink/75">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className="mt-[0.6em] size-1 shrink-0 bg-ink" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {pkg.note ? (
                    <p className="text-xs leading-relaxed text-ink/55">
                      {pkg.note}
                    </p>
                  ) : null}
                </button>
              ))}

              <p className="mt-2 text-xs leading-relaxed text-ink/60">
                <span className="uppercase tracking-[0.12em] text-ink">
                  {packageExtras[locale].title}
                </span>
                <br />
                {packageExtras[locale].text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
