"use client";

import { useEffect, useState } from "react";
import { QuoteButton } from "@/components/quote/quote-provider";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { lockScroll, onScrollFrame } from "@/lib/scroll";
import { NAV_LINKS, SITE } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const DESKTOP = "(min-width: 1024px)";

/** The nav link for the section crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(`#${current.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  useEffect(
    () =>
      onScrollFrame(() => {
        const past = window.scrollY > 40;
        return () => setScrolled(past);
      }),
    [],
  );

  useEffect(() => {
    if (!menuOpen) return;
    const unlock = lockScroll();
    const desktop = window.matchMedia(DESKTOP);
    const close = () => setMenuOpen(false);
    desktop.addEventListener("change", close);
    return () => {
      unlock();
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header id="nav" className={`fixed inset-x-0 top-0 z-50${menuOpen || scrolled ? " solid" : ""}`}>
      <div className="nav-shell">
        <nav className="gutter flex h-[76px] items-center justify-between gap-6" aria-label="Primary">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label={`${SITE.name}, home`}>
            <Logo />
          </a>
          <ul className="hidden items-center gap-10 text-[14.5px] lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="nav-link" aria-current={active === href ? "true" : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle className="mr-2 hidden sm:flex" buttonSize="h-9 w-9" />
            <QuoteButton className="nav-cta btn-sm hidden sm:inline-flex">Get an Estimate</QuoteButton>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-11 w-11 place-items-center lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <Icon name={menuOpen ? "x" : "menu"} className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </div>
      <div
        id="mobileMenu"
        className={`${menuOpen ? "" : "hidden "}h-[calc(100dvh-76px)] overflow-y-auto bg-bg text-ink lg:hidden`}
      >
        <ul className="gutter pt-6">
          {NAV_LINKS.map(({ href, label, longLabel }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-line py-5 font-display text-[30px] font-medium tracking-[-0.03em]"
              >
                {longLabel ?? label}
              </a>
            </li>
          ))}
        </ul>
        <div className="gutter mt-8 grid gap-5 pb-10">
          <QuoteButton onClick={() => setMenuOpen(false)} className="btn btn-amber w-full">
            Get an Estimate
          </QuoteButton>
          <div className="flex items-center justify-between">
            <a href={SITE.phone.href} className="inline-flex items-center gap-2 text-[15px]">
              <Icon name="phone" className="h-4 w-4" />
              {SITE.phone.label}
            </a>
            <ThemeToggle className="flex" buttonSize="h-10 w-10" />
          </div>
        </div>
      </div>
    </header>
  );
}
