export const dynamic = "force-static";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { WhyUs } from "@/components/why-us";
import { Process } from "@/components/process";
import { Portfolio } from "@/components/portfolio";
import { Testimonials } from "@/components/testimonials";
import { TechMarquee } from "@/components/tech-marquee";
import { Pricing } from "@/components/pricing";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Testimonials />
        <TechMarquee />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
