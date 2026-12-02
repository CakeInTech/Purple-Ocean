"use client";

import {
  IconArrowUpRight,
  IconBuildingBank,
  IconCode,
  IconDatabase,
  IconSchool,
  IconShip,
  type Icon,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { EASE, MONO } from "@/components/landing/ui";

const OFFERS: { icon: Icon; title: string; body: string; tags: string[]; href: string }[] = [
  {
    icon: IconDatabase,
    title: "ERP systems",
    body: "For when the books, the stock and the payroll finally agree with each other.",
    tags: ["Finance", "HR", "Reports"],
    href: "#services",
  },
  {
    icon: IconBuildingBank,
    title: "E-Government",
    body: "Licences people can apply for without queueing, and a record nobody can quietly edit.",
    tags: ["Portals", "Permits", "Audit"],
    href: "#services",
  },
  {
    icon: IconCode,
    title: "Custom software",
    body: "The tool your team keeps describing in meetings. We build it, then look after it.",
    tags: ["Web", "Mobile", "APIs"],
    href: "#services",
  },
  {
    icon: IconSchool,
    title: "Edqio for schools",
    body: "Admissions, fees, the school bus and report cards, made for East African schools.",
    tags: ["Parents", "Fees", "Bus"],
    href: "#edqio",
  },
];

const LANE = ["China", "India", "Türkiye", "UAE", "East Africa"];

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-[20px] bg-[#efebe4] p-1.5 shadow-[0_40px_120px_-30px_rgba(110,60,200,0.45)] ring-1 ring-black/[0.06]">
      <div className="relative isolate overflow-hidden rounded-[14px] bg-[#f2ecfb] ring-1 ring-black/[0.06]">

        <div className="flex items-center justify-between px-5 pt-5 text-[11px] tracking-wider text-(--paper)/60 uppercase sm:px-8 sm:pt-7" style={MONO}>
          <span>Purple Ocean FZE</span>
          <span className="hidden sm:inline">General Trading · IT Solutions</span>
        </div>

        <ul role="list" className="grid gap-3 p-5 sm:grid-cols-2 sm:gap-4 sm:p-8 lg:grid-cols-4">
          {OFFERS.map((offer, i) => (
            <motion.li
              key={offer.title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18, filter: reduceMotion ? "blur(0px)" : "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: EASE, delay: 1.1 + i * 0.1 }}
            >
              <a
                href={offer.href}
                className="group flex h-full flex-col rounded-xl bg-white p-4 text-neutral-900 shadow-[0_24px_60px_-24px_rgba(31,22,48,0.096)] ring-1 ring-black/5 transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-5"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-9 place-items-center rounded-lg bg-violet-100 text-violet-700">
                    <offer.icon className="size-5" stroke={1.75} aria-hidden />
                  </span>
                  <IconArrowUpRight
                    className="size-4 text-neutral-300 transition-colors group-hover:text-violet-600"
                    aria-hidden
                  />
                </div>
                <p className="mt-5 font-medium tracking-tight">{offer.title}</p>
                <p className="mt-1 text-sm text-pretty text-neutral-500">{offer.body}</p>
                <div className="mt-auto hidden flex-wrap gap-1.5 pt-5 sm:flex">
                  {offer.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.6 }}
          className="mx-5 mb-5 flex flex-col gap-3 rounded-xl bg-white/70 px-4 py-3 ring-1 ring-black/10 backdrop-blur-md sm:mx-8 sm:mb-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-(--paper)">
            <IconShip className="size-4 text-(--brand)" stroke={1.75} aria-hidden />
            General trading
          </p>
          <ol
            aria-label="Trade lane from Asia through the UAE to East Africa"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-wider text-(--paper)/70 uppercase"
            style={MONO}
          >
            {LANE.map((place, i) => (
              <li key={place} className="flex items-center gap-2">
                <span className={place === "UAE" ? "text-(--brand)" : undefined}>{place}</span>
                {i < LANE.length - 1 && <span aria-hidden className="text-(--paper)/30">→</span>}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  );
}
