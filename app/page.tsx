import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
//import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Book from "@/components/sections/Book";

export default function Home() {
  return (
    <main className="pt-24">
      <Hero />
      <Services />
      <Pricing />
      <About />
      <Contact />
      <Book />
    </main>
  );
}