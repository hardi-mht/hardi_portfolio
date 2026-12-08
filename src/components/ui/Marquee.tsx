import type { CSSProperties } from "react";

/**
 * A row of short strings that travels left forever.
 *
 * The list is rendered twice. The track is `width: max-content` and animates
 * to exactly -50%, so at the end of a pass the second copy is sitting where
 * the first one started and the loop has no seam. That is also why both
 * copies must be identical — drop an item from one and the strip jumps.
 *
 * Duplicating in markup rather than cloning in JS keeps it working before
 * hydration and with scripting off, which matters here: this is the only
 * place the client names appear on the homepage.
 *
 * The duplicate is hidden from assistive tech so the names are announced
 * once, and `prefers-reduced-motion` drops it entirely (see globals.css) —
 * the strip becomes a static wrapped row rather than a frozen one with its
 * first names clipped off the left edge.
 */
const COPIES = ["original", "duplicate"] as const;

type MarqueeProps = {
  items: string[];
  /** What the strip is, for anyone who hears it rather than sees it. */
  label: string;
  /** Seconds for one full pass. A longer list wants a longer pass. */
  duration?: number;
  /** Space between items, and across the seam between the two copies. */
  gap?: string;
};

export function Marquee({
  items,
  label,
  duration = 30,
  gap = "3.5rem",
}: MarqueeProps) {
  return (
    <div
      className="marquee"
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--marquee-gap": gap,
        } as CSSProperties
      }
    >
      <div className="marquee-track items-center">
        {COPIES.map((copy) => (
          <ul
            key={copy}
            data-marquee-copy={copy}
            // The name goes on the list itself, which has a role and so can
            // carry one — an aria-label on the bare wrapper div would be
            // dropped on the floor.
            aria-label={copy === "duplicate" ? undefined : label}
            aria-hidden={copy === "duplicate"}
            className="flex items-center"
            style={{ gap }}
          >
            {items.map((item) => (
              <li
                key={item}
                className="text-lg font-semibold tracking-tight whitespace-nowrap text-muted transition-colors duration-200 hover:text-text md:text-xl"
              >
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
