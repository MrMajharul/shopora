import type { ReactNode } from "react";
import { cn } from "@/lib";

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Reusable editorial section header with optional index marker and action slot.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="space-y-2">
        {(index || eyebrow) && (
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-secondary">
            {index && <span className="font-mono text-accent">{index}</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2 className="text-2xl font-normal tracking-tight text-primary sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-xl text-sm leading-relaxed text-secondary">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
