'use client';

import Link from 'next/link';
import { ArrowUpRight, Linkedin, Youtube, Rss, Mail } from 'lucide-react';
import { FooterNewsletter } from '@/components/footer-newsletter';

const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Latest News', href: '/archives' },
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Submit a Tip', href: '/submit-tip' },
    ],
  },
  {
    title: 'News Categories',
    links: [
      { label: 'Varanasi', href: '/curation?category=Varanasi' },
      { label: 'Politics', href: '/curation?category=Politics' },
      { label: 'Crime', href: '/curation?category=Crime' },
      { label: 'Education & Jobs', href: '/curation?category=Education' },
      { label: 'Religion & Culture', href: `/curation?category=${encodeURIComponent('धर्म एवं संस्कृति')}` },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms and Conditions', href: '/terms' },
      { label: 'Editorial Policy', href: '/ethics' },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-surface-container">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 bg-gradient-signature opacity-[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* BRAND BLOCK */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="बनारस दर्पण home">
              <span
                aria-hidden="true"
                className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0F172A] shadow-sm"
              >
                <span className="text-[16px] font-black tracking-tighter text-white">
                  BD
                </span>
                <span className="absolute inset-x-0 bottom-0 h-1 bg-[#DC2626]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[22px] font-black uppercase tracking-[-0.02em] text-[#0F172A] dark:text-white">
                  बनारस <span className="text-[#DC2626]">दर्पण</span>
                </span>
                <span className="mt-1 text-[11px] font-semibold tracking-wide text-on-surface-muted">
                  BANARAS DARPAN · बनारस की तस्वीर, हर खबर के साथ
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-on-surface-variant">
              बनारस की तस्वीर, हर खबर के साथ। Varanasi&rsquo;s trusted digital newsroom covering local politics,
              education, crime, business, culture, religion, traffic, sports, and city updates.
            </p>

            {/* Inline newsletter capture — client component, hits the real API */}
            <FooterNewsletter />

            <div className="mt-8 flex items-center gap-3">
              <SocialIcon
                href="https://www.linkedin.com/company/infocuit/"
                label="InFocus IT on LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon
                href="https://www.youtube.com/@infocusit"
                label="InFocus IT on YouTube"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href="/feed.xml" label="RSS feed">
                <Rss className="h-4 w-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href="mailto:editor@infocusit.in" label="Email the editor">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </SocialIcon>
            </div>
          </div>

          {/* LINK COLUMNS */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-ink">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-on-surface-variant transition-colors hover:text-primary-ink"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-3 w-3 -translate-x-0.5 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-outline-variant/40 pt-6 md:flex-row md:items-center">
          <p className="text-[11px] font-semibold tracking-wide text-on-surface-muted">
            © 2026 बनारस दर्पण (BANARAS DARPAN). All Rights Reserved.
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-on-surface-muted">
            बनारस की तस्वीर, हर खबर के साथ
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-lowest text-on-surface-variant shadow-ambient-sm transition-colors hover:text-primary-ink"
    >
      {children}
    </Link>
  );
}
