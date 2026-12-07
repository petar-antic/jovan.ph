"use client";

import Image from "next/image";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { InfiniteSlider } from "@/components/ui/InfiniteSlider";
import { useLanguage } from "@/i18n/LanguageProvider";

type Slide =
  | {
      type: "image";
      src: string;
      altKey: "sliderAlt1" | "sliderAlt2" | "sliderAlt3";
      height: string;
    }
  | { type: "placeholder"; height: string; dimensions: string };

const leftSlides: Slide[] = [
  {
    type: "image",
    src: "/photos/JovanPh-45.jpg",
    altKey: "sliderAlt1",
    height: "h-72 md:h-[28rem]",
  },
  {
    type: "placeholder",
    height: "h-44 md:h-64",
    dimensions: "1200 × 800",
  },
  {
    type: "image",
    src: "/photos/JovanPh-737.jpg",
    altKey: "sliderAlt2",
    height: "h-52 md:h-72",
  },
  {
    type: "placeholder",
    height: "h-64 md:h-80",
    dimensions: "1080 × 1350",
  },
];

const rightSlides: Slide[] = [
  {
    type: "placeholder",
    height: "h-40 md:h-56",
    dimensions: "1600 × 900",
  },
  {
    type: "image",
    src: "/photos/JovanPh-509.jpg",
    altKey: "sliderAlt3",
    height: "h-64 md:h-96",
  },
  {
    type: "placeholder",
    height: "h-56 md:h-72",
    dimensions: "1200 × 1600",
  },
  {
    type: "placeholder",
    height: "h-44 md:h-64",
    dimensions: "1200 × 800",
  },
];

function SlideCard({ slide, alt }: { slide: Slide; alt?: string }) {
  return (
    <div
      className={`relative w-[42vw] overflow-hidden bg-ink md:w-[31vw] lg:w-[32vw] ${slide.height}`}
    >
      {slide.type === "image" ? (
        <Image
          src={slide.src}
          alt={alt ?? ""}
          fill
          sizes="(max-width: 768px) 42vw, 320px"
          className="object-cover"
        />
      ) : (
        <ImagePlaceholder
          dimensions={slide.dimensions}
          className="h-full w-full"
        />
      )}
    </div>
  );
}

export default function HeroImageSlider() {
  const { t } = useLanguage();

  return (
    <div className="relative flex h-full w-full justify-center gap-3 overflow-hidden bg-background px-3 md:gap-5 md:px-8">
      <InfiniteSlider
        direction="vertical"
        speed={35}
        speedOnHover={12}
        gap={12}
        className="h-full md:[&>div]:gap-5"
      >
        {leftSlides.map((slide, index) => (
          <SlideCard
            key={`left-${index}`}
            slide={slide}
            alt={slide.type === "image" ? t(slide.altKey) : undefined}
          />
        ))}
      </InfiniteSlider>

      <InfiniteSlider
        direction="vertical"
        reverse
        speed={30}
        speedOnHover={10}
        gap={12}
        className="h-full md:[&>div]:gap-5"
      >
        {rightSlides.map((slide, index) => (
          <SlideCard
            key={`right-${index}`}
            slide={slide}
            alt={slide.type === "image" ? t(slide.altKey) : undefined}
          />
        ))}
      </InfiniteSlider>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background to-transparent md:h-28" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent md:h-28" />
    </div>
  );
}
