import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" description="How OTG Tech Hub collects and uses your data." path="/privacy" />
      <Section tone="vellum" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px]">
        <Container className="max-w-2xl">
          <Reveal>
            <h1 className="font-serif text-4xl text-ink mb-8">Privacy Policy</h1>
            <div className="space-y-5 text-[15px] text-graphite/80 leading-relaxed">
              <p>We collect the information you provide through our contact and booking forms — name, email, company, and project details — solely to respond to your enquiry and deliver our services.</p>
              <p>We use Google Analytics to understand how visitors use this site, only after you accept our cookie banner. You may decline analytics cookies at any time.</p>
              <p>We do not sell your data to third parties. For any privacy request, contact us at otgdevops001@gmail.com.</p>
              <p className="text-graphite/50 text-[13px]">Last updated: September 2026.</p>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
