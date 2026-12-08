"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useLanguage } from "@/i18n/LanguageProvider";

type HeroProps = {
  header: React.ReactNode;
};

function BlackFrame({
  className,
  image,
  delay = 0,
}: {
  className?: string;
  image?: { src: string; alt: string };
  delay?: number;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden bg-ink ${className ?? ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      ) : null}
    </motion.div>
  );
}

export default function Hero({ header }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-hidden bg-background text-ink">
      {header}

      <div className="relative px-5 pb-8 pt-[calc(4.5rem+90px)] md:px-8 md:pb-24 md:pt-[calc(5rem+100px)] lg:px-10">
        <motion.h1
          className="w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-2.5rem)/2)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src="/jovanph-logo-black.svg"
            alt="jovan.ph"
            width={535}
            height={146}
            priority
            className="h-auto w-full"
          />
        </motion.h1>

        <div className="relative mt-0 grid grid-cols-1 items-stretch gap-6 md:mt-0 md:grid-cols-2 md:gap-8 lg:gap-10">
          <BlackFrame
            delay={0}
            className="aspect-[3/5] w-full"
            image={{
              src: "/photos/JovanPh-44.JPG",
              alt: t("heroImageAlt1"),
            }}
          />

          <div className="flex h-full flex-col gap-5 md:gap-6 md:pt-24 lg:pt-32">
            <BlackFrame
              delay={0.25}
              className="min-h-[18rem] w-full flex-1 md:min-h-0"
              image={{
                src: "/photos/JovanPh-315.JPG",
                alt: t("heroImageAlt2"),
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
