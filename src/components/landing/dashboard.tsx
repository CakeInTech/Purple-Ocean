"use client";

import {
  IconBell,
  IconBolt,
  IconBox,
  IconCalendar,
  IconChartBar,
  IconChevronDown,
  IconChevronLeft,
  IconCpu,
  IconDeviceDesktop,
  IconFileText,
  IconHelpCircle,
  IconListDetails,
  IconMapPin,
  IconMenuDeep,
  IconMoon,
  IconPencil,
  IconPlayerPlay,
  IconPlus,
  IconRocket,
  IconSearch,
  IconSettings,
  IconSun,
  IconTarget,
  IconTerminal2,
  type Icon,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Liveline } from "liveline";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, BrandMark, useLiveSeries } from "@/components/landing/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const ILLUSTRATION_SRC = "/images/landscape.webp";

const MAIN_NAV: { label: string; icon: Icon; count?: number; active?: boolean }[] = [
  { label: "Overview", icon: IconTerminal2 },
  { label: "Projects", icon: IconRocket, active: true },
  { label: "Systems", icon: IconBox },
  { label: "Approvals", icon: IconListDetails, count: 3 },
  { label: "Reports", icon: IconChartBar },
  { label: "Shipments", icon: IconFileText },
];

const RECENT = [
  "Licensing portal: UAT sign-off",
  "ERP: payroll module go-live",
  "Migrate permits archive",
  "Edqio: Term 2 fee run",
  "Supplier audit, Shenzhen",
  "Train front-desk staff",
];

const TABS = ["All projects", "Government", "Enterprise", "Schools"];

const LATENCY = [62, 58, 64, 60, 55, 57, 52, 54, 50, 53, 49, 51, 48, 50, 47, 52, 49, 46, 48, 45, 47, 44, 46, 43];
const THROUGHPUT = [38, 44, 41, 52, 48, 57, 61, 55, 66, 70, 63, 72, 78, 74, 81, 77, 85, 80, 88, 92];

const MODELS: {
  name: string;
  task: string;
  copy: string;
  status: string;
  dot: string;
  replicas: string;
  art: ReactNode;
}[] = [
  {
    name: "Licensing portal",
    task: "E-Government",
    copy: "Citizens apply, pay and track licences online, with two-person approvals.",
    status: "Live",
    dot: "bg-emerald-500",
    replicas: "Phase 2",
    art: <ChatArt />,
  },
  {
    name: "Group ERP rollout",
    task: "ERP",
    copy: "Finance, procurement and payroll moving onto one system.",
    status: "Building",
    dot: "bg-amber-500",
    replicas: "Sprint 6",
    art: <CodeArt />,
  },
  {
    name: "Edqio for schools",
    task: "Education",
    copy: "Admissions, fees, bus tracking and report cards for a school group.",
    status: "Live",
    dot: "bg-emerald-500",
    replicas: "3 campuses",
    art: <AudioArt />,
  },
];

const REGIONS = [
  { city: "Shanghai → Jebel Ali", code: "Sea freight", ms: "In transit", share: "2 × 40′" },
  { city: "Mumbai → Dubai", code: "Air freight", ms: "Cleared", share: "1 pallet" },
  { city: "Jebel Ali → Mogadishu", code: "Sea freight", ms: "Booked", share: "1 × 20′" },
  { city: "Istanbul → Dubai", code: "Road + sea", ms: "Quoted", share: "3 pallets" },
];

const QUICK_STATS: { label: string; value: string; icon: Icon }[] = [
  { label: "Awaiting 2nd approval", value: "6", icon: IconBolt },
  { label: "Audit events today", value: "1,284", icon: IconTarget },
  { label: "POs this week", value: "48", icon: IconChartBar },
  { label: "Open tickets", value: "3", icon: IconCpu },
];

