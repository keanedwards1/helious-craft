import { Reveal } from "@/components/ui/reveal";
import { Calculator } from "./calculator";

export function Savings() {
  return (
    <section id="savings" className="theme-dark section bg-bg">
      <div className="gutter">
        <Reveal as="p" className="eyebrow">
          Savings calculator
        </Reveal>
        <Reveal as="h2" className="display t-h2 mt-6 max-w-[13ch]">
          Do the math at the kitchen table.
        </Reveal>
        <Reveal as="p" className="sub mt-6">
          {"Slide to your monthly bill. We'll size the system."}
        </Reveal>
        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line lg:mt-20 lg:grid-cols-12">
          <Calculator />
        </Reveal>
      </div>
    </section>
  );
}
