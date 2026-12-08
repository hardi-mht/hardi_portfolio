import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { projects, projectLabel } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Every project in one grid, Clara included.
 *
 * Clara used to have a featured band of its own above this section. That gave
 * one piece of AI work more weight than the rest of the portfolio combined,
 * which is the wrong signal for someone selling web development — so it is a
 * card here like everything else, strong on its own merits.
 *
 * The card is an index entry, not a summary: what kind of work it was, what
 * it looks like, what it is, what it is built with, and the one-line result.
 * Everything else — the problem, the full build, the tradeoffs — is one click
 * away at /projects/<id>.
 *
 * The feature bullets used to live here too. Three of them, each clamped to
 * two lines, made the card twice as tall as it needed to be and still cut
 * every bullet mid-sentence once the grid went to three columns. A card that
 * is quick to scan beats one that tries to be the case study.
 */
export function Projects() {
  return (
    <section id="projects" className="section-shell gutter">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Selected work"
          title="Things I've built."
          intro="Open one for the full story."
        />

        {/* Two up from md, three from lg. Three columns inside max-w-6xl is
            about 350px a card — fine on a desktop, too narrow for a tablet. */}
        <ul
          data-reveal-group
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <li key={project.id} data-reveal="fade">
              <Link
                href={`/projects/${project.id}`}
                className="panel card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
              >
                {/* ---------------- Cover ---------------- */}
                {/* Letterboxed rather than 16:9. At this width the cover is a
                    thumbnail either way, and the full screenshot is on the
                    detail page — so it buys recognition, not reading. */}
                <div className="relative aspect-[16/7] overflow-hidden border-b border-border bg-overlay">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? ""}
                      width={1440}
                      height={810}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    /* No public surface to photograph. A typographic plate
                       says so honestly; a stock image would imply there is
                       something to go and look at. */
                    <div
                      aria-hidden
                      className="flex size-full items-center justify-center bg-gradient-to-br from-accent/15 via-transparent to-accent-alt/15"
                    >
                      <span className="px-6 text-center font-mono text-[0.625rem] tracking-[0.2em] text-muted uppercase">
                        {project.title}
                      </span>
                    </div>
                  )}

                  <span className="absolute top-2.5 left-2.5 rounded-md bg-bg/85 px-2 py-0.5 font-mono text-[0.5625rem] font-bold tracking-[0.14em] text-accent uppercase backdrop-blur-sm">
                    {projectLabel(project)}
                  </span>
                </div>

                {/* ---------------- Body ---------------- */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold">{project.title}</h3>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                    />
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted text-pretty">
                    {project.tagline}
                  </p>

                  {/* Stack and result ride the bottom together, so a card with
                      a shorter tagline still lines its result up with the card
                      beside it. */}
                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-accent/10 px-1.5 py-0.5 font-mono text-[0.5625rem] tracking-[0.08em] text-accent uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.impact ? (
                      <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-accent/20 bg-accent/[0.06] px-2.5 py-2 text-[0.6875rem] leading-relaxed text-pretty">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-3 shrink-0 text-accent"
                        />
                        <span className="line-clamp-2">{project.impact}</span>
                      </p>
                    ) : null}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
