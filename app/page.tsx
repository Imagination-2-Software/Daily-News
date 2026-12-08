import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { BreakingNewsTicker } from '@/components/breaking-news-ticker';
import { Footer } from '@/components/footer';
import { FooterNewsletter } from '@/components/footer-newsletter';
import { TodaysHeadlinesSection } from '@/components/todays-headlines-section';
import { LatestNewsFeed } from '@/components/latest-news-feed';
import { getAllPosts, type BlogPost } from '@/lib/blog-data';
import { siteJsonLd } from '@/lib/seo';

const NEWS_CATEGORIES = [
  { key: 'Varanasi', label: 'Varanasi City News', match: ['Varanasi', 'काशी', 'वाराणसी'] },
  { key: 'Politics', label: 'Politics', match: ['Politics', 'राजनीति'] },
  { key: 'Crime', label: 'Crime', match: ['Crime', 'अपराध'] },
  { key: 'Education', label: 'Education', match: ['Education', 'शिक्षा'] },
  { key: 'Jobs', label: 'Government Jobs', match: ['Jobs', 'Government Jobs', 'रोजगार'] },
  { key: 'Business', label: 'Business', match: ['Business', 'व्यापार'] },
  { key: 'धर्म एवं संस्कृति', label: 'Religion & Culture', match: ['धर्म एवं संस्कृति', 'Religion', 'Culture'] },
  { key: 'Sports', label: 'Sports', match: ['Sports', 'खेल'] },
  { key: 'Entertainment', label: 'Entertainment', match: ['Entertainment', 'मनोरंजन'] },
] as const;

function formatMeta(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date.toUpperCase();
  return parsed
    .toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
    .toUpperCase();
}

function matchCategory(post: BlogPost, matchers: readonly string[]): boolean {
  const cat = post.category.toLowerCase();
  const tags = (post.tags || []).map((t) => t.toLowerCase());
  return matchers.some((m) => {
    const ml = m.toLowerCase();
    return cat.includes(ml) || tags.some((t) => t.includes(ml));
  });
}

export const revalidate = 300;

