import type { ReactNode } from "react";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  meta: string;
  badges?: string[];
  highlighted?: boolean;
  children: ReactNode;
}

export function TimelineItem({
  title,
  subtitle,
  meta,
  badges = [],
  highlighted = false,
  children,
}: TimelineItemProps) {
  const metaUpper = meta.toUpperCase();

  return (
    <article
      className={`relative rounded-xl border bg-card p-6 transition-colors duration-200 sm:p-8 ${
        highlighted
          ? "border-accent hover:border-accent-container"
          : "border-border hover:border-accent"
      }`}
    >
      <span
        aria-hidden
        className={`absolute -left-[37px] top-7 h-2.5 w-2.5 rounded-full border-2 border-surface ${
          highlighted ? "bg-accent" : "bg-border"
        }`}
      />
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-body text-lg font-bold text-foreground">{title}</h3>
          <p className="font-mono text-xs text-accent">{subtitle}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs tabular-nums ${
            highlighted
              ? "border-accent/20 bg-accent-container text-accent-container-foreground"
              : "border-border bg-surface text-muted"
          }`}
        >
          {metaUpper}
        </span>
      </header>
      <div className="mt-4 flex flex-col gap-2 font-body text-[15px] leading-relaxed text-muted">
        {children}
      </div>
      {badges.length ? (
        <ul className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
          {badges.map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted"
            >
              {badge}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
