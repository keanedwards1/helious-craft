import { Reveal } from "@/components/ui/reveal";
import { StepTabs } from "./step-tabs";

export function Process() {
  return (
    <section id="process" className="gutter section">
      <Reveal as="p" className="eyebrow">
        How it works
      </Reveal>
      <Reveal as="h2" className="display t-h2 mt-6 max-w-[13ch]">
        Handshake to switch-on in 6–10 weeks.
      </Reveal>
      <Reveal className="mt-16 lg:mt-20">
        <StepTabs />
      </Reveal>
    </section>
  );
}
