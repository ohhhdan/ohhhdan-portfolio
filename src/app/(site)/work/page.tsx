import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCollection, getSingleton } from '@/lib/cms/db';
import { getEarlierProjects, getFeaturedProjects } from '@/lib/cms/projects';
import type { Project, WorkPageSettings } from '@/lib/cms/types';
import { DEFAULT_WORK_PAGE, normalizeWorkPageSettings } from '@/lib/cms/work-page';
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

export default function WorkPage() {
  const projects = getCollection<Project>('projects');
  const featured = getFeaturedProjects(projects);
  const earlier = getEarlierProjects(projects);
  const settings = normalizeWorkPageSettings(getSingleton<Partial<WorkPageSettings>>('work-page') ?? DEFAULT_WORK_PAGE);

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
          <h1 className="font-heading text-3xl font-bold uppercase tracking-wide text-forest sm:text-4xl">Work</h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">{settings.intro}</p>
        </div>
      </div>

      {featured.length ? (
        <section className="mt-10 px-4 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-forest">
              {settings.featuredHeading}
            </h2>
          </div>
          <div className="mt-5">
            <PortfolioGrid projects={featured} columns={settings.columns} />
          </div>
        </section>
      ) : null}

      {earlier.length ? (
        <section className="mt-14 px-4 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-forest">
              {settings.earlierHeading}
            </h2>
          </div>
          <div className="mt-5">
            <PortfolioGrid projects={earlier} columns={settings.columns} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
