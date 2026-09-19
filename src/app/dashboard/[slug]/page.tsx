interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DashboardPage({ params }: PageProps) {
  const { slug } = await params;

  // Simulates expensive dynamic server work.
  // The delay is intentionally exaggerated to make the difference
  // between partial and full prefetching easy to observe.
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 p-8 text-white">
      <div className="text-center">
        <p className="mb-2 text-sm text-gray-500">Dynamic route</p>

        <h1 className="text-4xl font-bold">{slug}</h1>

        <p className="mt-4 text-gray-400">
          This page includes an artificial 1000ms server delay.
        </p>
      </div>
    </main>
  );
}