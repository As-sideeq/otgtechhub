import { Link } from "react-router-dom";
import { contact, footerColumns, site } from "../content/site";
import { Container } from "./Layout";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-ink text-vellum">
      <Container className="pt-14 pb-8 md:pt-20 md:pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 font-serif text-xl text-vellum mb-4">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-vellum/90">
                <img src="/logo-mark.png" alt="" className="h-8 w-8 object-contain" />
              </span>
              {site.name}
            </Link>
            <p className="text-mist text-[15px] leading-relaxed max-w-xs">{site.description}</p>
          </div>

          <FooterCol title="Pages" links={footerColumns.pages} />
          <FooterCol title="Services" links={footerColumns.services} />

          <div className="col-span-2 lg:col-span-3 min-w-0">
            <h3 className="font-sans text-[13px] font-semibold text-brass-light mb-4">Contact</h3>
            <ul className="space-y-2.5 text-[15px] text-mist">
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-vellum transition-colors break-all">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} className="hover:text-vellum transition-colors" target="_blank" rel="noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </li>
              <li>{contact.location}</li>
            </ul>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
              {contact.social.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-mist hover:text-brass-light text-[13px] transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-hairline-dark">
          <NewsletterForm />
        </div>

        <div className="mt-8 md:mt-10 pt-6 border-t border-hairline-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-mist text-center sm:text-left">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-vellum transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-vellum transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div className="col-span-1 lg:col-span-2 min-w-0">
      <h3 className="font-sans text-[13px] font-semibold text-brass-light mb-4">{title}</h3>
      <ul className="space-y-1 text-[15px] text-mist">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="inline-block py-1.5 hover:text-vellum transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
