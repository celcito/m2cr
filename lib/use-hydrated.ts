"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/**
 * Returns true after the component has hydrated on the client.
 * Use to avoid hydration mismatches when reading from persisted client-only
 * state (e.g. zustand persist, localStorage).
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
