"use client";

import { useState } from "react";
import { SKILL_TABS } from "@/content/skills";
import { TechMark } from "@/components/ui/TechMark";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/**
 * The stack as a shelf of marks behind a row of tabs.
 *
 * Only the active tab's tiles are in the DOM. The card version kept every
 * group mounted and hid the non-matching ones, because remounting re-fired
 * the scroll reveal and every click faded the whole grid back in — these
 * tiles carry no reveal, so there is nothing to re-fire and swapping them is
 * instant.
 */
export function Skills() {
  const [active, setActive] = useState(SKILL_TABS[0].id);
  const tab = SKILL_TABS.find((t) => t.id === active) ?? SKILL_TABS[0];

  return (
    <section id="skills" className="section-shell gutter">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Tech stack"
          title="Technologies I work with."
          intro="Eight areas, from the apps I build down to the things that run them."
        />

        {/* ---------------- Tabs ---------------- */}
        <div className="no-scrollbar mt-10 -mb-px overflow-x-auto border-b border-border">
          <div role="tablist" aria-label="Filter technologies by area" className="flex gap-7">
            {SKILL_TABS.map((item) => {
              const selected = item.id === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="tech-grid"
                  onClick={() => setActive(item.id)}
                  data-cursor="hover"
                  className={cn(
                    "shrink-0 border-b-2 pb-3 text-sm font-semibold whitespace-nowrap transition-colors",
                    selected
                      ? "border-accent text-accent"
                      : "border-transparent text-muted hover:text-text",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ---------------- Tiles ---------------- */}
        <ul
          id="tech-grid"
          // Eight columns, because the longest tab holds eight technologies
          // and every tab is meant to sit on one row. The column gap is tight
          // on purpose — the tiles are already separated by their own white
          // space, and a wide gap is what pushed the eighth one onto a second
          // row. The min-height holds that single row so the page does not
          // jump when you move from Frontend to Database.
          className="mt-12 grid min-h-[7.5rem] grid-cols-3 gap-x-1 gap-y-8 sm:grid-cols-6 lg:grid-cols-8"
        >
          {tab.items.map((item) => (
            <li
              key={item}
              className="group flex flex-col items-center gap-2.5 px-1 text-center"
            >
              <TechMark name={item} />
              <span className="text-[0.6875rem] leading-snug font-medium text-pretty">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
