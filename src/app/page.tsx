import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { WorkIndex } from "@/components/work/WorkIndex";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Expertise />
      <WorkIndex />
      <Journey />
      <Contact />
    </main>
  );
}
