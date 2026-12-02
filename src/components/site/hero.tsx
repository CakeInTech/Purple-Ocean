"use client";

import { motion } from "motion/react";
import { FlipWords } from "@/components/ui/flip-words";
import { NavbarButton } from "@/components/ui/resizable-navbar";
import { audiences, services } from "@/content/site";
import { zones } from "@/content/depth";

export function Hero() {
  return (
    <section id="top" className="cloth relative isolate overflow-hidden bg-lilac pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h1 className="font-display text-[clamp(3rem,8.4vw,6rem)] leading-[0.96] tracking-[-0.02em] text-ink">
            Technology that crosses oceans.
          </h1>

          <p className="mt-8 max-w-[38ch] text-[clamp(1.15rem,1.8vw,1.4rem)] leading-snug text-ink-soft">
            From the UAE, Purple Ocean builds ERP, E-Gov and custom software, and runs the supply lines behind it, for
            <span className="sr-only"> ministries, enterprises, school groups and trade partners.</span>
            <span aria-hidden="true" className="relative inline-block min-w-[9ch] font-semibold text-murex">
              <FlipWords words={audiences} duration={2600} className="px-1.5" />
            </span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <NavbarButton id="hero-cta" href="#contact" className="min-h-12 px-6 text-base">
              Start a project
            </NavbarButton>
            <NavbarButton href="#edqio" variant="secondary" className="min-h-12 px-5 text-base underline decoration-orchid">
              See Edqio, our school platform
            </NavbarButton>
          </div>

          <ul className="mt-16 grid max-w-3xl grid-cols-2 border-t border-murex/20 sm:grid-cols-4">
            {services.map((s) => (
              <li key={s.id} className="border-b border-murex/20 py-4 pr-4 sm:border-b-0">
                <a href="#build" className="group block text-[0.95rem] leading-tight text-ink hover:text-murex">
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <DyeCard />
      </div>
    </section>
  );
}

/** The dye strip: the page's contents as a bath card, surface to abyss. */
function DyeCard() {
  return (
    <nav aria-label="Sections, from surface to depth" className="lg:col-span-4 lg:col-start-9 lg:pt-3">
      <ol className="overflow-hidden rounded-[1.25rem] shadow-[0_24px_48px_-24px_rgba(44,12,54,0.55)] ring-1 ring-murex/15">
        {zones.map((z, i) => (
          <li key={z.id}>
            <motion.a
              href={`#${z.id}`}
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ backgroundColor: z.color, color: z.ink }}
              className="group flex items-end justify-between gap-4 px-5 py-4 transition-[padding] duration-300 ease-out hover:pl-7 sm:py-5"
            >
              <span>
                <span className="block text-[1.05rem] font-semibold leading-tight">{z.label}</span>
                <span className="block text-sm opacity-75">{z.zone}</span>
              </span>
              <span className="tabular text-sm opacity-80">{z.depth}</span>
            </motion.a>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-ink-soft">
        Tyrian purple was traded from East to West for centuries. Scroll down and the page gets darker.
      </p>
    </nav>
  );
}
