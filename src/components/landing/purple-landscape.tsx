"use client";

import { DitherShader } from "@/components/ui/dither-shader";
import { LANDSCAPE_SRC } from "@/components/landing/ui";
import { cn } from "@/lib/utils";

/** Dark-to-light purple ramp the landscape is quantised to. */
export const PURPLE_RAMP = [
  "#07040c",
  "#130a22",
  "#22103c",
  "#371a5e",
  "#52278a",
  "#7340c4",
  "#a970ff",
  "#d9c4ff",
];

/**
 * The template's landscape, re-rendered through Aceternity's DitherShader as a
 * purple ordered dither. A purple tint sits underneath while the canvas draws.
 */
export function PurpleLandscape({ className, gridSize = 3 }: { className?: string; gridSize?: number }) {
  return (
    <div aria-hidden className={cn("relative bg-linear-to-b from-[#130a22] via-[#371a5e] to-[#22103c]", className)}>
      <DitherShader
        src={LANDSCAPE_SRC}
        gridSize={gridSize}
        ditherMode="bayer"
        colorMode="custom"
        customPalette={PURPLE_RAMP}
        contrast={1.15}
        objectFit="cover"
        className="absolute inset-0"
      />
    </div>
  );
}
