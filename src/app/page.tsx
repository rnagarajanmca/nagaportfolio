import { CTAButton } from "@/components/CTAButton";
import { ContactForm } from "@/components/ContactForm";
import { DisclosureRoles } from "@/components/DisclosureRoles";
import { NavBar } from "@/components/NavBar";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SkillExplorer } from "@/components/SkillExplorer";
import { TimelineItem } from "@/components/TimelineItem";
import { SnowToggle, WinterScene } from "@/components/WinterScene";
import { siteContent } from "@/content/site";
import { HeroTypingHeadline } from "@/components/HeroTypingHeadline";
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const LinkedInIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M4.98 3.5A2.49 2.49 0 0 1 2.5 6 2.49 2.49 0 0 1 .02 3.5 2.49 2.49 0 0 1 2.5 1c1.37 0 2.48 1.12 2.48 2.5ZM.22 8.73h4.56V24H.22zM7.98 8.73h4.38v2.08h.06c.61-1.15 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 6.99V24h-4.76v-7.66c0-1.83-.03-4.18-2.55-4.18-2.55 0-2.94 1.99-2.94 4.05V24H7.98z"
    />
  </svg>
);

const GitHubIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.05.66-3.7-1.4-3.7-1.4-.5-1.3-1.23-1.65-1.23-1.65-.99-.73.07-.71.07-.71 1.09.08 1.65 1.15 1.65 1.15.98 1.7 2.58 1.21 3.22.92.1-.71.38-1.19.69-1.47-2.43-.27-4.99-1.21-4.99-5.4 0-1.19.43-2.17 1.14-2.94-.12-.27-.5-1.37.11-2.85 0 0 .92-.3 3.02 1.13a10.6 10.6 0 0 1 5.57 0c2.1-1.44 3.02-1.13 3.02-1.13.61 1.48.24 2.58.12 2.85.71.77 1.14 1.75 1.14 2.94 0 4.2-2.56 5.12-5 5.39.39.34.74 1.02.74 2.06v3.05c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z"
      clipRule="evenodd"
    />
  </svg>
);

const MailIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.15l8 5.33 8-5.33V7H4Zm16 10V9.58l-7.47 4.98a1 1 0 0 1-1.06 0L4 9.59V17h16Z"
    />
  </svg>
);

const DefaultLinkIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M10.59 13.41a1 1 0 0 0 1.41 1.41l5.3-5.3a3 3 0 0 0-4.24-4.24l-1.77 1.77a1 1 0 1 0 1.42 1.41l1.76-1.76a1 1 0 1 1 1.42 1.41l-5.3 5.3ZM13.41 10.59a1 1 0 0 0-1.41-1.41l-5.3 5.3a3 3 0 0 0 4.24 4.24l1.77-1.77a1 1 0 1 0-1.42-1.41l-1.76 1.76a1 1 0 1 1-1.42-1.41l5.3-5.3Z"
    />
  </svg>
);

const socialIconMap: Record<string, ComponentType<IconProps>> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Email: MailIcon,
};

