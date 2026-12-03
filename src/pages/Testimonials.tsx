import { Seo } from "../components/Seo";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal, Counter } from "../components/Motion";
import { Button } from "../components/Button";
import { testimonials } from "../content/work";
import { Star } from "lucide-react";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

const statRow = [
  { value: 40, suffix: "+", label: "Happy clients" },
  { value: 98, suffix: "%", label: "Satisfaction rate" },
  { value: 5, suffix: "★", label: "Average rating" },
  { value: 100, suffix: "%", label: "Would recommend" },
];

export default function Testimonials() {
  return (
    <>
      <Seo
        title="Testimonials"
        description="What OTG Tech Hub clients say about working with us on their 3D configurator projects."
        path="/testimonials"
      />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-2xl">
              What clients say
            </h1>
            <p className="mt-6 text-mist text-[17px] max-w-xl leading-relaxed">
              Don't take our word for it — here's what the brands we've worked with have to say
              about the results.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-8 border-t border-hairline-dark">
            {statRow.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-3xl text-brass-light">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-[12.5px] text-mist mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <SectionHeading kicker="Featured" title="Straight from our clients" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {testimonials.map((t, i) => (
              <Reveal
                key={t.name}
                delay={(i % 3) * 0.08}
                className="bg-vellum-white border border-hairline border-l-2 border-l-brass rounded-md p-7 flex flex-col transition-all duration-300 ease-instrument hover:-translate-y-1.5 hover:shadow-xl hover:border-brass/50"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-brass-light font-semibold text-[14px]"
                    aria-hidden
                  >
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-semibold text-graphite text-[15px]">{t.name}</p>
                    <p className="text-[12.5px] text-graphite/60 mt-0.5 leading-snug">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-5 text-brass" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, n) => (
                    <Star key={n} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-4 text-[14.5px] italic text-graphite/80 leading-relaxed flex-1">"{t.quote}"</p>
                <p className="mt-6 text-[11px] font-medium uppercase tracking-wider text-blueprint bg-blueprint/10 px-3 py-1.5 rounded-sm self-stretch">
                  {t.tag}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" marks={false}>
        <Container className="text-center">
          <Reveal>
            <p className="text-mist text-[15px]">Trusted by brands across retail, manufacturing &amp; beyond</p>
            <h2 className="font-serif text-3xl md:text-4xl mt-3">Ready to join them?</h2>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Button to="/contact" tone="onDark" magnetic icon>
                Book a Free Demo
              </Button>
              <Button to="/case-studies" variant="secondary" tone="onDark">
                See Case Studies
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