export default async function Home() {
  const all = await getAllPosts();
  const feedPosts = all.filter((p) => p.slug !== 'pm-modi-varanasi-visit-december-23-2026');
  const featured = feedPosts[0];
  const sideHeroPosts = feedPosts.slice(1, 4);

  const prioritySlugs = [
    'kashi-dev-deepawali-grand-celebration-2026',
    'iit-bhu-placement-2026-1006-job-offers-three-days',
    'pm-modi-varanasi-visit-december-23-2026',
  ];
  const headlinesPosts = [
    ...prioritySlugs
      .map((s) => all.find((p) => p.slug === s))
      .filter((p): p is BlogPost => Boolean(p)),
    ...all.filter((p) => !prioritySlugs.includes(p.slug)),
  ];

  const jsonLd = siteJsonLd();

  const popularCategoryLinks = NEWS_CATEGORIES.map((c) => ({
    label: c.label,
    href: `/curation?category=${encodeURIComponent(c.key)}`,
  }));

  return (
    <div className="min-h-screen bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <BreakingNewsTicker posts={feedPosts} />

      <main id="main">
        {/* ===========================================================
            HERO — 1 large featured card (left) + 3 smaller cards (right)
            =========================================================== */}
        {featured && (
          <section className="px-6 pt-8 md:pt-10" aria-label="Featured News">
            <div className="mx-auto max-w-7xl">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Large Featured Card */}
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl bg-[#101B3F] shadow-md lg:col-span-7 lg:min-h-[460px]"
                  aria-label={`Read: ${featured.title}`}
                >
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/95 via-[#0A1128]/50 to-transparent"
                  />
                  <span className="absolute left-5 top-5 inline-flex rounded-full bg-[#E63946] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {featured.category}
                  </span>
                  <div className="relative z-10 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                      <span>{formatMeta(featured.date)}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {featured.readTime} min read
                      </span>
                    </div>
                    <h1 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white md:text-[2rem]">
                      {featured.title}
                    </h1>
                    <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-white/85">
                      {featured.excerpt}
                    </p>
                  </div>
                </Link>

                {/* 3 Smaller News Cards on the Right */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  {sideHeroPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group flex flex-1 items-center gap-4 rounded-xl border border-outline-variant bg-surface-lowest p-3.5 shadow-xs transition-all hover:border-[#E63946]/50 hover:shadow-md"
                    >
                      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-surface-container sm:h-28 sm:w-36">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="144px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-2 top-2 rounded bg-[#101B3F]/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          {post.category}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-on-surface-muted">
                          {formatMeta(post.date)} · {post.readTime} min read
                        </p>
                        <h2 className="mt-1 line-clamp-2 text-[15px] font-bold leading-snug text-on-bg transition-colors group-hover:text-[#E63946]">
                          {post.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-on-surface-variant">
                          {post.excerpt}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===========================================================
            TODAY'S HEADLINES — Preserved existing section
            =========================================================== */}
        {headlinesPosts.length > 0 && (
          <TodaysHeadlinesSection initialMain={headlinesPosts[0]} posts={headlinesPosts} />
        )}

        {/* ===========================================================
            LATEST NEWS FEED + TRENDING & POPULAR SIDEBAR
            =========================================================== */}
        <LatestNewsFeed
          posts={feedPosts}
          trendingPosts={feedPosts.slice(0, 5)}
          categories={popularCategoryLinks}
        />

        {/* ===========================================================
            CATEGORY-BASED NEWS SECTIONS
            =========================================================== */}
        <section className="px-6 pt-20" aria-label="Category News">
          <div className="mx-auto max-w-7xl space-y-14">
            {NEWS_CATEGORIES.map((cat) => {
              const catPosts = feedPosts.filter((p) => matchCategory(p, cat.match)).slice(0, 3);
              return (
                <div key={cat.key}>
                  <div className="flex items-baseline justify-between border-b-2 border-[#101B3F]/15 pb-3">
                    <h2 className="text-xl font-extrabold tracking-tight text-on-bg md:text-2xl">
                      <span className="mr-2 inline-block h-4 w-1.5 rounded-full bg-[#E63946] align-middle" />
                      {cat.label}
                    </h2>
                    <Link
                      href={`/curation?category=${encodeURIComponent(cat.key)}`}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#101B3F] transition-colors hover:text-[#E63946] dark:text-slate-200"
                    >
                      View All
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {catPosts.length === 0 ? (
                    <div className="mt-5 rounded-xl border border-dashed border-outline-variant bg-surface-lowest p-6 text-center text-sm text-on-surface-muted">
                      No published articles in {cat.label} yet. Check back soon for Varanasi updates.
                    </div>
                  ) : (
                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {catPosts.map((post) => (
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
                          <div className="flex flex-1 flex-col p-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-on-surface-muted">
                              {formatMeta(post.date)} · {post.readTime} min read
                            </p>
                            <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-on-bg transition-colors group-hover:text-[#E63946]">
                              {post.title}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-on-surface-variant">
                              {post.excerpt}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ===========================================================
            NEWSLETTER CTA
            =========================================================== */}
        <section className="px-6 pb-20 pt-20">
          <div className="mx-auto max-w-7xl">
            <div
              id="newsletter"
              className="relative overflow-hidden rounded-2xl border border-outline-variant bg-gradient-to-br from-[#101B3F] via-[#152454] to-[#1E293B] p-8 text-white shadow-md md:p-12"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E63946]">
                    Banaras Bulletin · Daily Brief
                  </p>
                  <h2 className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-white md:text-[2.25rem]">
                    Banaras Ki Har Baat — Straight to your inbox
                  </h2>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">
                    Get daily Varanasi city updates, politics, education, culture, and breaking
                    local stories every morning.
                  </p>
                </div>
                <div className="md:justify-self-end">
                  <div className="w-full rounded-xl bg-white p-5 text-[#1E293B] md:max-w-md">
                    <FooterNewsletter />
                    <p className="mt-3 text-[11px] leading-relaxed text-[#64748B]">
                      By subscribing, you agree to our{' '}
                      <Link href="/privacy" className="font-semibold text-[#101B3F] underline">
                        privacy policy
                      </Link>
                      . One-click unsubscribe in every email.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
