import { Seo } from "../components/Seo";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Button } from "../components/Button";
import { services, process } from "../content/services";
import { Check } from "lucide-react";

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Real-time product configurators, AR viewers, 360° model viewers and e-commerce integration for retail and manufacturing brands."
        path="/services"
      />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-2xl">
              What we build
            </h1>
            <p className="mt-6 text-mist text-[17px] max-w-xl leading-relaxed">
              End-to-end 3D configurator development — from concept and 3D modelling to browser
              delivery and e-commerce integration.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {services.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08}>
                <div className="border border-hairline bg-vellum-white rounded-md p-6 sm:p-8 h-full flex flex-col transition-all duration-300 ease-instrument hover:-translate-y-1.5 hover:shadow-xl hover:border-brass/50">
                  <h3 className="font-serif text-xl text-ink">{s.name}</h3>
                  <p className="mt-3 text-[15px] text-graphite/75 leading-relaxed">{s.description}</p>
                  <ul className="mt-5 space-y-2 flex-1">
                    {s.checklist.map((item) => (
                      <li key={item} className="flex gap-2 text-[13.5px] text-graphite/70">
                        <Check size={16} strokeWidth={2} className="text-brass mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button to="/contact" variant="ghost" className="mt-6 !px-0" icon>
                    Get a quote
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <Reveal>
            <SectionHeading tone="ink" kicker="How it works" title="Our process" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 md:mt-12">
            {process.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <span className="font-serif text-3xl text-brass-light">{step.number}</span>
                <h3 className="font-serif text-xl mt-3">{step.title}</h3>
                <p className="mt-2 text-[14.5px] text-mist leading-relaxed">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
