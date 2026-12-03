import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCollection } from '@/lib/cms/db';
import type { Project } from '@/lib/cms/types';
import { PortfolioGrid } from '@/components/site/PortfolioGrid';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected case studies in customer education, scenario-based learning, simulation, and certification program design.',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Work | Dan Winter',
    description:
      'Selected case studies in customer education, scenario-based learning, simulation, and certification program design.',
    url: '/work',
  },
};

function bySort(a: Project, b: Project) {
  return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
}

export default function WorkPage() {
  const projects = getCollection<Project>('projects');
  const featured = projects.filter((p) => p.featured).sort(bySort);
  const earlier = projects.filter((p) => !p.featured).sort(bySort);

  return (
    <div className="bg-paper pb-16 sm:pb-20">
      <div className="border-b border-forest/10 px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm font-medium text-forest/80 transition hover:text-forest"
          >
            <ArrowLeft size={16} aria-hidden />
            Home
          </Link>
        </div>
      </div>

      <div className="px-4 pt-10 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-heading text-3xl font-bold tracking-wide text-forest sm:text-4xl">Work</h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
            Case studies in customer education, simulation, and certification. Each covers the challenge, the design approach, and a working sample.
          </p>
          <div
            role="status"
            className="mt-6 max-w-2xl rounded-xl border border-mint/40 bg-pine-50 px-4 py-3 sm:px-5"
          >
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-forest">
              Under construction
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Case studies and samples on this page are still being updated. Content may be incomplete.
            </p>
          </div>
        </div>
      </div>

      {featured.length ? (
        <section className="mt-10 px-4 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-forest">Featured</h2>
          </div>
          <div className="mt-5">
            <PortfolioGrid projects={featured} />
          </div>
        </section>
      ) : null}

      {earlier.length ? (
        <section className="mt-14 px-4 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-forest">
              Earlier and independent work
            </h2>
          </div>
          <div className="mt-5">
            <PortfolioGrid projects={earlier} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
