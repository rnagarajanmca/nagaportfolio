import type { AnchorHTMLAttributes, ReactNode } from "react";

interface CTAButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function CTAButton({ children, className = "", variant = "primary", href, target, rel, ...rest }: CTAButtonProps) {
  const variantClassName =
    variant === "secondary"
      ? "border border-border-strong bg-transparent text-accent hover:bg-surface-strong hover:border-accent"
      : "border border-accent bg-accent text-accent-foreground hover:bg-accent-container";

  const computedTarget = href?.startsWith("mailto:") ? undefined : target;

  return (
    <a
      className={`group inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-bold transition-colors duration-200 ease-emphasized focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${variantClassName} ${className}`.trim()}
      href={href}
      target={computedTarget}
      rel={rel}
      {...rest}
    >
      <span className="relative z-10">{children}</span>
    </a>
  );
}
