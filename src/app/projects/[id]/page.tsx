import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, projectLabel } from "@/content/projects";
import { Chip } from "@/components/ui/Chip";
import { openGraph } from "@/lib/metadata";
import { Footer } from "@/components/layout/Footer";

type Params = { params: Promise<{ id: string }> };

/** Static export needs the full set of routes up front. */
export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    openGraph: openGraph(`/projects/${project.id}/`),
  };
}

/** The repeated shape of every list section in the case study below. */
function Points({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="mono-label">{heading}</h2>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li
            key={item}
            className="relative border-l border-border pl-6 leading-relaxed text-muted text-pretty"
          >
            <span
              aria-hidden
              className="absolute top-[0.55em] -left-[3.5px] size-[7px] rounded-full bg-accent"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <>
      <main className="gutter pt-32 pb-24">
        <article className="mx-auto max-w-3xl">
          <BackLink
            fallbackHref="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft aria-hidden className="size-3.5" />
            All work
          </BackLink>

          <header className="mt-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-[0.625rem] font-bold tracking-[0.14em] text-accent uppercase">
                {projectLabel(project)}
              </span>
              <p className="mono-label">
                {project.setting} · {project.year}
              </p>
            </div>
            <h1 className="mt-4 text-display-md font-bold text-balance">
              {project.title}
            </h1>
            <p className="mt-4 text-lead text-muted text-pretty">
              {project.tagline}
            </p>
            <p className="mt-6 font-mono text-sm text-accent">{project.role}</p>
          </header>

          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? ""}
              width={1440}
              height={810}
              className="mt-10 w-full rounded-2xl border border-border"
            />
          ) : null}

          <section className="mt-14">
            <h2 className="mono-label">Context</h2>
            <p className="mt-4 leading-relaxed text-muted text-pretty">
              {project.context}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="mono-label">The problem</h2>
            <p className="mt-4 text-lead text-pretty">{project.problem}</p>
          </section>

          <Points heading="Architecture & solution" items={project.approach} />
          <Points heading="Results" items={project.results} />
          <Points heading="Learnings" items={project.learnings} />

          <section className="mt-12">
            <h2 className="mono-label">Built with</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Chip key={item} tone="accent" preserveCase>
                  {item}
                </Chip>
              ))}
            </div>
          </section>

          {project.links.length > 0 ? (
            <section className="mt-12 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-mono text-xs font-bold tracking-[0.16em] uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              ))}
            </section>
          ) : null}

          {/* A plain anchor, not next/link, and that is the point.
              next/link turns this into a client-side route change: the
              homepage mounts, the scroll engine's arrival handler fires and
              scrolls to #contact — and then the lazy project images and the
              pinned About sequence finish laying out underneath it, pushing
              contact a couple of thousand pixels further down the page. The
              visitor is left in the middle of nowhere. A real navigation
              lets the page settle before the handler gives up, which is why
              the nav and footer have always used anchors for "/#id". */}
          <div className="mt-16 border-t border-border pt-8">
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-mono text-xs font-bold tracking-[0.16em] text-on-accent uppercase transition-opacity hover:opacity-90"
            >
              Contact me
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
