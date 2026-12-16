import { Preloader } from "@/components/layout/preloader";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { QuoteProvider } from "@/components/quote/quote-provider";
import { BeforeAfter } from "@/components/sections/before-after";
import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Rebates } from "@/components/sections/rebates";
import { Savings } from "@/components/sections/savings";
import { Statement } from "@/components/sections/statement";
import { Systems } from "@/components/sections/systems";
import { Testimonial } from "@/components/sections/testimonial";

export default function HomePage() {
  return (
    <QuoteProvider>
      <Preloader />
      <SmoothScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Statement />
        <Marquee />
        <Systems />
        <Savings />
        <Projects />
        <BeforeAfter />
        <Process />
        <Testimonial />
        <Rebates />
        <Cta />
      </main>
      <SiteFooter />
    </QuoteProvider>
  );
}
