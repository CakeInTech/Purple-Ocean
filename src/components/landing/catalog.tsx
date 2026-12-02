"use client";

import {
  IconArrowRight,
  IconBuildingBank,
  IconCheck,
  IconCode,
  IconPlugConnected,
  IconReportMoney,
  IconRoute,
  IconServer,
  IconShieldLock,
  IconShip,
  IconUsers,
  IconWorld,
  type Icon,
} from "@tabler/icons-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Button, EASE, Eyebrow, MONO, Section } from "@/components/landing/ui";

const ADVANCE_SECONDS = 5;

type Sample =
  | { type: "table"; title: string; columns: string[]; rows: string[][] }
  | { type: "trail"; title: string; events: { actor: string; action: string; time: string; hash: string }[] }
  | { type: "steps"; title: string; steps: { label: string; note: string }[]; current: number };

type Service = {
  label: string;
  mark: Icon;
  title: string;
  description: string;
  kind: string;
  chips: string[];
  context: string;
  intro: string;
  sample: Sample;
};

const SERVICES: Service[] = [
  {
    label: "ERP",
    mark: IconReportMoney,
    title: "ERP",
    description: "Finance, purchasing, stock and people in one place, so month-end stops being a week of spreadsheets.",
    kind: "IT Solutions",
    chips: ["Finance", "Procurement", "Inventory", "HR & payroll", "Reporting"],
    context: "Procurement · Approvals inbox",
    intro: "Purchase orders waiting on a decision. Anything over the limit needs a second approver.",
    sample: {
      type: "table",
      title: "Purchase order approvals",
      columns: ["Ref", "Item", "Amount AED", "Status"],
      rows: [
        ["PO-0187", "Office laptops (12)", "54,600", "Needs 2nd approval"],
        ["PO-0186", "Warehouse racking", "18,250", "Approved"],
        ["PO-0185", "Fleet servicing", "9,800", "Awaiting approval"],
        ["PO-0184", "Printer toner", "2,140", "Approved"],
      ],
    },
  },
  {
    label: "E-Government",
    mark: IconBuildingBank,
    title: "E-Government",
    description: "Services citizens can use from their phone, and a record that holds up when someone asks who approved what.",
    kind: "IT Solutions",
    chips: ["Citizen portals", "Licensing & permits", "Case & records", "Two-person approvals", "Audit trail"],
    context: "Ministry of Trade (sample) · Licence LIC-0418",
    intro: "Every step is signed and chained to the one before, so the record cannot be quietly changed.",
    sample: {
      type: "trail",
      title: "Licence application audit trail",
      events: [
        { actor: "Applicant", action: "Submitted application and documents", time: "09:12", hash: "4e1a9c" },
        { actor: "Reviewing officer", action: "Checked documents against requirements", time: "10:05", hash: "b72d03" },
        { actor: "Second officer", action: "Approved the application", time: "11:40", hash: "19fe6b" },
        { actor: "System", action: "Issued trade licence", time: "11:42", hash: "c05a8e" },
      ],
    },
  },
  {
    label: "Custom software",
    mark: IconCode,
    title: "Custom software",
    description: "Web and mobile apps shaped around how your people already work, not the other way round.",
    kind: "IT Solutions",
    chips: ["Discovery", "Web & mobile apps", "Integrations", "Hosting & support"],
    context: "Project plan · Field inspections app",
    intro: "We draw the process on a whiteboard before anyone writes a line of code.",
    sample: {
      type: "steps",
      title: "Delivery steps",
      current: 3,
      steps: [
        { label: "Workshop", note: "Goals, users and constraints" },
        { label: "Process map", note: "How the work flows today" },
        { label: "Prototype", note: "Clickable screens to test early" },
        { label: "Build", note: "Weekly releases you can try" },
        { label: "Integrate", note: "Connect to existing systems" },
        { label: "Run & support", note: "Hosting, fixes and changes" },
      ],
    },
  },
  {
    label: "General trading",
    mark: IconShip,
    title: "General trading",
    description: "We trade a wide range of goods: we find suppliers, check them properly before you pay, and bring the goods to you through the UAE.",
    kind: "General Trading",
    chips: ["Product sourcing", "Supplier vetting", "Shipping coordination", "East to West"],
    context: "Consolidated shipment CS-1042",
    intro: "Goods from several suppliers, moved as one tracked shipment.",
    sample: {
      type: "table",
      title: "Shipment legs",
      columns: ["From", "To", "Mode", "Status"],
      rows: [
        ["Shanghai", "Jebel Ali", "Sea", "In transit"],
        ["Mumbai", "Dubai", "Air", "Delivered"],
        ["Jebel Ali", "Mogadishu", "Sea", "Booked"],
      ],
    },
  },
];

