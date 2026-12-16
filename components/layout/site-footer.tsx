import type { ReactNode } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { NewsletterForm } from "./newsletter-form";

const SERVICES = ["Home solar", "Battery backup", "Farms & ranches", "Commercial", "Off-grid"];

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="label">{title}</h4>
      <ul className="mt-5 grid gap-3 text-[15px] text-white/70">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="theme-dark overflow-hidden" style={{ background: "rgb(12 13 12)" }}>
      <div className="gutter pb-10 pt-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-h3 text-white">Field notes, four times a year.</p>
            <NewsletterForm />
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <Column title="Explore">
              {NAV_LINKS.map(({ href, label, longLabel }) => (
                <li key={href}>
                  <a href={href} className="hover:text-white">
                    {longLabel ?? label}
                  </a>
                </li>
              ))}
            </Column>
            <Column title="Services">
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </Column>
            <Column title="Contact">
              <li>
                <a href={SITE.phone.href} className="hover:text-white">
                  {SITE.phone.label}
                </a>
              </li>
              <li>Mon–Sat, 7a–6p</li>
              <li>Templeton · Pasadena · Scottsdale</li>
            </Column>
          </div>
        </div>
        <p
          className="mt-24 select-none whitespace-nowrap font-display text-[clamp(3.5rem,15.6vw,20rem)] font-medium leading-[.78] tracking-[-0.065em] text-white/[0.08]"
          aria-hidden="true"
        >
          Helios Craft
        </p>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:justify-between">
          <span>© 2026 {SITE.name}</span>
          <span>Family owned since 2014 · Licensed &amp; insured, CA &amp; AZ</span>
        </div>
      </div>
    </footer>
  );
}
