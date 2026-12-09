'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname, useSearchParams } from 'next/navigation';
import { Search, Menu, X, CalendarDays, Rss } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useEffect, useState, Suspense } from 'react';

const SearchCommand = dynamic(
  () => import('@/components/search-command').then((m) => m.SearchCommand),
  { ssr: false },
);

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Latest News', href: '/archives' },
  { label: 'Varanasi', href: '/curation?category=Varanasi' },
  { label: 'Politics', href: '/curation?category=Politics' },
  { label: 'Crime', href: '/curation?category=Crime' },
  { label: 'Education', href: '/curation?category=Education' },
  { label: 'Jobs', href: '/curation?category=Jobs' },
  { label: 'Business', href: '/curation?category=Business' },
  { label: 'Religion & Culture', href: `/curation?category=${encodeURIComponent('धर्म एवं संस्कृति')}` },
  { label: 'Sports', href: '/curation?category=Sports' },
  { label: 'Entertainment', href: '/curation?category=Entertainment' },
];

function formatHeaderDate(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return '';
  }
}

function NavbarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [dateLabel, setDateLabel] = useState<string>('');

  useEffect(() => {
    setDateLabel(formatHeaderDate());
  }, []);

  const currentCategory = searchParams.get('category');

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname.startsWith('/blog');
    if (href.startsWith('/curation?category=')) {
      const targetCat = decodeURIComponent(href.split('category=')[1] || '');
      return pathname === '/curation' && currentCategory === targetCat;
    }
    return pathname.startsWith(href);
  };

  const isActive = (href: string) => {
    if (pendingHref) return pendingHref === href;
    return isRouteActive(href);
  };

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setPendingHref(null);
  }, [pathname, currentCategory]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isK = e.key === 'k' || e.key === 'K';
      if (isK && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setMobileOpen(false);
      } else if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const t = e.target as HTMLElement | null;
        const typing =
          t &&
          (t.tagName === 'INPUT' ||
            t.tagName === 'TEXTAREA' ||
            t.isContentEditable);
        if (!typing) {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface-lowest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary focus:shadow-ambient"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F7F9FC]/95 backdrop-blur-md shadow-xs dark:border-slate-800 dark:bg-[#0B1120]/95">
        {/* Top Utility & Brand Bar */}
        <div className="border-b border-[#E2E8F0]/80 bg-[#F7F9FC] text-[#202B45] dark:border-slate-800 dark:bg-[#0B1120] dark:text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
            {/* Brand Logo */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus:outline-none"
              aria-label="बनारस दर्पण home"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#101D46] shadow-xs ring-1 ring-[#101D46]/15"
              >
                <span className="text-[16px] font-black tracking-tighter text-white">
                  BD
                </span>
                <span className="absolute inset-x-0 bottom-0 h-1.5 bg-[#B92338]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[18px] font-black tracking-[-0.02em] text-[#101D46] dark:text-white sm:text-[20px]">
                  बनारस <span className="text-[#B92338]">दर्पण</span>
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-wide text-[#475569] dark:text-slate-300 sm:text-[11px]">
                  BANARAS DARPAN · बनारस की तस्वीर, हर खबर के साथ
                </span>
              </span>
            </Link>

            {/* Right: Date, Search, RSS, Theme */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {dateLabel && (
                <div className="hidden items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#202B45] shadow-2xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 md:inline-flex">
                  <CalendarDays className="h-3.5 w-3.5 text-[#B92338]" aria-hidden="true" />
                  <span>{dateLabel}</span>
                </div>
              )}

              <button
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
                title="Search (⌘K)"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#202B45] shadow-2xs transition-all hover:border-[#263F78]/40 hover:bg-[#F7F9FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Search className="h-4 w-4 text-[#263F78] dark:text-slate-200" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
              </button>

              <Link
                href="/feed.xml"
                aria-label="RSS Feed"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#202B45] shadow-2xs transition-all hover:border-[#B92338]/40 hover:text-[#B92338] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex"
              >
                <Rss className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="rounded-lg border border-[#E2E8F0] bg-white shadow-2xs dark:border-slate-700 dark:bg-slate-800">
                <ThemeToggle />
              </div>

              <button
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#101D46] shadow-2xs transition-colors hover:bg-[#F7F9FC] dark:border-slate-700 dark:bg-slate-800 dark:text-white lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Category Navigation Bar */}
        <nav
          aria-label="Primary"
          className="hidden lg:block"
          style={{
            background: 'linear-gradient(100deg, #101D46 0%, #263F78 55%, #8D233F 100%)',
          }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-start xl:justify-center gap-1.5 overflow-x-auto px-6 py-2.5 no-scrollbar scroll-smooth">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={true}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    if (isRouteActive(item.href)) {
                      e.preventDefault();
                      return;
                    }
                    setPendingHref(item.href);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-150 ${
                    active
                      ? 'bg-gradient-to-r from-[#B92338] to-[#8D233F] text-white shadow-sm ring-1 ring-[#E7A64B]/50'
                      : 'text-white/90 hover:bg-white/15 hover:text-[#E7A64B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-outline-variant bg-white px-4 py-4 dark:bg-[#0F172A] lg:hidden"
          >
            {dateLabel && (
              <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-muted">
                <CalendarDays className="h-3.5 w-3.5 text-[#E63946]" aria-hidden="true" />
                {dateLabel}
              </p>
            )}
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#101B3F] text-white'
                        : 'bg-[#F7F8FC] text-[#1E293B] hover:text-[#E63946] dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {searchOpen && (
        <SearchCommand open={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

export function Navbar() {
  return (
    <Suspense fallback={<div className="h-24 bg-[#101B3F]" />}>
      <NavbarContent />
    </Suspense>
  );
}
