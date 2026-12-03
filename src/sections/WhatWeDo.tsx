import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { services } from "../content/services";

const homeCards = [
  {
    name: "Real-time Configurators",
    description: "Customers build, colour and customise in 3D in the browser with zero plugins.",
  },
  {
    name: "AR Product Viewers",
    description: "Place products in the real world using WebXR — sofa, lamp, sneaker.",
  },
  {
    name: "E-commerce Integration",
    description: "Shopify, WooCommerce and custom API integrations — variant sync, price calculators, add-to-cart flows.",
  },
];

export function WhatWeDo() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section tone="vellum">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="What we do"
            title="Built for brands that want to sell more"
            description="Every configurator we build is engineered around one outcome: a customer who buys with confidence."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-10 md:mt-14">
          {homeCards.map((card, i) => (
            <Reveal key={card.name} delay={i * 0.1} className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <Card
                card={card}
                checklist={services[i]?.checklist ?? services[0].checklist}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Card({
  card,
  checklist,
  isOpen,
  onToggle,
}: {
  card: { name: string; description: string };
  checklist: string[];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  function onMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative rounded-md border border-hairline bg-vellum-white p-6 sm:p-7 overflow-hidden transition-all duration-300 ease-instrument hover:-translate-y-1.5 hover:shadow-xl hover:border-brass/50"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(156,122,60,0.08), transparent 70%)`,
        }}
      />
      <div className="relative">
        <h3 className="font-serif text-[1.35rem] text-ink">{card.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite/75">{card.description}</p>

        <button
          onClick={onToggle}
          className="mt-3 flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-brass-dark hover:text-brass transition-colors"
          aria-expanded={isOpen}
        >
          Learn more
          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronDown size={14} strokeWidth={2} />
          </motion.span>
        </button>

        <motion.div
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <ul className="mt-4 space-y-2 border-t border-hairline pt-4">
            {checklist.map((item) => (
              <li key={item} className="text-[13.5px] text-graphite/70 flex gap-2">
                <span className="text-brass mt-1">—</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
