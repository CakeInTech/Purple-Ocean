import {
  IconCircleCheck,
  IconClockHour4,
  IconShieldCheck,
  IconArrowRight,
  IconShip,
  IconPlane,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/* Illustrative panels for each service. All figures are sample data. */

function Panel({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-lilac text-ink shadow-[0_28px_56px_-28px_rgba(44,12,54,0.6)] ring-1 ring-murex/15",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between border-b border-murex/15 px-5 py-3.5">
        <span className="font-semibold">{title}</span>
        <span className="rounded-full bg-mauve px-2.5 py-0.5 text-xs text-ink-soft">Sample data</span>
      </figcaption>
      <div className="flex-1 overflow-hidden p-5">{children}</div>
    </figure>
  );
}

export function ErpVisual() {
  const rows = [
    { ref: "PO-2291", item: "Steel rebar, 12 mm", amount: "48,200.00", status: "Approved" },
    { ref: "PO-2292", item: "Office furniture", amount: "9,740.50", status: "Approved" },
    { ref: "PO-2293", item: "Server racks (2)", amount: "31,015.00", status: "Awaiting finance" },
    { ref: "PO-2294", item: "Diesel, 6,000 L", amount: "17,880.00", status: "Received" },
    { ref: "PO-2295", item: "Laptops (14)", amount: "52,360.00", status: "Awaiting finance" },
  ];
  return (
    <Panel title="Purchase orders · AED">
      <table className="tabular w-full text-left text-sm">
        <thead className="text-ink-soft">
          <tr>
            <th className="pb-2 font-medium">Ref</th>
            <th className="pb-2 font-medium">Item</th>
            <th className="pb-2 text-right font-medium">Amount</th>
            <th className="pb-2 pl-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.ref} className="border-t border-murex/10">
              <td className="py-2.5 font-medium">{r.ref}</td>
              <td className="py-2.5">{r.item}</td>
              <td className="py-2.5 text-right">{r.amount}</td>
              <td className="py-2.5 pl-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap text-xs",
                    r.status === "Awaiting finance" ? "text-[#8a4a1c]" : "text-murex",
                  )}
                >
                  {r.status === "Awaiting finance" ? <IconClockHour4 size={14} /> : <IconCircleCheck size={14} />}
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="tabular mt-5 flex items-baseline justify-between border-t border-murex/20 pt-4">
        <span className="text-sm text-ink-soft">Committed this month</span>
        <span className="font-display text-3xl">159,195.50</span>
      </div>
    </Panel>
  );
}

export function EgovVisual() {
  const steps = [
    { who: "Applicant", what: "Trade licence renewal submitted", when: "09:12", done: true },
    { who: "Officer R. Hassan", what: "Documents checked, fee confirmed", when: "10:40", done: true },
    { who: "Officer M. Ali", what: "Second approval: renewal granted", when: "11:05", done: true },
    { who: "System", what: "Licence issued, citizen notified by SMS", when: "11:05", done: false },
  ];
  return (
    <Panel title="Application LIC-48817 · audit trail">
      <ol className="relative space-y-5 pl-7 before:absolute before:top-1 before:bottom-1 before:left-[0.6rem] before:w-px before:bg-murex/25">
        {steps.map((s) => (
          <li key={s.what} className="relative">
            <span
              className={cn(
                "absolute top-0.5 -left-7 grid size-5 place-items-center rounded-full",
                s.done ? "bg-murex text-foam" : "bg-copper text-abyss",
              )}
            >
              {s.done ? <IconCircleCheck size={13} /> : <IconShieldCheck size={13} />}
            </span>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{s.who}</span>
              <span className="tabular text-xs text-ink-soft">{s.when}</span>
            </div>
            <p className="text-sm text-ink-soft">{s.what}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-xl bg-mauve/60 px-4 py-3 text-sm text-ink">
        The officer who requests a change cannot also approve it. Every step is logged and cannot be edited.
      </p>
    </Panel>
  );
}

export function CustomVisual() {
  const nodes = [
    { x: 20, y: 40, label: "Workshop" },
    { x: 200, y: 40, label: "Process map" },
    { x: 380, y: 40, label: "Prototype" },
    { x: 380, y: 170, label: "Build" },
    { x: 200, y: 170, label: "Integrate" },
    { x: 20, y: 170, label: "Run & support" },
  ];
  return (
    <Panel title="From first workshop to live system">
      <svg viewBox="0 0 520 260" className="h-full w-full" role="img" aria-label="Delivery path: workshop, process map, prototype, build, integrate, run and support">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#5b1f6b" />
          </marker>
        </defs>
        {[
          "M140 62 H196",
          "M320 62 H376",
          "M440 86 V166",
          "M376 192 H324",
          "M196 192 H144",
        ].map((d) => (
          <path key={d} d={d} stroke="#5b1f6b" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
        ))}
        {nodes.map((n, i) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width="120"
              height="46"
              rx="12"
              fill={i === 3 ? "#5b1f6b" : "#dcc6ea"}
              stroke="#5b1f6b"
              strokeOpacity="0.35"
            />
            <text
              x={n.x + 60}
              y={n.y + 28}
              textAnchor="middle"
              fontSize="14"
              fontWeight="600"
              fill={i === 3 ? "#f6eefb" : "#2a0f33"}
              fontFamily="var(--font-hanken)"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </Panel>
  );
}

export function TradeVisual() {
  const legs = [
    { icon: IconShip, from: "Shanghai", to: "Jebel Ali", eta: "14 days", state: "At sea" },
    { icon: IconShip, from: "Jebel Ali", to: "Mogadishu", eta: "6 days", state: "Booked" },
    { icon: IconPlane, from: "Mumbai", to: "Dubai", eta: "3 hours", state: "Cleared" },
  ];
  return (
    <Panel title="Shipment SH-7730 · consolidated">
      <ul className="space-y-3">
        {legs.map((l) => (
          <li key={l.from + l.to} className="flex items-center gap-4 rounded-xl bg-mauve/50 px-4 py-3">
            <l.icon size={20} stroke={1.6} className="shrink-0 text-murex" />
            <span className="flex flex-1 flex-wrap items-center gap-x-2 font-semibold">
              {l.from} <IconArrowRight size={14} className="text-ink-soft" /> {l.to}
            </span>
            <span className="tabular text-right text-sm text-ink-soft">
              <span className="block text-ink">{l.state}</span>
              {l.eta}
            </span>
          </li>
        ))}
      </ul>
      <dl className="tabular mt-5 grid grid-cols-3 gap-3 border-t border-murex/20 pt-4 text-sm">
        <div>
          <dt className="text-ink-soft">Containers</dt>
          <dd className="font-display text-2xl">3 × 40′</dd>
        </div>
        <div>
          <dt className="text-ink-soft">Suppliers</dt>
          <dd className="font-display text-2xl">5</dd>
        </div>
        <div>
          <dt className="text-ink-soft">Hub</dt>
          <dd className="font-display text-2xl">UAE</dd>
        </div>
      </dl>
    </Panel>
  );
}
