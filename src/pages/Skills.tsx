import { Seo } from "../components/Seo";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { coreSkills, tools } from "../content/services";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Skills() {
  return (
    <>
      <Seo title="Skills" description="Core skills and tools behind OTG Tech Hub's 3D configurator work." path="/skills" />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-2xl">
              Skills &amp; tools
            </h1>
          </Reveal>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <SectionHeading kicker="Core skills" title="Where the work happens" />
              <div className="mt-10 space-y-7">
                {coreSkills.map((s, i) => (
                  <SkillBar key={s.label} skill={s} delay={i * 0.08} />
                ))}
              </div>
            </div>
            <Reveal delay={0.1}>
              <SectionHeading kicker="Tools we use" title="The studio's toolkit" />
              <div className="mt-10 flex flex-wrap gap-3">
                {tools.map((t) => (
                  <span key={t} className="px-4 py-2.5 border border-hairline bg-vellum-white rounded-md text-[14px] text-graphite">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

function SkillBar({ skill, delay }: { skill: { label: string; value: number }; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-2 text-[14px]">
        <span className="text-graphite">{skill.label}</span>
        <span className="text-brass-dark font-medium">{skill.value}%</span>
      </div>
      <div className="h-1.5 bg-hairline rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brass rounded-full"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${skill.value}%` : 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
