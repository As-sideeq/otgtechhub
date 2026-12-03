import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Container, SectionHeading } from "../components/Layout";
import { process } from "../content/services";
import { useMediaQuery } from "../hooks/useMediaQuery";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // The scroll-pinned version needs a tall viewport (heading + 4 steps at once).
  // On phones and short windows it would be clipped, so use the simple stacked list.
  const compact = useMediaQuery("(max-width: 767.98px), (max-height: 720px)");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const activeIndex = useTransform(scrollYProgress, [0, 1], [0, process.length - 1]);

  if (reduce || compact) {
    return (
      <section className="bg-ink text-vellum py-16 sm:py-20 md:py-28">
        <Container>
          <SectionHeading tone="ink" kicker="How it works" title="Our process, start to finish" />
          <div className="relative mt-10 pl-8 sm:pl-10 space-y-10">
            <div className="absolute left-0 top-1 bottom-1 w-px bg-hairline-dark" aria-hidden />
            {process.map((step) => (
              <div key={step.number} className="flex gap-5 sm:gap-6">
                <span className="font-serif text-2xl text-brass-light w-9 shrink-0">{step.number}</span>
                <div>
                  <h3 className="font-serif text-xl">{step.title}</h3>
                  <p className="text-mist mt-1 max-w-md">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative bg-ink text-vellum" style={{ height: `${process.length * 90}vh` }}>
      <div className="sticky top-0 h-svh flex items-center overflow-hidden">
        <Container>
          <div className="mb-14">
            <SectionHeading tone="ink" kicker="How it works" title="Our process, start to finish" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7 relative pl-10">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-hairline-dark" />
              <motion.div className="absolute left-0 top-0 w-px bg-brass origin-top" style={{ height: lineHeight }} />
              <div className="space-y-16">
                {process.map((step, i) => (
                  <StepRow key={step.number} step={step} index={i} activeIndex={activeIndex} />
                ))}
              </div>
            </div>
            <div className="md:col-span-5 hidden md:block">
              <div className="aspect-square rounded-md border border-hairline-dark bg-gradient-to-br from-ink-light to-ink flex items-center justify-center">
                <motion.span style={{ opacity: 1 }} className="font-serif text-6xl text-brass-light/30">
                  OTG
                </motion.span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

function StepRow({
  step,
  index,
  activeIndex,
}: {
  step: { number: string; title: string; description: string };
  index: number;
  activeIndex: import("framer-motion").MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (v: number) => (v >= index - 0.4 ? 1 : 0.35));
  const scale = useTransform(activeIndex, (v: number) => (v >= index - 0.4 ? 1 : 0.97));
  return (
    <motion.div style={{ opacity, scale }} className="flex gap-6">
      <span className="font-serif text-3xl text-brass-light w-12 shrink-0">{step.number}</span>
      <div>
        <h3 className="font-serif text-2xl">{step.title}</h3>
        <p className="text-mist mt-2 max-w-md">{step.description}</p>
      </div>
    </motion.div>
  );
}
