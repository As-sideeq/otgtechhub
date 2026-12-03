import { useRef, useState, useCallback } from "react";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Media } from "../components/Media";

export function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  // Where a drag began, so touch can move the divider relative to it (see onPointerMove).
  const start = useRef({ x: 0, pos: 50, touch: false });

  const updateFromClientX = useCallback((clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
  }

  return (
    <Section tone="vellum">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="See the difference"
            title="A photo tells; a configurator sells"
            description="Drag the divider to compare a static product photo against the same product in an interactive 3D configurator."
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div
            ref={ref}
            className="relative mt-10 md:mt-12 h-[300px] sm:h-[380px] md:h-[440px] rounded-md overflow-hidden border border-hairline select-none cursor-ew-resize"
            // Pointer events cover mouse, touch and pen. `touch-action: pan-y` lets a
            // vertical swipe still scroll the page, while a horizontal drag moves the
            // divider (the old `touch-none` trapped page scrolling over this block).
            style={{ touchAction: "pan-y" }}
            onPointerDown={(e) => {
              dragging.current = true;
              const touch = e.pointerType !== "mouse";
              start.current = { x: e.clientX, pos, touch };
              e.currentTarget.setPointerCapture(e.pointerId);
              // A mouse click jumps the divider to the cursor. Touch doesn't jump: it moves
              // the divider relative to where the finger landed, so a vertical scroll that
              // happens to start on this block never nudges it.
              if (!touch) updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return;
              if (start.current.touch && ref.current) {
                const width = ref.current.getBoundingClientRect().width;
                const next = start.current.pos + ((e.clientX - start.current.x) / width) * 100;
                setPos(Math.min(96, Math.max(4, next)));
              } else {
                updateFromClientX(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              dragging.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onPointerCancel={() => (dragging.current = false)}
          >
            {/* "After" layer — full width, 3D/configurator look. Label pinned to the
                top-right corner and the badge to the bottom-right, so they stay clear
                of the "Before" label regardless of where the divider sits. */}
            <Media
              src="/images/before-after/after.jpg"
              alt="Interactive 3D configurator view"
              className="!absolute inset-0"
              fallback={<div className="h-full bg-gradient-to-br from-ink to-blueprint" />}
            >
              <span className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[12px] font-medium text-vellum bg-ink/50 px-2.5 py-1 rounded-sm tracking-wide">
                3D configurator
              </span>
              <span className="absolute bottom-4 right-4 hidden sm:block text-[11px] text-vellum/70 bg-ink/50 px-2.5 py-1 rounded-sm">
                Live · rotate · zoom · recolour
              </span>
            </Media>

            {/* "Before" layer — clipped by pos. Label pinned to the top-left corner. */}
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Media
                src="/images/before-after/before.jpg"
                alt="Static product photo"
                className="!absolute inset-0"
                fallback={<div className="h-full bg-gradient-to-br from-mist to-graphite" />}
              >
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 text-[12px] font-medium text-vellum bg-graphite/50 px-2.5 py-1 rounded-sm tracking-wide">
                  Static photo
                </span>
              </Media>
            </div>

            <div
              className="absolute top-0 bottom-0 w-[2px] bg-brass cursor-ew-resize"
              style={{ left: `${pos}%` }}
              role="slider"
              tabIndex={0}
              aria-label="Comparison slider"
              aria-valuenow={Math.round(pos)}
              aria-valuemin={0}
              aria-valuemax={100}
              onKeyDown={onKeyDown}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 sm:h-9 sm:w-9 rounded-full bg-brass shadow-lg flex items-center justify-center">
                <div className="h-3 w-3 border-l border-r border-ink/60" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
