"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { useBooking } from "@/booking/BookingProvider";
import { useLanguage } from "@/i18n/LanguageProvider";
import DatePicker from "@/components/DatePicker";
import { fieldClass, labelClass } from "@/components/fieldStyles";
import Reveal from "@/components/Reveal";
import MultiSelect from "@/components/MultiSelect";
import Select from "@/components/Select";
import { addOns, collections, formatPrice, packageId } from "@/lib/packages";

export default function Contact() {
  const { t, locale } = useLanguage();
  const { packageId: selectedId, setPackageId } = useBooking();

  const [fields, setFields] = useState({
    names: "",
    phone: "",
    location: "",
    message: "",
    date: "",
  });
  const setField = (key: keyof typeof fields, value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));
  const [addOnIds, setAddOnIds] = useState<string[]>([]);

  const [selectedCollectionId, selectedIndex] = selectedId.split(":");
  const selectedCollection = collections.find(
    (collection) => collection.id === selectedCollectionId,
  );
  const selectedPackage =
    selectedCollection?.packages[locale][Number(selectedIndex)];

  const chosenAddOns = addOns.filter((a) => addOnIds.includes(a.id));
  const addOnsTotal = chosenAddOns.reduce((sum, a) => sum + (a.price ?? 0), 0);
  const hasOnRequest = chosenAddOns.some((a) => a.price === null);
  const total = selectedPackage ? selectedPackage.price + addOnsTotal : 0;
  const isComplete =
    Object.values(fields).every((value) => value.trim() !== "") &&
    Boolean(selectedPackage);
  const hasAddOns = chosenAddOns.length > 0;

  return (
    <section
      id="contact"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-ink px-5 py-14 md:px-8 md:py-32"
    >
      <Image
        src="/photos/JovanPh-45.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover grayscale brightness-[0.42]"
      />
      <div className="absolute inset-0 bg-ink/25" />

      <Reveal className="relative z-10 w-full max-w-2xl bg-background p-5 text-ink md:p-6">
        <div className="flex items-start justify-between gap-8">
          <p className="flex items-center gap-3 text-[9px] uppercase tracking-[0.16em]">
            <span className="size-2 bg-ink" />
            {t("contactLabel")}
          </p>
          <h2 className="max-w-xs text-right text-xl font-normal leading-[1.05] tracking-[-0.04em] md:text-3xl">
            {t("contactTitle")}
          </h2>
        </div>

        <form
          action="#"
          method="post"
          className="mt-8 grid gap-2.5 md:mt-10 md:grid-cols-2"
        >
          <label>
            <span className={labelClass}>{t("contactNames")}</span>
            <input
              type="text"
              name="names"
              required
              value={fields.names}
              onChange={(e) => setField("names", e.target.value)}
              className={fieldClass}
            />
          </label>

          <label>
            <span className={labelClass}>{t("contactPhone")}</span>
            <input
              type="tel"
              name="phone"
              required
              value={fields.phone}
              onChange={(e) => setField("phone", e.target.value)}
              className={fieldClass}
            />
          </label>

          <div className="md:col-span-2">
            <span id="booking-package-label" className={labelClass}>
              {t("bookingPackage")}
            </span>
            <Select
              name="package"
              labelId="booking-package-label"
              value={selectedId}
              onChange={setPackageId}
              required
              placeholder={t("bookingPackagePlaceholder")}
              groups={collections.map((collection) => ({
                label: t(collection.titleKey),
                options: collection.packages[locale].map((pkg, index) => ({
                  value: packageId(collection.id, index),
                  label: pkg.name,
                })),
              }))}
            />

            <AnimatePresence initial={false}>
              {selectedCollection && selectedPackage ? (
                <motion.div
                  key="package-summary"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <motion.div
                    key={selectedId}
                    aria-live="polite"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2.5 flex items-start justify-between gap-4 bg-ink px-4 py-3 text-background"
                  >
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.14em] text-background/60">
                        {t(selectedCollection.titleKey)}
                      </p>
                      <p className="mt-1 text-sm tracking-[-0.02em]">
                        {selectedPackage.name}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-background/60">
                        {selectedPackage.desc}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="md:col-span-2">
            <span id="booking-addons-label" className={labelClass}>
              {t("bookingAddOns")}
            </span>
            <MultiSelect
              name="addOns"
              labelId="booking-addons-label"
              values={addOnIds}
              onChange={setAddOnIds}
              placeholder={t("bookingAddOnsPlaceholder")}
              options={addOns.map((a) => ({
                value: a.id,
                label: a.label[locale],
                hint:
                  a.price === null
                    ? t("bookingOnRequest")
                    : `+${formatPrice(a.price, locale)}`,
              }))}
            />
          </div>

          <div>
            <span id="booking-date-label" className={labelClass}>
              {t("contactDate")}
            </span>
            <DatePicker
              name="weddingDate"
              onChange={(date) => setField("date", date)}
              labelId="booking-date-label"
              required
              locale={locale === "sr" ? "sr-Latn" : "en-GB"}
              placeholder={t("datePlaceholder")}
              prevLabel={t("calendarPrev")}
              nextLabel={t("calendarNext")}
            />
          </div>

          <label>
            <span className={labelClass}>{t("contactLocation")}</span>
            <input
              type="text"
              name="location"
              required
              value={fields.location}
              onChange={(e) => setField("location", e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="md:col-span-2">
            <span className={labelClass}>{t("contactMessageLabel")}</span>
            <textarea
              name="message"
              required
              value={fields.message}
              onChange={(e) => setField("message", e.target.value)}
              placeholder={t("contactMessage")}
              className="mt-1.5 min-h-20 w-full resize-y border border-ink/15 bg-transparent px-3 py-3 text-xs outline-none transition-colors placeholder:text-ink/35 focus:border-ink"
            />
          </label>

          <p className="text-[10px] leading-relaxed text-ink/60 md:col-span-2">
            {t("bookingRequiredNote")}
          </p>

          <div className="flex min-h-[4.5rem] items-center justify-between gap-6 md:col-span-2">
            <div aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {selectedPackage ? (
                  <motion.div
                    key={selectedId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[9px] uppercase tracking-[0.14em] text-ink/60">
                      {hasAddOns ? t("bookingTotal") : t("bookingPrice")}
                    </p>
                    <p className="mt-1 text-2xl tracking-[-0.03em]">
                      {formatPrice(total, locale)}
                      {hasOnRequest ? (
                        <span className="ml-2 text-xs tracking-normal text-ink/60">
                          +{" "}
                          {addOns
                            .find((a) => a.price === null)!
                            .label[locale].toLowerCase()}{" "}
                          ({t("bookingOnRequest")})
                        </span>
                      ) : null}
                    </p>
                    {hasAddOns ? (
                      <p className="mt-1 text-[10px] text-ink/55">
                        {t("bookingPackageLine")}{" "}
                        {formatPrice(selectedPackage.price, locale)}
                        {addOnsTotal > 0
                          ? ` + ${t("bookingAddOnsLine")} ${formatPrice(addOnsTotal, locale)}`
                          : ""}
                      </p>
                    ) : null}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <button
              type="submit"
              disabled={!isComplete}
              className="h-10 bg-ink px-6 text-[9px] uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:opacity-30"
            >
              {t("contactSubmit")}
            </button>
          </div>
        </form>

        <div className="mt-5 flex flex-col text-[8px] uppercase tracking-[0.08em] text-ink/55 md:flex-row md:gap-8">
          <a
            href="tel:+381601234567"
            className="flex flex-1 items-center justify-between border-b border-ink/15 py-3 transition-colors hover:text-ink"
          >
            <span>{t("contactNumberLabel")}</span>
            <span className="tracking-normal">+381 60 123 4567</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