export default function Home() {
  const { navigation, hero, about, experience, education, skills, projects, contact } = siteContent;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nagarajanr.com";
  const linkedInUrl = hero.social.find((s) => s.platform === "LinkedIn")?.href || "";
  const email = contact.email;

  const featuredRoles = experience.slice(0, 3);
  const earlierRoles = experience.slice(3);
  const featuredProjects = projects.slice(0, 4);
  const earlyProjects = projects.slice(4);

  // JSON-LD Structured Data
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: hero.name,
    jobTitle: hero.title,
    description: hero.summary,
    email: email,
    url: baseUrl,
    sameAs: [linkedInUrl, baseUrl].filter(Boolean),
    knowsAbout: skills.flatMap((category) => category.items),
    alumniOf: education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.school,
      address: {
        "@type": "PostalAddress",
        addressLocality: edu.location.split(",")[0]?.trim(),
        addressCountry: edu.location.split(",")[1]?.trim() || "India",
      },
    })),
    worksFor: experience.map((exp) => ({
      "@type": "Organization",
      name: exp.company,
      address: {
        "@type": "PostalAddress",
        addressLocality: exp.location.split(",")[0]?.trim(),
        addressRegion: exp.location.split(",")[1]?.trim() || "",
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only"
      >
        Skip to main content
      </a>
      <NavBar links={navigation} brand={hero.name} rightSlot={<SnowToggle />} />
      <main id="main-content" className="flex flex-col">
        {/* Centered editorial masthead with animated snowfield and winter horizon.
            min-height keeps hero + metrics at one full screen so the About
            section starts below the fold. */}
        <section
          id="home"
          className="relative flex items-center overflow-hidden border-b border-border bg-surface-strong min-h-[calc(100svh-14.5rem)]"
        >
          <WinterScene />
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pt-16 pb-20 text-center sm:px-8 sm:pt-20 sm:pb-24">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">{hero.title}</p>
            <div className="flex flex-col items-center gap-3">
              <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-6xl">
                {hero.name}
              </h1>
              <HeroTypingHeadline
                phrases={hero.typingPhrases}
                className="animate-fade-up animation-delay-1"
              />
              <p className="max-w-prose font-body text-[17px] leading-relaxed text-muted text-pretty">
                {hero.summary}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              {hero.cta.map((cta) => (
                <CTAButton key={cta.label} href={cta.href} variant={cta.variant} target={cta.target} rel={cta.rel}>
                  {cta.label}
                </CTAButton>
              ))}
              {hero.social
                .filter((item) => item.platform !== "Email")
                .map((item) => {
                  const Icon = socialIconMap[item.platform] || DefaultLinkIcon;
                  return (
                    <a
                      key={item.platform}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-card px-4 py-3 text-sm font-bold text-muted transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                      {item.platform}
                    </a>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Impact metric strip */}
        {hero.metrics?.length ? (
          <section aria-label="Leadership impact metrics" className="border-b border-border bg-card">
            <div className="mx-auto grid max-w-6xl grid-cols-2 items-stretch gap-6 px-5 py-8 sm:px-8 md:grid-cols-3">
              {hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col gap-1 rounded-lg border border-border bg-surface p-4"
                >
                  <span className="text-3xl font-bold tracking-tight tabular-nums text-accent">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs uppercase text-muted">{metric.label}</span>
                  {metric.description ? (
                    <span className="font-body text-sm text-muted">{metric.description}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionWrapper id="about" title="About" subtitle={about.heading}>
            {about.body.map((paragraph) => (
              <p key={paragraph} className="max-w-prose text-lg leading-relaxed text-muted text-pretty animate-fade-up">
                {paragraph}
              </p>
            ))}
          </SectionWrapper>

          <SectionWrapper id="experience" title="Experience" subtitle="Recent roles and impact" className="border-t border-border">
            <div className="relative flex flex-col gap-6 border-l border-border pl-6 sm:pl-9">
              {featuredRoles.map((item, index) => (
                <TimelineItem
                  key={`${item.title}-${item.company}`}
                  title={item.title}
                  subtitle={`${item.company} · ${item.location}`}
                  meta={`${item.startDate} — ${item.endDate}`}
                  highlighted={index === 0}
                  badges={item.badges}
                >
                  {item.description.map((entry) => (
                    <p key={entry} className="text-muted animate-fade-up">
                      {entry}
                    </p>
                  ))}
                </TimelineItem>
              ))}
              {earlierRoles.length > 0 ? (
                <DisclosureRoles
                  buttonLabel={`Show Earlier Roles (${earlierRoles[earlierRoles.length - 1].startDate.split(" ").pop()} — ${earlierRoles[0].endDate.split(" ").pop()})`}
                  hiddenLabel="Hide Earlier Roles"
                >
                  {earlierRoles.map((item) => (
                    <TimelineItem
                      key={`${item.title}-${item.company}`}
                      title={item.title}
                      subtitle={`${item.company} · ${item.location}`}
                      meta={`${item.startDate} — ${item.endDate}`}
                      badges={item.badges}
                    >
                      {item.description.map((entry) => (
                        <p key={entry} className="text-muted">
                          {entry}
                        </p>
                      ))}
                    </TimelineItem>
                  ))}
                </DisclosureRoles>
              ) : null}
            </div>
          </SectionWrapper>

          <SectionWrapper id="skills" title="Skills" subtitle="Core tools and topics I rely on" className="border-t border-border">
            <SkillExplorer categories={skills} />
          </SectionWrapper>

          <SectionWrapper id="projects" title="Projects" subtitle="Selected collaborations and experiments" className="border-t border-border">
            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
            {earlyProjects.length > 0 ? (
              <div className="grid gap-6 pt-6 md:grid-cols-3">
                {earlyProjects.map((project) => (
                  <ProjectCard key={project.name} project={project} tone="secondary" />
                ))}
              </div>
            ) : null}
          </SectionWrapper>

          <SectionWrapper id="education" title="Education" subtitle="Foundations that shaped my craft" className="border-t border-border">
            <div className="grid gap-6 md:grid-cols-2">
              {education.map((item) => (
                <article
                  key={`${item.school}-${item.credential}`}
                  className="flex h-full flex-col justify-between gap-3 rounded-xl border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs tabular-nums text-accent">
                      {item.startDate} — {item.endDate}
                    </span>
                    <h3 className="mt-1 font-body text-lg font-bold text-foreground">{item.credential}</h3>
                  </div>
                  <p className="font-body text-[15px] text-muted">
                    {item.school} · {item.location}
                  </p>
                  {item.highlights.length > 0 ? (
                    <ul className="list-disc space-y-2 pl-4 text-muted">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </SectionWrapper>

          <SectionWrapper id="contact" title="Contact" subtitle={contact.headline} className="border-t border-border">
            <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12">
              <div className="flex flex-col gap-4 md:col-span-5">
                <p className="max-w-prose text-lg leading-relaxed text-muted text-pretty animate-fade-up">
                  {contact.description}
                </p>
                <ul className="flex flex-col gap-3 pt-2">
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-3 font-bold text-accent transition-colors duration-200 hover:text-accent-container"
                    >
                      <MailIcon className="h-5 w-5" aria-hidden />
                      {contact.email}
                    </a>
                  </li>
                  {hero.social
                    .filter((item) => item.platform !== "Email")
                    .map((item) => {
                    const Icon = socialIconMap[item.platform] || DefaultLinkIcon;
                    return (
                      <li key={item.platform}>
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                          className="inline-flex items-center gap-3 font-bold text-accent transition-colors duration-200 hover:text-accent-container"
                        >
                          <Icon className="h-5 w-5" aria-hidden />
                          {item.href.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "")}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 md:col-span-7">
                <ContactForm />
              </div>
            </div>
          </SectionWrapper>
        </div>
      </main>
      <footer className="border-t border-border bg-surface-strong">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <p className="text-[15px] text-muted">
            © {new Date().getFullYear()} {hero.name}. Inspired by thoughtful, human-centered design.
          </p>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
}
