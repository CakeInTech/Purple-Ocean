import { IconBus, IconSchool, IconReceipt2, IconUsers, IconCalendarCheck, IconFileCertificate } from "@tabler/icons-react";

/* A sample Edqio principal dashboard, drawn in Edqio's own palette
   (cream #f7f5eb, forest #132519). Every name and number is sample data. */

const forest = "#132519";

function Qr() {
  // Deterministic pseudo-QR pattern, decorative only.
  const n = 21;
  const cells: { x: number; y: number }[] = [];
  let seed = 7;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      seed = (seed * 9301 + 49297) % 233280;
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (!finder && seed / 233280 > 0.52) cells.push({ x, y });
    }
  const finder = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={fx} y={fy} width="7" height="7" fill={forest} />
      <rect x={fx + 1} y={fy + 1} width="5" height="5" fill="#fff" />
      <rect x={fx + 2} y={fy + 2} width="3" height="3" fill={forest} />
    </g>
  );
  return (
    <svg viewBox="0 0 21 21" className="size-20 shrink-0" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="21" height="21" fill="#fff" />
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1" height="1" fill={forest} />
      ))}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  );
}

export function EdqioScreen() {
  const nav = [
    { icon: IconUsers, label: "Students" },
    { icon: IconCalendarCheck, label: "Attendance" },
    { icon: IconReceipt2, label: "Fees" },
    { icon: IconBus, label: "Transport" },
    { icon: IconFileCertificate, label: "Report cards" },
  ];
  const fees = [
    { family: "Family 0142", owed: "1,200", paid: "1,200", state: "Paid" },
    { family: "Family 0187", owed: "950", paid: "500", state: "Partly paid" },
    { family: "Family 0203", owed: "1,450", paid: "0", state: "Invoice sent" },
  ];
  return (
    <div className="flex h-full text-[13px] text-[#132519]" style={{ fontFamily: "var(--font-hanken)" }}>
      <aside className="hidden w-44 shrink-0 flex-col gap-1 border-r border-[#132519]/10 p-4 md:flex">
        <div className="mb-4 flex items-center gap-2 font-bold">
          <IconSchool size={18} /> Edqio
        </div>
        {nav.map((n, i) => (
          <div
            key={n.label}
            className={`flex items-center gap-2 rounded-lg px-2.5 py-2 ${i === 2 ? "bg-[#132519] text-[#f7f5eb]" : ""}`}
          >
            <n.icon size={15} /> {n.label}
          </div>
        ))}
        <p className="mt-auto rounded-lg bg-[#132519]/6 p-2.5 text-[11px] leading-snug">
          Signed in as <b>Principal</b>. Waivers need your approval.
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-base font-bold md:text-lg">Sample Academy · Term 2</p>
          <span className="rounded-full bg-[#132519]/8 px-2.5 py-0.5 text-[11px]">Sample data</span>
        </div>

        <div className="tabular grid grid-cols-3 gap-3">
          {[
            ["Students", "1,284"],
            ["Teachers", "76"],
            ["Classes", "42"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white p-3 ring-1 ring-[#132519]/8">
              <p className="text-[11px] opacity-70">{k}</p>
              <p className="text-xl font-bold md:text-2xl">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-5">
          <div className="rounded-xl bg-white p-3 ring-1 ring-[#132519]/8 md:col-span-3">
            <p className="mb-2 font-bold">Fee balances</p>
            <table className="tabular w-full text-left">
              <thead className="opacity-60">
                <tr>
                  <th className="pb-1 font-medium">Family</th>
                  <th className="pb-1 text-right font-medium">Owed</th>
                  <th className="pb-1 text-right font-medium">Paid</th>
                  <th className="pb-1 pl-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f) => (
                  <tr key={f.family} className="border-t border-[#132519]/8">
                    <td className="py-1.5">{f.family}</td>
                    <td className="py-1.5 text-right">{f.owed}</td>
                    <td className="py-1.5 text-right">{f.paid}</td>
                    <td className="py-1.5 pl-3">{f.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 rounded-lg bg-[#132519]/5 p-2.5">
              <p className="mb-1.5 flex items-center gap-1.5 font-bold">
                <IconBus size={14} /> Route 3 · morning run
              </p>
              <div className="relative h-2 rounded-full bg-[#132519]/10">
                <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-[#132519]" />
                <span className="absolute -top-1 left-[62%] size-4 -translate-x-1/2 rounded-full border-2 border-[#132519] bg-[#f7f5eb]" />
              </div>
              <p className="mt-1.5 text-[11px] opacity-70">5 of 8 stops · next: Garden Road</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-white p-3 ring-1 ring-[#132519]/8 md:col-span-2">
            <p className="font-bold">Report card · Grade 7B</p>
            <div className="flex items-center gap-3">
              <Qr />
              <p className="text-[11px] leading-snug opacity-75">
                Scan to confirm this report card was published by the school.
              </p>
            </div>
            <ul className="tabular space-y-1 border-t border-[#132519]/8 pt-2">
              {[
                ["Mathematics", "A"],
                ["English", "B+"],
                ["Science", "A-"],
                ["History", "A"],
              ].map(([s, g]) => (
                <li key={s} className="flex justify-between">
                  <span>{s}</span>
                  <b>{g}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
