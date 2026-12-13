import { CTAButton } from "@/components/CTAButton";
import type { ProjectItem } from "@/content/schema";

interface ProjectCardProps {
  project: ProjectItem;
  tone?: "featured" | "secondary";
}

export function ProjectCard({ project, tone = "featured" }: ProjectCardProps) {
  const { company, client, links } = project;
  const metaLine = [company, client].filter(Boolean).join(" · ");
  const ctaLinks = links.filter((link) => !(link.label === "Experience" && link.href.startsWith("#")));
  const isFeatured = tone === "featured";

  return (
    <article
      className={`flex h-full flex-col justify-between gap-4 rounded-xl border border-border transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent ${
        isFeatured ? "bg-card p-6 sm:p-8" : "bg-surface-strong p-5"
      }`}
    >
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-body text-lg font-bold text-foreground">{project.name}</h3>
          <span className={`font-mono text-xs tabular-nums ${isFeatured ? "text-accent" : "text-muted"}`}>
            {project.year}
          </span>
        </div>
        {metaLine ? (
          <p className="font-mono text-xs uppercase text-muted">{metaLine}</p>
        ) : null}
        <p className="font-body text-[15px] leading-relaxed text-muted">{project.description}</p>
      </header>
      <footer className={`flex flex-wrap gap-2 border-t border-border pt-4 ${isFeatured ? "" : "border-t-0 pt-2"}`}>
        <span className="font-mono text-xs text-muted">
          {project.technologies.join(" · ")}
        </span>
      </footer>
      {ctaLinks.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {ctaLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <CTAButton
                key={`${project.name}-${link.href}`}
                href={link.href}
                variant="secondary"
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
              >
                {link.label}
              </CTAButton>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}
