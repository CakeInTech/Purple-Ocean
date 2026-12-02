import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { services } from "@/content/site";
import { CustomVisual, EgovVisual, ErpVisual, TradeVisual } from "./service-visuals";

const visuals: Record<string, React.ReactNode> = {
  erp: <ErpVisual />,
  egov: <EgovVisual />,
  custom: <CustomVisual />,
  trade: <TradeVisual />,
};

export function Services() {
  const content = services.map((s) => ({
    title: s.title,
    description: s.description,
    meta: <p className="mt-3 text-[0.95rem] font-semibold text-murex">{s.audience}</p>,
    content: visuals[s.id],
  }));

  return (
    <section id="build" className="cloth relative bg-mauve py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 grid gap-6 lg:mb-20 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1] tracking-[-0.015em] text-ink lg:col-span-7">
            Systems we build, and the goods we move.
          </h2>
          <p className="max-w-[46ch] self-end text-lg leading-relaxed text-ink-soft lg:col-span-5">
            One partner for the software your organisation runs on and the supply lines it depends on. We stay on after
            launch to keep both running.
          </p>
        </div>
        <StickyScroll content={content} />
      </div>
    </section>
  );
}
