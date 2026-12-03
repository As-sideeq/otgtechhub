import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Button } from "../components/Button";
import { projectDetails } from "../content/work";
import { Media } from "../components/Media";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? projectDetails[slug] : undefined;

  if (!project) return <Navigate to="/portfolio" replace />;

  return (
    <>
      <Seo title={project.title} description={project.summary} path={`/project/${slug}`} />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-[13px] text-mist hover:text-vellum transition-colors mb-8">
              <ArrowLeft size={15} strokeWidth={1.75} />
              Back to Portfolio
            </Link>
            <p className="text-blueprint-light text-[13px] font-medium">{project.industry}</p>
            <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-tight mt-3 max-w-2xl">{project.title}</h1>
            <p className="mt-5 text-mist text-[17px] max-w-xl leading-relaxed">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-[12px] text-vellum/80 border border-hairline-dark px-2.5 py-1 rounded-sm">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {project.live && (
                <Button href={`https://${project.live}`} tone="onDark" icon>
                  View Live Project
                </Button>
              )}
              <Button to="/contact" variant="secondary" tone="onDark">
                Build Something Similar
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Container className="-mt-10 relative z-10">
        <Reveal>
          <Media
            src={`/images/portfolio/${slug}.jpg`}
            alt={project.title}
            className="h-[280px] md:h-[420px] rounded-md border border-hairline-dark"
            fallback={
              <div className="h-full bg-gradient-to-br from-ink to-blueprint relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(199,168,99,0.2),transparent_60%)]" />
              </div>
            }
          />
        </Reveal>
      </Container>

      <Section tone="white" className="!py-16">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-b border-hairline py-10">
              {project.results.map((r) => (
                <div key={r.label} className="text-center">
                  <p className="font-serif text-3xl text-brass-dark">{r.value}</p>
                  <p className="text-[13px] text-graphite/60 mt-1">{r.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-2">
              <h2 className="font-serif text-2xl text-ink mb-5">About this project</h2>
              <div className="space-y-4">
                {project.narrative.map((p, i) => (
                  <p key={i} className="text-[15.5px] text-graphite/80 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="bg-vellum-white border border-hairline rounded-md p-5 sm:p-7 space-y-4">
                <DetailRow label="Client" value={project.client} />
                <DetailRow label="Industry" value={project.industry} />
                <DetailRow label="Tech Stack" value={project.tech.join(", ")} />
                {project.live && <DetailRow label="Live Project" value={project.live} />}
                <DetailRow label="Deliverable" value={project.deliverable} />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <Reveal>
            <h2 className="font-serif text-2xl text-ink mb-8">Key features</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {project.features.map((f, i) => (
              <Reveal key={f} delay={i * 0.05} className="border border-hairline rounded-md p-5">
                <p className="text-[14.5px] text-graphite/80">{f}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" marks={false}>
        <Container className="text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl">Want a configurator like this?</h2>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Button to="/contact" tone="onDark" magnetic icon>
                Book a Free Demo
              </Button>
              <Button to="/portfolio" variant="secondary" tone="onDark">
                View More Projects
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11.5px] text-graphite/50 uppercase tracking-wide">{label}</p>
      <p className="text-[14.5px] text-graphite mt-0.5 break-words">{value}</p>
    </div>
  );
}
