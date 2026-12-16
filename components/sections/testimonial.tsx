import { CountUp } from "@/components/ui/animated-number";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Scrub } from "@/components/ui/scrub";

export function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-[#121312] text-white" aria-labelledby="crewTitle">
      <Scrub effect="band" className="absolute inset-0">
        <Photo
          id={9875676}
          alt=""
          sizes="(min-width: 768px) 100vw, 200vw"
          className="h-[120%] w-full object-cover opacity-45"
        />
      </Scrub>
      <div className="absolute inset-0 bg-gradient-to-r from-[#121312] via-[#121312]/80 to-[#121312]/30" />
      <div className="gutter section relative grid gap-16 lg:grid-cols-12 lg:items-end">
        <Reveal as="figure" className="lg:col-span-8">
          <blockquote className="display text-[clamp(2rem,4vw,4rem)] !font-normal !leading-[1.1] !tracking-[-0.035em]">
            {
              "“They found a cracked rafter nobody else caught, fixed it, and still finished in two days. The power's gone out four times since. We never noticed.”"
            }
          </blockquote>
          <figcaption className="mt-10 text-[15px] text-white/65">
            <span className="text-white">Ruth &amp; Walt Mendes</span> · Oak Hollow Ranch, Templeton
          </figcaption>
        </Reveal>
        <div className="lg:col-span-4">
          <h2 id="crewTitle" className="sr-only">
            Our crew
          </h2>
          <Reveal as="dl" className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
            <div>
              <dd className="num text-[48px] leading-none">
                <CountUp to={38} />
              </dd>
              <dt className="label mt-3 !text-white/55">Crew</dt>
            </div>
            <div>
              <dd className="num text-[48px] leading-none">
                <CountUp to={11} />
              </dd>
              <dt className="label mt-3 !text-white/55">Master electricians</dt>
            </div>
            <div>
              <dd className="num text-[48px] leading-none text-[#F0A479]">0</dd>
              <dt className="label mt-3 !text-white/55">Subcontractors</dt>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
