"use client";
// Aceternity UI "World Map", restyled for the Purple Ocean dye world:
// no theme dependency, transparent ground, labelled ends.
import { useMemo } from "react";
import { motion } from "motion/react";
import DottedMap from "dotted-map";

type Point = { lat: number; lng: number; label?: string };

interface MapProps {
  dots?: Array<{ start: Point; end: Point }>;
  lineColor?: string;
  dotColor?: string;
  labelColor?: string;
}

const projectPoint = (lat: number, lng: number) => ({
  x: (lng + 180) * (800 / 360),
  y: (90 - lat) * (400 / 180),
});

const createCurvedPath = (start: { x: number; y: number }, end: { x: number; y: number }) => {
  const midX = (start.x + end.x) / 2;
  const lift = Math.min(70, Math.hypot(end.x - start.x, end.y - start.y) * 0.35);
  const midY = Math.min(start.y, end.y) - lift;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
};

export default function WorldMap({
  dots = [],
  lineColor = "#d9925a",
  dotColor = "#cdb3dc55",
  labelColor = "#f6eefb",
}: MapProps) {
  const svgMap = useMemo(() => {
    const map = new DottedMap({ height: 100, grid: "diagonal" });
    return map.getSVG({ radius: 0.22, color: dotColor, shape: "circle", backgroundColor: "transparent" });
  }, [dotColor]);

  const ends = useMemo(() => {
    const seen = new Map<string, Point>();
    dots.forEach((d) => {
      [d.start, d.end].forEach((p) => p.label && seen.set(p.label, p));
    });
    return [...seen.values()];
  }, [dots]);

  return (
    <div className="relative aspect-[2/1] w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="pointer-events-none h-full w-full select-none [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)]"
        alt=""
        height="495"
        width="1056"
        draggable={false}
      />
      <svg viewBox="0 0 800 400" className="pointer-events-none absolute inset-0 h-full w-full select-none" aria-hidden="true">
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0.15" />
            <stop offset="12%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="88%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {dots.map((dot, i) => (
          <motion.path
            key={`path-${i}`}
            d={createCurvedPath(projectPoint(dot.start.lat, dot.start.lng), projectPoint(dot.end.lat, dot.end.lng))}
            fill="none"
            stroke="url(#path-gradient)"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, delay: 0.18 * i, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
        {ends.map((p) => {
          const { x, y } = projectPoint(p.lat, p.lng);
          const hub = p.label === "UAE";
          return (
            <g key={p.label}>
              <circle cx={x} cy={y} r={hub ? 4 : 2.4} fill={lineColor} />
              {hub && (
                <circle cx={x} cy={y} r="4" fill={lineColor} opacity="0.5">
                  <animate attributeName="r" from="4" to="14" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="2.2s" repeatCount="indefinite" />
                </circle>
              )}
              <text
                x={x + (hub ? 0 : 5)}
                y={hub ? y + 18 : y - 6}
                textAnchor={hub ? "middle" : "start"}
                fontSize={hub ? 11 : 9.5}
                fontWeight={hub ? 700 : 500}
                fill={labelColor}
                style={{ fontFamily: "var(--font-hanken)" }}
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
