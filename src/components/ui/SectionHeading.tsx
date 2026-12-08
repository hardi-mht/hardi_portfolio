import { cn } from "@/lib/cn";

/**
 * The heading every section opens with: a small label, a display title and an
 * optional line of intro.
 *
 * The title gets the full column and the intro does not. A display line reads
 * best when it uses the width it has — `max-w-3xl` plus `text-balance` on the
 * header was splitting short titles ("Six companies, trainee to founder.")
 * into two cramped lines with half the row empty beside them. Body copy is the
 * opposite case: past roughly 70 characters a line is hard to track back from,
 * so the intro keeps its own narrower measure.
 *
 * It used to carry `index`, `context`, `size` and `inverted` props too. The
 * numbering was commented out of the markup, and the other three were only
 * ever passed by the Clara section, which no longer exists — so each was a
 * branch that could not be reached. Dropping `inverted` is what removed the
 * inline `style` attributes: with one colour scheme to serve, ordinary
 * utility classes do the job.
 */
type SectionHeadingProps = {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  intro,
  className,
}: SectionHeadingProps) {
  return (
    <header className={className}>
      <div className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.18em] text-muted uppercase">
        <span aria-hidden className="h-px w-8 bg-border" />
        <span>{label}</span>
      </div>

      <h2 className="mt-5 text-display-md font-bold text-pretty">{title}</h2>

      {intro ? (
        <p className="mt-5 max-w-3xl text-lead text-muted text-pretty">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
