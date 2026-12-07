"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type BookingContextValue = {
  /** Selected package id (`<collectionId>:<index>`), or "" when none. */
  packageId: string;
  setPackageId: (id: string) => void;
  /** Select a package and scroll to the booking form. */
  selectPackage: (id: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [packageId, setPackageId] = useState("");

  const selectPackage = useCallback((id: string) => {
    setPackageId(id);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ packageId, setPackageId, selectPackage }),
    [packageId, selectPackage],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}
