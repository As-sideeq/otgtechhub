import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";

export default function Terms() {
  return (
    <>
      <Seo title="Terms" description="Terms of use for the OTG Tech Hub website." path="/terms" />
      <Section tone="vellum" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px]">
        <Container className="max-w-2xl">
          <Reveal>
            <h1 className="font-serif text-4xl text-ink mb-8">Terms</h1>
            <div className="space-y-5 text-[15px] text-graphite/80 leading-relaxed">
              <p>By using this website, you agree to use it for lawful purposes only. Content on this site — including copy, design, and code — is the property of OTG Tech Hub unless otherwise noted.</p>
              <p>Project engagements are governed by a separate signed agreement between OTG Tech Hub and the client, covering scope, timeline, and payment terms.</p>
              <p className="text-graphite/50 text-[13px]">Last updated: September 2026.</p>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
