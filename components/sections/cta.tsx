import { QuoteButton } from "@/components/quote/quote-provider";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Scrub } from "@/components/ui/scrub";

export function Cta() {
  return (
    <section className="relative overflow-hidden bg-[#121312] text-white">
      <Scrub effect="band" className="absolute inset-0">
        <Photo
          id={6601008}
          alt=""
          sizes="(min-width: 768px) 100vw, 200vw"
          className="h-[120%] w-full object-cover"
        />
      </Scrub>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
      <div className="gutter relative flex min-h-[86vh] flex-col items-center justify-center py-32 text-center">
        <Reveal as="h2" className="display text-[clamp(3.2rem,8.5vw,9rem)]">
          Ready when
          <br />
          your roof is.
        </Reveal>
        <Reveal as="p" className="mt-8 max-w-md text-[18px] text-white/80">
          Three quick questions. A roof layout in your inbox within a day.
        </Reveal>
        <Reveal className="mt-10">
          <QuoteButton className="btn btn-white group">
            Request a Custom Quote{" "}
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </QuoteButton>
        </Reveal>
      </div>
    </section>
  );
}
