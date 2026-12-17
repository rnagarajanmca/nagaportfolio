"use client";

import { useState } from "react";
import type { SkillCategory } from "@/content/schema";

interface SkillExplorerProps {
  categories: SkillCategory[];
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function SkillExplorer({ categories }: SkillExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((category) => slugify(category.name) === activeFilter);

  return (
    <div className="flex flex-col gap-6">
      <div
        role="group"
        aria-label="Filter skills by category"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          data-skill-filter="all"
          aria-pressed={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className={`inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 ${
            activeFilter === "all"
              ? "border-accent bg-accent text-accent-foreground"
              : "border-border bg-card text-muted hover:border-accent hover:text-accent"
          }`}
        >
          All
        </button>
        {categories.map((category) => {
          const categoryId = slugify(category.name);
          const selected = activeFilter === categoryId;
          return (
            <button
              key={categoryId}
              type="button"
              data-skill-filter={categoryId}
              aria-pressed={selected}
              onClick={() => setActiveFilter(categoryId)}
              className={`inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 ${
                selected
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-card text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {visibleCategories.map((category) => (
          <div
            key={category.name}
            data-skill-card={slugify(category.name)}
            className="h-full rounded-xl border border-border bg-card p-6 transition-opacity duration-200"
          >
            <h3 className="font-body text-lg font-bold text-foreground">{category.name}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-surface-strong px-3 py-1 font-mono text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
