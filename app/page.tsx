import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import Platforms from "@/components/sections/Platforms";
import About from "@/components/sections/About";
import Book from "@/components/sections/Book";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <Process />
      <Platforms />
      <About />
      <Book />
      <Contact />
    </>
  );
}
