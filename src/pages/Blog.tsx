import { ArrowRight, FileText } from "lucide-react";
import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Media } from "../components/Media";
import { NewsletterForm } from "../components/NewsletterForm";
import { blogPosts, type BlogPost } from "../content/work";

/** "August 2026" -> "Aug 2026" */
const shortDate = (date: string) => date.replace(/^([A-Za-z]{3})[A-Za-z]*/, "$1");

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  const cta = post.external ? "Read on LinkedIn" : "Read more";
  const ctaClass = "inline-flex items-center gap-1.5 text-[13px] font-medium text-brass-dark";
  const arrow = (
    <ArrowRight
      size={14}
      strokeWidth={2}
      className="transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden
    />
  );

  return (
    <Reveal delay={(index % 3) * 0.06} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-vellum transition-all duration-300 ease-instrument hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-brass/60">
        {/* Cover: post.image, else public/images/blog/<slug>.jpg. Falls back to a placeholder if neither loads. */}
        <Media
          src={post.image ?? `/images/blog/${post.slug}.jpg`}
          alt=""
          className="aspect-[1.91/1] bg-vellum-dim"
          imgClassName="absolute inset-0 transition-transform duration-500 ease-instrument group-hover:scale-[1.03]"
          fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-vellum-dim text-ink/25">
              <FileText size={34} strokeWidth={1.25} aria-hidden />
            </div>
          }
        />

        <div className="flex flex-1 flex-col p-6">
          <span
            className={`self-start rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white ${
              post.category === "LinkedIn" ? "bg-[#0A66C2]" : "bg-ink"
            }`}
          >
            {post.category}
          </span>

          <h2 className="mt-4 font-serif text-[1.1rem] leading-snug text-ink">{post.title}</h2>

          <p className="mt-3 text-[12px] text-graphite/60">
            {shortDate(post.date)} · {post.readTime} read
          </p>

          <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-graphite/80">{post.excerpt}</p>

          <div className="mt-5">
            {post.href ? (
              // The ::after makes the whole card clickable, not just this text.
              <a
                href={post.href}
                target={post.external ? "_blank" : undefined}
                rel={post.external ? "noopener noreferrer" : undefined}
                aria-label={`${cta}: ${post.title}`}
                className={`${ctaClass} after:absolute after:inset-0 after:content-['']`}
              >
                {cta}
                {arrow}
              </a>
            ) : (
              <span className={ctaClass}>
                {cta}
                {arrow}
              </span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Blog() {
  return (
    <>
      <Seo
        title="Blog"
        description="Practical insights on 3D configurators, AR development, and selling more with interactive product experiences."
        path="/blog"
      />

      <Section tone="vellum" marks={false} className="!bg-vellum-dim pt-[104px] sm:pt-[124px] md:pt-[148px] lg:pt-[152px] pb-12 md:pb-14 lg:pb-16">
        <Container>
          <Reveal>
            <p className="flex items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-blueprint">
              <span className="h-px w-7 bg-blueprint" aria-hidden />
              Insights
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.3rem,4.6vw,3.4rem)] leading-tight text-ink">
              From the <span className="text-blueprint">blog</span>
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-graphite/80">
              Practical insights on 3D configurators, AR development, and selling more with
              interactive product experiences.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="white" marks={false} className="pt-12 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" marks={false}>
        <Container className="max-w-2xl">
          <NewsletterForm />
        </Container>
      </Section>
    </>
  );
}
