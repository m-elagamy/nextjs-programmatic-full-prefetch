"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Internal Next.js API.
// Used for demonstration purposes only — not recommended for application code.
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";

export default function Home() {
  const router = useRouter();
  const [title, setTitle] = useState("prefetch-test");

  const slug = useMemo(
    () =>
      title
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-"),
    [title],
  );

  const href = `/dashboard/${slug || "prefetch-test"}`;

  const handleDefaultPrefetch = () => {
    console.log("[Default prefetch]", href);

    router.prefetch(href);
  };

  const handleFullPrefetch = () => {
    console.log("[Internal full prefetch]", href);

    router.prefetch(href, {
      kind: PrefetchKind.FULL,
    });
  };

  const handleRouterNavigation = () => {
    console.log("[router.push]", href);

    performance.mark("navigation-start");
    router.push(href);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black p-8 text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-gray-700/50 bg-gradient-to-b from-gray-900 to-gray-800 p-10 shadow-2xl">
        <h1 className="mb-3 text-3xl font-bold">
          Next.js Prefetch Reproduction
        </h1>

        <p className="mb-8 text-sm leading-6 text-gray-400">
          Compare the public router.prefetch() behavior with Link
          prefetch=true and Next.js&apos;s internal full-prefetch mode.
        </p>

        <div className="mb-8 space-y-3">
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-gray-200"
          >
            Dynamic route slug
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-xl border border-gray-600/50 bg-gray-800/70 p-4 text-white outline-none focus:border-gray-400"
          />

          <code className="block rounded-lg bg-black/30 p-3 text-sm text-gray-400">
            {href}
          </code>
        </div>

        <div className="space-y-8">
          <section className="space-y-3 rounded-2xl border border-gray-700 p-5">
            <div>
              <h2 className="font-semibold">
                1. Public router.prefetch()
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Uses the documented programmatic prefetch API.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleDefaultPrefetch}
                className="rounded-lg bg-gray-700 px-4 py-3 hover:bg-gray-600"
              >
                Prefetch
              </button>

              <button
                type="button"
                onClick={handleRouterNavigation}
                className="rounded-lg bg-white px-4 py-3 text-black hover:bg-gray-200"
              >
                Navigate
              </button>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-gray-700 p-5">
            <div>
              <h2 className="font-semibold">
                2. Link prefetch=true
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Public API that explicitly requests a full prefetch.
              </p>
            </div>

            <Link
              href={href}
              prefetch={true}
              onNavigate={() => {
                performance.mark("navigation-start");
              }}
              className="inline-block rounded-lg bg-white px-4 py-3 text-black hover:bg-gray-200"
            >
              Navigate with Link
            </Link>
          </section>

          <section className="space-y-3 rounded-2xl border border-amber-700/50 p-5">
            <div>
              <h2 className="font-semibold">
                3. Internal PrefetchKind.FULL
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Experimental comparison only. This relies on an internal
                Next.js API and is not intended as an application workaround.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleFullPrefetch}
                className="rounded-lg bg-gray-700 px-4 py-3 hover:bg-gray-600"
              >
                Full Prefetch
              </button>

              <button
                type="button"
                onClick={handleRouterNavigation}
                className="rounded-lg bg-white px-4 py-3 text-black hover:bg-gray-200"
              >
                Navigate
              </button>
            </div>
          </section>
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-gray-500">
          Run this reproduction in production mode and keep the browser
          Network and Console panels open.
        </p>
      </div>
    </main>
  );
}