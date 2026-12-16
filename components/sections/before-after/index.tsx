import { Reveal } from "@/components/ui/reveal";
import { ComparisonSlider } from "./comparison-slider";
import { HeliosInstall, TypicalInstall } from "./house-illustration";

export function BeforeAfter() {
  return (
    <section className="section bg-sand">
      <div className="gutter">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal as="p" className="eyebrow">
              Before / after
            </Reveal>
            <Reveal as="h2" className="display t-h2 mt-6">
              Same roof. Done right.
            </Reveal>
          </div>
          <Reveal as="p" className="sub lg:text-right">
            Drag to compare a typical install with ours.
          </Reveal>
        </div>
        <ComparisonSlider before={<TypicalInstall />} after={<HeliosInstall />} />
      </div>
    </section>
  );
}
