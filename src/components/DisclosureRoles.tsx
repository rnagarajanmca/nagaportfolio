"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

interface DisclosureRolesProps {
  buttonLabel: string;
  hiddenLabel: string;
  children: ReactNode;
}

export function DisclosureRoles({ buttonLabel, hiddenLabel, children }: DisclosureRolesProps) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  return (
    <div className="pt-1">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-bold text-accent transition-colors duration-200 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {expanded ? hiddenLabel : buttonLabel}
      </button>
      <div id={contentId} hidden={!expanded} className="flex flex-col gap-6 pt-6">
        {children}
      </div>
    </div>
  );
}
