import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

interface LinkButtonProps {
  /** null renders a clearly disabled, non-clickable item. */
  href: string | null;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: boolean;
  /** Tooltip shown when href is null. */
  unavailableLabel?: string;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg shadow-glow hover:-translate-y-0.5 hover:brightness-110",
  secondary:
    "border border-line bg-surface/60 text-fg backdrop-blur hover:-translate-y-0.5 hover:border-accent/60",
  ghost: "text-muted hover:text-fg",
};

export function LinkButton({
  href,
  children,
  variant = "secondary",
  external = false,
  download = false,
  unavailableLabel = "Not available yet",
  className,
}: LinkButtonProps) {
  if (href === null) {
    return (
      <span
        aria-disabled="true"
        title={unavailableLabel}
        className={cn(
          base,
          "cursor-not-allowed select-none border border-dashed border-line text-muted opacity-70",
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  );
}
