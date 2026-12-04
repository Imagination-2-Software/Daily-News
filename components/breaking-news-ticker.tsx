'use client';

import Link from 'next/link';
import { Flame } from 'lucide-react';
import type { BlogPost } from '@/lib/blog-data';

interface BreakingNewsTickerProps {
  posts: BlogPost[];
}

export function BreakingNewsTicker({ posts }: BreakingNewsTickerProps) {
  if (!posts || posts.length === 0) return null;

  const tickerItems = posts.slice(0, 6);

  return (
    <div
      role="region"
      aria-label="Breaking News"
      className="border-b border-[#991b1b]/30 bg-gradient-to-r from-[#E63946] via-[#D62828] to-[#991B1B] text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#B91C1C] shadow-xs">
          <Flame className="h-3 w-3 fill-[#E63946] text-[#E63946]" aria-hidden="true" />
          BREAKING NEWS
        </span>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="animate-bb-ticker items-center gap-8 text-[13px] font-medium">
            {[...tickerItems, ...tickerItems].map((post, idx) => (
              <Link
                key={`${post.slug}-${idx}`}
                href={`/blog/${post.slug}`}
                className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white/95 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
                <span>{post.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
