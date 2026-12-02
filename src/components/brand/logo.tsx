import type { SVGProps } from "react";
import { LOGO } from "@/components/brand/logo-paths";

/**
 * Purple Ocean logo, redrawn as vectors from the original on purpleocean.us
 * (spaced serif capitals over a wave). Paths come from scripts/build-logo.py.
 * Every variant draws in currentColor unless noted.
 */

type Props = SVGProps<SVGSVGElement> & { title?: string };

/** The full logo: PURPLE / OCEAN stacked over the wave. */
export function LogoStacked({ title = "Purple Ocean", ...props }: Props) {
  return (
    <svg viewBox={LOGO.stacked.viewBox} role="img" aria-label={title} fill="currentColor" {...props}>
      <path d={LOGO.stacked.text} />
      <path
        d={LOGO.stacked.wave}
        fill="none"
        stroke="currentColor"
        strokeWidth={LOGO.stacked.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The wave on its own, in a rounded purple tile. Used as the app icon. */
export function LogoMark({ title, ...props }: Props) {
  return (
    <svg viewBox="0 -150 300 300" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} {...props}>
      <rect x="0" y="-150" width="300" height="300" rx="68" fill="#8c52fe" />
      <path
        d={LOGO.mark.wave}
        fill="none"
        stroke="#fff"
        strokeWidth={LOGO.mark.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** PURPLE OCEAN on one line, for tight spaces like the site header. */
export function LogoWordmark({ title = "Purple Ocean", ...props }: Props) {
  return (
    <svg viewBox={LOGO.wordmark.viewBox} role="img" aria-label={title} fill="currentColor" {...props}>
      <path d={LOGO.wordmark.text} />
    </svg>
  );
}

/** Header lockup: tile + one-line wordmark. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: "0.6em" }}>
      <LogoMark style={{ height: "1.9em", width: "1.9em" }} />
      <LogoWordmark style={{ height: "0.78em", width: "auto" }} />
    </span>
  );
}
