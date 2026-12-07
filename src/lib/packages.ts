import type { Locale, MessageKey } from "@/i18n/messages";

/**
 * NOTE: prices are sample values (EUR) — replace with the real ones.
 * Keep the same price for a package in `sr` and `en`.
 */
export type Pkg = { name: string; desc: string; price: number };

export const formatPrice = (price: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "sr" ? "sr-Latn" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);

export const collections: {
  id: string;
  titleKey: MessageKey;
  src: string;
  blurb: Record<Locale, string>;
  packages: Record<Locale, Pkg[]>;
}[] = [
  {
    id: "serviceWeddings",
    titleKey: "serviceWeddings",
    src: "/photos/JovanPh-152.JPG",
    blurb: {
      sr: "Od jutarnjih priprema do prvog plesa — priča vašeg dana, ispričana iskreno.",
      en: "From morning preparations to the first dance — the story of your day, told honestly.",
    },
    packages: {
      sr: [
        {
          name: "Ceremonija",
          desc: "Do 4 sata · 300+ obrađenih fotografija · online galerija",
          price: 350,
        },
        {
          name: "Ceo dan",
          desc: "Do 10 sati · 700+ obrađenih fotografija · online galerija · foto-album",
          price: 700,
        },
        {
          name: "Premium",
          desc: "Ceo dan + drugi fotograf · 900+ fotografija · foto-knjiga i pripremni susret",
          price: 1200,
        },
      ],
      en: [
        {
          name: "Ceremony",
          desc: "Up to 4 hours · 300+ edited photos · online gallery",
          price: 350,
        },
        {
          name: "Full day",
          desc: "Up to 10 hours · 700+ edited photos · online gallery · photo album",
          price: 700,
        },
        {
          name: "Premium",
          desc: "Full day + second photographer · 900+ photos · photo book and planning meeting",
          price: 1200,
        },
      ],
    },
  },
  {
    id: "serviceDebut",
    titleKey: "serviceDebut",
    src: "/photos/JovanPh-155.JPG",
    blurb: {
      sr: "Večer koju pamtite: portreti, plesni podijum i ludi trenuci sa gostima.",
      en: "An evening to remember: portraits, the dance floor and wild moments with your guests.",
    },
    packages: {
      sr: [
        {
          name: "Večernji paket",
          desc: "Do 3 sata · 200+ obrađenih fotografija · online galerija",
          price: 150,
        },
        {
          name: "Portreti i žurka",
          desc: "Do 5 sati · 350+ fotografija · portret sesija pre događaja",
          price: 250,
        },
      ],
      en: [
        {
          name: "Evening package",
          desc: "Up to 3 hours · 200+ edited photos · online gallery",
          price: 150,
        },
        {
          name: "Portraits and party",
          desc: "Up to 5 hours · 350+ photos · portrait session before the event",
          price: 250,
        },
      ],
    },
  },
  {
    id: "serviceFirstBirthdays",
    titleKey: "serviceFirstBirthdays",
    src: "/photos/JovanPh-115.JPG",
    blurb: {
      sr: "Prve svećice i porodični trenuci, bez poziranja i bez žurbe.",
      en: "First candles and family moments, with no posing and no rush.",
    },
    packages: {
      sr: [
        {
          name: "Mini",
          desc: "Do 1,5 sat · 120+ obrađenih fotografija · online galerija",
          price: 90,
        },
        {
          name: "Standard",
          desc: "Do 3 sata · 250+ fotografija · porodični portreti",
          price: 160,
        },
        {
          name: "Porodični album",
          desc: "Standard + 20 štampanih fotografija u kutiji",
          price: 220,
        },
      ],
      en: [
        {
          name: "Mini",
          desc: "Up to 1.5 hours · 120+ edited photos · online gallery",
          price: 90,
        },
        {
          name: "Standard",
          desc: "Up to 3 hours · 250+ photos · family portraits",
          price: 160,
        },
        {
          name: "Family album",
          desc: "Standard + 20 printed photos in a box",
          price: 220,
        },
      ],
    },
  },
  {
    id: "serviceCorporate",
    titleKey: "serviceCorporate",
    src: "/photos/JovanPh-124.jpg",
    blurb: {
      sr: "Konferencije, žurke i team building — profesionalno, diskretno, na vreme.",
      en: "Conferences, parties and team building — professional, discreet, on time.",
    },
    packages: {
      sr: [
        {
          name: "Pokrivanje događaja",
          desc: "Do 3 sata · 150+ obrađenih fotografija · isporuka za 5 dana",
          price: 200,
        },
        {
          name: "Poludnevni",
          desc: "Do 5 sati · 250+ fotografija · brza selekcija za društvene mreže",
          price: 320,
        },
        {
          name: "Celodnevni",
          desc: "Do 9 sati · 500+ fotografija · brza selekcija i portreti tima",
          price: 520,
        },
      ],
      en: [
        {
          name: "Event coverage",
          desc: "Up to 3 hours · 150+ edited photos · delivery within 5 days",
          price: 200,
        },
        {
          name: "Half day",
          desc: "Up to 5 hours · 250+ photos · quick selection for social media",
          price: 320,
        },
        {
          name: "Full day",
          desc: "Up to 9 hours · 500+ photos · quick selection and team portraits",
          price: 520,
        },
      ],
    },
  },
];

/** Stable id for a package: `<collectionId>:<index>` (index is the same in every locale). */
export const packageId = (collectionId: string, index: number) =>
  `${collectionId}:${index}`;
