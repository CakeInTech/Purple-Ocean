"use client";

import {
  IconArrowUpRight,
  IconBus,
  IconCheck,
  IconCircleDashed,
  IconLock,
  IconMapPin,
  IconReceipt,
  IconRefresh,
  IconSchool,
  IconShieldCheck,
} from "@tabler/icons-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button, EASE, MONO, Section } from "@/components/landing/ui";

type BodyProps = { reduceMotion: boolean };

type ParentView = {
  title: string;
  aside: ReactNode;
  metrics: [string, string][];
  body: (props: BodyProps) => ReactNode;
};

type Tab = {
  label: string;
  description: string;
  badge?: string;
  tag: string;
  screen: string;
  role: string;
  body: (props: BodyProps) => ReactNode;
  parent: ParentView;
};

const ADVANCE_SECONDS = 6;

const CREDIT = "Edqio is a product of Daad Consulting, developed in collaboration with Purple Ocean FZE.";

const TABS: Tab[] = [
  {
    label: "Admissions & setup",
    description: "Set the school up once, then take each applicant from form to first day.",
    tag: "adm",
    screen: "Admissions",
    role: "Admission officer",
    body: (props) => <SetupScreen {...props} />,
    parent: {
      title: "Parent view",
      aside: <StatusDot on>Application</StatusDot>,
      metrics: [
        ["Who sees it", "Parent"],
        ["Updated", "Each step"],
        ["Approval", "Admission officer"],
      ],
      body: (props) => <ParentAdmission {...props} />,
    },
  },
  {
    label: "Fees",
    description: "Invoices, payments and receipts, and a balance parents can actually follow.",
    tag: "fee",
    screen: "Fees",
    role: "Finance officer",
    body: (props) => <FeesScreen {...props} />,
    parent: {
      title: "Parent view",
      aside: <StatusDot on>Term 2 fees</StatusDot>,
      metrics: [
        ["Who sees it", "Parent"],
        ["Updated", "Live"],
        ["Approval", "Finance + Principal"],
      ],
      body: (props) => <ParentFees {...props} />,
    },
  },
  {
    label: "School bus",
    description: "Routes, stops and drivers, and parents can watch the bus coming.",
    tag: "bus",
    screen: "School bus",
    role: "Transport",
    body: (props) => <BusScreen {...props} />,
    parent: {
      title: "Parent view",
      aside: <StatusDot on>Morning route</StatusDot>,
      metrics: [
        ["Who sees it", "Parent"],
        ["Updated", "Live"],
        ["Route", "Morning B"],
      ],
      body: (props) => <ParentBus {...props} />,
    },
  },
  {
    label: "Report cards",
    description: "End-of-term reports with a QR code, so anyone can check one is genuine.",
    badge: "QR",
    tag: "rpt",
    screen: "Report cards",
    role: "Class teacher",
    body: (props) => <ReportScreen {...props} />,
    parent: {
      title: "Parent view",
      aside: <StatusDot on>Published</StatusDot>,
      metrics: [
        ["Who sees it", "Parent + Student"],
        ["Verify", "QR code"],
        ["Approval", "Teacher + Principal"],
      ],
      body: (props) => <ParentReport {...props} />,
    },
  },
  {
    label: "Roles & security",
    description: "Teachers, finance and admissions each see their part. Big changes need a second signature.",
    tag: "sec",
    screen: "Roles",
    role: "Principal",
    body: (props) => <RolesScreen {...props} />,
    parent: {
      title: "Parent view",
      aside: <StatusDot on>Own child only</StatusDot>,
      metrics: [
        ["Who sees it", "By role"],
        ["Changes", "Logged"],
        ["Approval", "Request + approve"],
      ],
      body: (props) => <ParentAccess {...props} />,
    },
  },
];

function blur(reduceMotion: boolean, amount: number) {
  return reduceMotion ? "blur(0px)" : `blur(${amount}px)`;
}

