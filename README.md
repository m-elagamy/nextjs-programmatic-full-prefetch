# Next.js Programmatic Full Prefetch Reproduction

A minimal reproduction comparing different prefetch behaviors for dynamic routes in Next.js 16.3.5.

## What This Demonstrates

Next.js provides a public imperative API for prefetching routes:

```ts
router.prefetch(href);
```

It also supports explicit full prefetching through `Link`:

```tsx
<Link href={href} prefetch={true}>
  Navigate
</Link>
```

However, there does not appear to be a documented public equivalent for explicitly requesting a full prefetch programmatically with `router.prefetch()`.

This reproduction compares three cases:

1. `router.prefetch(href)` — public programmatic prefetch.
2. `<Link prefetch={true}>` — public explicit full prefetch.
3. `router.prefetch(href, { kind: PrefetchKind.FULL })` — internal full-prefetch behavior.

> [!WARNING]
> The third case uses an internal Next.js API for comparison only. It is not intended as a workaround or recommended application code.

## Reproduction Setup

The application contains a dynamic route:

```text
/dashboard/[slug]
```

The dynamic page includes an artificial 1000ms server delay:

```ts
await new Promise((resolve) => setTimeout(resolve, 1000));
```

The delay intentionally exaggerates dynamic server work so that the difference between partial and full prefetching is easy to observe in the browser Network panel.

## Running the Reproduction

Install the dependencies:

```bash
pnpm install
```

Create and run a production build:

```bash
pnpm build
pnpm start
```

Open the application and keep the browser **Network** and **Console** panels visible.

The reproduction should be tested using a production build rather than the development server.

## Test 1: Public `router.prefetch()`

Use a unique slug, for example:

```text
default-prefetch
```

Click **Prefetch** and wait for the prefetch requests to complete.

Then click **Navigate**.

Observe the Network panel. The dynamic server work is still performed during navigation.

## Test 2: `<Link prefetch={true}>`

Use a fresh slug, for example:

```text
link-full-prefetch
```

Allow the Link prefetch to complete before navigating.

The artificial server work is performed during the full prefetch. The subsequent navigation can therefore complete without waiting for that dynamic work again.

## Test 3: Internal `PrefetchKind.FULL`

Use another fresh slug, for example:

```text
internal-full-prefetch
```

Click **Full Prefetch** and wait for it to complete.

Then click **Navigate**.

This demonstrates that `router.prefetch()` can perform the full-prefetch behavior when supplied with Next.js's internal `PrefetchKind.FULL`.

The reproduction imports it from an internal Next.js module:

```ts
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
```

This is an implementation detail and should not be used as an application workaround.

## Expected Behavior Comparison

| Method | Public API | Full dynamic work during prefetch | Dynamic work required during navigation |
| --- | --- | --- | --- |
| `router.prefetch(href)` | Yes | No | Yes |
| `<Link prefetch={true}>` | Yes | Yes | No |
| `router.prefetch(href, { kind: PrefetchKind.FULL })` | No (internal) | Yes | No |

The purpose of this comparison is not to suggest that the default `router.prefetch()` behavior is incorrect.

Instead, it demonstrates the difference between the documented programmatic prefetch API and the explicit full-prefetch behavior already available through `Link`.

## Motivation

Some navigation destinations become known before navigation without being represented by a `Link`.

For example:

```text
User input
    ↓
Destination becomes predictable
    ↓
Programmatically prefetch the destination
    ↓
Other application work
    ↓
router.push(destination)
```

A real-world example could be a form where a future dynamic route becomes predictable from user input before the form is submitted.

In such cases, an application may want to explicitly opt into the same full-prefetch behavior available through:

```tsx
<Link prefetch={true} />
```

while still performing the eventual navigation imperatively with:

```ts
router.push(destination);
```

## Question

Should the public `router.prefetch()` API expose a supported way to explicitly request a full prefetch equivalent to:

```tsx
<Link prefetch={true} />
```

while keeping the current automatic/partial behavior as the default?

Conceptually, this could allow applications with high-confidence imperative navigation to explicitly opt into full prefetching without relying on internal Next.js APIs.

This reproduction does not propose a specific public API shape; it is intended to demonstrate the use case and the current behavioral difference.
