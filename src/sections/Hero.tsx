import { motion, useReducedMotion } from "framer-motion";
import { lazy, Suspense } from "react";
import { Container } from "../components/Layout";
import { Button } from "../components/Button";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { useWebGLSupported } from "../hooks/useWebGL";
import { ChevronDown } from "lucide-react";

const ConfiguratorStage = lazy(() =>
  import("../components/ConfiguratorStage").then((m) => ({ default: m.ConfiguratorStage }))
);

const headline = ["Interactive", "3D", "experiences", "that", "close", "the", "sale"];

export function Hero() {
  const reduce = useReducedMotion();
  const webgl = useWebGLSupported();

  return (
    <section className="relative bg-ink-deep text-vellum overflow-hidden flex flex-col lg:flex-row lg:items-center lg:min-h-screen">
      {/* Soft colour glow behind the product (replaces the old grid backdrop). */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 65% at 80% 50%, rgba(31,122,184,0.30) 0%, rgba(31,122,184,0) 70%), radial-gradient(40% 50% at 90% 95%, rgba(240,194,90,0.14) 0%, rgba(240,194,90,0) 70%)",
        }}
        aria-hidden
      />

      {/*
        Interactive 3D stage. On desktop (lg+) it is a fixed frame on the right
        (about 35% wide, from 17% to 85% of the hero height) and every model is
        scaled to fit inside it. Below lg (phones and tablets) it is its own block
        stacked under the text, so the model is never hidden behind the headline.
      */}
      <div className="relative order-2 mt-6 h-[380px] w-full sm:h-[460px] md:h-[500px] lg:absolute lg:inset-auto lg:right-[8%] lg:top-[17%] lg:bottom-[15%] lg:mt-0 lg:h-auto lg:w-[35%]">
        <ErrorBoundary fallback={<StageFallback />}>
          {webgl ? (
            <Suspense fallback={<StageFallback loading />}>
              <ConfiguratorStage />
            </Suspense>
          ) : (
            <StageFallback />
          )}
        </ErrorBoundary>
      </div>

      {/* Legibility scrim for the headline area (desktop only: on smaller screens the text sits above the stage, not over it). */}
      <div
        className="absolute inset-0 pointer-events-none hidden lg:block"
        style={{
          background:
            "linear-gradient(105deg, rgba(6,20,42,0.94) 0%, rgba(6,20,42,0.78) 28%, rgba(6,20,42,0.2) 55%, rgba(6,20,42,0) 72%)",
        }}
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink pointer-events-none hidden lg:block" aria-hidden />

      {/*
        IMPORTANT: this Container spans the full width and sits above the 3D
        stage. It must be pointer-events-none, otherwise it swallows every
        click/drag meant for the model. Only the text block re-enables them.
      */}
      <Container className="relative z-10 order-1 pt-[104px] pb-2 md:pt-[128px] lg:pt-[88px] lg:pb-10 pointer-events-none">
        <div className="max-w-xl lg:max-w-[min(36rem,52%)] pointer-events-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-blueprint-light text-[14px] font-medium mb-5"
          >
            3D Configurator Studio
          </motion.p>

          <h1 className="font-serif text-[clamp(2.4rem,7.4vw,3.4rem)] lg:text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.05] text-balance">
            {headline.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.28em] align-top">
                <motion.span
                  initial={{ y: reduce ? 0 : "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: reduce ? 0 : 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block ${
                    word === "close" || word === "the" || word === "sale" ? "italic text-brass-light" : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 lg:mt-7 text-[16px] sm:text-[17px] leading-relaxed text-mist max-w-md"
          >
            We build real-time product configurators for e-commerce, retail, and manufacturing —
            no plugins required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-8 lg:mt-9 flex flex-wrap gap-3 sm:gap-4"
          >
            <Button to="/contact" tone="onDark" magnetic icon>
              Book a Free Demo
            </Button>
            <Button to="/portfolio" variant="secondary" tone="onDark">
              View Our Work
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-8 lg:mt-10 text-[13px] text-mist/70"
          >
            Trusted by OEM Extinguishers, Elite Glute Isolator &amp; De Wael Jewellery Atelier
          </motion.p>
        </div>
      </Container>

      {!reduce && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-mist/60 z-10 pointer-events-none"
        >
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown size={18} strokeWidth={1.25} />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function StageFallback({ loading }: { loading?: boolean }) {
  return (
    <div className="h-full w-full bg-gradient-to-br from-ink-light to-ink flex items-center justify-center lg:rounded-2xl lg:border lg:border-hairline-dark">
      <p className="text-mist text-[14px]">{loading ? "Loading configurator…" : "3D preview unavailable on this device"}</p>
    </div>
  );
}
