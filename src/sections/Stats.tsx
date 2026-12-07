"use client";

import Reveal from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { MessageKey } from "@/i18n/messages";

const stats: {
  value: string;
  lineKeys: [MessageKey, MessageKey];
}[] = [
  {
    value: "100+",
    lineKeys: ["statsWeddings1", "statsWeddings2"],
  },
  {
    value: "7+",
    lineKeys: ["statsYears1", "statsYears2"],
  },
  {
    value: "∞",
    lineKeys: ["statsPhotos1", "statsPhotos2"],
  },
];

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="bg-background px-5 py-12 text-ink md:px-8 md:py-16 lg:px-10">
      <div className="grid grid-cols-1 justify-items-center gap-10 md:grid-cols-3 md:gap-8">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.value}
            delay={index * 0.12}
            className="flex items-center justify-center gap-5 md:gap-6"
          >
            <p className="font-display text-[clamp(4.5rem,10vw,7rem)] font-medium leading-none tracking-[-0.04em]">
              {stat.value}
            </p>
            <p className="text-left text-sm leading-[1.35] text-ink/70 md:text-base">
              {stat.lineKeys.map((key) => (
                <span key={key} className="block">
                  {t(key)}
                </span>
              ))}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
