import { Seo } from "../components/Seo";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal, Counter } from "../components/Motion";
import { Button } from "../components/Button";
import { coreValues } from "../content/services";
import { stats } from "../content/site";

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="Five years building real-time 3D configurators for brands that understand the power of letting customers see, touch, and customise before they buy."
        path="/about"
      />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px]">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-3xl text-balance">
              We turn products into experiences
            </h1>
            <p className="mt-6 text-mist text-[17px] max-w-xl leading-relaxed">
              Five years building real-time 3D configurators for brands that understand the power of
              letting customers see, touch, and customise before they buy.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            <Reveal>
              <SectionHeading kicker="Our story" title="Closing the gap between browsing and buying" />
              <p className="mt-6 text-[16px] leading-relaxed text-graphite/80">
                OTG Tech Hub was founded to close the gap between digital shopping and the tactile
                experience of seeing a product in person. Over five years, we've crafted real-time 3D
                configurators that give customers the confidence to buy — for partners ranging from
                global sneaker brands to industrial manufacturers who understand the true cost of a
                hesitant customer.
              </p>
              <div className="mt-8">
                <Button to="/contact" variant="secondary">
                  Get in touch
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="bg-vellum-white border border-hairline rounded-md p-6 sm:p-8">
                <p className="font-serif text-xl text-ink leading-snug text-balance">
                  "We started OTG Tech Hub because we kept seeing brands lose sales not from lack of
                  traffic, but from lack of confidence at the point of decision. A great 3D configurator
                  fixes that."
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-hairline">
                  {stats.slice(0, 3).map((s) => (
                    <div key={s.label}>
                      <p className="font-serif text-2xl text-brass-dark">
                        <Counter value={s.value} suffix={s.suffix} />
                      </p>
                      <p className="text-[11.5px] text-graphite/60 mt-1 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              kicker="What makes us different"
              title="We don't just build 3D viewers — we engineer buying moments"
              description="Every configurator is optimised for conversion, engineered for performance, and designed to feel native to the brand."
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
            {[
              "Performance-first — sub-3s load times on mobile",
              "No plugins required — pure WebGL in the browser",
              "AR-ready from day one — built to future-proof your stack",
              "End-to-end delivery — modelling, dev, and integration",
            ].map((item, i) => (
              <Reveal key={item} delay={i * 0.06} className="flex gap-3 border-t border-hairline pt-4">
                <span className="text-brass font-serif text-lg">—</span>
                <p className="text-[15px] text-graphite/80">{item}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <Reveal>
            <SectionHeading kicker="What we stand for" title="Our core values" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="border-l-2 border-brass/40 pl-6">
                <h3 className="font-serif text-xl text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] text-graphite/75 leading-relaxed">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
