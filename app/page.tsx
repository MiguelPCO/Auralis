// app/page.tsx — partial, will be completed in Task 10
import { Hero } from "@/components/sections/Hero";
import { WhatIsAuralis } from "@/components/sections/WhatIsAuralis";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { HowItWorks } from "@/components/sections/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsAuralis />
      <BeforeAfterSection />
      <HowItWorks />
    </>
  );
}
