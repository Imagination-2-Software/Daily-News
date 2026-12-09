import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { getAllPosts, type BlogPost } from '@/lib/blog-data';

export const metadata = {
  title: 'News Categories | बनारस दर्पण (BANARAS DARPAN)',
  description:
    'Browse बनारस दर्पण (BANARAS DARPAN) news by category: Varanasi, Politics, Crime, Education, Jobs, Business, Religion & Culture, Sports, and Entertainment.',
};

export const revalidate = 300;

const CATEGORY_MATCHERS: Record<string, string[]> = {
  Varanasi: ['Varanasi', 'काशी', 'वाराणसी'],
  Politics: ['Politics', 'राजनीति'],
  Crime: ['Crime', 'अपराध'],
  Education: ['Education', 'शिक्षा'],
  Jobs: ['Jobs', 'Government Jobs', 'रोजगार'],
  Business: ['Business', 'व्यापार'],
  'धर्म एवं संस्कृति': ['धर्म एवं संस्कृति', 'Religion', 'Culture'],
  Sports: ['Sports', 'खेल'],
  Entertainment: ['Entertainment', 'मनोरंजन'],
};

function matchesCategory(post: BlogPost, category: string): boolean {
  const matchers = CATEGORY_MATCHERS[category] ?? [category];
  const catLower = post.category.toLowerCase();
  const tagsLower = (post.tags || []).map((t) => t.toLowerCase());
  return matchers.some((m) => {
    const ml = m.toLowerCase();
    return catLower.includes(ml) || tagsLower.some((t) => t.includes(ml));
  });
}

function formatMeta(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default async function CurationPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = category ? decodeURIComponent(category) : null;
  const allPosts = (await getAllPosts()).filter(
    (p) => p.slug !== 'pm-modi-varanasi-visit-december-23-2026',
  );

  const filteredPosts = activeCategory
    ? allPosts.filter((p) => matchesCategory(p, activeCategory))
    : allPosts;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main id="main" className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 border-b border-outline-variant pb-6">
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Home
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-on-bg md:text-4xl">
              {activeCategory ? activeCategory : 'All News Categories'}
            </h1>
            <p className="mt-2 text-sm text-on-surface-variant">
              {activeCategory
                ? `Showing ${filteredPosts.length} ${filteredPosts.length === 1 ? 'article' : 'articles'} in ${activeCategory}.`
                : 'Latest dispatches and local coverage from Banaras Bulletin.'}
            </p>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-outline-variant bg-surface-lowest p-12 text-center">
              <p className="text-base font-bold text-on-bg">
                No published articles in &ldquo;{activeCategory}&rdquo; yet.
              </p>
              <p className="mt-2 text-sm text-on-surface-muted">
                Check back soon for the latest Varanasi updates, or browse all headlines on the homepage.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#101B3F] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E63946]"
              >
                Explore Today&rsquo;s Headlines
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-lowest shadow-xs transition-all hover:border-[#E63946]/50 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(min-width:1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#101B3F]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-on-surface-muted">
                      <span>{formatMeta(post.date)}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {post.readTime} min read
                      </span>
                    </div>
                    <h2 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-on-bg transition-colors group-hover:text-[#E63946]">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-on-surface-variant">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
