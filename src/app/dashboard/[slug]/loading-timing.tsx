// loading-timing.tsx
"use client";

import { useEffect } from "react";

export function LoadingTiming() {
  useEffect(() => {
    const start = performance.getEntriesByName("navigation-start").at(-1);

    if (start) {
      console.log(
        `Loading UI appeared in: ${(performance.now() - start.startTime).toFixed(2)}ms`
      );
    }
  }, []);

  return null;
}