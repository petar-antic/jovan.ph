import type { Locale, MessageKey } from "@/i18n/messages";

/** Prices are in EUR and are the same in `sr` and `en`. */
export type Pkg = {
  name: string;
  /** One-line summary (shown in the booking form). */
  desc: string;
  price: number;
  features: string[];
  /** Optional extra remark shown under the feature list. */
  note?: string;
};

export const formatPrice = (price: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "sr" ? "sr-Latn" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);

/** `price: null` means "price on request". */
export const addOns: {
  id: string;
  label: Record<Locale, string>;
  price: number | null;
}[] = [
  { id: "drone", label: { sr: "Dron", en: "Drone" }, price: 50 },
  {
    id: "photobook",
    label: { sr: "Foto book", en: "Photo book" },
    price: null,
  },
  {
    id: "qr",
    label: {
      sr: "QR kod sa fotografijama na licu mesta",
      en: "On-site QR code with photos",
    },
    price: 50,
  },
];

export const packageExtras: Record<Locale, { title: string; text: string }> = {
  sr: {
    title: "Dodatne opcije za sve pakete",
    text: "Dron, foto book, QR kod sa fotografijama na licu mesta",
  },
  en: {
    title: "Add-ons for all packages",
    text: "Drone, photo book, on-site QR code with photos",
  },
};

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
          name: "Silver",
          desc: "Jedan fotograf · venčanja ispod 200 zvanica",
          price: 250,
          features: [
            "Angažovanje jednog fotografa",
            "Fotografisanje svadbenog dana, uključujući pripreme, običaje, venčanje i proslavu",
            "Foto session mladenaca istog ili zasebnog dana",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 14 dana",
            "Prodaja fotografija gostima po ceni od 300 RSD",
          ],
          note: "Dodatna mogućnost: ukoliko mladenci polaze iz različitih kuća, moguće je angažovanje drugog fotografa za pripremu i običaje uz doplatu od 50 €, kako bi pripreme i svadbeni običaji kod mlade i mladoženje bili istovremeno zabeleženi.",
        },
        {
          name: "Duo",
          desc: "Dva fotografa · venčanja sa više od 200 gostiju",
          price: 400,
          features: [
            "Angažovanje dva fotografa tokom celog svadbenog dana",
            "Fotografisanje svadbenog dana, uključujući pripreme, običaje, venčanje i proslavu",
            "Kratki foto session mladenaca na dan venčanja ili zasebnog dana",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 10 dana",
            "Prodaja fotografija gostima po ceni od 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "1 fotograf + 1 snimatelj · Wedding Spot · USB",
          price: 500,
          features: [
            "Fotografisanje i snimanje celog svadbenog dana",
            "1 fotograf i 1 snimatelj",
            "Kratki foto & video session mladenaca na dan venčanja ili zasebnog dana",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 14 dana",
            "Snimak venčanja u trajanju od približno 3 sata",
            "Wedding Spot – kreativno montirani kratki video sa najlepšim trenucima venčanja",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru mladenaca nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima po ceni od 300 RSD po fotografiji",
            "Materijal na USB flash memoriji u roku od 20 dana (foto + video materijal)",
          ],
        },
        {
          name: "Platinum",
          desc: "2 fotografa + 1 snimatelj · dva sessiona · USB",
          price: 600,
          features: [
            "Fotografisanje i snimanje svadbenog dana",
            "2 fotografa i 1 snimatelj",
            "Kratki foto & video session mladenaca na dan venčanja",
            "Dodatni foto & video session mladenaca zasebnog dana, na prethodno dogovorenoj lokaciji",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 10 dana",
            "Snimak venčanja u trajanju od približno 3 sata",
            "Wedding Spot – kreativno montirani kratki video sa najlepšim trenucima venčanja",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru mladenaca nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima u formatu 13 × 18 cm, po ceni od 300 RSD po fotografiji",
            "Materijal na USB flash memoriji u roku od 20 dana (foto + video materijal)",
          ],
        },
      ],
      en: [
        {
          name: "Silver",
          desc: "One photographer · weddings under 200 guests",
          price: 250,
          features: [
            "One photographer",
            "Coverage of the wedding day, including preparations, traditions, ceremony and celebration",
            "Couple's photo session on the same or a separate day",
            "Photos delivered digitally in high resolution within 14 days",
            "Photo sales to guests at 300 RSD",
          ],
          note: "Optional: if the couple starts the day from different homes, a second photographer can cover the preparations and traditions for an extra 50 €, so both sides are captured at the same time.",
        },
        {
          name: "Duo",
          desc: "Two photographers · weddings with 200+ guests",
          price: 400,
          features: [
            "Two photographers throughout the whole wedding day",
            "Coverage of the wedding day, including preparations, traditions, ceremony and celebration",
            "Short couple's photo session on the wedding day or a separate day",
            "Photos delivered digitally in high resolution within 10 days",
            "Photo sales to guests at 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "1 photographer + 1 videographer · Wedding Spot · USB",
          price: 500,
          features: [
            "Photo and video coverage of the whole wedding day",
            "1 photographer and 1 videographer",
            "Short photo & video session of the couple on the wedding day or a separate day",
            "Photos delivered digitally in high resolution within 14 days",
            "Wedding film of approximately 3 hours",
            "Wedding Spot – a creatively edited short video with the best moments of the wedding",
            "50 gift prints (13 × 18 cm), chosen by the couple after the edited material is delivered",
            "Photo sales to guests at 300 RSD per photo",
            "Material on a USB flash drive within 20 days (photo + video)",
          ],
        },
        {
          name: "Platinum",
          desc: "2 photographers + 1 videographer · two sessions · USB",
          price: 600,
          features: [
            "Photo and video coverage of the wedding day",
            "2 photographers and 1 videographer",
            "Short photo & video session of the couple on the wedding day",
            "Additional photo & video session on a separate day at a pre-agreed location",
            "Photos delivered digitally in high resolution within 10 days",
            "Wedding film of approximately 3 hours",
            "Wedding Spot – a creatively edited short video with the best moments of the wedding",
            "50 gift prints (13 × 18 cm), chosen by the couple after the edited material is delivered",
            "Photo sales to guests in 13 × 18 cm at 300 RSD per photo",
            "Material on a USB flash drive within 20 days (photo + video)",
          ],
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
          name: "Silver",
          desc: "Fotografisanje proslave i krštenja · foto session",
          price: 170,
          features: [
            "Fotografisanje rođendanske proslave",
            "Fotografisanje krštenja, ukoliko je deo proslave",
            "Foto session kod kuće, ispred crkve ili kod dekoracije, uz mogućnost kombinovanja svih navedenih lokacija",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 10 dana",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru roditelja nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima po ceni od 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "Foto + video · montirani snimak i spot · USB",
          price: 300,
          features: [
            "Fotografisanje i snimanje rođendanske proslave",
            "Fotografisanje i snimanje krštenja, ukoliko je deo proslave",
            "Foto & video session kod kuće, ispred crkve ili kod dekoracije, uz mogućnost kombinovanja svih navedenih lokacija",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 10 dana",
            "Montirani video-snimak proslave u trajanju od približno 2 sata",
            "Kreativno montirani video-spot sa najlepšim trenucima proslave",
            "USB flash memorija sa materijalom (foto + video) u roku od 14–20 dana",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru roditelja nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima u formatu 13 × 18 cm, po ceni od 300 RSD po fotografiji",
          ],
        },
      ],
      en: [
        {
          name: "Silver",
          desc: "Party and christening photography · photo session",
          price: 170,
          features: [
            "Photography of the birthday celebration",
            "Photography of the christening, if part of the celebration",
            "Photo session at home, in front of the church or at the decorations, with any combination of these locations",
            "Photos delivered digitally in high resolution within 10 days",
            "50 gift prints (13 × 18 cm), chosen by the parents after the edited material is delivered",
            "Photo sales to guests at 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "Photo + video · edited film and spot · USB",
          price: 300,
          features: [
            "Photo and video coverage of the birthday celebration",
            "Photo and video coverage of the christening, if part of the celebration",
            "Photo & video session at home, in front of the church or at the decorations, with any combination of these locations",
            "Photos delivered digitally in high resolution within 10 days",
            "Edited video of the celebration, approximately 2 hours",
            "Creatively edited video spot with the best moments of the celebration",
            "USB flash drive with the material (photo + video) within 14–20 days",
            "50 gift prints (13 × 18 cm), chosen by the parents after the edited material is delivered",
            "Photo sales to guests in 13 × 18 cm at 300 RSD per photo",
          ],
        },
      ],
    },
  },
  {
    id: "serviceDebut",
    titleKey: "serviceDebut",
    src: "/photos/JovanPh-155.JPG",
    blurb: {
      sr: "Večer koji pamtite: portreti, plesni podijum i ludi trenuci sa gostima.",
      en: "An evening to remember: portraits, the dance floor and wild moments with your guests.",
    },
    packages: {
      sr: [
        {
          name: "Silver",
          desc: "Fotografisanje proslave · individualni foto session",
          price: 150,
          features: [
            "Fotografisanje proslave 18. rođendana",
            "Individualni foto session dva sata pre početka proslave, na prethodno dogovorenoj lokaciji",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 7 dana",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru slavljenika, nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima po ceni od 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "Foto + video · montirani snimak i spot · USB",
          price: 300,
          features: [
            "Fotografisanje i snimanje proslave 18. rođendana",
            "Individualni foto & video session dva sata pre početka proslave, na prethodno dogovorenoj lokaciji",
            "Isporuka fotografija u digitalnom formatu, u visokoj rezoluciji, u roku od 7 dana",
            "Montirani video-snimak proslave u trajanju od približno 2 sata",
            "Kreativno montirani video-spot sa najlepšim trenucima proslave",
            "USB flash memorija sa materijalom (foto + video) u roku od 10–14 dana",
            "50 poklon fotografija u formatu 13 × 18 cm, po izboru klijenta nakon isporuke obrađenog materijala",
            "Prodaja fotografija gostima po ceni od 300 RSD",
          ],
        },
      ],
      en: [
        {
          name: "Silver",
          desc: "Party photography · individual photo session",
          price: 150,
          features: [
            "Photography of the 18th birthday celebration",
            "Individual photo session two hours before the celebration, at a pre-agreed location",
            "Photos delivered digitally in high resolution within 7 days",
            "50 gift prints (13 × 18 cm), chosen by the birthday star after the edited material is delivered",
            "Photo sales to guests at 300 RSD",
          ],
        },
        {
          name: "Gold",
          desc: "Photo + video · edited film and spot · USB",
          price: 300,
          features: [
            "Photo and video coverage of the 18th birthday celebration",
            "Individual photo & video session two hours before the celebration, at a pre-agreed location",
            "Photos delivered digitally in high resolution within 7 days",
            "Edited video of the celebration, approximately 2 hours",
            "Creatively edited video spot with the best moments of the celebration",
            "USB flash drive with the material (photo + video) within 10–14 days",
            "50 gift prints (13 × 18 cm), chosen by the client after the edited material is delivered",
            "Photo sales to guests at 300 RSD",
          ],
        },
      ],
    },
  },
];

/** Stable id for a package: `<collectionId>:<index>` (index is the same in every locale). */
export const packageId = (collectionId: string, index: number) =>
  `${collectionId}:${index}`;
