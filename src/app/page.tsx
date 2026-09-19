"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";

const ROUTER_PREFETCH_HREF = "/dashboard/router-prefetch";
const LINK_PREFETCH_HREF = "/dashboard/link-prefetch";
const FULL_PREFETCH_HREF = "/dashboard/full-prefetch";

export default function Home() {
  const router = useRouter();

  const handleRouterPrefetch = () => {
    console.log("[router.prefetch]", ROUTER_PREFETCH_HREF);
    router.prefetch(ROUTER_PREFETCH_HREF);
  };

  const handleFullPrefetch = () => {
    console.log("[PrefetchKind.FULL]", FULL_PREFETCH_HREF);

    router.prefetch(FULL_PREFETCH_HREF, {
      kind: PrefetchKind.FULL,
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black p-8 text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-gray-700/50 bg-gradient-to-b from-gray-900 to-gray-800 p-10 shadow-2xl">
        <h1 className="text-3xl font-bold">
          Next.js Programmatic Full Prefetch
        </h1>

        <p className="mt-3 text-sm text-gray-400">
          Compare programmatic prefetching with full route prefetching.
        </p>

        <div className="mt-8 space-y-4">
          {/* Test 1 */}
          <section className="rounded-2xl border border-gray-700 p-5">
            <h2 className="font-semibold">1. router.prefetch()</h2>

            <p className="mt-1 text-sm text-gray-400">
              Public programmatic prefetch.
            </p>

            <code className="mt-3 block text-xs text-gray-500">
              {ROUTER_PREFETCH_HREF}
            </code>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={handleRouterPrefetch}
                className="rounded-lg bg-gray-700 px-4 py-2.5 text-sm font-medium hover:bg-gray-600"
              >
                Prefetch
              </button>

              <button
                type="button"
                onClick={() => router.push(ROUTER_PREFETCH_HREF)}
                className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-gray-200"
              >
                Navigate
              </button>
            </div>
          </section>

          {/* Test 2 */}
          <section className="rounded-2xl border border-gray-700 p-5">
            <h2 className="font-semibold">
              2. Link prefetch=true
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Public full prefetch. Runs automatically.
            </p>

            <code className="mt-3 block text-xs text-gray-500">
              {LINK_PREFETCH_HREF}
            </code>

            <div className="mt-4">
              <Link
                href={LINK_PREFETCH_HREF}
                prefetch={true}
                className="inline-block rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-gray-200"
              >
                Navigate
              </Link>
            </div>
          </section>

          {/* Test 3 */}
          <section className="rounded-2xl border border-amber-700/40 p-5">
            <h2 className="font-semibold">
              3. PrefetchKind.FULL
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Internal API — comparison only.
            </p>

            <code className="mt-3 block text-xs text-gray-500">
              {FULL_PREFETCH_HREF}
            </code>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={handleFullPrefetch}
                className="rounded-lg bg-gray-700 px-4 py-2.5 text-sm font-medium hover:bg-gray-600"
              >
                Full Prefetch
              </button>

              <button
                type="button"
                onClick={() => router.push(FULL_PREFETCH_HREF)}
                className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-gray-200"
              >
                Navigate
              </button>
            </div>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          Open DevTools → Network and compare when the artificial 1000ms
          server work occurs.
        </p>
      </div>
    </main>
  );
}