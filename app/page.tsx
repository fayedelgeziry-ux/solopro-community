import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import ForCompanies from "@/components/sections/ForCompanies";
import Testimonials from "@/components/sections/Testimonials";
import FounderCredibility from "@/components/sections/FounderCredibility";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Pricing />
      <ForCompanies />
      <Testimonials />
      <FounderCredibility />
      <FAQ />
      <FinalCTA />
    </>
  );
}
