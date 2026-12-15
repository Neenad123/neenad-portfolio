import Hero from "@/sections/Hero";
import Ticker from "@/components/Ticker";
import Trust from "@/sections/Trust";
import Snapshot from "@/sections/Snapshot";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Creators from "@/sections/Creators";
import Work from "@/sections/Work";
import Social from "@/sections/Social";
import Expertise from "@/sections/Expertise";
import Process from "@/sections/Process";
import Testimonials from "@/sections/Testimonials";
import Creatives from "@/sections/Creatives";
import Contact from "@/sections/Contact";
import { showTestimonials } from "@/data/testimonials";
import { showCreatives } from "@/data/creatives";

const tickerItems = [
  "Performance marketing",
  "Meta Ads management",
  "Ecommerce growth",
  "Lead generation",
  "300+ influencers",
  "Creative strategy",
  "Social media marketing",
  "AI-powered automation",
  "Reporting that holds up",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker items={tickerItems} />
      <Trust />
      <Snapshot />
      <About />
      <Services />
      <Creators />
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
