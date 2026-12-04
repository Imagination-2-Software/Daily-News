import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function CurationLoading() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main id="main" className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 border-b border-outline-variant pb-6">
            <div className="mb-4 h-4 w-28 animate-pulse rounded bg-surface-container-high" />
            <div className="h-9 w-64 animate-pulse rounded-lg bg-surface-container-high" />
            <div className="mt-3 h-4 w-80 animate-pulse rounded bg-surface-container" />
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-outline-variant bg-surface-lowest"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-surface-container" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-24 animate-pulse rounded bg-surface-container" />
                  <div className="h-5 w-full animate-pulse rounded bg-surface-container-high" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-surface-container" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
