"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { edqio } from "@/content/site";
import { EdqioScreen } from "./edqio-screen";
import { IconArrowUpRight } from "@tabler/icons-react";

export function EdqioShowcase() {
  return (
    <section id="edqio" className="on-deep cloth-dark relative bg-murex text-foam">
      <ContainerScroll
        titleComponent={
          <div className="px-4">
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[1] tracking-[-0.015em]">
              Edqio: {edqio.headline.toLowerCase()}
            </h2>
            <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-haze">{edqio.summary}</p>
            <div className="mt-8 mb-16 flex justify-center md:mb-20">
              <a
                href={edqio.url}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-6 font-semibold text-abyss transition duration-200 hover:-translate-y-0.5 hover:bg-copper-bright"
              >
                Visit edqio.com <IconArrowUpRight size={18} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        }
      >
        <EdqioScreen />
      </ContainerScroll>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 pb-28 sm:px-8 md:-mt-12 lg:pb-36">
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {edqio.features.map((f) => (
            <div key={f.title} className="border-t border-foam/20 py-6">
              <dt className="font-display text-2xl leading-tight">{f.title}</dt>
              <dd className="mt-2 max-w-[38ch] text-haze">{f.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-[70ch] text-sm text-haze">{edqio.credit}</p>
      </div>
    </section>
  );
}