export function Developers() {
  const reduceMotion = !!useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [runs, setRuns] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const tab = TABS[active];
  const autoplay = !reduceMotion && !paused && !manual && inView;

  const select = (index: number) => {
    setActive(index);
    setManual(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % TABS.length,
      ArrowLeft: (active - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const reveal = (delay: number) => ({
    initial: { opacity: 0, filter: blur(reduceMotion, 8), y: reduceMotion ? 0 : 8 },
    whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <Section id="edqio" labelledBy={`${id}-heading`} className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          {...reveal(0)}
          id={`${id}-heading`}
          className="max-w-[22ch] text-4xl tracking-tight text-balance sm:text-5xl"
        >
          Edqio, for schools that have <br className="max-sm:hidden" />
          outgrown the notebook
        </motion.h2>
        <motion.p {...reveal(0.08)} className="mt-5 max-w-[56ch] text-base text-pretty text-(--paper)/60">
          Plenty of schools in East Africa still run admissions, fees and the school bus on paper, WhatsApp
          and phone calls. Edqio brings it into one place, for a single campus or a group of them, and gives
          parents a straight answer on fees, results and where the bus is.
        </motion.p>
        <motion.p {...reveal(0.12)} className="mt-3 max-w-[64ch] text-xs text-pretty text-(--paper)/40">
          {CREDIT}
        </motion.p>
        <motion.div {...reveal(0.16)} className="mt-8 flex flex-wrap gap-3">
          <Button
            href="https://www.edqio.com"
            target="_blank"
            rel="noopener"
            variant="secondary"
            scheme="dark"
            size="lg"
            rounded
          >
            Visit edqio.com
            <span className="sr-only"> (opens in a new tab)</span>
            <IconArrowUpRight data-icon="inline-end" aria-hidden />
          </Button>
          <Button
            href="https://www.edqio.com/#demo"
            target="_blank"
            rel="noopener"
            variant="outline"
            scheme="dark"
            size="lg"
            rounded
          >
            Book a demo
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </motion.div>

        <div
          role="tablist"
          aria-label="Edqio features"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="-mx-6 mt-16 flex snap-x scroll-px-6 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0"
        >
          {TABS.map((item, i) => {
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
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className="group relative w-56 shrink-0 snap-start py-5 pr-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper) md:w-auto"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-white/10" />
                {selected && (
                  <motion.span
                    key={`${active}-${autoplay}`}
                    className="absolute inset-x-0 top-0 h-px origin-left bg-(--brand)"
                    initial={{ scaleX: autoplay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={autoplay ? { duration: ADVANCE_SECONDS, ease: "linear" } : { duration: 0 }}
                    onAnimationComplete={() => {
                      if (autoplay) setActive((current) => (current + 1) % TABS.length);
                    }}
                  />
                )}
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-150",
                      selected ? "text-(--paper)" : "text-(--paper)/55 group-hover:text-(--paper)/80",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-(--brand)/15 px-1.5 py-0.5 text-[11px] font-medium text-(--brand)">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    "mt-1.5 block text-sm text-pretty transition-colors duration-150",
                    selected ? "text-(--paper)/65" : "text-(--paper)/40",
                  )}
                >
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mt-4 border-y border-white/[0.06] bg-white/[0.015] py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:h-[460px] lg:grid-cols-[1.15fr_1fr]">
          <ScreenCard
            tab={tab}
            motionKey={active}
            reduceMotion={reduceMotion}
            onReplay={() => {
              setRuns((r) => r + 1);
              setManual(true);
            }}
          />
          <ParentPanel view={tab.parent} motionKey={active} runKey={runs} reduceMotion={reduceMotion} />
        </div>
      </div>
    </Section>
  );
}

function Swap({
  motionKey,
  reduceMotion,
  delay = 0,
  className,
  children,
}: {
  motionKey: number;
  reduceMotion: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn("grid", className)}>
      <AnimatePresence initial={false}>
        <motion.span
          key={motionKey}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, filter: blur(reduceMotion, 6), y: reduceMotion ? 0 : 6 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: blur(reduceMotion, 6), y: reduceMotion ? 0 : -6 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.4, ease: EASE, delay }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const INNER_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.6),0_4px_12px_-2px_rgba(0,0,0,0.55),0_16px_32px_-12px_rgba(0,0,0,0.7)]";

function SampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium tracking-wide text-(--paper)/55 uppercase",
        className,
      )}
    >
      Sample data
    </span>
  );
}

function ScreenCard({
  tab,
  motionKey,
  reduceMotion,
  onReplay,
}: {
  tab: Tab;
  motionKey: number;
  reduceMotion: boolean;
  onReplay: () => void;
}) {
  return (
    <div className="flex min-h-[340px] min-w-0 flex-col rounded-2xl bg-[#141414] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 pr-1 pl-0.5">
        <div className="flex min-w-0 items-center gap-1">
          <span className={cn("flex h-7 items-center gap-2 rounded-lg bg-[#0a0a0a] pr-3 pl-1.5", INNER_SHADOW)}>
            <span
              className="grid h-4 min-w-5 place-items-center rounded bg-white/[0.08] px-1 text-[9px] font-semibold text-(--paper)/70 uppercase"
              style={MONO}
            >
              <Swap motionKey={motionKey} reduceMotion={reduceMotion}>
                {tab.tag}
              </Swap>
            </span>
            <Swap motionKey={motionKey} reduceMotion={reduceMotion} className="text-xs text-(--paper)/85">
              <span style={MONO}>edqio · {tab.screen}</span>
            </Swap>
          </span>
          <span className="hidden h-7 items-center px-3 text-xs text-(--paper)/30 sm:flex" style={MONO} aria-hidden>
            Sample Academy
          </span>
        </div>

        <div className="flex items-center gap-2">
          <SampleTag className="max-sm:hidden" />
          <Button
            variant="secondary"
            scheme="dark"
            size="sm"
            onClick={onReplay}
            aria-label="Replay the parent view"
          >
            <IconRefresh data-icon="inline-start" className="size-3" aria-hidden />
            Replay
          </Button>
        </div>
      </div>

      <div className={cn("relative mt-1 grid min-h-0 flex-1 overflow-auto rounded-xl bg-[#0a0a0a]", INNER_SHADOW)}>
        <AnimatePresence initial={false}>
          <motion.div
            key={motionKey}
            className="col-start-1 row-start-1 min-w-0"
            exit={{ opacity: 0, filter: blur(reduceMotion, 4), transition: { duration: 0.2 } }}
          >
            {tab.body({ reduceMotion })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex h-8 shrink-0 items-center justify-between gap-3 px-2.5 pt-1 text-[11px] text-(--paper)/40" style={MONO}>
        <span className="flex items-center gap-3">
          <span>Sample Academy</span>
          <span className="max-sm:hidden">Term 2</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 max-sm:hidden">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Sample data
          </span>
          <Swap motionKey={motionKey} reduceMotion={reduceMotion}>
            <span className="whitespace-nowrap">Signed in: {tab.role}</span>
          </Swap>
        </span>
      </div>
    </div>
  );
}

function ParentPanel({
  view,
  motionKey,
  runKey,
  reduceMotion,
}: {
  view: ParentView;
  motionKey: number;
  runKey: number;
  reduceMotion: boolean;
}) {
  return (
    <div className="flex min-h-[360px] flex-col rounded-2xl bg-[#141414] p-1.5 text-(--paper) shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className={cn("flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-[#0a0a0a]", INNER_SHADOW)}>
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/[0.06] px-4">
          <span className="flex items-center gap-2">
            <Swap motionKey={motionKey} reduceMotion={reduceMotion} className="text-sm font-medium">
              {view.title}
            </Swap>
            <SampleTag />
          </span>
          <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.05} className="justify-items-end">
            {view.aside}
          </Swap>
        </div>
        <div className="grid min-h-0 flex-1 place-items-center p-3">
          <div className="flex h-full max-h-[300px] w-full max-w-[300px] flex-col overflow-hidden rounded-[22px] bg-white/[0.025] ring-1 ring-white/[0.08]">
            <div className="flex shrink-0 items-center justify-between px-4 pt-2.5 pb-2 text-[11px] text-(--paper)/45">
              <span className="flex items-center gap-1.5">
                <IconSchool className="size-3.5" stroke={1.75} aria-hidden />
                Edqio Parent
              </span>
              <span className="h-1 w-10 rounded-full bg-white/10" aria-hidden />
              <span>Amina H.</span>
            </div>
            <div className="grid min-h-0 flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${motionKey}-${runKey}`}
                  className="col-start-1 row-start-1 min-h-0"
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.985, filter: blur(reduceMotion, 10) }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.01, filter: blur(reduceMotion, 10) }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
                  style={{ transformOrigin: "50% 0%" }}
                >
                  {view.body({ reduceMotion })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-4 px-4 pt-4 pb-3">
        {view.metrics.map(([label, value], i) => (
          <div key={i} className="min-w-0">
            <dt className="text-xs text-(--paper)/50">
              <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.08 + i * 0.05}>
                {label}
              </Swap>
            </dt>
            <dd className="mt-1 text-base font-semibold tracking-tight">
              <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.12 + i * 0.05}>
                <span className="block truncate">{value}</span>
              </Swap>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function StatusDot({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-(--paper)/50">
      <span className={cn("size-1.5 rounded-full", on ? "bg-(--brand)" : "bg-white/25")} />
      {children}
    </span>
  );
}

/* ---------- shared bits for the mock screens ---------- */

function rowMotion(reduceMotion: boolean, i: number) {
  return {
    initial: { opacity: 0, x: reduceMotion ? 0 : -8, filter: blur(reduceMotion, 4) },
    animate: { opacity: 1, x: 0, filter: "blur(0px)" },
    transition: { duration: reduceMotion ? 0.15 : 0.35, ease: EASE, delay: reduceMotion ? 0 : 0.12 + i * 0.05 },
  };
}

function CheckBadge({ done, reduceMotion, delay }: { done: boolean; reduceMotion: boolean; delay: number }) {
  if (!done) {
    return <IconCircleDashed className="size-4 shrink-0 text-(--paper)/30" stroke={1.75} aria-hidden />;
  }
  return (
    <motion.span
      className="grid size-4 shrink-0 place-items-center rounded-full bg-(--brand) text-white"
      initial={{ scale: reduceMotion ? 1 : 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 24, delay: reduceMotion ? 0 : delay }}
    >
      <IconCheck className="size-2.5" stroke={3} aria-hidden />
    </motion.span>
  );
}

function Bar({ value, reduceMotion, delay }: { value: number; reduceMotion: boolean; delay: number }) {
  return (
    <span className="block h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
      <motion.span
        className="block h-full origin-left rounded-full bg-(--brand)"
        style={{ width: `${value}%` }}
        initial={{ scaleX: reduceMotion ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: reduceMotion ? 0 : delay }}
      />
    </span>
  );
}

/* ---------- Admissions & setup ---------- */

const SETUP = [
  { label: "School profile and campuses", done: true },
  { label: "Classes, streams and subjects", done: true },
  { label: "Timetable for Term 2", done: true },
  { label: "Fee structure by class", done: true },
  { label: "Invite teachers and staff", done: false },
  { label: "Open admissions", done: false },
];

const PIPELINE: [string, number][] = [
  ["Applied", 48],
  ["Reviewed", 31],
  ["Offered", 22],
  ["Enrolled", 19],
];

function SetupScreen({ reduceMotion }: BodyProps) {
  const done = SETUP.filter((step) => step.done).length;
  return (
    <div className="p-4 text-sm">
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium text-(--paper)/85">Guided setup</span>
        <span className="text-xs text-(--paper)/45 tabular-nums">
          {done} of {SETUP.length} done
        </span>
      </div>
      <div className="mt-2">
        <Bar value={(done / SETUP.length) * 100} reduceMotion={reduceMotion} delay={0.2} />
      </div>
      <ul className="mt-3 divide-y divide-white/[0.05]">
        {SETUP.map((step, i) => (
          <motion.li key={step.label} {...rowMotion(reduceMotion, i)} className="flex items-center gap-2.5 py-2">
            <CheckBadge done={step.done} reduceMotion={reduceMotion} delay={0.3 + i * 0.06} />
            <span className={step.done ? "text-(--paper)/80" : "text-(--paper)/50"}>{step.label}</span>
            {!step.done && i === done && (
              <span className="ml-auto rounded-full bg-(--brand)/15 px-1.5 py-0.5 text-[11px] font-medium text-(--brand)">
                Next
              </span>
            )}
          </motion.li>
        ))}
      </ul>
      <div className="mt-3 text-xs text-(--paper)/45">Admissions this term</div>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {PIPELINE.map(([label, count], i) => (
          <motion.div
            key={label}
            {...rowMotion(reduceMotion, i + SETUP.length)}
            className="rounded-lg bg-white/[0.03] px-2.5 py-2 ring-1 ring-white/[0.05]"
          >
            <div className="text-[11px] text-(--paper)/45">{label}</div>
            <div className="text-base font-semibold text-(--paper)/90 tabular-nums">{count}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const APPLICATION = [
  { label: "Application received", done: true },
  { label: "Documents checked", done: true },
  { label: "Assessment booked", done: true },
  { label: "Offer and enrolment", done: false },
];

function ParentAdmission({ reduceMotion }: BodyProps) {
  return (
    <div className="px-4 pb-4 text-sm">
      <div className="text-[11px] text-(--paper)/45">Application · Grade 4</div>
      <div className="mt-0.5 text-lg font-semibold tracking-tight">Assessment on Friday</div>
      <ol className="mt-3 space-y-2.5">
        {APPLICATION.map((step, i) => (
          <motion.li key={step.label} {...rowMotion(reduceMotion, i)} className="flex items-center gap-2.5">
            <CheckBadge done={step.done} reduceMotion={reduceMotion} delay={0.35 + i * 0.1} />
            <span className={step.done ? "text-(--paper)/80" : "text-(--paper)/45"}>{step.label}</span>
          </motion.li>
        ))}
      </ol>
      <p className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-(--paper)/60">
        You will get a message here when the offer is ready.
      </p>
    </div>
  );
}

/* ---------- Fees ---------- */

type FeeStatus = "Cleared" | "Part paid" | "Pending";

const FEES: { student: string; grade: string; invoiced: string; paid: string; balance: string; status: FeeStatus }[] = [
  { student: "Amina H.", grade: "G4", invoiced: "45,000", paid: "32,500", balance: "12,500", status: "Part paid" },
  { student: "Brian O.", grade: "G6", invoiced: "48,000", paid: "48,000", balance: "0", status: "Cleared" },
  { student: "Chausiku M.", grade: "G2", invoiced: "42,000", paid: "20,000", balance: "22,000", status: "Pending" },
  { student: "Daniel K.", grade: "G7", invoiced: "52,000", paid: "52,000", balance: "0", status: "Cleared" },
  { student: "Esther W.", grade: "G5", invoiced: "46,000", paid: "30,000", balance: "16,000", status: "Part paid" },
];

const FEE_STYLE: Record<FeeStatus, string> = {
  Cleared: "bg-emerald-400/10 text-emerald-300",
  "Part paid": "bg-(--brand)/15 text-(--brand)",
  Pending: "bg-amber-400/10 text-amber-300",
};

function FeesScreen({ reduceMotion }: BodyProps) {
  const cols = "grid grid-cols-[1.4fr_auto_1fr_1fr_1fr_5rem] items-center gap-x-3";
  return (
    <div className="px-4 text-sm">
      <div className="flex items-center justify-between gap-3 pt-3 pb-1">
        <span className="font-medium text-(--paper)/85">Term 2 balances</span>
        <span className="text-xs text-(--paper)/45">Amounts in KES</span>
      </div>
      <div className={cn(cols, "border-b border-white/[0.06] py-2.5 text-xs text-(--paper)/45")}>
        <span>Student</span>
        <span>Class</span>
        <span className="text-right">Invoiced</span>
        <span className="text-right">Paid</span>
        <span className="text-right">Balance</span>
        <span className="text-right">Status</span>
      </div>
      {FEES.map((row, i) => (
        <motion.div
          key={row.student}
          {...rowMotion(reduceMotion, i)}
          className={cn(cols, "border-b border-white/[0.05] py-3 last:border-0")}
        >
          <span className="truncate text-(--paper)/85">{row.student}</span>
          <span className="text-xs text-(--paper)/50" style={MONO}>
            {row.grade}
          </span>
          <span className="text-right text-(--paper)/60 tabular-nums">{row.invoiced}</span>
          <span className="text-right text-(--paper)/60 tabular-nums">{row.paid}</span>
          <span className="text-right font-medium text-(--paper)/90 tabular-nums">{row.balance}</span>
          <span className="flex justify-end">
            <span className={cn("rounded-full px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap", FEE_STYLE[row.status])}>
              {row.status}
            </span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function ParentFees({ reduceMotion }: BodyProps) {
  const rows: [string, string][] = [
    ["Invoiced", "KES 45,000"],
    ["Paid", "KES 32,500"],
    ["Pending check", "KES 5,000"],
  ];
  return (
    <div className="px-4 pb-4 text-sm">
      <div className="text-[11px] text-(--paper)/45">Balance owed · Term 2</div>
      <div className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">KES 12,500</div>
      <div className="mt-2">
        <Bar value={72} reduceMotion={reduceMotion} delay={0.25} />
      </div>
      <dl className="mt-3 space-y-2">
        {rows.map(([label, value], i) => (
          <motion.div key={label} {...rowMotion(reduceMotion, i)} className="flex items-center justify-between">
            <dt className="text-(--paper)/55">{label}</dt>
            <dd className="text-(--paper)/85 tabular-nums">{value}</dd>
          </motion.div>
        ))}
      </dl>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-(--paper)/65">
        <IconReceipt className="size-4 shrink-0 text-(--brand)" stroke={1.75} aria-hidden />
        Receipt for last payment is ready
      </div>
    </div>
  );
}

/* ---------- School bus ---------- */

type StopState = "done" | "current" | "next" | "later";

const STOPS: { name: string; time: string; state: StopState }[] = [
  { name: "Depot", time: "06:10", state: "done" },
  { name: "Riverside Road", time: "06:22", state: "done" },
  { name: "Market Junction", time: "06:31", state: "current" },
  { name: "Hillview Estate", time: "06:38", state: "next" },
  { name: "Amina's stop · Park Lane", time: "06:45", state: "later" },
  { name: "Sample Academy", time: "07:05", state: "later" },
];

const STOP_LABEL: Record<StopState, string> = {
  done: "Departed",
  current: "At stop",
  next: "Next",
  later: "Scheduled",
};

function BusScreen({ reduceMotion }: BodyProps) {
  const reached = STOPS.findIndex((stop) => stop.state === "current");
  return (
    <div className="p-4 text-sm">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-medium text-(--paper)/85">
          <IconBus className="size-4 text-(--brand)" stroke={1.75} aria-hidden />
          Morning route B · Bus 3
        </span>
        <span className="text-xs text-(--paper)/45">Driver assigned</span>
      </div>
      <ol className="relative mt-4 ml-1.5">
        <span className="absolute top-2 bottom-2 left-[5px] w-px bg-white/10" aria-hidden />
        <motion.span
          aria-hidden
          className="absolute top-2 left-[5px] w-px origin-top bg-(--brand)"
          style={{ height: `${(reached / (STOPS.length - 1)) * 100}%` }}
          initial={{ scaleY: reduceMotion ? 1 : 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: reduceMotion ? 0 : 0.2 }}
        />
        {STOPS.map((stop, i) => (
          <motion.li key={stop.name} {...rowMotion(reduceMotion, i)} className="relative flex items-center gap-3 py-2">
            <span
              className={cn(
                "relative z-10 size-[11px] shrink-0 rounded-full ring-2 ring-[#0a0a0a]",
                stop.state === "done" && "bg-(--brand)",
                stop.state === "current" && "bg-(--brand) shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_25%,transparent)]",
                (stop.state === "next" || stop.state === "later") && "bg-white/20",
              )}
            />
            <span className={cn("min-w-0 flex-1 truncate", stop.state === "later" ? "text-(--paper)/50" : "text-(--paper)/85")}>
              {stop.name}
            </span>
            <span className="text-xs text-(--paper)/45 tabular-nums" style={MONO}>
              {stop.time}
            </span>
            <span
              className={cn(
                "w-16 text-right text-[11px]",
                stop.state === "current" ? "font-medium text-(--brand)" : "text-(--paper)/40",
              )}
            >
              {STOP_LABEL[stop.state]}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

const PARENT_STOPS = 5;

function ParentBus({ reduceMotion }: BodyProps) {
  return (
    <div className="px-4 pb-4 text-sm">
      <div className="text-[11px] text-(--paper)/45">Morning route B · Bus 3</div>
      <div className="mt-0.5 text-2xl font-semibold tracking-tight">Bus is 2 stops away</div>
      <div className="relative mt-6 h-8" aria-hidden>
        <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-white/10" />
        <motion.span
          className="absolute top-1/2 left-1 h-px origin-left -translate-y-1/2 bg-(--brand)"
          style={{ width: "calc(50% - 4px)" }}
          initial={{ scaleX: reduceMotion ? 1 : 0.5 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: reduceMotion ? 0 : 0.3 }}
        />
        {Array.from({ length: PARENT_STOPS }, (_, i) => (
          <span
            key={i}
            className={cn(
              "absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
              i <= 2 ? "bg-(--brand)" : "bg-white/25",
            )}
            style={{ left: `calc(4px + ${(i / (PARENT_STOPS - 1)) * 100}% - ${(i / (PARENT_STOPS - 1)) * 8}px)` }}
          />
        ))}
        <motion.span
          className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-(--brand) text-white"
          initial={{ left: reduceMotion ? "50%" : "25%" }}
          animate={{ left: "50%" }}
          transition={{ duration: 1.4, ease: EASE, delay: reduceMotion ? 0 : 0.3 }}
        >
          <IconBus className="size-4" stroke={2} />
        </motion.span>
        <span className="absolute top-1/2 right-0 grid size-6 translate-x-1/4 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-(--paper)/80">
          <IconMapPin className="size-3.5" stroke={2} />
        </span>
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-(--paper)/45">
        <span>Market Junction</span>
        <span>Park Lane</span>
      </div>
      <div className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-(--paper)/65">
        We will let you know when the bus is one stop away.
      </div>
    </div>
  );
}

/* ---------- Report cards ---------- */

const SUBJECTS: [string, number, string][] = [
  ["Mathematics", 82, "A"],
  ["English", 76, "B+"],
  ["Kiswahili", 88, "A"],
  ["Science", 71, "B"],
  ["Social Studies", 79, "B+"],
];

const QR_SIZE = 21;

function qrCells() {
  const cells: [number, number][] = [];
  const finder = (x: number, y: number) => {
    for (const [fx, fy] of [
      [0, 0],
      [QR_SIZE - 7, 0],
      [0, QR_SIZE - 7],
    ]) {
      const dx = x - fx;
      const dy = y - fy;
      if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
        const edge = dx === 0 || dx === 6 || dy === 0 || dy === 6;
        const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        return edge || core ? 1 : 0;
      }
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return 0;
    }
    return -1;
  };
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      const f = finder(x, y);
      const on = f === -1 ? ((x * 7 + y * 13 + x * y * 3) % 5) < 2 : f === 1;
      if (on) cells.push([x, y]);
    }
  }
  return cells;
}

const QR_CELLS = qrCells();

function QrCode({ className }: { className?: string }) {
  return (
    <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} className={cn("rounded bg-white", className)} aria-hidden>
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0a0a0a" />
      ))}
    </svg>
  );
}

function ReportScreen({ reduceMotion }: BodyProps) {
  return (
    <div className="p-4 text-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-xs text-(--paper)/45">Sample Academy · Term 2 report</div>
          <div className="mt-0.5 font-medium text-(--paper)/90">Amina H. · Grade 4 East</div>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-1">
          <QrCode className="size-16" />
          <span className="text-[10px] text-(--paper)/45">Scan to verify</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_1.2fr_2.5rem_2rem] items-center gap-x-3 border-b border-white/[0.06] py-2 text-xs text-(--paper)/45">
        <span>Subject</span>
        <span>Score</span>
        <span className="text-right">%</span>
        <span className="text-right">Grade</span>
      </div>
      {SUBJECTS.map(([subject, score, grade], i) => (
        <motion.div
          key={subject}
          {...rowMotion(reduceMotion, i)}
          className="grid grid-cols-[1fr_1.2fr_2.5rem_2rem] items-center gap-x-3 border-b border-white/[0.05] py-2.5 last:border-0"
        >
          <span className="truncate text-(--paper)/80">{subject}</span>
          <Bar value={score} reduceMotion={reduceMotion} delay={0.3 + i * 0.08} />
          <span className="text-right text-(--paper)/60 tabular-nums">{score}</span>
          <span className="text-right font-medium text-(--paper)/90">{grade}</span>
        </motion.div>
      ))}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
        <span className="flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5 text-(--paper)/65">
          <IconCheck className="size-3" stroke={2.5} aria-hidden />
          Submitted by class teacher
        </span>
        <span className="flex items-center gap-1 rounded-full bg-(--brand)/15 px-2 py-0.5 font-medium text-(--brand)">
          <IconShieldCheck className="size-3" stroke={2} aria-hidden />
          Approved by principal
        </span>
      </div>
    </div>
  );
}

function ParentReport({ reduceMotion }: BodyProps) {
  return (
    <div className="flex flex-col items-center px-4 pb-4 text-center text-sm">
      <div className="text-[11px] text-(--paper)/45">Term 2 report · Grade 4</div>
      <div className="mt-0.5 text-lg font-semibold tracking-tight">Report card is ready</div>
      <motion.div
        className="mt-3 rounded-lg bg-white p-1.5"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: reduceMotion ? 0 : 0.25 }}
      >
        <QrCode className="size-24" />
      </motion.div>
      <div className="mt-2 font-medium text-(--paper)/85">Scan to verify</div>
      <p className="mt-1 max-w-[24ch] text-xs text-(--paper)/50">
        Anyone you share it with can check it was issued by the school.
      </p>
    </div>
  );
}

/* ---------- Roles & security ---------- */

const ROLES = ["Principal", "Teacher", "Finance", "Admissions", "Parent", "Student"];

const PERMISSIONS: [string, boolean[]][] = [
  ["Approve fee waivers", [true, false, false, false, false, false]],
  ["Record payments", [false, false, true, false, false, false]],
  ["Enter marks", [false, true, false, false, false, false]],
  ["Publish report cards", [true, false, false, false, false, false]],
  ["Manage applications", [true, false, false, true, false, false]],
  ["See own child's records", [false, false, false, false, true, false]],
];

function RolesScreen({ reduceMotion }: BodyProps) {
  const cols = "grid grid-cols-[1.6fr_repeat(6,minmax(0,1fr))] items-center gap-x-1";
  return (
    <div className="px-4 pt-3 pb-4 text-sm">
      <div className="flex items-center justify-between gap-3 pb-1">
        <span className="font-medium text-(--paper)/85">Role permissions</span>
        <span className="text-xs text-(--paper)/45">Changes need approval</span>
      </div>
      <div className={cn(cols, "border-b border-white/[0.06] py-2 text-[10px] text-(--paper)/45")}>
        <span className="text-xs">Permission</span>
        {ROLES.map((role) => (
          <span key={role} className="truncate text-center">
            {role}
          </span>
        ))}
      </div>
      {PERMISSIONS.map(([label, allowed], i) => (
        <motion.div
          key={label}
          {...rowMotion(reduceMotion, i)}
          className={cn(cols, "border-b border-white/[0.05] py-2 last:border-0")}
        >
          <span className="truncate text-xs text-(--paper)/80">{label}</span>
          {allowed.map((on, r) => (
            <span key={r} className="flex justify-center">
              {on ? (
                <span className="grid size-4 place-items-center rounded-full bg-(--brand) text-white">
                  <IconCheck className="size-2.5" stroke={3} aria-hidden />
                  <span className="sr-only">{ROLES[r]}: allowed</span>
                </span>
              ) : (
                <span className="size-1 rounded-full bg-white/15">
                  <span className="sr-only">{ROLES[r]}: not allowed</span>
                </span>
              )}
            </span>
          ))}
        </motion.div>
      ))}
      <div className="mt-3 rounded-lg bg-white/[0.03] p-2.5 text-xs ring-1 ring-white/[0.05]">
        <div className="text-(--paper)/45">Audit trail</div>
        <ul className="mt-1.5 space-y-1 text-(--paper)/70" style={MONO}>
          <li className="truncate">09:41 Finance officer requested a fee waiver</li>
          <li className="truncate">09:52 Principal approved the request</li>
        </ul>
      </div>
    </div>
  );
}

const ACCESS: [string, boolean][] = [
  ["Amina's fees and receipts", true],
  ["Amina's report cards", true],
  ["Bus 3 location on school days", true],
  ["Messages from teachers", true],
  ["Other students' records", false],
  ["Staff and finance settings", false],
];

function ParentAccess({ reduceMotion }: BodyProps) {
  return (
    <div className="px-4 pb-4 text-sm">
      <div className="text-[11px] text-(--paper)/45">Signed in as parent</div>
      <div className="mt-0.5 text-lg font-semibold tracking-tight">What you can see</div>
      <ul className="mt-3 space-y-2">
        {ACCESS.map(([label, allowed], i) => (
          <motion.li key={label} {...rowMotion(reduceMotion, i)} className="flex items-center gap-2.5">
            {allowed ? (
              <CheckBadge done reduceMotion={reduceMotion} delay={0.35 + i * 0.08} />
            ) : (
              <IconLock className="size-4 shrink-0 text-(--paper)/35" stroke={1.75} aria-hidden />
            )}
            <span className={allowed ? "text-(--paper)/80" : "text-(--paper)/40"}>
              {label}
              {!allowed && <span className="sr-only"> (not visible to parents)</span>}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
