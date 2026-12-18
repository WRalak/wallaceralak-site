import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Itinerary from "@/components/sections/Itinerary";
import Manifest from "@/components/sections/Manifest";
import Origin from "@/components/sections/Origin";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Marquee from "@/components/ui/Marquee";
import { marquee } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Origin />
      <Services />
      <Work />
      <Manifest />
      <Itinerary />
      <Contact />
    </>
  );
}
