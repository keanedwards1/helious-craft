import { QuoteButton } from "@/components/quote/quote-provider";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { FaqList } from "./faq-list";

const REBATES = [
  { figure: "30%", title: "Federal tax credit", detail: "If eligible. We check first." },
  { figure: "$/kWh", title: "Battery incentives", detail: "State and utility programs." },
  { figure: "$0", title: "Added property tax", detail: "Excluded in many states." },
  { figure: "100%", title: "Paperwork handled", detail: "Permits, HOA, utility, rebates.", highlight: true },
];

export function Rebates() {
  return (
    <section id="rebates" className="gutter section">
      <Reveal as="p" className="eyebrow">
        Rebates &amp; answers
      </Reveal>
      <Reveal as="h2" className="display t-h2 mt-6 max-w-[12ch]">
        The fine print, printed large.
      </Reveal>

      <Reveal className="mt-16 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {REBATES.map(({ figure, title, detail, highlight }) => (
          <div key={title} className="bg-bg p-8 lg:p-10">
            <p className={`num text-[56px] leading-none${highlight ? " text-amber" : ""}`}>{figure}</p>
            <p className="mt-8 text-[16px] font-medium">{title}</p>
            <p className="mt-1 text-[14.5px] text-muted">{detail}</p>
          </div>
        ))}
      </Reveal>

      <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h3 className="t-h3">Questions, answered.</h3>
          <QuoteButton className="btn btn-ink group mt-8">
            Ask the crew{" "}
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </QuoteButton>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <FaqList />
        </Reveal>
      </div>
    </section>
  );
}
