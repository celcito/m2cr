import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BentoCardProps = {
  className?: string;
  children: ReactNode;
  variant?: "default" | "primary" | "on-primary";
  dotGrid?: boolean;
};

export function BentoCard({
  className,
  children,
  variant = "default",
  dotGrid = false,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl p-8",
        variant === "default" && "bg-surface-container-lowest level-1-shadow",
        variant === "primary" &&
          "bg-surface-soft border-grid-line border level-1-shadow",
        variant === "on-primary" && "bg-primary text-on-primary level-1-shadow",
        className,
      )}
    >
      {dotGrid && (
        <div
          className="dot-grid absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
