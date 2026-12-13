"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** true after hydration — avoids theme/hydration mismatches. */
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
