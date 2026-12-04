"use client";

import {
  IconArrowRight,
  IconBuildingBank,
  IconCode,
  IconReportMoney,
  IconShip,
  type Icon,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { Button, EASE, Eyebrow, MONO, Section } from "@/components/landing/ui";

type Service = {
  icon: Icon;
  kind: "General Trading" | "IT Solutions";
  title: string;
  description: string;
};

const SERVICES: Service[] = [
  {
    icon: IconShip,
    kind: "General Trading",
    title: "General trading",
    description: "A wide range of goods, sourced from trusted suppliers and delivered through the UAE.",
  },
  {
    icon: IconReportMoney,
    kind: "IT Solutions",
    title: "ERP",
    description: "Finance, purchasing, stock and people in one system.",
  },
  {
    icon: IconBuildingBank,
    kind: "IT Solutions",
    title: "E-Government",
    description: "Online services for citizens, with a clear record of every decision.",
  },
  {
    icon: IconCode,
    kind: "IT Solutions",
    title: "Custom software",
    description: "Web and mobile apps built around how your team works.",
  },
];

export function Catalog() {
  const reduceMotion = useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <Section id="services" labelledBy={`${id}-heading`} className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...reveal()} className="max-w-3xl">
          <Eyebrow>What we do</Eyebrow>
          <h2
            id={`${id}-heading`}
            className="mt-6 max-w-[18ch] text-4xl tracking-tight text-balance sm:text-5xl"
          >
            General trading and IT solutions
          </h2>
          <p className="mt-6 max-w-[62ch] text-base text-pretty text-(--paper)/65 sm:text-lg">
            Purple Ocean FZE is your premier one-stop solution provider, bridging the gap between
            essential product supply and advanced IT innovation. We recognize that complex organizational
            challenges rarely fall neatly into one category. By consolidating general trading and
            specialized IT services under one roof, we eliminate fragmented procurement, streamlining
            your operations and providing a singular, reliable point of accountability for your most
            critical needs.
          </p>
          <div className="mt-8">
            <Button href="#contact" variant="secondary" size="lg" rounded>
              Start a project
              <IconArrowRight data-icon="inline-end" aria-hidden />
            </Button>
          </div>
        </motion.div>

        <ul role="list" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <motion.li
              key={service.title}
              {...reveal(0.05 * i)}
              className="rounded-[20px] bg-[#efebe4] p-1.5 shadow-[0_30px_80px_-30px_rgba(31,22,48,0.128)]"
            >
              <div className="flex h-full flex-col rounded-[14px] bg-(--ink) p-6 ring-1 ring-black/[0.06]">
                <span className="grid size-11 place-items-center rounded-xl bg-(--brand)/10 text-(--brand)">
                  <service.icon className="size-6" stroke={1.75} aria-hidden />
                </span>
                <p className="mt-6 text-xs text-(--paper)/45" style={MONO}>
                  {service.kind.toUpperCase()}
                </p>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{service.title}</h3>
                <p className="mt-2 text-sm text-pretty text-(--paper)/60">{service.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
