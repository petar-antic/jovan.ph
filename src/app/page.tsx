import { BookingProvider } from "@/booking/BookingProvider";
import MotionProvider from "@/components/MotionProvider";
import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Packages from "@/sections/Packages";
import Services from "@/sections/Services";
import Stats from "@/sections/Stats";

export default function Home() {
  return (
    <MotionProvider>
      <BookingProvider>
        <Hero header={<Header />} />
        <Stats />
        <Services />
        <Packages />
        <Contact />
        <Footer />
      </BookingProvider>
    </MotionProvider>
  );
}
