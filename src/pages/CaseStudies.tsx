import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Button } from "../components/Button";
import { caseStudies } from "../content/work";

export default function CaseStudies() {
  return (
    <>
      <Seo
        title="Case Studies"
        description="Real numbers from real 3D configurator projects — sales lift, engagement, and fewer support enquiries."
        path="/case-studies"
      />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-2xl">Results</h1>
            <p className="mt-6 text-mist text-[17px] max-w-xl leading-relaxed">
              Real numbers from real projects. Here's what happens when customers can actually see
              what they're buying.
            </p>
          </Reveal>
        </Container>
      </Section>

      {caseStudies.map((cs, i) => (
        <Section key={cs.slug} tone={i % 2 === 0 ? "vellum" : "white"}>
          <Container>
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-7">
                  <p className="text-[13px] text-blueprint font-medium">{cs.industry}</p>
                  <h2 className="font-serif text-3xl text-ink mt-2">{cs.company}</h2>

                  <h3 className="text-[13px] font-semibold text-graphite/60 uppercase tracking-wide mt-7 mb-2">
                    Challenge
                  </h3>
                  <p className="text-[15px] text-graphite/80 leading-relaxed">{cs.challenge}</p>

                  <h3 className="text-[13px] font-semibold text-graphite/60 uppercase tracking-wide mt-6 mb-2">
                    Solution
                  </h3>
                  <p className="text-[15px] text-graphite/80 leading-relaxed">{cs.solution}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {cs.tech.map((t) => (
                      <span key={t} className="text-[12px] text-graphite/60 border border-hairline px-2.5 py-1 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-ink text-vellum rounded-md p-6 sm:p-8 h-full flex flex-col justify-center">
                    <p className="text-[13px] text-mist mb-5">Results</p>
                    <div className="space-y-5">
                      {cs.results.map((r) => (
                        <div key={r.label}>
                          <p className="font-serif text-3xl text-brass-light">{r.value}</p>
                          <p className="text-[13px] text-mist mt-0.5">{r.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      ))}

      <Section tone="ink" marks={false}>
        <Container className="text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl">Want results like these?</h2>
            <p className="mt-4 text-mist max-w-md mx-auto">
              Book a free 30-minute demo and let's scope what a configurator could do for your brand.
            </p>
            <div className="mt-7">
              <Button to="/contact" tone="onDark" magnetic icon>
                Book a Free Demo
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
