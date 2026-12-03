import { type ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-content px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Section wraps page sections in alternating ink/vellum tone, with faint
 * corner registration marks. Dark (ink) sections get two soft colour glows
 * (blue and gold) behind the content so they feel less flat.
 */
export function Section({
  children,
  tone = "vellum",
  className = "",
  marks = true,
  id,
}: {
  children: ReactNode;
  tone?: "vellum" | "ink" | "white";
  className?: string;
  marks?: boolean;
  id?: string;
}) {
  const bg =
    tone === "ink" ? "bg-ink text-vellum" : tone === "white" ? "bg-vellum-white text-graphite" : "bg-vellum text-graphite";
  const markColor = tone === "ink" ? "text-hairline-dark" : "text-hairline";

  return (
    // `isolate` creates a stacking context so the -z-10 glow sits behind the
    // content but still above the section's own background colour.
    <section id={id} className={`relative isolate py-16 sm:py-20 md:py-28 lg:py-36 ${bg} ${className}`}>
      {tone === "ink" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 h-[460px] w-[460px] rounded-full bg-blueprint-light/15 blur-3xl" />
          <div className="absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-brass-light/10 blur-3xl" />
        </div>
      )}
      {marks && (
        <>
          <span className={`reg-corner hidden md:block ${markColor}`} style={{ top: 24, left: 24 }} />
          <span className={`reg-corner hidden md:block ${markColor}`} style={{ top: 24, right: 24 }} />
          <span className={`reg-corner hidden md:block ${markColor}`} style={{ bottom: 24, left: 24 }} />
          <span className={`reg-corner hidden md:block ${markColor}`} style={{ bottom: 24, right: 24 }} />
        </>
      )}
      {children}
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  description,
  tone = "vellum",
}: {
  kicker?: string;
  title: ReactNode;
  description?: string;
  tone?: "vellum" | "ink" | "white";
}) {
  const sub = tone === "ink" ? "text-mist" : "text-graphite/70";
  const kick = tone === "ink" ? "text-blueprint-light" : "text-blueprint";
  return (
    <div className="max-w-2xl">
      {kicker && (
        <p className={`font-sans text-[13px] font-medium tracking-wide ${kick} mb-3`}>{kicker}</p>
      )}
      <h2 className="font-serif text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] text-balance">{title}</h2>
      {description && <p className={`mt-5 text-[17px] leading-relaxed ${sub} max-w-xl`}>{description}</p>}
    </div>
  );
}
