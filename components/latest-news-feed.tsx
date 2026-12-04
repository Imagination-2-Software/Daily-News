'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, TrendingUp, Newspaper, ChevronRight } from 'lucide-react';
import type { BlogPost } from '@/lib/blog-data';

interface LatestNewsFeedProps {
  posts: BlogPost[];
  trendingPosts: BlogPost[];
  categories: { label: string; href: string }[];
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

export function LatestNewsFeed({
  posts,
  trendingPosts,
  categories,
}: LatestNewsFeedProps) {
  const [visibleCount, setVisibleCount] = useState(4);
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <section className="px-6 pt-16" aria-labelledby="latest-news-heading">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: LATEST NEWS FEED (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between border-b-2 border-[#101B3F] pb-3 dark:border-[#E63946]">
              <div className="flex items-center gap-2.5">
                <Newspaper className="h-5 w-5 text-[#E63946]" aria-hidden="true" />
                <h2
                  id="latest-news-heading"
                  className="text-2xl font-extrabold tracking-tight text-on-bg md:text-[1.75rem]"
                >
                  Latest News
                </h2>
              </div>
              <Link
                href="/archives"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E63946] hover:underline"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {visiblePosts.length === 0 ? (
              <div className="mt-6 rounded-xl border border-outline-variant bg-surface-lowest p-8 text-center text-sm text-on-surface-muted">
                No latest news articles available yet.
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {visiblePosts.map((post) => (
                  <article
                    key={post.slug}
                    className="group flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-lowest p-4 shadow-xs transition-all hover:border-[#101B3F]/30 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-surface-container sm:w-52"
                    >
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(min-width:640px) 208px, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-[#101B3F]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {post.category}
                      </span>
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-on-surface-muted">
                        <span>{formatMeta(post.date)}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {post.readTime} min read
                        </span>
                      </div>

                      <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-on-bg transition-colors group-hover:text-[#E63946]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-on-surface-variant">
                        {post.excerpt}
                      </p>

                      <div className="mt-3">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#101B3F] transition-colors hover:text-[#E63946] dark:text-white"
                        >
                          Read More
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 4)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B3F] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#E63946]"
                >
                  Load More News
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: TRENDING & POPULAR SIDEBAR (4 cols) */}
          <aside className="lg:col-span-4 space-y-8" aria-label="Trending and Popular News">
            {/* Trending Headlines */}
            <div className="rounded-2xl border border-outline-variant bg-surface-lowest p-5 shadow-xs">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
                <TrendingUp className="h-4 w-4 text-[#E63946]" aria-hidden="true" />
                <h3 className="text-base font-extrabold uppercase tracking-wider text-on-bg">
                  Trending &amp; Popular
                </h3>
              </div>

              <ol className="mt-4 divide-y divide-outline-variant/60">
                {trendingPosts.slice(0, 5).map((post, idx) => (
                  <li key={post.slug} className="py-3.5 first:pt-1 last:pb-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex items-start gap-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#101B3F] to-[#1E3A8A] text-xs font-black text-white shadow-xs group-hover:from-[#E63946] group-hover:to-[#B91C1C]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E63946]">
                          {post.category}
                        </span>
                        <h4 className="mt-0.5 line-clamp-2 text-[14px] font-bold leading-snug text-on-bg transition-colors group-hover:text-[#E63946]">
                          {post.title}
                        </h4>
                        <p className="mt-1 text-[11px] text-on-surface-muted">
                          {formatMeta(post.date)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            {/* Popular Categories */}
            <div className="rounded-2xl border border-outline-variant bg-surface-lowest p-5 shadow-xs">
              <h3 className="border-b border-outline-variant pb-3 text-base font-extrabold uppercase tracking-wider text-on-bg">
                Popular Categories
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className="rounded-full border border-outline-variant bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#E63946] hover:bg-[#E63946] hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
