import { Link } from "react-router-dom";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { caseStudies } from "../content/work";
import { Media } from "../components/Media";

export function FeaturedCaseStudies() {
  return (
    <Section tone="white">
      <Container>
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <SectionHeading kicker="Results" title="Real numbers from real projects" />
            <Link to="/case-studies" className="text-[14px] font-medium text-brass-dark hover:text-brass transition-colors">
              View all case studies
            </Link>
          </div>
        </Reveal>
      </Container>

      <Reveal delay={0.15}>
        <div className="mt-10 md:mt-12 flex gap-4 md:gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-pl-6 md:scroll-pl-10 px-6 md:px-10 pb-4 scrollbar-thin">
          {caseStudies.map((cs) => (
            <Link
              to="/case-studies"
              key={cs.slug}
              className="group relative shrink-0 w-[82vw] max-w-[340px] sm:w-[340px] md:w-[380px] md:max-w-none snap-start rounded-md overflow-hidden border border-hairline bg-vellum-white transition-all duration-300 ease-instrument hover:-translate-y-1.5 hover:shadow-xl hover:border-brass/50"
            >
              <Media
                src={`/images/case-studies/${cs.slug}.jpg`}
                alt={cs.company}
                className="h-44"
                imgClassName="transition-transform duration-700 ease-instrument group-hover:scale-110"
                fallback={
                  <div className="h-full bg-gradient-to-br from-ink to-blueprint relative">
                    <div className="absolute inset-0 transition-transform duration-700 ease-instrument group-hover:scale-110 bg-[radial-gradient(circle_at_30%_20%,rgba(199,168,99,0.25),transparent_60%)]" />
                  </div>
                }
              />
              <div className="p-6">
                <p className="text-[12px] text-blueprint font-medium">{cs.industry}</p>
                <h3 className="font-serif text-xl text-ink mt-1 transition-colors group-hover:text-brass-dark">{cs.company}</h3>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {cs.results.map((r) => (
                    <div key={r.label}>
                      <p className="font-serif text-lg text-brass-dark">{r.value}</p>
                      <p className="text-[10.5px] text-graphite/60 leading-tight">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
