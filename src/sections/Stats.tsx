import { stats } from "../content/site";
import { Container, Section } from "../components/Layout";
import { Counter } from "../components/Motion";
import { Reveal } from "../components/Motion";

export function Stats() {
  return (
    <Section tone="white" className="!py-16 md:!py-20">
      <Container>
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-hairline">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="px-3 sm:px-4 md:px-8 text-center odd:border-r odd:border-hairline md:odd:border-r-0">
              <p className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] text-ink">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="text-[13px] text-graphite/60 mt-1">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
