import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Button } from "../components/Button";
import { projects, projectDetails } from "../content/work";
import { ArrowUpRight } from "lucide-react";
import { Media } from "../components/Media";

// Exact filenames in /public/images/portfolio/. Slugs don't always match the
// file names (and the extensions differ: some are .jpg, some .png), so each
// project is mapped explicitly. Add a line here when you add a new project.
const projectImages: Record<string, string> = {
  "fire-extinguisher": "fire-extinguisher.jpg",
  "elite-glute": "elite-glute.jpg",
  "ring-builder": "ring-builder.jpg",
  "furniture-viewer": "furniture-viewer.png",
  "industrial-parts": "industrial-parts.png",
  "lighting-builder": "lightting-builder.png",
  "automotive-configurator": "automative-configurator.png",
  "jewellery-customiser": "jewellery-customiser.png",
};

const filters = ["All", "Retail", "Furniture", "Manufacturing", "AR/VR"] as const;

export default function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <Seo
        title="Portfolio"
        description="Recent 3D configurator projects across retail, furniture, manufacturing and AR/VR."
        path="/portfolio"
      />

      <Section tone="ink" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px] pb-16">
        <Container>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight max-w-2xl">
              Recent configurator projects
            </h1>
            <p className="mt-6 text-mist text-[17px] max-w-xl leading-relaxed">
              From sneaker brands to auto manufacturers — a selection of real-time 3D and AR
              experiences we've delivered.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="vellum">
        <Container>
          <div className="-mx-6 md:mx-0 px-6 md:px-0 flex gap-1 overflow-x-auto scrollbar-none border-b border-hairline mb-8 md:mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative shrink-0 whitespace-nowrap px-4 py-3.5 text-[14px] font-medium transition-colors ${
                  active === f ? "text-ink" : "text-graphite/50 hover:text-graphite"
                }`}
              >
                {f}
                {active === f && (
                  <motion.span layoutId="portfolio-tab" className="absolute left-0 right-0 -bottom-px h-[2px] bg-brass" />
                )}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      <Section tone="ink" marks={false}>
        <Container className="text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl">Start your project</h2>
            <div className="mt-7">
              <Button to="/contact" tone="onDark" magnetic icon>
                Book a Free Demo
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  // Projects with a live configurator open it directly (new tab); the URL is
  // stored as `live` in projectDetails (src/content/work.ts).
  const liveUrl = projectDetails[project.slug]?.live;
  const inner = (
    <div className="group rounded-md overflow-hidden border border-hairline bg-vellum-white h-full transition-all duration-300 ease-instrument hover:-translate-y-1.5 hover:shadow-xl hover:border-brass/50">
      <Media
        src={projectImages[project.slug] ? `/images/portfolio/${projectImages[project.slug]}` : undefined}
        alt={project.name}
        className="h-48"
        imgClassName="transition-transform duration-700 ease-instrument group-hover:scale-110"
        fallback={
          <div className="h-full bg-gradient-to-br from-ink to-blueprint relative">
            <div className="absolute inset-0 transition-transform duration-700 ease-instrument group-hover:scale-110 bg-[radial-gradient(circle_at_70%_30%,rgba(199,168,99,0.22),transparent_60%)]" />
          </div>
        }
      >
        <span className="absolute top-3 left-3 text-[11px] text-vellum bg-ink/50 px-2 py-1 rounded-sm z-10">{project.category}</span>
      </Media>
      <div className="p-6">
        <h3 className="font-serif text-lg text-ink transition-colors group-hover:text-brass-dark">{project.name}</h3>
        <p className="mt-2 text-[13.5px] text-graphite/70 leading-relaxed">{project.summary}</p>
        {liveUrl && (
          <p className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-brass-dark">
            Open live configurator
            <ArrowUpRight size={14} strokeWidth={2} />
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] text-graphite/60 border border-hairline px-2 py-0.5 rounded-sm transition-colors group-hover:border-brass/40 group-hover:text-brass-dark"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
  if (liveUrl) {
    return (
      <a
        href={`https://${liveUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
        aria-label={`${project.name} — open live configurator (opens in a new tab)`}
      >
        {inner}
      </a>
    );
  }
  return project.hasDetailPage ? (
    <Link to={`/project/${project.slug}`} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}
