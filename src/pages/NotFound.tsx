import { Seo } from "../components/Seo";
import { Container, Section } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { Button } from "../components/Button";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="This page doesn't exist." path="/404" />
      <Section tone="ink" className="min-h-svh flex items-center pt-16 md:pt-[88px] lg:pt-[88px]">
        <Container className="text-center">
          <Reveal>
            <p className="font-serif text-brass-light text-2xl mb-3">404</p>
            <h1 className="font-serif text-[clamp(2rem,4vw,3rem)]">This page doesn't exist</h1>
            <p className="mt-4 text-mist max-w-sm mx-auto">
              The page you're looking for may have moved. Head back home or explore our work.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/" tone="onDark" icon>Back to Home</Button>
              <Button to="/portfolio" variant="secondary" tone="onDark">View Portfolio</Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
