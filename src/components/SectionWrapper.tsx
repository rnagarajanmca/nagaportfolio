import type { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  density?: "default" | "compact";
  scrollMarginClass?: string;
  className?: string;
  fillViewport?: boolean;
}

export function SectionWrapper({
  id,
  title,
  subtitle,
  children,
  density = "default",
  scrollMarginClass = "scroll-mt-16 sm:scroll-mt-28",
  className = "",
  fillViewport = false,
}: SectionWrapperProps) {
  const paddingClass =
    density === "compact"
      ? "py-10 sm:py-14"
      : "py-14 sm:py-20";
  const headingSpacingClass = density === "compact" ? "mb-6" : "mb-8";
  const contentSpacingClass = density === "compact" ? "space-y-4" : "space-y-5";
  const minHeightClass = fillViewport ? "min-h-[calc(100vh-6rem)] sm:min-h-[calc(100vh-7rem)] md:min-h-[calc(100vh-8rem)]" : "";
  const snapClass = fillViewport ? "md:snap-start" : "";
  const sectionClasses = `${scrollMarginClass} ${paddingClass} ${minHeightClass} ${snapClass} ${className}`
    .replace(/\s+/g, " ")
    .trim();

  return (
    <section id={id} className={sectionClasses}>
      <div className={headingSpacingClass}>
        <p className="font-mono text-xs tracking-wide text-secondary">{title}</p>
        {subtitle ? (
          <h2 className="mt-1 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {subtitle}
          </h2>
        ) : null}
      </div>
      <div className={contentSpacingClass}>{children}</div>
    </section>
  );
}
