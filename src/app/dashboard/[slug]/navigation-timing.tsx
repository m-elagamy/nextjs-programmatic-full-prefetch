// app/dashboard/[slug]/navigation-timing.tsx

"use client";

import { useEffect } from "react";

export function NavigationTiming() {
  useEffect(() => {
  performance.mark("navigation-end");

  const navigationStart =
    performance.getEntriesByName("navigation-start").at(-1);

  const submitStart =
    performance.getEntriesByName("submit-start").at(-1);

  if (navigationStart) {
    console.log(
      `Router navigation: ${
        performance.now() - navigationStart.startTime
      }ms`
    );
  }

  if (submitStart) {
    console.log(
      `Total submit → page: ${
        performance.now() - submitStart.startTime
      }ms`
    );
  }
}, []);

  return null;
}