import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <header
      className={`mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <span className="text-label-sm text-primary mb-3 inline-block font-semibold uppercase tracking-wider">
          {eyebrow}
        </span>
      )}
      <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-4 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-body-md text-on-surface-variant text-pretty">{subtitle}</p>
      )}
    </header>
  );
}