const FEATURES: { icon: Icon; label: string }[] = [
  { icon: IconRoute, label: "We map the work before the code" },
  { icon: IconUsers, label: "Two-person approvals" },
  { icon: IconShieldLock, label: "An audit trail nobody can edit" },
  { icon: IconPlugConnected, label: "Works with what you already have" },
  { icon: IconServer, label: "We stay after launch" },
  { icon: IconWorld, label: "Suppliers across Asia" },
];

export function Catalog() {
  const reduceMotion = !!useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const service = SERVICES[active];
  const autoplay = !reduceMotion && !paused && !manual && inView;

  const select = (index: number) => {
    setActive(index);
    setManual(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: (active + 1) % SERVICES.length,
      ArrowRight: (active + 1) % SERVICES.length,
      ArrowUp: (active - 1 + SERVICES.length) % SERVICES.length,
      ArrowLeft: (active - 1 + SERVICES.length) % SERVICES.length,
      Home: 0,
      End: SERVICES.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="services" labelledBy={`${id}-heading`} className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:pt-6">
          <Eyebrow>What we do</Eyebrow>
          <h2
            id={`${id}-heading`}
            className="mt-6 max-w-[18ch] text-4xl tracking-tight text-balance sm:text-5xl lg:text-4xl xl:text-5xl"
          >
            General trading and <br className="max-sm:hidden" />
            IT solutions
          </h2>
          <p className="mt-5 max-w-[44ch] text-base text-pretty text-(--paper)/60">
            Purple Ocean FZE does two things: general trading and IT solutions. The ministries and
            companies we work with rarely have only a supply problem or only a software problem.
            Keeping both under one roof means fewer handovers and one number to call.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact" variant="secondary" size="lg" rounded>
              Start a project
              <IconArrowRight data-icon="inline-end" aria-hidden />
            </Button>
            <Button href="#edqio" variant="outline" size="lg" rounded>
              See Edqio
            </Button>
          </div>
          <ul role="list" className="mt-12 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-black/[0.06] pt-8 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li key={feature.label} className="flex items-center gap-3 text-sm text-(--paper)/75">
                <feature.icon className="size-4 shrink-0 text-(--paper)/45" stroke={1.75} aria-hidden />
                {feature.label}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-[20px] bg-[#efebe4] p-1.5 shadow-[0_30px_80px_-30px_rgba(31,22,48,0.128)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex flex-col gap-1.5 sm:flex-row lg:h-[580px]">
            <div
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="flex shrink-0 gap-1 overflow-x-auto p-1 [scrollbar-width:none] sm:w-14 sm:flex-col sm:overflow-visible"
            >
              {SERVICES.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`${id}-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    aria-label={item.label}
                    title={item.label}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    className={cn(
                      "group relative grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)",
                      selected ? "text-(--paper)" : "text-(--paper)/45 hover:text-(--paper)/80",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${id}-rail`}
                        className="absolute inset-0 rounded-xl bg-black/[0.07] ring-1 ring-black/10"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.45 }}
                      />
                    )}
                    <item.mark
                      className={cn(
                        "relative size-6 transition-opacity duration-200",
                        selected ? "opacity-100" : "opacity-70 group-hover:opacity-100",
                      )}
                    />
                    {selected && (
                      <motion.span
                        key={`${active}-${autoplay}`}
                        aria-hidden
                        className="absolute inset-x-3 bottom-1 h-px origin-left rounded-full bg-(--brand)"
                        initial={{ scaleX: autoplay ? 0 : 1, opacity: autoplay ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={autoplay ? { duration: ADVANCE_SECONDS, ease: "linear" } : { duration: 0 }}
                        onAnimationComplete={() => {
                          if (autoplay) setActive((current) => (current + 1) % SERVICES.length);
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${active}`}
              className="relative grid min-h-[520px] min-w-0 flex-1 overflow-hidden rounded-[14px] bg-[#faf8f5] shadow-[0_1px_2px_rgba(31,22,48,0.096),0_4px_12px_-2px_rgba(31,22,48,0.088),0_16px_32px_-12px_rgba(31,22,48,0.112)]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 10, filter: reduceMotion ? "blur(0px)" : "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -10, filter: reduceMotion ? "blur(0px)" : "blur(8px)" }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
                >
                  <ServicePane service={service} reduceMotion={reduceMotion} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ServicePane({ service, reduceMotion }: { service: Service; reduceMotion: boolean }) {
  const stagger = (i: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: EASE, delay: reduceMotion ? 0 : 0.1 + i * 0.07 },
  });
  const Mark = service.mark;
  const sample = service.sample;

  return (
    <>
      <motion.div {...stagger(0)} className="border-b border-black/[0.06] p-5">
        <div className="flex items-center gap-2.5">
          <Mark className="size-6 shrink-0 text-(--brand)" stroke={1.75} aria-hidden />
          <h3 className="truncate text-lg font-medium tracking-tight">{service.title}</h3>
        </div>
        <p className="mt-2 max-w-[52ch] text-sm text-pretty text-(--paper)/55">{service.description}</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] py-1 pr-2.5 pl-1.5 text-xs text-(--paper)/80 ring-1 ring-black/10">
            <Mark className="size-3.5" stroke={2} aria-hidden />
            {service.kind}
          </span>
          {service.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-black/[0.05] px-2.5 py-1 text-xs text-(--paper)/65 ring-1 ring-black/[0.06]"
            >
              {chip}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="relative min-h-0 flex-1 overflow-hidden p-5 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
        <motion.div {...stagger(1)} className="flex items-center justify-between gap-3">
          <p className="truncate text-xs text-(--paper)/50" style={MONO}>
            {service.context}
          </p>
          <span className="shrink-0 rounded-full bg-black/[0.04] px-2 py-0.5 text-[11px] text-(--paper)/45 ring-1 ring-black/[0.08]">
            Sample data
          </span>
        </motion.div>

        <motion.p {...stagger(2)} className="mt-3 max-w-[56ch] text-sm text-pretty text-(--paper)/85">
          {service.intro}
        </motion.p>

        <motion.div {...stagger(3)} className="mt-4 border-t border-black/[0.06] pt-4">
          <p className="text-sm font-medium text-(--paper)/90">{sample.title}</p>
          {sample.type === "table" && <SampleTable columns={sample.columns} rows={sample.rows} />}
          {sample.type === "trail" && (
            <ol role="list" className="mt-3 space-y-0">
              {sample.events.map((event, i) => (
                <li key={event.hash} className="relative flex gap-3 pb-4 last:pb-0">
                  {i < sample.events.length - 1 && (
                    <span aria-hidden className="absolute top-5 bottom-0 left-[9px] w-px bg-black/10" />
                  )}
                  <span className="relative mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-(--brand)/15 ring-1 ring-(--brand)/40">
                    <IconCheck className="size-2.5 text-(--brand)" stroke={3} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-(--paper)/85">
                      <span className="font-medium">{event.actor}</span>
                      <span className="text-xs text-(--paper)/40 tabular-nums">{event.time}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-(--paper)/55">{event.action}</p>
                  </div>
                  <span className="shrink-0 self-start text-[11px] text-(--paper)/35" style={MONO}>
                    #{event.hash}
                  </span>
                </li>
              ))}
            </ol>
          )}
          {sample.type === "steps" && (
            <ol role="list" className="mt-3 overflow-hidden rounded-lg ring-1 ring-black/10">
              {sample.steps.map((step, i) => {
                const done = i < sample.current;
                const current = i === sample.current;
                return (
                  <li
                    key={step.label}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "flex items-center gap-3 border-t border-black/[0.06] px-3 py-2.5 text-xs first:border-t-0",
                      current && "bg-black/[0.04]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-5 shrink-0 place-items-center rounded-full text-[10px] tabular-nums ring-1",
                        done && "bg-(--brand)/15 text-(--brand) ring-(--brand)/40",
                        current && "bg-(--brand) text-white ring-(--brand)",
                        !done && !current && "text-(--paper)/40 ring-black/15",
                      )}
                      style={MONO}
                    >
                      {done ? <IconCheck className="size-3" stroke={3} aria-hidden /> : i + 1}
                    </span>
                    <span className={cn("font-medium", done || current ? "text-(--paper)/90" : "text-(--paper)/55")}>
                      {step.label}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-(--paper)/45">{step.note}</span>
                    {current && <span className="shrink-0 text-[11px] text-(--brand)">In progress</span>}
                    {done && <span className="sr-only">Done</span>}
                  </li>
                );
              })}
            </ol>
          )}
        </motion.div>
      </div>
    </>
  );
}

function SampleTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg ring-1 ring-black/10 [scrollbar-width:none]">
      <table className="w-full text-left text-xs whitespace-nowrap">
        <thead className="bg-black/[0.04] text-(--paper)/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="border-r border-black/[0.06] px-3 py-2.5 font-medium last:border-r-0">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-(--paper)/80">
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-black/[0.06]">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className="border-r border-black/[0.06] px-3 py-2.5 tabular-nums last:border-r-0"
                  style={i === 0 ? MONO : undefined}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
