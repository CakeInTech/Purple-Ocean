"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { zones } from "@/content/depth";
import { cn } from "@/lib/utils";

/** Fixed sounding line on the right edge: shows how deep the visitor is. */
export function DepthGauge() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = zones
      .map((z) => document.getElementById(z.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = zones.findIndex((z) => z.id === e.target.id);
            if (idx >= 0) setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const current = zones[active];
  const deep = active >= 2;

  return (
    <nav
      aria-label="Page depth"
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <div className="pointer-events-auto flex items-center gap-3">
        <AnimatePresence mode="wait">
          <motion.span
            key={current.id}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn("tabular text-right text-xs leading-tight", deep ? "text-haze" : "text-ink-soft")}
          >
            <span className="block font-semibold">{current.depth}</span>
            <span className="block">{current.zone}</span>
          </motion.span>
        </AnimatePresence>
        <ol className="flex flex-col overflow-hidden rounded-full ring-1 ring-white/25">
          {zones.map((z, i) => (
            <li key={z.id}>
              <a
                href={`#${z.id}`}
                aria-label={`${z.label}, ${z.zone}`}
                aria-current={i === active ? "location" : undefined}
                style={{ backgroundColor: z.color }}
                className={cn(
                  "block w-3 transition-[height] duration-500 ease-out",
                  i === active ? "h-12" : "h-6",
                )}
              />
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
