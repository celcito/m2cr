"use client";

import { cn } from "@/lib/utils";

export type ProjectType = "toy" | "cutter";

type StepTypeProps = {
  value: ProjectType;
  onChange: (type: ProjectType) => void;
};

const options: {
  value: ProjectType;
  icon: string;
  title: string;
  description: string;
  iconColor: string;
}[] = [
  {
    value: "toy",
    icon: "toys",
    title: "Brinquedo 3D",
    description: "Objetos sólidos baseados em desenhos.",
    iconColor: "text-primary",
  },
  {
    value: "cutter",
    icon: "cookie",
    title: "Cortador de Biscoito/Massinha",
    description: "Contornos perfeitos para culinária ou artes.",
    iconColor: "text-secondary",
  },
];

export function StepType({ value, onChange }: StepTypeProps) {
  return (
    <div className="card relative overflow-hidden p-6">
      <div
        className="dot-grid absolute top-0 right-0 h-32 w-32 rounded-bl-full opacity-50"
        aria-hidden="true"
      />
      <h2 className="text-headline-md text-primary mb-6 relative z-10">
        1. O que vamos criar?
      </h2>
      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <label key={opt.value} className="cursor-pointer">
              <input
                type="radio"
                name="project_type"
                value={opt.value}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                className="peer sr-only"
              />
              <div
                className={cn(
                  "border-grid-line hover:border-primary flex h-full flex-col items-center rounded-lg border p-4 text-center transition-all",
                  isSelected && "border-primary bg-surface-soft",
                )}
              >
                <span
                  className={cn("material-symbols-outlined mb-2 text-4xl", opt.iconColor)}
                >
                  {opt.icon}
                </span>
                <span className="text-label-md text-on-surface mb-1 block font-semibold">
                  {opt.title}
                </span>
                <span className="text-label-sm text-on-surface-variant">
                  {opt.description}
                </span>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