export function Dashboard() {
  const reduceMotion = useReducedMotion();

  const stage = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <div
      role="img"
      aria-label="Sample Purple Ocean client portal showing a live licensing portal, application and purchase-order charts, project cards, shipment lanes and approval stats"
      className="h-[480px] overflow-hidden rounded-2xl bg-white text-[13px] text-neutral-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.75)] outline-1 -outline-offset-1 outline-white/10 sm:h-[600px] lg:h-[720px]"
    >
      <div aria-hidden className="flex h-full">
        <motion.div {...stage(0.5)} className="hidden md:flex">
          <Sidebar />
        </motion.div>

        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
          <motion.div {...stage(0.6)} className="flex shrink-0 items-center justify-between">
            <span className={buttonVariants({ variant: "secondary", size: "sm" })}>
              <IconChevronLeft data-icon="inline-start" />
              Projects
            </span>
            <div className="flex items-center gap-2">
              <span className={buttonVariants({ variant: "outline", size: "icon" })}>
                <IconBell stroke={1.75} />
              </span>
              <span className={buttonVariants()}>
                <IconPencil data-icon="inline-start" className="size-3.5" />
                Request
              </span>
              <span className={cn(buttonVariants({ variant: "secondary", size: "icon" }), "max-sm:hidden")}>
                <IconMenuDeep stroke={1.75} />
              </span>
            </div>
          </motion.div>

          <motion.div
            {...stage(0.72)}
            className="relative isolate shrink-0 overflow-hidden rounded-xl bg-neutral-50 ring-1 ring-black/[0.06]"
          >
            <img
              src={ILLUSTRATION_SRC}
              alt=""
              width={1536}
              height={1024}
              className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[62%] object-cover object-[center_60%] [mask-image:linear-gradient(to_right,transparent,black_45%)] sm:block"
            />
            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-violet-700">Live · Sample data</p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight">Licensing portal</h3>
              <p className="mt-1.5 max-w-[34ch] text-neutral-500">
                Apply, pay and track online. Every decision approved by two officers.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <span className={buttonVariants({ size: "lg" })}>
                  <IconPlus data-icon="inline-start" />
                  New service
                </span>
                <span className={buttonVariants({ variant: "outline", size: "lg" })}>
                  <IconPlayerPlay data-icon="inline-start" />
                  Audit trail
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div {...stage(0.84)} className="flex shrink-0 items-center justify-between gap-3">
            <div className="flex gap-0.5 rounded-xl bg-neutral-100 p-1">
              {TABS.map((tab, i) => (
                <span
                  key={tab}
                  className={cn(
                    "rounded-lg px-3 py-1.5 whitespace-nowrap text-neutral-500",
                    i === 0 && "bg-white font-medium text-neutral-900 shadow-xs ring-1 ring-black/[0.04]",
                    i > 1 && "max-sm:hidden",
                  )}
                >
                  {tab}
                </span>
              ))}
            </div>
            <span className={cn(buttonVariants({ variant: "outline" }), "max-lg:hidden")}>
              <IconCalendar data-icon="inline-start" className="text-neutral-500" />
              This week
              <IconChevronDown data-icon="inline-end" className="text-neutral-400" />
            </span>
          </motion.div>

          <div className="grid min-h-0 grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="min-w-0 space-y-4">
              <section>
                <SectionTitle icon={IconTarget} delay={0.96}>
                  Live metrics
                </SectionTitle>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <motion.div {...stage(1.04)}>
                    <LatencyCard />
                  </motion.div>
                  <motion.div {...stage(1.12)} className="max-sm:hidden">
                    <ThroughputCard />
                  </motion.div>
                </div>
              </section>

              <section className="max-sm:hidden">
                <SectionTitle icon={IconBox} delay={1.2}>
                  Projects
                </SectionTitle>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {MODELS.map((model, i) => (
                    <motion.div
                      key={model.name}
                      {...stage(1.28 + i * 0.08)}
                      className="flex flex-col rounded-xl bg-white p-2.5 ring-1 ring-black/[0.06]"
                    >
                      <div className="grid h-20 place-items-center rounded-lg bg-neutral-50">
                        {model.art}
                      </div>
                      <p className="mt-3 px-1 text-[11px] text-neutral-400">{model.task}</p>
                      <p className="mt-0.5 truncate px-1 font-medium">{model.name}</p>
                      <p className="mt-1 line-clamp-2 px-1 text-xs text-neutral-500">{model.copy}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-black/[0.05] px-1 pt-2.5 text-[11px] text-neutral-500">
                        <span className="flex items-center gap-1.5">
                          <span className={cn("size-1.5 rounded-full", model.dot)} />
                          {model.status}
                        </span>
                        <span className="tabular-nums">{model.replicas}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            <div className="hidden min-w-0 space-y-4 lg:block">
              <section>
                <SectionTitle icon={IconMapPin} delay={1.04}>
                  Shipment lanes
                </SectionTitle>
                <ul className="mt-3 divide-y divide-black/[0.05] rounded-xl ring-1 ring-black/[0.06]">
                  {REGIONS.map((region, i) => (
                    <motion.li
                      key={region.code}
                      {...stage(1.12 + i * 0.06)}
                      className="flex items-center gap-3 px-3 py-2.5"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-neutral-100">
                        <IconMapPin className="size-3.5 text-neutral-500" stroke={1.75} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{region.city}</span>
                        <span className="block text-[11px] text-neutral-400">
                          {region.code} · {region.share}
                        </span>
                      </span>
                      <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-600 tabular-nums">
                        {region.ms}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              <section>
                <SectionTitle icon={IconBolt} delay={1.36}>
                  Approvals
                </SectionTitle>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {QUICK_STATS.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      {...stage(1.44 + i * 0.06)}
                      className="flex items-center gap-2.5 rounded-xl p-3 ring-1 ring-black/[0.06]"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-neutral-100">
                        <stat.icon className="size-3.5 text-neutral-500" stroke={1.75} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold tabular-nums">{stat.value}</span>
                        <span className="block truncate text-[11px] text-neutral-400">{stat.label}</span>
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  delay,
  children,
}: {
  icon: Icon;
  delay: number;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.h4
      initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay }}
      className="flex items-center gap-2 text-sm font-medium"
    >
      <Icon className="size-4 text-neutral-500" stroke={1.75} />
      {children}
    </motion.h4>
  );
}

function Sidebar() {
  return (
    <div className="flex w-52 shrink-0 flex-col border-r border-black/[0.06] bg-neutral-50/80 p-3">
      <div className="flex items-center gap-2.5 px-1">
        <span className="grid size-8 place-items-center rounded-lg bg-neutral-950 text-white">
          <BrandMark className="size-5" />
        </span>
        <span>
          <span className="block font-semibold leading-tight">Purple Ocean</span>
          <span className="block text-[11px] text-neutral-400">Client portal</span>
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-neutral-400 ring-1 ring-black/[0.06]">
        <IconSearch className="size-3.5" />
        Search
        <span className="ml-auto rounded bg-neutral-100 px-1 text-[10px] text-neutral-500">⌘K</span>
      </div>

      <p className="mt-4 px-2 text-[11px] text-neutral-400">Main</p>
      <ul className="mt-1.5 space-y-0.5">
        {MAIN_NAV.map(({ label, icon: Icon, count, active }) => (
          <li
            key={label}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-neutral-600",
              active && "bg-neutral-950 text-white",
            )}
          >
            <Icon className="size-4 shrink-0" stroke={1.75} />
            {label}
            {count && (
              <span className="ml-auto rounded bg-neutral-200/70 px-1 text-[10px] text-neutral-500 tabular-nums">
                {count}
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-4 border-t border-black/[0.06] pt-3">
        <p className="flex items-center justify-between px-2 font-medium">
          Recent work
          <IconChevronDown className="size-3.5 text-neutral-400" />
        </p>
        <ul className="mt-2 ml-3 space-y-1.5 border-l border-black/[0.08] pl-3 text-xs text-neutral-500">
          {RECENT.map((item) => (
            <li key={item} className="truncate">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto space-y-0.5 border-t border-black/[0.06] pt-3 text-neutral-600">
        {[
          { label: "Settings", icon: IconSettings },
          { label: "Help center", icon: IconHelpCircle },
        ].map(({ label, icon: Icon }) => (
          <p key={label} className="flex items-center gap-2.5 px-2 py-1.5">
            <Icon className="size-4" stroke={1.75} />
            {label}
            <IconChevronDown className="ml-auto size-3.5 text-neutral-400" />
          </p>
        ))}
        <div className="mt-2 rounded-lg bg-white p-1.5 ring-1 ring-black/[0.06]">
          <div className="flex items-center gap-2 p-1">
            <span className="grid size-7 place-items-center rounded-md bg-violet-100 text-[11px] font-semibold text-violet-800">PM</span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium">Project manager</span>
              <span className="block truncate text-[10px] text-neutral-400">Sample account</span>
            </span>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-0.5 rounded-md bg-neutral-100 p-0.5 text-[10px] text-neutral-500">
            {[
              { label: "Light", icon: IconSun, active: true },
              { label: "Dark", icon: IconMoon },
              { label: "System", icon: IconDeviceDesktop },
            ].map(({ label, icon: Icon, active }) => (
              <span
                key={label}
                className={cn(
                  "flex items-center justify-center gap-1 rounded py-1",
                  active && "bg-neutral-950 text-white",
                )}
              >
                <Icon className="size-3" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const seedLatency = () => LATENCY;
const stepLatency = (previous: number) =>
  Math.min(64, Math.max(40, previous + (46 - previous) * 0.15 + (Math.random() - 0.5) * 6));

function LatencyCard() {
  const reduceMotion = useReducedMotion();
  const data = useLiveSeries({
    seed: seedLatency,
    step: stepLatency,
    intervalMs: 900,
    active: !reduceMotion,
  });
  const value = data[data.length - 1]?.value ?? 0;

  return (
    <div className="rounded-xl p-4 ring-1 ring-black/[0.06]">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-medium">Applications processed</p>
          <p className="text-[11px] text-neutral-400">Licensing portal</p>
        </div>
        <div className="flex gap-0.5 rounded-md bg-neutral-100 p-0.5 text-[10px] text-neutral-500">
          {["1h", "24h", "7d"].map((range) => (
            <span
              key={range}
              className={cn("rounded px-1.5 py-0.5", range === "24h" && "bg-neutral-950 text-white")}
            >
              {range}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">
        84<span className="ml-1 text-sm font-normal text-neutral-400">/ hour</span>
      </p>
      <p className="text-[11px] text-emerald-600">Sample data</p>
      <div className="mt-3 h-16">
        <Liveline
          data={data}
          value={value}
          loading={data.length === 0}
          theme="light"
          color="#a970ff"
          window={20}
          grid={false}
          badge={false}
          momentum={false}
          scrub={false}
          lineWidth={1.5}
          padding={{ top: 6, right: 8, bottom: 6, left: 0 }}
          lerpSpeed={reduceMotion ? 1 : 0.08}
        />
      </div>
    </div>
  );
}

function ThroughputCard() {
  return (
    <div className="flex h-full flex-col rounded-xl p-4 ring-1 ring-black/[0.06]">
      <p className="font-medium">Purchase orders</p>
      <p className="text-[11px] text-neutral-400">Group ERP</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">
        48<span className="ml-1 text-sm font-normal text-neutral-400">this week</span>
      </p>
      <p className="text-[11px] text-neutral-500">Sample data</p>
      <div className="mt-auto flex h-16 items-end gap-[3px] pt-3">
        {THROUGHPUT.map((value, i) => (
          <span
            key={i}
            className={cn(
              "flex-1 rounded-[2px]",
              i === THROUGHPUT.length - 1 ? "bg-neutral-900" : "bg-neutral-200",
            )}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatArt() {
  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20 text-neutral-400" fill="none">
      <rect x="6" y="6" width="44" height="22" rx="6" className="fill-white stroke-current" />
      <path d="M14 14h28M14 20h18" className="stroke-current" strokeLinecap="round" />
      <rect x="30" y="22" width="44" height="20" rx="6" className="fill-neutral-900" />
      <path d="M38 30h26M38 35h16" className="stroke-white/70" strokeLinecap="round" />
    </svg>
  );
}

function CodeArt() {
  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20 text-neutral-400" fill="none">
      <rect x="10" y="6" width="60" height="36" rx="6" className="fill-white stroke-current" />
      <path d="M26 18l-6 6 6 6M54 18l6 6-6 6" className="stroke-neutral-900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 15l-8 18" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function AudioArt() {
  const bars = [8, 16, 26, 14, 30, 20, 34, 18, 24, 12, 20, 8];
  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20" fill="none">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={9 + i * 5.4}
          y={24 - h / 2}
          width="3"
          height={h}
          rx="1.5"
          className={i === 6 ? "fill-neutral-900" : "fill-neutral-300"}
        />
      ))}
    </svg>
  );
}
