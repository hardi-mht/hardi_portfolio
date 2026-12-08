"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { hasInAppHistory } from "@/lib/nav-history";

/**
 * "Back" on the detail pages.
 *
 * Goes back through history rather than to `/#projects`, because the two are
 * not the same thing. A hash asks the homepage to re-derive a scroll position
 * from scratch, and it has to do that while GSAP is still inserting the pin
 * spacer for the About sequence — a spacer taller than the viewport. Scroll
 * before it lands and the visitor arrives a section or two above where they
 * asked to be; the position is computed against a page that is about to grow
 * underneath them. History has no such problem: the browser restores the
 * exact offset the visitor left from, which is also the one they actually
 * want — the card they clicked, not the top of the section it sits in.
 *
 * Still a real anchor underneath. `href` keeps middle-click, right-click and
 * "open in new tab" working, serves the no-JS case, and is the genuine
 * destination for anyone who arrived here directly — from a shared link or a
 * search result — where there is no in-app history to return to.
 */
type BackLinkProps = {
  /** Where to go when there is no in-app history: a homepage section. */
  fallbackHref: string;
  className?: string;
  children: ReactNode;
};

export function BackLink({ fallbackHref, className, children }: BackLinkProps) {
  const router = useRouter();

  return (
    <a
      href={fallbackHref}
      data-cursor="hover"
      className={className}
      onClick={(event) => {
        // Let modified clicks (new tab, download, middle-click) behave normally.
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        // Nothing of ours behind us — let the href do its job.
        if (!hasInAppHistory()) return;

        event.preventDefault();
        router.back();
      }}
    >
      {children}
    </a>
  );
}
