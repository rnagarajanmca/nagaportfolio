"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { NavLink } from "@/content/schema";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavBarProps {
  links: NavLink[];
  brand: string;
  rightSlot?: ReactNode;
}

export function NavBar({ links, brand, rightSlot }: NavBarProps) {
  const [activeId, setActiveId] = useState<string>(links[0]?.href.replace("#", "") ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const linkMap = useMemo(() => links.map((link) => link.href.replace("#", "")), [links]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-64px 0px -80% 0px",
        threshold: [0, 0.2, 0.5],
      }
    );

    linkMap.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [linkMap]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handler = () => setMenuOpen(false);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const nameParts = brand.split(" ");
  const shortName = nameParts.length > 1
    ? `${nameParts[0]} ${nameParts[nameParts.length - 1].charAt(0)}.`
    : brand;

  const linkClassName = (isActive: boolean) =>
    `font-bold transition-colors duration-200 ${
      isActive ? "text-accent" : "text-muted hover:text-accent"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8"
      >
        <span className="flex min-w-0 items-center gap-3 sm:gap-3">
          <span
            aria-hidden
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground"
          >
            {nameParts.map((word) => word.charAt(0)).slice(0, 2).join("")}
          </span>
          <span className="truncate text-lg font-bold text-foreground">
            <span className="sm:hidden">{shortName}</span>
            <span className="hidden sm:inline">{brand}</span>
          </span>
        </span>

        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6 text-sm">
            {links.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <li key={link.href}>
                  <a href={link.href} aria-current={isActive ? "page" : undefined} className={linkClassName(isActive)}>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {rightSlot}
          <ThemeToggle className="max-sm:px-2.5" />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-border bg-card text-muted transition hover:border-accent hover:text-accent sm:h-10 sm:w-10 lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      <div
        id="mobile-navigation"
        className={`border-t border-border lg:hidden ${
          menuOpen ? "max-h-[480px] opacity-100" : "pointer-events-none max-h-0 overflow-hidden opacity-0"
        } transition-all duration-300 ease-in-out`}
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 text-sm sm:px-8">
          {links.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 transition-colors ${
                    isActive ? "bg-surface-strong text-accent" : "text-muted hover:bg-surface-strong"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
