"use client";

import Link from "next/link";
import { BrandMark, TOKENS } from "@/components/landing/ui";

const COLUMNS: { title: string; links: { label: string; href: string; badge?: string }[] }[] = [
  {
    title: "What we do",
    links: [
      { label: "ERP systems", href: "#services" },
      { label: "E-Government", href: "#services" },
      { label: "Custom software", href: "#services" },
      { label: "Sourcing & logistics", href: "#network" },
    ],
  },
  {
    title: "Edqio",
    links: [
      { label: "For schools", href: "#edqio" },
      { label: "edqio.com", href: "https://www.edqio.com" },
      { label: "Book a demo", href: "#contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we build", href: "#how-we-build" },
      { label: "Leadership", href: "#leadership" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)";

export function Footer() {
  return (
    <footer style={TOKENS} className="bg-(--ink) text-(--paper)">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="col-span-full md:col-span-1">
            <Link href="/" aria-label="Homepage" className={`flex w-fit items-center gap-2 ${focusRing}`}>
              <BrandMark className="size-7 text-(--brand)" />
              <span className="text-lg font-semibold tracking-tight">Purple Ocean</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-base text-pretty text-(--paper)/50 sm:text-sm">
              Software and trade, run from the UAE. ERP, E-Government, custom builds, Edqio for schools, and the shipments in between.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-base font-medium text-(--paper) sm:text-sm">{column.title}</p>
              <ul role="list" className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`inline-flex items-center gap-2 text-base text-(--paper)/55 sm:text-sm transition-colors duration-150 hover:text-(--paper) ${focusRing}`}
                    >
                      {link.label}
                      {link.badge && (
                        <span className="rounded-full bg-(--brand)/15 px-1.5 py-0.5 text-[10px] font-medium text-(--brand)">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/[0.06] pt-6 text-xs text-(--paper)/45 md:flex-row md:items-center md:justify-between">
          <p>Purple Ocean FZE · United Arab Emirates · Making It Work</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="mailto:a.yusuf@purpleocean.us" className={`hover:text-(--paper)/80 ${focusRing}`}>
              a.yusuf@purpleocean.us
            </a>
            <span>© 2026 Purple Ocean FZE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
