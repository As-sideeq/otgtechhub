import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { testimonials } from "../content/work";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const touchStart = useRef(0);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [paused, reduce]);

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  const t = testimonials[index];

  return (
    <Section tone="white">
      <Container>
        <Reveal>
          <SectionHeading kicker="What clients say" title="Don't take our word for it" />
        </Reveal>

        <div
          className="mt-10 md:mt-12 max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - touchStart.current;
            if (delta > 50) prev();
            if (delta < -50) next();
          }}
        >
          <div className="relative bg-vellum border border-hairline rounded-md p-6 sm:p-10 md:p-14 min-h-[260px] sm:min-h-[280px] flex flex-col justify-center">
            <Quote className="text-brass/30 mb-4" size={36} strokeWidth={1} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-[1.1rem] sm:text-[1.35rem] leading-relaxed text-ink text-balance">"{t.quote}"</p>
                <div className="mt-6 sm:mt-8 flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="font-semibold text-graphite text-[15px]">{t.name}</p>
                    <p className="text-[13px] text-graphite/60">{t.role}</p>
                  </div>
                  <span className="text-[11px] text-brass-dark bg-brass/10 px-2.5 py-1 rounded-sm">{t.tag}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-6">
            <button onClick={prev} aria-label="Previous testimonial" className="p-3 text-graphite/50 hover:text-ink transition-colors">
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={`relative h-1.5 rounded-full transition-all before:absolute before:-inset-x-1.5 before:-inset-y-3 before:content-[''] ${i === index ? "w-6 bg-brass" : "w-1.5 bg-hairline"}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next testimonial" className="p-3 text-graphite/50 hover:text-ink transition-colors">
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
