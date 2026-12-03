import { Seo } from "../components/Seo";
import { Hero } from "../sections/Hero";
import { Marquee } from "../sections/Marquee";
import { Stats } from "../sections/Stats";
import { WhatWeDo } from "../sections/WhatWeDo";
import { RoiEstimator } from "../sections/RoiEstimator";
import { BeforeAfter } from "../sections/BeforeAfter";
import { Process } from "../sections/Process";
import { FeaturedCaseStudies } from "../sections/FeaturedCaseStudies";
import { TestimonialsCarousel } from "../sections/TestimonialsCarousel";
import { FinalCta } from "../sections/FinalCta";

export default function Home() {
  return (
    <>
      <Seo
        title="Real-Time 3D Product Configurators"
        description="OTG Tech Hub builds real-time 3D product configurators, AR viewers, and e-commerce integrations that help brands sell with confidence."
        path="/"
      />
      <Hero />
      <Marquee />
      <Stats />
      <WhatWeDo />
      <RoiEstimator />
      <BeforeAfter />
      <Process />
      <FeaturedCaseStudies />
      <TestimonialsCarousel />
      <FinalCta />
    </>
  );
}
