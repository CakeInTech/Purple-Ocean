"use client";
// Aceternity UI "Sticky Scroll Reveal", reworked to follow page scroll
// (no inner scroll container) and restyled for the Purple Ocean dye world.
import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export type StickyItem = {
  title: string;
  description: string;
  meta?: React.ReactNode;
  content?: React.ReactNode;
};

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: StickyItem[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(content.length - 1, Math.max(0, Math.floor(latest * content.length)));
    setActiveCard(idx);
  });

  return (
    <div ref={ref} className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        {content.map((item, index) => (
          <motion.article
            key={item.title + index}
            animate={{ opacity: activeCard === index ? 1 : 0.38 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-murex/25 py-12 first:border-t-0 first:pt-0 max-lg:!opacity-100 lg:min-h-[62vh] lg:py-16"
          >
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] tracking-[-0.01em] text-ink">
              {item.title}
            </h3>
            {item.meta}
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-soft">{item.description}</p>
            {/* On small screens the visual sits under its own copy. */}
            <div className="mt-8 lg:hidden">{item.content}</div>
          </motion.article>
        ))}
      </div>
      <div className="hidden lg:col-span-6 lg:block">
        <div className={cn("sticky top-28 h-[min(30rem,70vh)]", contentClassName)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              {content[activeCard]?.content ?? null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
