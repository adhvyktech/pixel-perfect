import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { site, services, articles } from "@/content/site";
import { logoUrl } from "@/content/images";
import { DotDiamond } from "./Dots";

export function Footer() {
  return (
    <footer className="bg-graphite text-paper border-t border-line-dark">
      <div className="grid gap-12 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
        {/* Studio Identity & Transparent Logo */}
        <div className="md:col-span-4">
          <Link to="/" className="inline-flex transition-opacity hover:opacity-90" aria-label="D’Dezignz Interiors">
            <img
              src={logoUrl}
              alt="D’Dezignz Interiors"
              style={{
                filter:
                  "drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 5px rgba(255,255,255,0.95)) drop-shadow(0 0 14px rgba(255,255,255,0.7))",
              }}
              className="h-14 md:h-16 w-auto object-contain"
              loading="lazy"
            />
          </Link>
          <p className="mt-5 font-display text-base font-medium text-paper">
            {site.tagline}
          </p>
          <p className="mt-3 max-w-sm text-paper/75 text-sm leading-relaxed">
            {site.subTagline}. An interior design studio in Bengaluru with an in-house factory at Gattahalli.
          </p>
          <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-widest text-teal">
            <span className="size-2 rounded-full bg-teal" />
            <span>Bengaluru · Tamil Nadu</span>
          </div>

          {/* Social Media Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            {site.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`D’Dezignz Interiors on ${s.name}`}
                className="inline-flex items-center gap-1.5 border border-line-dark px-3 py-1.5 text-xs uppercase tracking-wider text-paper/85 transition-colors hover:border-teal hover:text-teal"
              >
                {s.name}
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <FooterCol title="Navigate" className="md:col-span-2">
          {site.nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="link-u">
                {n.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        {/* Services */}
        <FooterCol title="Services" className="md:col-span-3">
          {services.slice(0, 7).map((s) => (
            <li key={s.slug}>
              <Link to="/services" className="link-u">
                {s.title}
              </Link>
            </li>
          ))}
        </FooterCol>

        {/* Contact Information */}
        <FooterCol title="Contact" className="md:col-span-3">
          <li>
            <a href={`mailto:${site.email}`} className="link-u text-teal">
              {site.email}
            </a>
          </li>
          {site.phones.map((p) => (
            <li key={p}>
              <a href={`tel:${p.replace(/\s/g, "")}`} className="link-u">
                {p}
              </a>
            </li>
          ))}
          <li className="pt-2 text-paper/75 text-xs leading-relaxed">{site.address}</li>
        </FooterCol>

        {/* Journal Index */}
        <FooterCol title="Journal" className="md:col-span-12 md:col-start-5">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {articles.slice(0, 6).map((a) => (
              <Link key={a.slug} to={`/journal/${a.slug}`} className="link-u">
                {a.title}
              </Link>
            ))}
          </div>
        </FooterCol>
      </div>

      {/* Copyright & Signoff */}
      <div className="flex flex-col gap-4 border-t border-line-dark px-5 py-6 text-xs text-paper/70 md:flex-row md:items-center md:justify-between md:px-10">
        <span>© {new Date().getFullYear()} D’Dezignz Interiors. All rights reserved.</span>
        <DotDiamond />
        <span className="label text-paper/70">Where Function Meets Beauty</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="label mb-5 text-teal">{title}</p>
      <ul className="space-y-2 text-sm">{children}</ul>
    </div>
  );
}
