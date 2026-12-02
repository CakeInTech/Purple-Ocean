import WorldMap from "@/components/ui/world-map";
import { routes } from "@/content/site";

export function GlobalNetwork() {
  return (
    <section id="network" className="on-deep cloth-dark relative bg-aubergine py-24 text-foam lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1] tracking-[-0.015em] lg:col-span-6">
            We connect East to West.
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-haze lg:col-span-5 lg:col-start-8">
            <p>
              We source products from all over the world and provide technology services in ERP, E-Gov and custom
              solutions, connecting suppliers, buyers and governments across regions.
            </p>
            <p>
              Our UAE office is here to help you scale your business, and we make sure your needs are met at every
              step.
            </p>
          </div>
        </div>

        <figure className="mt-14 lg:mt-20">
          <WorldMap dots={routes.map((r) => ({ start: r.from, end: r.to }))} />
          <figcaption className="mt-4 text-sm text-haze">
            Illustrative trade lanes through our UAE hub. Ask us about sourcing for your market.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
