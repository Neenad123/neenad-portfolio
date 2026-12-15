import Hero from "@/sections/Hero";
import Trust from "@/sections/Trust";
import Snapshot from "@/sections/Snapshot";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Work from "@/sections/Work";
import Social from "@/sections/Social";
import Expertise from "@/sections/Expertise";
import Process from "@/sections/Process";
import Testimonials from "@/sections/Testimonials";
import Creatives from "@/sections/Creatives";
import Contact from "@/sections/Contact";
import { showTestimonials } from "@/data/testimonials";
import { showCreatives } from "@/data/creatives";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Snapshot />
      <About />
      <Services />
      <Work />
      <Social />
      <Expertise />
      <Process />
      {/* Renders only when genuine feedback exists in data/testimonials.ts */}
      {showTestimonials ? <Testimonials /> : null}
      {/* Renders only when creative files are listed in data/creatives.ts */}
      {showCreatives ? <Creatives /> : null}
      <Contact />
    </>
  );
}
