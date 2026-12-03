import { motion, useReducedMotion } from "framer-motion";
import { Container, Section } from "../components/Layout";
import { Button } from "../components/Button";
import { Reveal } from "../components/Motion";

export function FinalCta() {
  const reduce = useReducedMotion();
  return (
    <Section tone="ink" className="overflow-hidden">
      {!reduce && (
        <motion.svg
          className="absolute inset-0 w-full h-full opacity-[0.08]"
          viewBox="0 0 800 400"
          preserveAspectRatio="none"
          aria-hidden
          animate={{ x: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1={i * 90} y1="0" x2={i * 90 + 200} y2="400" stroke="#F3EFE4" strokeWidth="1" />
          ))}
        </motion.svg>
      )}
      <Container className="relative text-center">
        <Reveal>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] leading-tight text-balance max-w-2xl mx-auto">
            Ready to transform your product pages?
          </h2>
          <p className="mt-5 text-mist text-[17px] max-w-lg mx-auto">
            Book a free 30-minute demo call and see what a configurator could do for your conversion rate.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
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
  );
}
