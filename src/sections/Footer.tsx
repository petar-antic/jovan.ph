"use client";

import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { MessageKey } from "@/i18n/messages";

const footerLinkKeys: { href: string; labelKey: MessageKey }[] = [
  { href: "#packages", labelKey: "packagesLabel" },
  { href: "#services", labelKey: "footerStories" },
  { href: "#services", labelKey: "footerCollections" },
  { href: "#contact", labelKey: "contact" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative flex min-h-[82vh] flex-col overflow-hidden border-t border-background/10 bg-ink px-5 pt-20 text-background md:px-[26px] md:pt-24">
      <Reveal className="flex items-start justify-between gap-10">
        <nav className="flex flex-col gap-3">
          {footerLinkKeys.map((link) => (
            <a
              key={link.labelKey}
              href={link.href}
              className="text-2xl font-normal uppercase tracking-[-0.035em] transition-opacity hover:opacity-50 md:text-3xl"
            >
              {t(link.labelKey)}
            </a>
          ))}
        </nav>

        <div className="hidden text-right text-xs uppercase tracking-[0.1em] text-background/55 md:block">
          <p>{t("contactNumberLabel")}</p>
          <a
            href="tel:+381601234567"
            className="mt-2 block text-xl font-light normal-case tracking-[-0.03em] text-background transition-opacity hover:opacity-50 md:text-2xl"
          >
            +381 60 123 4567
          </a>
        </div>
      </Reveal>

      <div className="mt-auto flex flex-col gap-5 pt-16 text-[8px] uppercase tracking-[0.08em] text-background/35 md:flex-row md:items-center md:justify-center">
        <div className="flex items-center gap-5 text-background/55">
          <a href="#" aria-label="Instagram">
            <FaInstagram className="size-5" />
          </a>
          <a href="#" aria-label="LinkedIn">
            <FaLinkedinIn className="size-5" />
          </a>
          <a href="#" aria-label="TikTok">
            <SiTiktok className="size-5" />
          </a>
        </div>
      </div>

      <div className="-mx-5 mt-8 overflow-hidden md:-mx-[26px]">
        <div className="flex w-max animate-footer-marquee will-change-transform hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <p
              key={copy}
              aria-hidden={copy === 1}
              className="translate-y-[0.16em] whitespace-nowrap pr-[0.35em] text-[clamp(6.5rem,23vw,21rem)] font-black uppercase leading-[0.7] tracking-[-0.09em]"
            >
              DNC Weddings
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
