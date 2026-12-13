"use client";

import { useEffect, useRef, useState } from "react";

const SNOWFLAKES = [
  { left: "8%", size: 6, tone: "accent", dur: "8.5s", delay: "0s", opacity: "opacity-40" },
  { left: "18%", size: 8, tone: "gold", dur: "10.5s", delay: "1.4s", opacity: "opacity-50" },
  { left: "29%", size: 4, tone: "accent", dur: "7.5s", delay: "2.8s", opacity: "opacity-40" },
  { left: "41%", size: 6, tone: "accent", dur: "9.8s", delay: "0.6s", opacity: "opacity-30" },
  { left: "54%", size: 8, tone: "gold", dur: "11s", delay: "2.1s", opacity: "opacity-45" },
  { left: "67%", size: 6, tone: "accent", dur: "8.2s", delay: "3.4s", opacity: "opacity-35" },
  { left: "79%", size: 4, tone: "accent", dur: "9.2s", delay: "1.1s", opacity: "opacity-45" },
  { left: "91%", size: 8, tone: "gold", dur: "10.2s", delay: "2.5s", opacity: "opacity-40" },
] as const;

const toneClass: Record<(typeof SNOWFLAKES)[number]["tone"], string> = {
  accent: "bg-accent/60 dark:bg-accent-soft",
  gold: "bg-gold",
};

function SnowflakeLayer() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className={`snowflake absolute top-0 rounded-full ${toneClass[flake.tone]} ${flake.opacity}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            ["--dur" as string]: flake.dur,
            ["--delay" as string]: flake.delay,
          }}
        />
      ))}
    </div>
  );
}

function WinterHorizon() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const handleScroll = () => {
      if (!ref.current) return;
      const offset = Math.min(window.scrollY * 0.12, 36);
      ref.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Slope backdrop stretches to the full viewport width so the skiing
          area always reaches the screen edges */}
      <svg
        ref={ref}
        aria-hidden
        viewBox="0 0 1280 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] w-full transition-transform duration-300"
      >
        {/* Distant snow slope */}
        <path
          d="M0 420 L0 288 C240 258 460 330 720 302 C960 280 1140 320 1280 284 L1280 420 Z"
          className="fill-accent-container/15"
        />
        {/* Foreground snow drift */}
        <path
          d="M0 420 L0 322 C280 298 520 372 820 354 C1020 342 1160 312 1280 326 L1280 420 Z"
          className="fill-accent/20"
        />
      </svg>
      {/* Skier and snowman keep their aspect ratio, anchored bottom-center */}
      <svg
        aria-hidden
        viewBox="0 0 1280 420"
        fill="none"
        preserveAspectRatio="xMidYMax meet"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] w-full"
      >
        {/* Sliding skier character */}
        <g className="skier-glide skier-active">
          <path d="M-45 26 Q-20 26 0 24" className="stroke-gold" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
          <path d="M-16 24 L24 24 Q28 24 30 20" className="stroke-accent dark:stroke-accent-soft" strokeWidth="3" strokeLinecap="round" />
          <path d="M2 12 L-2 23 M8 12 L10 23" className="stroke-accent-container" strokeWidth="3" strokeLinecap="round" />
          <path d="M2 12 L8 -2" className="stroke-accent dark:stroke-accent-soft" strokeWidth="6" strokeLinecap="round" />
          <path d="M6 -1 Q-6 -4 -14 0" className="stroke-gold" strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="-9" r="5" className="fill-accent dark:fill-accent-soft" />
          <path d="M6 -11 Q11 -17 16 -11 Z" className="fill-gold" />
          <path d="M8 2 L-8 18" className="stroke-accent-container" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        {/* Cheerful snowman with blinking eyes and carrot nose — pale body so
            it stays visible against the dark slope, as in the Stitch design */}
        <g opacity="0.95">
          <circle cx="1140" cy="368" r="16" className="fill-card dark:fill-[#e3eeec] stroke-accent-container/60 dark:stroke-accent-soft/80" strokeWidth="1.5" />
          <circle cx="1140" cy="346" r="12" className="fill-card dark:fill-[#e3eeec] stroke-accent-container/60 dark:stroke-accent-soft/80" strokeWidth="1.5" />
          <circle cx="1140" cy="328" r="8.5" className="fill-card dark:fill-[#e3eeec] stroke-accent-container/60 dark:stroke-accent-soft/80" strokeWidth="1.5" />
          <circle cx="1140" cy="344" r="1.3" className="fill-[#1c2a28] dark:fill-[#243230]" />
          <circle cx="1140" cy="350" r="1.3" className="fill-[#1c2a28] dark:fill-[#243230]" />
          <g className="snowman-eyes">
            <circle cx="1136.8" cy="325.8" r="1.4" className="fill-[#1c2a28] dark:fill-[#243230]" />
            <circle cx="1143.2" cy="325.8" r="1.4" className="fill-[#1c2a28] dark:fill-[#243230]" />
          </g>
          <polygon points="1140,328 1133,329.5 1140,331" className="fill-gold" />
          <path d="M1132 335 Q1140 339 1148 335" className="stroke-gold" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="1132" y="312" width="16" height="9" rx="1" className="fill-accent-container dark:fill-[#123f39]" />
          <line x1="1129" y1="321" x2="1151" y2="321" className="stroke-accent-container dark:stroke-accent-soft/80" strokeWidth="2" />
          <path className="snowman-arm stroke-accent-container dark:stroke-accent-soft" d="M1128 344 L1114 332" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M1152 344 L1164 338" className="stroke-accent-container dark:stroke-accent-soft" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
}

export function WinterScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <SnowflakeLayer />
      <WinterHorizon />
    </div>
  );
}

export function SnowToggle({ className = "" }: { className?: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("snow-paused", paused);
    return () => document.documentElement.classList.remove("snow-paused");
  }, [paused]);

  return (
    <button
      type="button"
      onClick={() => setPaused((value) => !value)}
      aria-label="Toggle winter snowfall animation"
      aria-pressed={!paused}
      className={`inline-flex h-9 w-9 items-center justify-center rounded border border-border bg-card text-accent transition-colors duration-200 hover:border-accent hover:bg-surface-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-10 sm:w-10 ${className}`.trim()}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
        <path
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11M12 2l2 2m-2-2-2 2M12 22l2-2m-2 2-2-2M4.5 6.5l.7 2.7m-.7-2.7 2.7-.7M19.5 17.5l-.7-2.7m.7 2.7-2.7.7M19.5 6.5l-2.7-.7m2.7.7-.7 2.7M4.5 17.5l2.7.7m-2.7-.7.7-2.7"
        />
      </svg>
    </button>
  );
}
