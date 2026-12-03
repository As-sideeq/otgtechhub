import { useMemo, useState } from "react";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal, Counter } from "../components/Motion";
import { Button } from "../components/Button";
import { useNavigate } from "react-router-dom";

export function RoiEstimator() {
  const [visitors, setVisitors] = useState(20000);
  const [conversion, setConversion] = useState(2.5);
  const [aov, setAov] = useState(180);
  const [uplift, setUplift] = useState(35);
  const navigate = useNavigate();

  const { extraOrders, extraRevenue } = useMemo(() => {
    const baseOrders = visitors * (conversion / 100);
    const newOrders = baseOrders * (1 + uplift / 100);
    const extraOrders = Math.round(newOrders - baseOrders);
    const extraRevenue = Math.round(extraOrders * aov);
    return { extraOrders, extraRevenue };
  }, [visitors, conversion, aov, uplift]);

  function goToContact() {
    const brief = `We estimated roughly ${extraOrders} additional monthly orders (~$${extraRevenue.toLocaleString()} extra monthly revenue) with a ${uplift}% uplift assumption. Monthly visitors: ${visitors.toLocaleString()}, current conversion: ${conversion}%, AOV: $${aov}. Let's discuss what's realistic for us.`;
    navigate("/contact", { state: { brief } });
  }

  return (
    <Section tone="ink">
      <Container>
        <Reveal>
          <SectionHeading
            tone="ink"
            kicker="Estimate your impact"
            title="See what a configurator could add to your revenue"
            description="Adjust the numbers to match your store. This is illustrative, not a guarantee."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mt-10 md:mt-14 items-center">
          <Reveal delay={0.1} className="space-y-6 sm:space-y-8">
            <Slider label="Monthly visitors" value={visitors} min={1000} max={200000} step={1000} onChange={setVisitors} format={(v) => v.toLocaleString()} />
            <Slider label="Current conversion rate" value={conversion} min={0.5} max={8} step={0.1} onChange={setConversion} format={(v) => `${v.toFixed(1)}%`} />
            <Slider label="Average order value" value={aov} min={20} max={2000} step={10} onChange={setAov} format={(v) => `$${v}`} />
            <Slider label="Expected conversion uplift" value={uplift} min={10} max={80} step={1} onChange={setUplift} format={(v) => `${v}%`} accent />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="border border-hairline-dark rounded-md p-6 sm:p-8 md:p-10 bg-ink-light/40">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-[13px] text-mist mb-1">Additional monthly orders</p>
                  <p className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] text-brass-light break-words">
                    +<Counter value={extraOrders} />
                  </p>
                </div>
                <div>
                  <p className="text-[13px] text-mist mb-1">Additional monthly revenue</p>
                  <p className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] text-brass-light break-words">
                    +$<Counter value={extraRevenue} />
                  </p>
                </div>
              </div>
              <p className="text-[12px] text-mist/70 mt-6">Illustrative estimate, not a guarantee.</p>
              <div className="mt-6">
                <Button onClick={goToContact} tone="onDark" icon>
                  Discuss your numbers
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  accent,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-[14px] text-vellum/85">{label}</label>
        <span className={`text-[14px] font-medium ${accent ? "text-brass-light" : "text-vellum"}`}>{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-brass h-1.5 cursor-pointer touch-pan-y"
        aria-label={label}
      />
    </div>
  );
}
