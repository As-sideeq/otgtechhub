import { useLocation } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Container, Section, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/Motion";
import { ContactForm } from "../components/ContactForm";
import { contact } from "../content/site";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const location = useLocation();
  const prefill = (location.state as { brief?: string } | null)?.brief;

  return (
    <>
      <Seo
        title="Contact"
        description="Book a free 30-minute demo with OTG Tech Hub and see what a real-time 3D configurator could look like for your brand."
        path="/contact"
      />

      <Section tone="vellum" className="pt-[108px] sm:pt-[132px] md:pt-[152px] lg:pt-[168px]">
        <Container>
          <Reveal>
            <SectionHeading
              kicker="Get started"
              title="Book a free demo consultation"
              description="Tell us about your product and we'll show you exactly what a real-time 3D configurator could look like for your brand — in 30 minutes, for free."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-10 md:mt-14">
            <Reveal delay={0.1} className="lg:col-span-5">
              <h3 className="font-serif text-xl text-ink mb-6">Get in touch</h3>
              <ul className="space-y-5">
                <ContactItem icon={<Mail size={18} strokeWidth={1.5} />} label="Email">
                  <a href={`mailto:${contact.email}`} className="hover:text-brass-dark transition-colors">
                    {contact.email}
                  </a>
                </ContactItem>
                <ContactItem icon={<MessageCircle size={18} strokeWidth={1.5} />} label="WhatsApp">
                  <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="hover:text-brass-dark transition-colors">
                    {contact.whatsappDisplay}
                  </a>
                </ContactItem>
                <ContactItem icon={<MapPin size={18} strokeWidth={1.5} />} label="Location">
                  {contact.location}
                </ContactItem>
                <ContactItem icon={<Clock size={18} strokeWidth={1.5} />} label="Response time">
                  {contact.responseTime}
                </ContactItem>
              </ul>

              <div className="mt-10 pt-8 border-t border-hairline">
                <p className="text-[13px] font-medium text-graphite/60 mb-3">Follow the work</p>
                <div className="flex gap-5">
                  {contact.social.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-[14px] text-graphite/70 hover:text-brass-dark transition-colors">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="lg:col-span-7">
              <ContactForm prefill={prefill} />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ContactItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 text-brass shrink-0">{icon}</span>
      <div>
        <p className="text-[12.5px] text-graphite/50">{label}</p>
        <p className="text-[15px] text-graphite mt-0.5">{children}</p>
      </div>
    </li>
  );
}
