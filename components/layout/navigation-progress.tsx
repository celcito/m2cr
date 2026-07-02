"use client";

import { useLinkStatus } from "next/link";

export function NavigationProgress() {
  const { pending } = useLinkStatus();

  return (
    <div
      aria-hidden="true"
      className={`navigation-progress ${pending ? "navigation-progress-active" : ""}`}
    />
  );
}
